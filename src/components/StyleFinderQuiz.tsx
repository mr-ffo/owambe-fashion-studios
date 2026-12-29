"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Check, RotateCcw } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

const OCCASIONS = [
  "Festive / New Year 2027 Gala",
  "Wedding / Bridal Gown",
  "Aso Ebi / Party Outfit",
  "Office / Executive Wear",
  "Casual / Ready-to-Wear",
];

const FIT_METHODS = [
  "In-Studio Fitting (Ota, Ogun State)",
  "Guided Video Measurement Call",
  "I Will Send My Measurements",
];

const DELIVERY_OPTIONS = [
  "Studio Pickup (Ota / Lagos)",
  "Nationwide Delivery (Nigeria)",
  "Worldwide Shipping (UK, US, Canada)",
];

export function StyleFinderQuiz() {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [fitMethod, setFitMethod] = useState(FIT_METHODS[0]);
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0]);
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");

  const message = [
    "Hello Owambe Fashion Studio! I used your Style Finder to start an order:",
    `• Occasion: ${occasion}`,
    `• Fitting: ${fitMethod}`,
    `• Delivery: ${delivery}`,
    eventDate ? `• Event / Needed Date: ${eventDate}` : "",
    notes.trim() ? `• Notes / Style Idea: ${notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = buildWhatsAppUrl(message);

  function resetAll() {
    setOccasion(OCCASIONS[0]);
    setFitMethod(FIT_METHODS[0]);
    setDelivery(DELIVERY_OPTIONS[0]);
    setEventDate("");
    setNotes("");
  }

  return (
    <section
      id="style-finder"
      className="relative py-24 sm:py-28 overflow-hidden bg-espresso/50 border-y border-gold/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full bg-gold/8 blur-[120px]"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-gold-light mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            60-Second Custom Quote
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory">
            Plan Your <span className="italic gold-text">Perfect Fit</span>
          </h2>
          <p className="text-sand mt-3 text-sm sm:text-base">
            No confusing checkout forms. Select your occasion, fitting preference, and
            delivery option—then send straight to our tailor on WhatsApp.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-[32px] p-6 sm:p-10 shadow-card space-y-8"
        >
          {/* Step 1: Occasion */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
              01. What are you dressing for?
            </p>
            <div className="flex flex-wrap gap-2.5">
              {OCCASIONS.map((item) => {
                const active = occasion === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-sm transition border ${
                      active
                        ? "bg-gold-gradient text-obsidian font-semibold border-transparent shadow-gold"
                        : "bg-surface/70 text-ivory/85 border-gold/20 hover:border-gold/50"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 & 3 Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
                02. How should we measure you?
              </p>
              <div className="flex flex-col gap-2.5">
                {FIT_METHODS.map((item) => {
                  const active = fitMethod === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFitMethod(item)}
                      className={`text-left rounded-2xl px-4 py-3 text-sm transition border flex items-center justify-between ${
                        active
                          ? "bg-gold/15 border-gold text-ivory font-medium"
                          : "bg-surface/60 border-gold/15 text-sand hover:border-gold/40 hover:text-ivory"
                      }`}
                    >
                      <span>{item}</span>
                      {active && <Check className="w-4 h-4 text-gold-light shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
                03. Where should we deliver?
              </p>
              <div className="flex flex-col gap-2.5">
                {DELIVERY_OPTIONS.map((item) => {
                  const active = delivery === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setDelivery(item)}
                      className={`text-left rounded-2xl px-4 py-3 text-sm transition border flex items-center justify-between ${
                        active
                          ? "bg-gold/15 border-gold text-ivory font-medium"
                          : "bg-surface/60 border-gold/15 text-sand hover:border-gold/40 hover:text-ivory"
                      }`}
                    >
                      <span>{item}</span>
                      {active && <Check className="w-4 h-4 text-gold-light shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Optional Details */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="event-date"
                className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
              >
                Event / Needed Date (Optional)
              </label>
              <input
                id="event-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-2xl bg-obsidian/70 border border-gold/20 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label
                htmlFor="style-notes"
                className="block text-xs uppercase tracking-[0.16em] text-sand mb-2"
              >
                Color, Fabric or Style Note (Optional)
              </label>
              <input
                id="style-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Emerald satin corset, ankle length..."
                className="w-full rounded-2xl bg-obsidian/70 border border-gold/20 px-4 py-3 text-sm text-ivory placeholder:text-sand/50 focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gold/15">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-sand hover:text-gold-light transition self-start"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Choices
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-obsidian shadow-gold hover:brightness-110 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Send Request on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
