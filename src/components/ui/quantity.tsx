"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "default",
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "default";
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center border border-border bg-background",
        size === "sm" ? "h-9" : "h-12"
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        className={cn(
          "grid place-items-center text-muted transition-colors hover:text-accent disabled:opacity-40",
          size === "sm" ? "w-9" : "w-12"
        )}
        disabled={value <= min}
      >
        <Minus size={size === "sm" ? 13 : 15} />
      </button>
      <span
        className={cn(
          "text-center font-display text-sm tabular-nums",
          size === "sm" ? "w-8" : "w-10"
        )}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn(
          "grid place-items-center text-muted transition-colors hover:text-accent disabled:opacity-40",
          size === "sm" ? "w-9" : "w-12"
        )}
        disabled={value >= max}
      >
        <Plus size={size === "sm" ? 13 : 15} />
      </button>
    </div>
  );
}