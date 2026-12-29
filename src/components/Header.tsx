"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, Lock, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Lookbook", href: "#lookbook" },
  { label: "Services", href: "#services" },
  { label: "Style Finder", href: "#style-finder" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bookUrl = buildWhatsAppUrl(
    "Hello Owambe Fashion Studio, I would like to book a Blezstiches outfit for the festive season."
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Festive New Year 2027 announcement strip */}
      <div className="bg-gradient-to-r from-[#2A1015] via-[#3A161D] to-[#2A1015] border-b border-gold/20 text-gold-light text-[11px] sm:text-xs py-2 px-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap tracking-[0.16em] uppercase font-medium">
          {[0, 1, 2, 3].map((idx) => (
            <span key={idx} className="inline-flex items-center gap-2.5">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              {SITE_CONFIG.festiveSeason.banner}
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-obsidian/88 backdrop-blur-xl border-b border-gold/15 py-3 shadow-card"
            : "bg-gradient-to-b from-obsidian/80 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl tracking-wide text-ivory group-hover:text-gold-light transition-colors">
              Owambe <span className="italic gold-text">Studio</span>
            </span>
            <span className="text-[10px] tracking-[0.26em] uppercase text-sand mt-1">
              Blezstiches Fashion House
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm text-ivory/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-gold-light transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-sand hover:text-gold-light px-3 py-2 rounded-full border border-gold/15 hover:border-gold/40 transition-colors"
              title="Studio Admin"
            >
              <Lock className="w-3.5 h-3.5" />
              Admin
            </Link>
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/25 text-ivory hover:border-gold/60 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-espresso/95 backdrop-blur-2xl border-b border-gold/20 px-6 py-6 shadow-card"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-ivory/90 hover:text-gold-light py-1 border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3 text-xs uppercase tracking-wider text-gold-light"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Admin Studio
                </Link>
                <a
                  href={bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3 text-xs font-semibold uppercase tracking-wider text-obsidian"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Book Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
