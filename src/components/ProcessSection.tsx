"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/site-config";
import { Tilt3DCard } from "./Tilt3DCard";

export function ProcessSection() {
  return (
    <section id="process" className="py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Atelier Image */}
          <div className="lg:col-span-5">
            <Tilt3DCard maxTilt={7} className="rounded-[28px]">
              <div className="relative aspect-[3/4] rounded-[28px] overflow-hidden border border-gold/25 shadow-card bg-surface">
                <Image
                  src="/images/atelier-craftsmanship.jpg"
                  alt="Blezstiches tailoring atelier tools and pearl-beaded French lace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 glass-panel rounded-2xl p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-gold-light" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ivory">
                      First-Time Fit Guarantee
                    </p>
                    <p className="text-[11px] text-sand">
                      Complimentary final adjustments included before pickup.
                    </p>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Story + 4-Step Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-3">
                The Owambe Craft
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight">
                How We Bring Your <span className="italic gold-text">Vision to Life</span>
              </h2>
              <p className="text-sand mt-4 text-sm sm:text-base leading-relaxed">
                At Owambe Fashion Studio, clothing is never just fabric—it is confidence,
                celebration, and identity. Whether you walk into our Ota atelier or order
                from London, Toronto, or Houston, every stitch is measured to fit you
                like it was sculpted for your body.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl bg-surface border border-gold/15 p-5 hover:border-gold/40 transition-colors"
                >
                  <span className="font-display text-2xl italic gold-text">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg text-ivory mt-2 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-sand leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
