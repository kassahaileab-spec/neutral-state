"use client";

import { motion } from "framer-motion";
import { Logo } from "@/components/ui/logo";

/**
 * Fullscreen branded loading animation. Rendered while the app's initial
 * route and images are hydrating.
 */
export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[99] grid place-items-center bg-background"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Logo size="lg" />
        </motion.div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-accent"
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
            />
          ))}
        </div>
        <p className="font-display text-[0.6rem] font-medium uppercase tracking-[0.45em] text-muted">
          Engineering precision
        </p>
      </div>
    </motion.div>
  );
}