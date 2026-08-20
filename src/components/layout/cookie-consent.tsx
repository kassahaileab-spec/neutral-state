"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useUiStore } from "@/stores/ui";

export function CookieConsent() {
  const accepted = useUiStore((s) => s.cookieConsent);
  const setAccepted = useUiStore((s) => s.setCookieConsent);

  return (
    <AnimatePresence>
      {!accepted && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-[75] border-t border-border bg-[#0a0a0c]/95 p-5 backdrop-blur-xl lg:bottom-4 lg:left-auto lg:right-4 lg:w-96 lg:border"
          role="dialog"
          aria-label="Cookie consent"
        >
          <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-[0.2em]">
            Cookie consent
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-muted">
            We use cookies to enhance your experience, analyse traffic and personalise content. Read
            our{" "}
            <Link href="/cookies" className="text-accent underline underline-offset-2">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAccepted(true)}
              className="flex-1 bg-white px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => setAccepted(true)}
              className="flex-1 border border-border px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
            >
              Essential only
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}