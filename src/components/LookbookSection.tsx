"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ExternalLink,
  MessageCircle,
  Sparkles,
  X,
  Plus,
} from "lucide-react";
import type { OutfitCategory, OutfitItem } from "@/lib/types";
import { OUTFIT_CATEGORIES, SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { getAllOutfits } from "@/lib/outfit-store";
import {
  detectSocialPlatform,
  getSocialPlatformLabel,
  getYouTubeEmbedUrl,
} from "@/lib/social";
import { Tilt3DCard } from "./Tilt3DCard";

function getStyleShareUrl(itemId: string): string {
  const base =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.url;
  return `${base}/?style=${encodeURIComponent(itemId)}#lookbook`;
}

function buildOrderWhatsAppMessage(item: OutfitItem, customNote?: string): string {
  const styleLink = getStyleShareUrl(item.id);
  const parts = [
    "Hello Owambe Fashion Studio, I would love to order this style:",
    `• Style: ${item.name}`,
    `• Category: ${item.category}`,
    item.price ? `• Listed Price: ${item.price}` : "",
    `• Style Link: ${styleLink}`,
  ];

  if (item.socialVideoUrl) {
    parts.push(`• Reference Video: ${item.socialVideoUrl}`);
  } else if (item.mediaUrl.startsWith("http")) {
    parts.push(`• Reference Media: ${item.mediaUrl}`);
  }

  if (customNote && customNote.trim()) {
    parts.push(`• My Message: ${customNote.trim()}`);
  }

  return parts.filter(Boolean).join("\n");
}

export function LookbookSection() {
  const [outfits, setOutfits] = useState<OutfitItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<"All" | OutfitCategory>(
    "All"
  );
  const [activeItem, setActiveItem] = useState<OutfitItem | null>(null);
  const [orderMessage, setOrderMessage] = useState("");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const data = await getAllOutfits();
        if (!mounted) return;
        setOutfits(data);

        // Open matching style modal when coming from a WhatsApp share link (?style=id)
        const params = new URLSearchParams(window.location.search);
        const styleId = params.get("style");
        if (styleId) {
          const matched = data.find((item) => item.id === styleId);
          if (matched) setActiveItem(matched);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    // Only show Upload button if the current browser has a valid admin session
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        if (mounted) setIsAdmin(Boolean(data.authenticated));
      })
      .catch(() => {
        if (mounted) setIsAdmin(false);
      });

    window.addEventListener("owambe:outfits-updated", load);
    return () => {
      mounted = false;
      window.removeEventListener("owambe:outfits-updated", load);
    };
  }, []);

  useEffect(() => {
    setOrderMessage("");
  }, [activeItem?.id]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return outfits;
    return outfits.filter((item) => item.category === selectedCategory);
  }, [outfits, selectedCategory]);

  const filterOptions: Array<"All" | OutfitCategory> = ["All", ...OUTFIT_CATEGORIES];

  return (
    <section
      id="lookbook"
      className="relative py-24 sm:py-28 bg-espresso/60 border-y border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-3">
              Signature Lookbook
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight">
              Recent Creations from <span className="italic gold-text">Our Studio</span>
            </h2>
            <p className="text-sand mt-3 text-sm sm:text-base leading-relaxed">
              Every piece is cut and finished in-house. Tap any look to view details,
              watch the movement video, or send the exact style link straight to WhatsApp.
            </p>
          </div>
          {isAdmin && (
            <Link
              href="/admin"
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-xs uppercase tracking-[0.14em] text-gold-light hover:bg-gold/10 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Upload New Piece
            </Link>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs tracking-wide transition border ${
                  active
                    ? "bg-gold-gradient text-obsidian font-semibold border-transparent shadow-gold"
                    : "bg-surface/60 text-sand border-gold/15 hover:border-gold/40 hover:text-ivory"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-busy="true">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-3xl overflow-hidden bg-surface border border-gold/15 p-3 space-y-3 shadow-card"
              >
                <div className="skeleton-gold aspect-[3/4] w-full rounded-2xl" />
                <div className="px-2 space-y-2.5 pb-2">
                  <div className="skeleton-gold h-5 w-4/5 rounded-full" />
                  <div className="skeleton-gold h-3.5 w-2/3 rounded-full" />
                  <div className="skeleton-gold h-9 w-full rounded-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="font-display text-2xl text-ivory mb-2">
              New &ldquo;{selectedCategory}&rdquo; pieces coming soon
            </p>
            <p className="text-sm text-sand mb-6">
              Want a custom outfit in this category? Chat with our tailor directly on WhatsApp.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hello Owambe Fashion Studio, I would like to request a custom "${selectedCategory}" outfit.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-gold hover:brightness-110 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Request Custom Style
            </a>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((item, idx) => {
              const socialPlatform = detectSocialPlatform(item.socialVideoUrl);
              const waUrl = buildWhatsAppUrl(buildOrderWhatsAppMessage(item));

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="flex flex-col h-full"
                >
                  <Tilt3DCard maxTilt={7} className="rounded-3xl flex flex-col">
                    <div className="group flex flex-col h-full rounded-3xl overflow-hidden bg-surface border border-gold/18 hover:border-gold/45 transition-colors shadow-card">
                      {/* Media Container */}
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="relative aspect-[3/4] w-full overflow-hidden bg-obsidian text-left"
                      >
                        {item.mediaType === "video" ? (
                          <video
                            src={item.mediaUrl}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <img
                            src={item.mediaUrl}
                            alt={item.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/20" />

                        {/* Badges */}
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-obsidian/70 backdrop-blur-md border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-gold-light">
                            {item.category}
                          </span>
                          {item.festive && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-ruby/90 border border-gold/40 px-2.5 py-1 text-[10px] font-medium text-ivory">
                              <Sparkles className="w-3 h-3 text-gold-light" />
                              Festive
                            </span>
                          )}
                        </div>

                        {/* Video Indicator */}
                        {(item.mediaType === "video" || item.socialVideoUrl) && (
                          <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-gold/35 px-3 py-1.5 text-[11px] text-gold-light">
                            <Play className="w-3 h-3 fill-gold text-gold" />
                            {item.mediaType === "video" ? "Video" : "Reel"}
                          </span>
                        )}
                      </button>

                      {/* Card Content */}
                      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-lg text-ivory leading-snug">
                              {item.name}
                            </h3>
                            {item.price && (
                              <span className="shrink-0 text-xs font-semibold text-gold-light">
                                {item.price}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-xs text-sand line-clamp-2 mt-2 leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-3 border-t border-gold/10">
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gold-gradient py-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-obsidian hover:brightness-110 transition"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Order Style
                          </a>
                          {item.socialVideoUrl && (
                            <a
                              href={item.socialVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={getSocialPlatformLabel(socialPlatform)}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-gold/25 text-gold-light hover:border-gold hover:bg-gold/10 transition"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[70] bg-obsidian/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-[28px] bg-espresso border border-gold/25 shadow-card grid md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-obsidian/80 border border-gold/30 flex items-center justify-center text-ivory hover:text-gold-light"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-7 bg-obsidian relative min-h-[340px]">
                {activeItem.mediaType === "video" ? (
                  <video
                    src={activeItem.mediaUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full max-h-[75vh] object-contain bg-obsidian"
                  />
                ) : activeItem.socialVideoUrl &&
                  getYouTubeEmbedUrl(activeItem.socialVideoUrl) ? (
                  <iframe
                    src={getYouTubeEmbedUrl(activeItem.socialVideoUrl)!}
                    title={activeItem.name}
                    className="w-full h-full min-h-[360px]"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={activeItem.mediaUrl}
                    alt={activeItem.name}
                    className="w-full h-full max-h-[75vh] object-cover object-top"
                  />
                )}
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold-light">
                      {activeItem.category}
                    </span>
                    {activeItem.festive && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-ruby/80 px-3 py-1 text-[10px] uppercase tracking-wider text-ivory">
                        <Sparkles className="w-3 h-3 text-gold-light" />
                        Festive Edit
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-ivory leading-tight">
                    {activeItem.name}
                  </h3>

                  {activeItem.price && (
                    <p className="text-lg font-semibold text-gold-light">
                      {activeItem.price}
                    </p>
                  )}

                  {activeItem.description && (
                    <p className="text-sm text-sand leading-relaxed">
                      {activeItem.description}
                    </p>
                  )}

                  {activeItem.fabric && (
                    <div className="rounded-2xl bg-surface border border-gold/15 p-3.5">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                        Fabric & Finish
                      </p>
                      <p className="text-sm text-ivory mt-1">{activeItem.fabric}</p>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="order-note"
                      className="block text-[10px] uppercase tracking-[0.18em] text-gold mb-2"
                    >
                      Your Message (Size, Color, Date)
                    </label>
                    <textarea
                      id="order-note"
                      rows={2}
                      value={orderMessage}
                      onChange={(e) => setOrderMessage(e.target.value)}
                      placeholder="e.g. Size 10, wine red, needed by Jan 5..."
                      className="w-full rounded-2xl bg-obsidian/75 border border-gold/20 px-3.5 py-2.5 text-xs text-ivory placeholder:text-sand/45 focus:outline-none focus:border-gold resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      buildOrderWhatsAppMessage(activeItem, orderMessage)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Style & Message on WhatsApp
                  </a>

                  {activeItem.socialVideoUrl && (
                    <a
                      href={activeItem.socialVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3 px-5 text-xs uppercase tracking-[0.14em] text-gold-light hover:bg-gold/10 transition"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {getSocialPlatformLabel(
                        detectSocialPlatform(activeItem.socialVideoUrl)
                      )}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
