"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "@/lib/site-config";
import { Tilt3DCard } from "./Tilt3DCard";

export function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-3">
            Crafted Around Your Occasion
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory">
            Blezstiches Tailoring <span className="italic gold-text">Services</span>
          </h2>
          <p className="text-sand mt-4 text-sm sm:text-base leading-relaxed">
            No generic sizing or rushed seams. Whether you are walking down the aisle,
            celebrating the New Year, or dressing for the boardroom, every silhouette is
            tailored to flatter your frame.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <Tilt3DCard maxTilt={8} className="rounded-3xl h-full">
                <a
                  href={buildWhatsAppUrl(service.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between h-full rounded-3xl overflow-hidden bg-surface border border-gold/18 hover:border-gold/45 transition-colors p-6 shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display text-3xl gold-text italic">
                        {service.number}
                      </span>
                      <span className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-gold-light group-hover:bg-gold group-hover:text-obsidian transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.18em] text-bronze mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="font-display text-xl text-ivory mb-3 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-sand leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-gold/12 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gold-light">
                      {service.priceNote}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-ivory/70 group-hover:text-gold-light transition-colors">
                      Inquire
                    </span>
                  </div>
                </a>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
