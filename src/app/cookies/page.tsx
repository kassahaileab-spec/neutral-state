import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Neutral State uses cookies and similar technologies.",
};

const COOKIE_TYPES = [
  {
    name: "Essential",
    description: "Required for the store to function — shopping cart, login and security. Always active.",
    examples: "ns-cart, ns-ui, Supabase auth cookies",
  },
  {
    name: "Analytics",
    description: "Help us understand how the store is used so we can improve performance and content.",
    examples: "_ga, _gid (Google Analytics)",
  },
  {
    name: "Marketing",
    description: "Used to measure the effectiveness of our campaigns and deliver relevant content.",
    examples: "Meta pixel, TikTok pixel",
  },
];

export default function CookiesPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold uppercase tracking-tight">Cookie Policy</h1>
        <p className="mt-3 text-sm text-muted">Last updated: August 2026</p>

        <div className="mt-10 flex flex-col gap-6">
          <p className="text-sm leading-relaxed text-muted">
            Neutral State uses cookies and similar technologies to keep the store secure, remember
            your preferences and understand how the site performs. This policy explains what we use
            and how you can control them.
          </p>

          <div className="flex flex-col gap-4">
            {COOKIE_TYPES.map((cookie) => (
              <div key={cookie.name} className="border border-border bg-card p-5">
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-wide">{cookie.name}</h2>
                  <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                    {cookie.name === "Essential" ? "Always active" : "Optional"}
                  </span>
                </div>
                <p className="text-sm text-muted">{cookie.description}</p>
                <p className="mt-2 text-xs text-muted-foreground">Examples: {cookie.examples}</p>
              </div>
            ))}
          </div>

          <p className="text-sm leading-relaxed text-muted">
            You can control cookies in your browser settings at any time. Blocking essential cookies
            may prevent the store from functioning correctly. For questions, contact{" "}
            {SITE.supportEmail}.
          </p>
        </div>
      </div>
    </div>
  );
}