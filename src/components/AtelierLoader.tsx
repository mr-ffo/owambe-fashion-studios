"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Scissors } from "lucide-react";

const SESSION_FLAG = "owambe_intro_seen";

export function AtelierLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.sessionStorage.getItem(SESSION_FLAG) === "1") return;

    setVisible(true);
    window.sessionStorage.setItem(SESSION_FLAG, "1");
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center p-6 bg-festive-radial"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-5"
          >
            {/* Animated golden scissors / thread ring */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <motion.svg
                viewBox="0 0 80 80"
                className="w-20 h-20 absolute inset-0"
              >
                <motion.circle
                  cx="40"
                  cy="40"
                  r="35"
                  fill="none"
                  stroke="rgba(212,175,114,0.22)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="35"
                  fill="none"
                  stroke="#D4AF72"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="220"
                  initial={{ strokeDashoffset: 220 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                />
              </motion.svg>
              <motion.div
                animate={{ rotate: [0, -14, 14, 0] }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <Scissors className="w-7 h-7 text-gold-light" />
              </motion.div>
            </div>

            <div className="text-center space-y-1.5">
              <p className="font-display text-2xl sm:text-3xl tracking-wide text-ivory">
                Owambe <span className="italic gold-text">Studio</span>
              </p>
              <p className="text-[11px] uppercase tracking-[0.28em] text-sand">
                Stitching your festive look...
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
