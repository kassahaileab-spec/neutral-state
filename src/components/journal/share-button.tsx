"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="flex items-center gap-2 text-xs text-muted transition-colors hover:text-accent"
    >
      {copied ? <Check size={13} className="text-emerald-400" /> : <Share2 size={13} />}
      {copied ? "Link copied" : "Share"}
    </button>
  );
}