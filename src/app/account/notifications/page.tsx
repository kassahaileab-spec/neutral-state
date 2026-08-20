"use client";

import { useState } from "react";
import { Bell, Mail, MessageSquare, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";

const PREFERENCES = [
  {
    key: "orders",
    icon: <Bell size={16} />,
    title: "Order updates",
    desc: "Shipping, delivery and tracking notifications.",
  },
  {
    key: "drops",
    icon: <Megaphone size={16} />,
    title: "Drop alerts",
    desc: "Early access to limited drops and restocks.",
  },
  {
    key: "newsletter",
    icon: <Mail size={16} />,
    title: "Newsletter",
    desc: "Monthly journal, material notes and stories.",
  },
  {
    key: "reviews",
    icon: <MessageSquare size={16} />,
    title: "Product & reviews",
    desc: "Requests to review recent purchases.",
  },
];

export default function NotificationsPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    orders: true,
    drops: true,
    newsletter: true,
    reviews: false,
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Notifications</h2>
        <p className="text-sm text-muted">Choose what you hear from us — and what you don&apos;t.</p>
      </div>

      <div className="divide-y divide-border border border-border bg-card">
        {PREFERENCES.map((pref) => (
          <label key={pref.key} className="flex cursor-pointer items-center justify-between gap-4 p-5">
            <span className="flex items-start gap-3">
              <span className="mt-0.5 text-accent">{pref.icon}</span>
              <span>
                <span className="block text-sm font-medium">{pref.title}</span>
                <span className="block text-xs text-muted">{pref.desc}</span>
              </span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={enabled[pref.key]}
              onClick={() => setEnabled((e) => ({ ...e, [pref.key]: !e[pref.key] }))}
              className={cn(
                "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
                enabled[pref.key] ? "border-accent bg-accent" : "border-border bg-white/10"
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white transition-all",
                  enabled[pref.key] ? "left-[calc(100%-1.25rem)]" : "left-0.5"
                )}
                style={{ height: 18, width: 18 }}
              />
            </button>
          </label>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        You can opt out of marketing anytime without affecting order updates.
      </p>
    </div>
  );
}