import type { Metadata } from "next";
import { Reveal } from "@/components/animations/scroll";
import { PlaceholderBlock } from "@/components/ui/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Neutral State is a Swiss label engineered in Zurich — zero branding, technical precision and luxury minimalism for the modern mind.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <Reveal>
        <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-6 bg-accent" /> About
        </span>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Silence is the new luxury
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <PlaceholderBlock label="The Zurich Atelier" ratio="aspect-[4/5]" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-6 text-sm leading-relaxed text-muted sm:text-base">
            <p>
              Neutral State was founded in Zurich on a simple idea: in a world of noise, silence is
              the new luxury. Switzerland has built its reputation on exactly this — remaining
              neutral, precise and quietly excellent while the world shouts around it.
            </p>
            <p>
              We design clothes the same way. No screaming logos, no seasonal gimmicks. Every
              garment is a study in proportion, material and restraint. If a seam can be hidden, we
              hide it. If a fabric can do the work of two, we use one.
            </p>
            <p>
              Our team drafts every pattern by hand in a north-lit atelier, cuts it in muslin and
              fits it on a live model before it is ever approved for production. Then each drop is
              field-tested above 2,000 metres in the Alps — where weather, wind and waterproofing
              are not marketing words but working methods.
            </p>
            <p>
              This is our manifesto: make less, make it perfectly, and let the wearer carry the
              statement.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["2019", "Founded in Zurich"],
                ["2,000m", "Testing altitude"],
                ["0", "Logos on garments"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-semibold text-accent">{num}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-4 sm:grid-cols-3">
        {[
          { step: "01", title: "Design", text: "Hand-drafted patterns and technical construction, refined in the Zurich atelier." },
          { step: "02", title: "Engineer", text: "Premium materials — organic cotton, recycled ripstop, traceable merino." },
          { step: "03", title: "Field-test", text: "Every drop tested above 2,000 metres before it reaches a single customer." },
        ].map((item) => (
          <Reveal key={item.step}>
            <div className="border border-border bg-card p-6">
              <p className="font-display text-sm font-semibold text-accent">{item.step}</p>
              <h3 className="mt-2 font-display text-lg font-semibold uppercase tracking-wide">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}