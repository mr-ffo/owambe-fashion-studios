import crypto from "crypto";
import type { MediaType, OutfitItem } from "./types";

const FOLDER = "owambe-studio";
const CATALOG_PUBLIC_ID = `${FOLDER}/catalog.json`;

function getConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() || "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() || "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() || "";
  return { cloudName, apiKey, apiSecret };
}

export function isCloudinaryConfigured(): boolean {
  const { cloudName, apiKey, apiSecret } = getConfig();
  return Boolean(cloudName && apiKey && apiSecret);
}

export function signCloudinaryParams(
  params: Record<string, string>,
  apiSecret: string
): string {
  const sorted = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return crypto
    .createHash("sha1")
    .update(`${sorted}${apiSecret}`)
    .digest("hex");
}

export async function uploadMediaToCloudinary(file: File): Promise<{
  mediaUrl: string;
  mediaType: MediaType;
}> {
  const { cloudName, apiKey, apiSecret } = getConfig();
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured.");
  }

  const isVideo = file.type.startsWith("video/");
  const resourceType = isVideo ? "video" : "image";
  const timestamp = String(Math.floor(Date.now() / 1000));

  const paramsToSign: Record<string, string> = {
    folder: FOLDER,
    timestamp,
  };
  const signature = signCloudinaryParams(paramsToSign, apiSecret);

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("folder", FOLDER);
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;
  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary upload failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("Cloudinary did not return a secure_url.");
  }

  return {
    mediaUrl: data.secure_url,
    mediaType: isVideo ? "video" : "image",
  };
}

export async function fetchCatalogFromCloudinary(): Promise<OutfitItem[] | null> {
  const { cloudName } = getConfig();
  if (!cloudName) return null;

  const url = `https://res.cloudinary.com/${cloudName}/raw/upload/${CATALOG_PUBLIC_ID}?v=${Date.now()}`;
  const res = await fetch(url, { cache: "no-store" });
  if (res.status === 404) return [];
  if (!res.ok) return null;

  try {
    const data = await res.json();
    return Array.isArray(data) ? (data as OutfitItem[]) : null;
  } catch {
    return null;
  }
}

export async function saveCatalogToCloudinary(items: OutfitItem[]): Promise<void> {
  const { cloudName, apiKey, apiSecret } = getConfig();
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary is not configured.");
  }

  const timestamp = String(Math.floor(Date.now() / 1000));
  const paramsToSign: Record<string, string> = {
    invalidate: "true",
    overwrite: "true",
    public_id: CATALOG_PUBLIC_ID,
    timestamp,
  };
  const signature = signCloudinaryParams(paramsToSign, apiSecret);

  const jsonBlob = new Blob([JSON.stringify(items, null, 2)], {
    type: "application/json",
  });

  const formData = new FormData();
  formData.append("file", jsonBlob, "catalog.json");
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("public_id", CATALOG_PUBLIC_ID);
  formData.append("overwrite", "true");
  formData.append("invalidate", "true");
  formData.append("signature", signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`;
  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Cloudinary catalog save failed (${res.status}): ${errText}`);
  }
}
