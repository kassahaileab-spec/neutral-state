import type { Metadata } from "next";
import { Accordion } from "@/components/ui/accordion";
import { FAQ, SIZE_GUIDE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Neutral State — shipping, returns, sizing and materials.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mb-12 max-w-2xl">
        <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-6 bg-accent" /> FAQ
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold uppercase tracking-tight sm:text-5xl">
          Frequently asked questions
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <Accordion
          items={FAQ.map((item) => ({ title: item.q, content: item.a }))}
          defaultOpen={0}
        />

        <div className="h-fit border border-border bg-card p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Size guide
          </h2>
          {(["men", "women"] as const).map((section) => (
            <div key={section} className="mb-6 last:mb-0">
              <h3 className="mb-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent">
                {section === "men" ? "Men" : "Women"}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr>
                      {SIZE_GUIDE[section][0].map((cell, i) => (
                        <th key={i} className="border border-border bg-white/[0.03] px-2 py-1.5 text-left font-display uppercase tracking-wider text-muted">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE[section].slice(1).map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className="border border-border px-2 py-1.5 text-muted">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}