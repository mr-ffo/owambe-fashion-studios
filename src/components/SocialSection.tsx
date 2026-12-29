"use client";

import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Tilt3DCard } from "./Tilt3DCard";

const CHANNELS = [
  {
    platform: "TikTok",
    handle: "@owambe_fashion_studio",
    description: "Behind-the-scenes sewing reels, corset reveals & festive client fittings.",
    href: SITE_CONFIG.socials.tiktok,
    image: "/images/hero-festive-gown.jpg",
    cta: "Watch Reels",
  },
  {
    platform: "Instagram",
    handle: "@owambe_fashion_studio",
    description: "Daily lookbook drops, bridal craftsmanship & New Year 2027 style inspiration.",
    href: SITE_CONFIG.socials.instagram,
    image: "/images/festive-emerald-silk.jpg",
    cta: "Follow Feed",
  },
  {
    platform: "Facebook",
    handle: "Owambe Fashion Studio",
    description: "Client announcements, booking slot updates & studio news from Ota.",
    href: SITE_CONFIG.socials.facebook,
    image: "/images/office-tailored-set.jpg",
    cta: "Visit Page",
  },
];

export function SocialSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-3">
              See It In Motion
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory">
              Follow Our <span className="italic gold-text">Runway Reels</span>
            </h2>
          </div>
          <p className="text-sm text-sand max-w-md">
            Static photos only tell half the story—watch how our fabrics drape, shimmer,
            and move in real life on TikTok, Instagram, and Facebook.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CHANNELS.map((channel) => (
            <Tilt3DCard key={channel.platform} maxTilt={7} className="rounded-3xl">
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/5] rounded-3xl overflow-hidden border border-gold/20 hover:border-gold/50 transition-colors shadow-card bg-surface"
              >
                <img
                  src={channel.image}
                  alt={`${channel.platform} showcase for ${SITE_CONFIG.name}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/35 to-obsidian/15" />

                <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-obsidian/70 backdrop-blur-md border border-gold/30 flex items-center justify-center text-gold-light group-hover:bg-gold group-hover:text-obsidian transition-colors">
                  <Play className="w-4 h-4 fill-current" />
                </div>

                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-gold-light">
                    {channel.platform}
                  </span>
                  <h3 className="font-display text-2xl text-ivory">
                    {channel.handle}
                  </h3>
                  <p className="text-xs text-sand leading-relaxed">
                    {channel.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light pt-2">
                    {channel.cta}
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
