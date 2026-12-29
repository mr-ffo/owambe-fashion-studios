"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Ruler,
  Sparkles,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { Tilt3DCard } from "./Tilt3DCard";
import { FestiveParticles } from "./FestiveParticles";

export function Hero() {
  const heroWhatsApp = buildWhatsAppUrl(
    "Hello Owambe Fashion Studio, I would love to book my New Year 2027 festive outfit consultation."
  );

  return (
    <section className="relative min-h-[96vh] pt-36 sm:pt-40 pb-20 overflow-hidden bg-festive-radial">
      {/* Ambient decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] w-[460px] h-[460px] rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 w-[420px] h-[420px] rounded-full bg-ruby/15 blur-[130px]"
      />

      <FestiveParticles />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ruby/20 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              {SITE_CONFIG.festiveSeason.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl xl:text-6xl leading-[1.08] tracking-tight text-ivory"
            >
              Tailored to Turn Heads This{" "}
              <span className="italic gold-text">Festive Season.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-base sm:text-lg text-sand leading-relaxed max-w-xl"
            >
              From breathtaking bridal gowns and New Year party couture to razor-sharp
              office wear and ready-to-wear staples—crafted to your exact measurements
              in Ota, Ogun State and shipped worldwide.
            </motion.p>

            {/* Primary Conversion CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href={heroWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Book Festive Fitting
              </a>
              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-surface/60 px-6 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-ivory hover:border-gold hover:text-gold-light transition"
              >
                Explore Lookbook
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Trust Micro-Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.36 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-gold/15 max-w-lg"
            >
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light">
                  <Ruler className="w-3.5 h-3.5 text-gold" /> Exact Fit
                </span>
                <span className="text-[11px] text-sand">
                  In-studio & virtual measure
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light">
                  <Globe2 className="w-3.5 h-3.5 text-gold" /> Worldwide
                </span>
                <span className="text-[11px] text-sand">
                  NG pickup & global DHL
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-light">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" /> From $50
                </span>
                <span className="text-[11px] text-sand">
                  Transparent Blezstiches quotes
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Editorial Showcase Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[460px]">
              {/* Primary 3D Tilt Hero Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.15 }}
                className="relative z-10"
              >
                <Tilt3DCard maxTilt={9} className="rounded-[28px]">
                  <div className="relative aspect-[3/4] rounded-[28px] overflow-hidden border border-gold/25 shadow-card bg-surface">
                    <Image
                      src="/images/hero-festive-gown.jpg"
                      alt="Champagne gold and obsidian beaded corset gown tailored by Owambe Fashion Studio"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 90vw, 460px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">
                          New Year 2027 Signature
                        </p>
                        <h2 className="font-display text-xl text-ivory mt-1">
                          Champagne Obsidian Corset
                        </h2>
                      </div>
                      <span className="shrink-0 rounded-full bg-gold/20 border border-gold/40 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-gold-light">
                        Custom Fit
                      </span>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>

              {/* Floating Secondary 3D Thumbnail (Desktop) */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="hidden sm:block absolute -left-14 bottom-14 z-20 w-40"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Tilt3DCard maxTilt={12} className="rounded-2xl">
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gold/30 shadow-card bg-surface">
                      <Image
                        src="/images/festive-emerald-silk.jpg"
                        alt="Emerald silk gala gown by Owambe Fashion Studio"
                        fill
                        className="object-cover object-top"
                        sizes="160px"
                      />
                    </div>
                  </Tilt3DCard>
                </motion.div>
              </motion.div>

              {/* Floating Festive Stat Pill */}
              <motion.div
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.45 }}
                className="hidden sm:flex items-center gap-3 absolute -right-8 top-12 z-20 glass-panel rounded-2xl px-4 py-3 shadow-card"
              >
                <div className="w-9 h-9 rounded-full bg-ruby/30 border border-gold/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-gold-light" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ivory">Festive Slots Open</p>
                  <p className="text-[11px] text-sand">Express 3–5 day sewing</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
