"use client";

import Link from "next/link";
import { Parallax } from "@/components/animations/scroll";
import { Reveal } from "@/components/animations/scroll";
import { PlaceholderBlock } from "@/components/ui/media";

export function Editorial() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-[#070708]">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[70vh]">
          <Parallax speed={0.2} className="h-[115%]">
            <PlaceholderBlock
              label="Editorial · Alpine Campaign"
              ratio="h-full"
              className="h-full"
            />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#070708] lg:bg-gradient-to-r" />
        </div>

        <div className="container-ns flex flex-col justify-center py-20 lg:py-32">
          <Reveal>
            <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
              <span className="h-px w-6 bg-accent" />
              Editorial · Drop 03
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold uppercase tracking-tight sm:text-4xl lg:text-5xl">
              The Alpine Layer System
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              Three layers. Designed to be worn in any combination, in any weather, for years.
              Tested above 2,000 metres and rebuilt for the city. This is neutral luxury, engineered.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/collection/drops"
                className="bg-white px-7 py-3.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
              >
                Shop the drop
              </Link>
              <Link
                href="/journal/field-notes-from-the-alps"
                className="border border-white/30 px-7 py-3.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:border-accent hover:text-accent"
              >
                Read field notes
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["01", "3-layer system"],
                ["02", "2,000m tested"],
                ["03", "0 restocks"],
              ].map(([num, label]) => (
                <div key={num}>
                  <dt className="font-display text-2xl font-semibold text-accent">{num}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.15em] text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}