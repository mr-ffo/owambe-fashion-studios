import type { MediaType, OutfitItem } from "./types";
import { SEED_OUTFITS } from "./seed-outfits";

const DB_NAME = "owambe_studio_db";
const DB_VERSION = 1;
const STORE_NAME = "outfits";
const SEED_FLAG_KEY = "owambe_seeded_v2";

export interface OutfitsResponse {
  items: OutfitItem[];
  source: "cloudinary" | "indexeddb" | "seed";
  cloudinaryConfigured: boolean;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB not available"));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
  });
}

function txPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed"));
  });
}

export async function getOutfitsWithMeta(): Promise<OutfitsResponse> {
  if (typeof window === "undefined") {
    return {
      items: SEED_OUTFITS,
      source: "seed",
      cloudinaryConfigured: false,
    };
  }

  try {
    const res = await fetch("/api/outfits", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        items?: OutfitItem[];
        source?: "cloudinary" | "seed";
        cloudinaryConfigured?: boolean;
      };
      if (data.cloudinaryConfigured && data.source === "cloudinary" && Array.isArray(data.items)) {
        return {
          items: data.items,
          source: "cloudinary",
          cloudinaryConfigured: true,
        };
      }
      // Cloudinary not configured (or no cloud catalog saved yet): merge with local IndexedDB
      const localItems = await getLocalOutfits();
      return {
        items: localItems,
        source: "indexeddb",
        cloudinaryConfigured: Boolean(data.cloudinaryConfigured),
      };
    }
  } catch {
    // Fall back to local store
  }

  const localItems = await getLocalOutfits();
  return {
    items: localItems,
    source: "indexeddb",
    cloudinaryConfigured: false,
  };
}

async function getLocalOutfits(): Promise<OutfitItem[]> {
  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const items = (await txPromise(store.getAll())) as OutfitItem[];
    db.close();

    const hasSeeded = window.localStorage.getItem(SEED_FLAG_KEY) === "1";
    if (!hasSeeded) {
      await seedDefaults();
      const db2 = await openDatabase();
      const tx2 = db2.transaction(STORE_NAME, "readonly");
      const merged = (await txPromise(tx2.objectStore(STORE_NAME).getAll())) as OutfitItem[];
      db2.close();
      return merged.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return SEED_OUTFITS;
  }
}

export async function getAllOutfits(): Promise<OutfitItem[]> {
  const { items } = await getOutfitsWithMeta();
  return items;
}

export async function seedDefaults(): Promise<void> {
  if (typeof window === "undefined") return;
  const db = await openDatabase();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  for (const item of SEED_OUTFITS) {
    store.put(item);
  }
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Seed failed"));
  });
  db.close();
  window.localStorage.setItem(SEED_FLAG_KEY, "1");
}

export async function uploadMedia(
  file: File,
  useCloud: boolean
): Promise<{ mediaUrl: string; mediaType: MediaType; uploadedToCloud: boolean }> {
  const isVideo = file.type.startsWith("video/");

  if (useCloud) {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || "Cloud upload failed.");
    }
    const data = (await res.json()) as { mediaUrl: string; mediaType: MediaType };
    return { ...data, uploadedToCloud: true };
  }

  const dataUrl = await fileToDataUrl(file);
  return {
    mediaUrl: dataUrl,
    mediaType: isVideo ? "video" : "image",
    uploadedToCloud: false,
  };
}

export async function saveOutfit(
  item: OutfitItem,
  useCloud = false
): Promise<OutfitItem> {
  if (useCloud) {
    const res = await fetch("/api/outfits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || "Failed to save outfit to Cloudinary.");
    }
    window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
    return item;
  }

  const db = await openDatabase();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  await txPromise(store.put(item));
  db.close();
  window.localStorage.setItem(SEED_FLAG_KEY, "1");
  window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
  return item;
}

export async function deleteOutfit(id: string, useCloud = false): Promise<void> {
  if (useCloud) {
    const res = await fetch(`/api/outfits?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || "Failed to delete outfit from Cloudinary.");
    }
    window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
    return;
  }

  const db = await openDatabase();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  await txPromise(store.delete(id));
  db.close();
  window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
}

export async function replaceAllOutfits(items: OutfitItem[]): Promise<void> {
  const db = await openDatabase();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  store.clear();
  for (const item of items) {
    store.put(item);
  }
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Import failed"));
  });
  db.close();
  window.localStorage.setItem(SEED_FLAG_KEY, "1");
  window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export function createOutfitId(): string {
  return `outfit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
