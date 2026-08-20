"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function Accordion({
  items,
  defaultOpen,
  type = "single",
}: {
  items: { title: string; content: React.ReactNode }[];
  defaultOpen?: number | number[];
  type?: "single" | "multiple";
}) {
  const [open, setOpen] = useState<number[]>(
    Array.isArray(defaultOpen) ? defaultOpen : defaultOpen !== undefined ? [defaultOpen] : []
  );

  const toggle = (index: number) =>
    setOpen((current) => {
      if (type === "single") return current.includes(index) ? [] : [index];
      return current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
    });

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        return (
          <div key={item.title}>
            <button
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
            >
              <span className="font-display text-sm font-medium tracking-wide">{item.title}</span>
              <ChevronDown
                size={16}
                className={cn("shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-180")}
              />
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-5 text-sm leading-relaxed text-muted">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}