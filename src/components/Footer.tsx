"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight, Lock } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-espresso border-t border-gold/15 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-gold/12">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-3xl text-ivory">
                Owambe <span className="italic gold-text">Fashion Studio</span>
              </h2>
              <p className="text-sm text-sand mt-3 max-w-md leading-relaxed">
                Crafting Blezstiches bridal couture, festive evening gowns, Aso Ebi,
                executive office wear, and ready-to-wear outfits tailored to perfection.
              </p>
            </div>

            <div className="space-y-3 text-sm text-ivory/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span>{SITE_CONFIG.address.full}</span>
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 hover:text-gold-light transition-colors"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello Owambe Fashion Studio, I would like to book a tailoring consultation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-sand">
              <li>
                <a href="#lookbook" className="hover:text-gold-light transition-colors">
                  Lookbook
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-light transition-colors">
                  Tailoring Services
                </a>
              </li>
              <li>
                <a
                  href="#style-finder"
                  className="hover:text-gold-light transition-colors"
                >
                  Style Finder Quiz
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-gold-light transition-colors">
                  Fit Process
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-gold-light transition-colors">
                  Client Reviews
                </a>
              </li>
            </ul>

            <h3 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold pt-4">
              Social
            </h3>
            <div className="flex flex-col gap-2 text-sm text-sand">
              <a
                href={SITE_CONFIG.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-gold-light transition-colors"
              >
                TikTok <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-gold-light transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-gold-light transition-colors"
              >
                Facebook <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl overflow-hidden border border-gold/20 bg-obsidian h-72 lg:h-full min-h-[260px] shadow-card">
              <iframe
                src={SITE_CONFIG.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.95) contrast(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location of Owambe Fashion Studio in Ota, Ogun State"
              />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand/70">
          <div className="flex items-center gap-3">
            <p>
              &copy; {year} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <Link
              href="/admin"
              aria-label="Studio Sign In"
              title="Studio Sign In"
              className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-gold/15 text-sand/45 hover:text-gold-light hover:border-gold/40 transition-colors"
            >
              <Lock className="w-3 h-3" />
            </Link>
          </div>
          <p>Crafted in Ota, Ogun State · Local &amp; Worldwide Shipping</p>
        </div>
      </div>
    </footer>
  );
}
