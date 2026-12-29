"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    "Hello Owambe Fashion Studio, I visited your website and would like to make an inquiry."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Owambe Fashion Studio on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-[0_14px_35px_rgba(212,175,114,0.45)] hover:scale-105 transition-transform"
    >
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
