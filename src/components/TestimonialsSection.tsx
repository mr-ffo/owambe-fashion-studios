"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-config";

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="py-24 sm:py-28 bg-espresso/50 border-t border-gold/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory">
            Loved by <span className="italic gold-text">Every Client</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative rounded-[28px] bg-surface border border-gold/20 p-8 sm:p-10 shadow-card flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-gold/30" />
                </div>
                <p className="text-ivory/90 text-base leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <footer className="flex items-center gap-4 pt-5 border-t border-gold/12">
                <div className="w-12 h-12 rounded-full bg-gold-gradient text-obsidian font-display font-bold text-base flex items-center justify-center shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-display text-lg text-ivory">{t.name}</p>
                  <p className="text-xs text-sand">
                    {t.role} · <span className="text-gold-light">{t.occasion}</span>
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
