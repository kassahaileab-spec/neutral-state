"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function NewsletterForm({ className, compact }: { className?: string; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("flex items-center gap-2 text-sm text-emerald-400", className)}>
        <CheckCircle2 size={16} />
        Welcome to the neutral state. Check your inbox.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("flex w-full max-w-md", className)}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        aria-label="Email address"
        className={cn(
          "w-full border border-border bg-black/40 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none",
          compact ? "h-11" : "h-12"
        )}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className={cn(
          "shrink-0 bg-white font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white disabled:opacity-60",
          compact ? "px-4" : "px-6"
        )}
      >
        {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : "Join"}
      </button>
    </form>
  );
}