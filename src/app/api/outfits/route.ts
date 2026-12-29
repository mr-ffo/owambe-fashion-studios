import { NextResponse } from "next/server";
import { isRequestAuthenticated } from "@/lib/admin-auth";
import {
  fetchCatalogFromCloudinary,
  isCloudinaryConfigured,
  saveCatalogToCloudinary,
} from "@/lib/cloudinary";
import { SEED_OUTFITS } from "@/lib/seed-outfits";
import type { OutfitItem } from "@/lib/types";

export async function GET() {
  const configured = isCloudinaryConfigured();
  if (!configured) {
    return NextResponse.json({
      items: SEED_OUTFITS,
      source: "seed",
      cloudinaryConfigured: false,
    });
  }

  try {
    const cloudItems = await fetchCatalogFromCloudinary();
    if (cloudItems === null || cloudItems.length === 0) {
      return NextResponse.json({
        items: SEED_OUTFITS,
        source: "seed",
        cloudinaryConfigured: true,
      });
    }
    const sorted = [...cloudItems].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({
      items: sorted,
      source: "cloudinary",
      cloudinaryConfigured: true,
    });
  } catch {
    return NextResponse.json({
      items: SEED_OUTFITS,
      source: "seed",
      cloudinaryConfigured: true,
    });
  }
}

export async function POST(request: Request) {
  const authed = await isRequestAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "Cloudinary environment variables are not configured." },
      { status: 503 }
    );
  }

  try {
    const item = (await request.json()) as OutfitItem;
    if (!item?.id || !item?.name || !item?.mediaUrl) {
      return NextResponse.json({ error: "Invalid outfit payload." }, { status: 400 });
    }

    const existing = (await fetchCatalogFromCloudinary()) ?? [...SEED_OUTFITS];
    const base = existing.length === 0 ? [...SEED_OUTFITS] : existing;
    const index = base.findIndex((x) => x.id === item.id);
    if (index >= 0) {
      base[index] = item;
    } else {
      base.unshift(item);
    }
    await saveCatalogToCloudinary(base);
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to save outfit.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isRequestAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "Cloudinary environment variables are not configured." },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing outfit id." }, { status: 400 });
  }

  try {
    const existing = (await fetchCatalogFromCloudinary()) ?? [...SEED_OUTFITS];
    const filtered = existing.filter((x) => x.id !== id);
    await saveCatalogToCloudinary(filtered);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete outfit.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
