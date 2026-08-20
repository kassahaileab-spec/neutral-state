"use client";

import { useEffect } from "react";
import { Modal } from "@/components/ui/sheet";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { useUiStore } from "@/stores/ui";

export function NewsletterPopup() {
  const open = useUiStore((s) => s.newsletterOpen);
  const setOpen = useUiStore((s) => s.setNewsletterOpen);

  useEffect(() => {
    const timer = setTimeout(() => {
      const seen = localStorage.getItem("ns-newsletter-seen");
      if (!seen) {
        setOpen(true);
        localStorage.setItem("ns-newsletter-seen", "1");
      }
    }, 9000);
    return () => clearTimeout(timer);
  }, [setOpen]);

  return (
    <Modal open={open} onClose={() => setOpen(false)} className="max-w-md">
      <div className="flex flex-col items-center gap-5 p-8 text-center">
        <span className="grid h-12 w-12 place-items-center border border-accent/40 bg-accent/10 text-accent">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M4 7l8 6 8-6M4 7v10h16V7" />
          </svg>
        </span>
        <div>
          <h3 className="mb-2 font-display text-xl font-semibold uppercase tracking-wide">
            Enter the neutral state
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            Early access to limited drops, private releases and CHF 50 off your first order.
          </p>
        </div>
        <NewsletterForm className="mx-auto justify-center" />
        <p className="text-[0.65rem] text-muted-foreground">
          By subscribing you agree to our privacy policy. Unsubscribe anytime.
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          No thanks, I&apos;ll browse
        </button>
      </div>
    </Modal>
  );
}