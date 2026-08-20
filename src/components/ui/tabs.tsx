"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  defaultValue,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  defaultValue?: string;
  onChange?: (id: string) => void;
}) {
  const [active, setActive] = useState(defaultValue ?? tabs[0]?.id);

  return (
    <div
      role="tablist"
      className="flex gap-1 overflow-x-auto no-scrollbar border-b border-border"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => {
            setActive(tab.id);
            onChange?.(tab.id);
          }}
          className={cn(
            "relative shrink-0 px-4 py-3 font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors",
            active === tab.id ? "text-foreground" : "text-muted hover:text-foreground"
          )}
        >
          {tab.label}
          {active === tab.id && (
            <span className="absolute inset-x-2 bottom-0 h-0.5 bg-accent" />
          )}
        </button>
      ))}
    </div>
  );
}