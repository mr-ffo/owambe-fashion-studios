import type { OutfitItem } from "./types";
import { SEED_OUTFITS } from "./seed-outfits";

const DB_NAME = "owambe_studio_db";
const DB_VERSION = 1;
const STORE_NAME = "outfits";
const SEED_FLAG_KEY = "owambe_seeded_v2";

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

export async function getAllOutfits(): Promise<OutfitItem[]> {
  if (typeof window === "undefined") {
    return SEED_OUTFITS;
  }

  try {
    const db = await openDatabase();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const items = (await txPromise(store.getAll())) as OutfitItem[];
    db.close();

    const hasSeeded = window.localStorage.getItem(SEED_FLAG_KEY) === "1";
    if (!hasSeeded) {
      await seedDefaults();
      const tx2 = (await openDatabase()).transaction(STORE_NAME, "readonly");
      const merged = (await txPromise(tx2.objectStore(STORE_NAME).getAll())) as OutfitItem[];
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

export async function saveOutfit(item: OutfitItem): Promise<OutfitItem> {
  const db = await openDatabase();
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);
  await txPromise(store.put(item));
  db.close();
  window.localStorage.setItem(SEED_FLAG_KEY, "1");
  window.dispatchEvent(new CustomEvent("owambe:outfits-updated"));
  return item;
}

export async function deleteOutfit(id: string): Promise<void> {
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
