"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  Sparkles,
  Trash2,
  Pencil,
  Video,
  Image as ImageIcon,
  ExternalLink,
  Download,
  Lock,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Search,
  RefreshCw,
  Cloud,
} from "lucide-react";
import type { OutfitCategory, OutfitItem, MediaType } from "@/lib/types";
import { OUTFIT_CATEGORIES } from "@/lib/site-config";
import {
  getOutfitsWithMeta,
  saveOutfit,
  deleteOutfit,
  uploadMedia,
  createOutfitId,
  replaceAllOutfits,
  seedDefaults,
} from "@/lib/outfit-store";
import {
  detectSocialPlatform,
  getSocialPlatformLabel,
  isValidHttpUrl,
} from "@/lib/social";

interface FormState {
  id: string | null;
  name: string;
  category: OutfitCategory;
  price: string;
  fabric: string;
  description: string;
  mediaType: MediaType;
  mediaUrl: string;
  socialVideoUrl: string;
  festive: boolean;
  featured: boolean;
}

const EMPTY_FORM: FormState = {
  id: null,
  name: "",
  category: "Festive 2027",
  price: "",
  fabric: "",
  description: "",
  mediaType: "image",
  mediaUrl: "",
  socialVideoUrl: "",
  festive: true,
  featured: false,
};

