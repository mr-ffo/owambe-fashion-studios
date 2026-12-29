"use client";

import React from "react";

const PARTICLES = [
  { left: "8%", top: "18%", size: 4, dur: "7.5s", delay: "0s" },
  { left: "16%", top: "64%", size: 3, dur: "8.2s", delay: "1.1s" },
  { left: "24%", top: "30%", size: 5, dur: "9.4s", delay: "0.4s" },
  { left: "34%", top: "78%", size: 3, dur: "6.8s", delay: "2.2s" },
  { left: "44%", top: "14%", size: 4, dur: "8.8s", delay: "0.9s" },
  { left: "56%", top: "46%", size: 3, dur: "7.2s", delay: "1.7s" },
  { left: "66%", top: "22%", size: 5, dur: "10s", delay: "0.3s" },
  { left: "74%", top: "70%", size: 4, dur: "7.8s", delay: "2.6s" },
  { left: "83%", top: "36%", size: 3, dur: "8.4s", delay: "1.3s" },
  { left: "91%", top: "58%", size: 5, dur: "9.1s", delay: "0.7s" },
  { left: "50%", top: "88%", size: 3, dur: "7.0s", delay: "1.9s" },
  { left: "12%", top: "86%", size: 4, dur: "9.5s", delay: "2.8s" },
];

export function FestiveParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="sparkle-dot absolute rounded-full bg-gold-light shadow-[0_0_12px_rgba(212,175,114,0.85)]"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              "--dur": p.dur,
              "--delay": p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
