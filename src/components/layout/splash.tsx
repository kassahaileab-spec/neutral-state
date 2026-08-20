"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/layout/loading-screen";

/**
 * Shows the branded splash on first paint, then reveals the app.
 * Disabled for users who prefer reduced motion.
 */
export function Splash({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);
    const timer = setTimeout(() => setLoading(false), prefersReduced ? 0 : 1300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <div className={loading && !reduced ? "opacity-0" : "opacity-100 transition-opacity duration-500"}>
        {children}
      </div>
    </>
  );
}