export default function AdminStudioPage() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [unlocked, setUnlocked] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passInput, setPassInput] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [authError, setAuthError] = useState("");

  const [outfits, setOutfits] = useState<OutfitItem[]>([]);
  const [cloudConfigured, setCloudConfigured] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [isDragging, setIsDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState<"All" | OutfitCategory>("All");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        if (active) setUnlocked(Boolean(data.authenticated));
      })
      .catch(() => {
        if (active) setUnlocked(false);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    loadOutfits();
  }, [unlocked]);

  async function loadOutfits() {
    const res = await getOutfitsWithMeta();
    setOutfits(res.items);
    setCloudConfigured(res.cloudinaryConfigured);
  }

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput.trim(),
          password: passInput,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Invalid email or password.");
        return;
      }
      setUnlocked(true);
      setPassInput("");
    } catch {
      setAuthError("Unable to reach authentication server. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setUnlocked(false);
      setEmailInput("");
      setPassInput("");
    }
  }

  async function handleFileSelected(file: File | undefined) {
    if (!file) return;
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");

    if (!isVideo && !isImage) {
      showToast("error", "Please upload a valid image (JPG, PNG, WebP) or video (MP4, WebM, MOV).");
      return;
    }

    if (file.size > 45 * 1024 * 1024) {
      showToast(
        "error",
        "Video is over 45MB. Compress it or paste the TikTok/Instagram video link below."
      );
      return;
    }

    setUploadingMedia(true);
    try {
      const result = await uploadMedia(file, cloudConfigured);
      setForm((prev) => ({
        ...prev,
        mediaType: result.mediaType,
        mediaUrl: result.mediaUrl,
      }));
      showToast(
        "success",
        `${isVideo ? "Video" : "Photo"} ${
          result.uploadedToCloud ? "uploaded to Cloudinary" : "ready"
        } — click Publish to Lookbook.`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not upload that file.";
      showToast("error", msg);
    } finally {
      setUploadingMedia(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelected(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim()) {
      showToast("error", "Please enter the outfit name.");
      return;
    }
    if (!form.mediaUrl.trim()) {
      showToast("error", "Please upload a photo or video (or paste a direct media URL).");
      return;
    }
    if (!isValidHttpUrl(form.socialVideoUrl)) {
      showToast("error", "Social video link must start with https:// or http://");
      return;
    }

    setSaving(true);
    try {
      const item: OutfitItem = {
        id: form.id ?? createOutfitId(),
        name: form.name.trim(),
        category: form.category,
        price: form.price.trim() || undefined,
        fabric: form.fabric.trim() || undefined,
        description: form.description.trim() || undefined,
        mediaType: form.mediaType,
        mediaUrl: form.mediaUrl.trim(),
        socialVideoUrl: form.socialVideoUrl.trim() || undefined,
        festive: form.festive,
        featured: form.featured,
        createdAt: new Date().toISOString(),
      };
      await saveOutfit(item, cloudConfigured);
      await loadOutfits();
      showToast(
        "success",
        form.id
          ? `"${item.name}" updated on your Lookbook!`
          : `"${item.name}" published to your Lookbook!`
      );
      setForm(EMPTY_FORM);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not save outfit. Please try again.";
      showToast("error", msg);
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(item: OutfitItem) {
    setForm({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price ?? "",
      fabric: item.fabric ?? "",
      description: item.description ?? "",
      mediaType: item.mediaType,
      mediaUrl: item.mediaUrl,
      socialVideoUrl: item.socialVideoUrl ?? "",
      festive: Boolean(item.festive),
      featured: Boolean(item.featured),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(item: OutfitItem) {
    try {
      await deleteOutfit(item.id, cloudConfigured);
      await loadOutfits();
      if (form.id === item.id) setForm(EMPTY_FORM);
      showToast("success", `Removed "${item.name}".`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not delete outfit.";
      showToast("error", msg);
    }
  }

  async function handleToggleFestive(item: OutfitItem) {
    try {
      await saveOutfit({ ...item, festive: !item.festive }, cloudConfigured);
      await loadOutfits();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not update outfit.";
      showToast("error", msg);
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(outfits, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `owambe-lookbook-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("success", "Catalog backup downloaded.");
  }

  async function handleImportJson(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) throw new Error("Invalid format");
      await replaceAllOutfits(parsed as OutfitItem[]);
      await loadOutfits();
      showToast("success", `Imported ${parsed.length} outfits.`);
    } catch {
      showToast("error", "Invalid backup JSON file.");
    } finally {
      e.target.value = "";
    }
  }

  async function handleResetDefaults() {
    await seedDefaults();
    await loadOutfits();
    showToast("success", "Restored default sample outfits.");
  }

  const stats = useMemo(() => {
    return {
      total: outfits.length,
      videos: outfits.filter((o) => o.mediaType === "video").length,
      socialLinks: outfits.filter((o) => Boolean(o.socialVideoUrl)).length,
      festive: outfits.filter((o) => o.festive).length,
    };
  }, [outfits]);

  const filteredOutfits = useMemo(() => {
    return outfits.filter((item) => {
      const matchesCat = filterCat === "All" || item.category === filterCat;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [outfits, filterCat, query]);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center p-5 bg-festive-radial">
        <div className="glass-panel rounded-3xl px-8 py-6 text-sm text-sand tracking-wide">
          Checking studio session...
        </div>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center p-5 bg-festive-radial">
        <div className="w-full max-w-md glass-panel rounded-[32px] p-8 sm:p-10 shadow-card space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-sand hover:text-gold-light transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Website
          </Link>

          <div className="space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center">
              <Lock className="w-5 h-5 text-gold-light" />
            </div>
            <h1 className="font-display text-3xl text-ivory">
              Owambe <span className="italic gold-text">Admin Studio</span>
            </h1>
            <p className="text-sm text-sand leading-relaxed">
              Sign in with your studio account to upload and manage outfits.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="studio-email"
                className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
              >
                Email
              </label>
              <input
                id="studio-email"
                type="email"
                required
                autoComplete="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full rounded-2xl bg-obsidian/80 border border-gold/25 px-4 py-3.5 text-sm text-ivory focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label
                htmlFor="studio-password"
                className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
              >
                Password
              </label>
              <input
                id="studio-password"
                type="password"
                required
                autoComplete="current-password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                className="w-full rounded-2xl bg-obsidian/80 border border-gold/25 px-4 py-3.5 text-sm text-ivory focus:outline-none focus:border-gold"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-300 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-gold-gradient py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian shadow-gold hover:brightness-110 transition disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-obsidian/90 backdrop-blur-xl border-b border-gold/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 px-3.5 py-2 text-xs text-sand hover:text-gold-light hover:border-gold/50 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              View Live Site
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl text-ivory leading-none">
                  Owambe <span className="italic gold-text">Admin Studio</span>
                </h1>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-medium border ${
                    cloudConfigured
                      ? "bg-emerald/40 border-emerald/80 text-ivory"
                      : "bg-gold/10 border-gold/30 text-gold-light"
                  }`}
                >
                  <Cloud className="w-3 h-3" />
                  {cloudConfigured ? "Cloudinary Live" : "Local Preview"}
                </span>
              </div>
              <p className="text-[11px] text-sand mt-1">
                {cloudConfigured
                  ? "Uploads sync globally to all visitors via Cloudinary."
                  : "Add CLOUDINARY_* keys in .env / Vercel to sync across all devices."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 px-3.5 py-2 text-xs text-gold-light hover:bg-gold/10 transition"
            >
              <Download className="w-3.5 h-3.5" />
              Backup
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 px-3.5 py-2 text-xs text-gold-light hover:bg-gold/10 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs text-sand hover:text-ivory transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-20 right-5 z-50 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-medium shadow-card border ${
            toast.type === "success"
              ? "bg-emerald/90 border-gold/30 text-ivory"
              : "bg-ruby/90 border-red-300/40 text-ivory"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-gold-light shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-200 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 space-y-10">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Outfits", value: stats.total },
            { label: "Festive 2027 Edit", value: stats.festive },
            { label: "Uploaded Videos", value: stats.videos },
            { label: "Social Video Links", value: stats.socialLinks },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-surface border border-gold/18 p-5"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-sand">
                {stat.label}
              </p>
              <p className="font-display text-3xl gold-text mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Upload Form */}
        <section className="glass-panel rounded-[32px] p-6 sm:p-8 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-ivory">
                {form.id ? "Edit Sewn Piece" : "Upload New Sewn Piece"}
              </h2>
              <p className="text-xs text-sand mt-1">
                Changes save instantly and appear live on the main Lookbook.
              </p>
            </div>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="text-xs uppercase tracking-wider text-gold-light hover:underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
            {/* Left Media Uploader */}
            <div className="lg:col-span-5 space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-dashed flex flex-col items-center justify-center p-6 text-center transition ${
                  isDragging
                    ? "border-gold bg-gold/10"
                    : form.mediaUrl
                    ? "border-gold/35 bg-obsidian"
                    : "border-gold/25 bg-surface/60 hover:border-gold/60"
                }`}
              >
                {uploadingMedia ? (
                  <div className="space-y-3">
                    <div className="skeleton-gold mx-auto w-14 h-14 rounded-2xl border border-gold/40" />
                    <p className="font-display text-xl text-ivory">
                      Uploading...
                    </p>
                    <p className="text-xs text-sand">
                      Saving your media securely.
                    </p>
                  </div>
                ) : form.mediaUrl ? (
                  form.mediaType === "video" ? (
                    <video
                      src={form.mediaUrl}
                      controls
                      muted
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={form.mediaUrl}
                      alt="Outfit preview"
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  )
                ) : (
                  <div className="space-y-3">
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center">
                      <Upload className="w-6 h-6 text-gold-light" />
                    </div>
                    <p className="font-display text-xl text-ivory">
                      Drop Photo or Video Here
                    </p>
                    <p className="text-xs text-sand max-w-[240px]">
                      Click to pick from your phone or computer. Supports JPG, PNG,
                      WebP, MP4, WebM &amp; MOV.
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => handleFileSelected(e.target.files?.[0])}
                  className="hidden"
                />
              </div>

              {form.mediaUrl && (
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-gold-light">
                    {form.mediaType === "video" ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5" />
                    )}
                    {form.mediaType === "video" ? "Video attached" : "Photo attached"}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, mediaUrl: "", mediaType: "image" }))
                    }
                    className="text-red-300 hover:underline"
                  >
                    Remove media
                  </button>
                </div>
              )}

              <div>
                <label
                  htmlFor="direct-url"
                  className="block text-[11px] uppercase tracking-[0.16em] text-sand mb-1.5"
                >
                  Or Paste Direct Image / Video URL
                </label>
                <input
                  id="direct-url"
                  type="url"
                  value={form.mediaUrl.startsWith("data:") ? "" : form.mediaUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, mediaUrl: e.target.value }))
                  }
                  placeholder="https://..."
                  className="w-full rounded-xl bg-obsidian/70 border border-gold/20 px-3.5 py-2.5 text-xs text-ivory placeholder:text-sand/40 focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            {/* Right Metadata Fields */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="outfit-name"
                    className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                  >
                    Outfit Name *
                  </label>
                  <input
                    id="outfit-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g. Royal Gold Lace Corset Gown"
                    className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="outfit-category"
                    className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                  >
                    Category *
                  </label>
                  <select
                    id="outfit-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as OutfitCategory,
                      }))
                    }
                    className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-gold"
                  >
                    {OUTFIT_CATEGORIES.map((c) => (
                      <option key={c} value={c} className="bg-obsidian">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="outfit-price"
                    className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                  >
                    Price / Starting Quote
                  </label>
                  <input
                    id="outfit-price"
                    type="text"
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="e.g. From $85 or ₦120,000"
                    className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="outfit-fabric"
                    className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                  >
                    Fabric / Finish
                  </label>
                  <input
                    id="outfit-fabric"
                    type="text"
                    value={form.fabric}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fabric: e.target.value }))
                    }
                    placeholder="e.g. French Lace & Satin Silk"
                    className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="outfit-social"
                  className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                >
                  Social Video Link (TikTok, Instagram Reel, YouTube, Facebook)
                </label>
                <input
                  id="outfit-social"
                  type="url"
                  value={form.socialVideoUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, socialVideoUrl: e.target.value }))
                  }
                  placeholder="https://www.tiktok.com/@owambe_fashion_studio/video/..."
                  className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold"
                />
                {form.socialVideoUrl && isValidHttpUrl(form.socialVideoUrl) && (
                  <p className="text-[11px] text-gold-light mt-1.5">
                    Detected:{" "}
                    {getSocialPlatformLabel(detectSocialPlatform(form.socialVideoUrl))}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="outfit-desc"
                  className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
                >
                  Short Story / Details
                </label>
                <textarea
                  id="outfit-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  placeholder="Describe the silhouette, fit, occasion, or turnaround time..."
                  className="w-full rounded-2xl bg-obsidian/80 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-ivory">
                  <input
                    type="checkbox"
                    checked={form.festive}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, festive: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#D4AF72]"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold" />
                    Mark as Festive 2027 Edit
                  </span>
                </label>

                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-ivory">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#D4AF72]"
                  />
                  Feature on Lookbook
                </label>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition disabled:opacity-60"
                >
                  <Upload className="w-4 h-4" />
                  {saving
                    ? "Saving..."
                    : form.id
                    ? "Update Outfit"
                    : "Publish to Lookbook"}
                </button>
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="rounded-full border border-gold/25 px-6 py-3.5 text-xs uppercase tracking-wider text-sand hover:text-ivory transition"
                >
                  Clear Form
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* Manage Catalog */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl text-ivory">
              Published Outfits <span className="text-gold-light">({filteredOutfits.length})</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-sand absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search outfits..."
                  className="rounded-full bg-surface border border-gold/20 pl-10 pr-4 py-2 text-xs text-ivory placeholder:text-sand/50 focus:outline-none focus:border-gold"
                />
              </div>

              <select
                value={filterCat}
                onChange={(e) =>
                  setFilterCat(e.target.value as "All" | OutfitCategory)
                }
                className="rounded-full bg-surface border border-gold/20 px-4 py-2 text-xs text-ivory focus:outline-none focus:border-gold"
              >
                <option value="All">All Categories</option>
                {OUTFIT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleResetDefaults}
                title="Restore sample outfits"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 px-3.5 py-2 text-xs text-sand hover:text-gold-light transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Seed Samples
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredOutfits.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl overflow-hidden bg-surface border border-gold/18 flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] bg-obsidian overflow-hidden">
                  {item.mediaType === "video" ? (
                    <video
                      src={item.mediaUrl}
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={item.mediaUrl}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-obsidian/80 border border-gold/25 px-2.5 py-1 text-[10px] uppercase tracking-wider text-gold-light">
                    {item.category}
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-display text-lg text-ivory truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-sand mt-0.5">
                      {item.price || "Quote on WhatsApp"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gold/10">
                    <button
                      type="button"
                      onClick={() => handleToggleFestive(item)}
                      title="Toggle Festive badge"
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
                        item.festive
                          ? "bg-ruby/80 border-gold/40 text-gold-light"
                          : "border-gold/20 text-sand hover:text-gold-light"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      title="Edit outfit"
                      className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-ivory hover:border-gold hover:text-gold-light transition"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {item.socialVideoUrl && (
                      <a
                        href={item.socialVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open social video link"
                        className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-gold-light hover:border-gold transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      title="Delete outfit"
                      className="ml-auto w-8 h-8 rounded-full border border-red-400/25 flex items-center justify-center text-red-300 hover:bg-red-500/15 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-sand/70 text-center max-w-2xl mx-auto pt-4">
          Note: Uploads are currently saved locally in your browser&apos;s IndexedDB for
          instant zero-setup use on static hosts like Netlify. Use{" "}
          <strong>Backup / Import</strong> to transfer your catalog, or connect
          Cloudinary/Supabase later for multi-device public syncing.
        </p>
      </main>
    </div>
  );
}
