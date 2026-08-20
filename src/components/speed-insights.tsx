"use client";

import { useEffect } from "react";
import { injectSpeedInsights } from "@vercel/speed-insights";

export function SpeedInsights() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      injectSpeedInsights();
    }
  }, []);
  return null;
}