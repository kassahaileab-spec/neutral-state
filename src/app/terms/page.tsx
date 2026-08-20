import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions that govern the use of the Neutral State store.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing or purchasing from neutralstate.store you agree to be bound by these terms. If you do not agree, please do not use the store.",
  },
  {
    title: "2. Orders & pricing",
    body: "All prices are listed in Swiss Francs (CHF) and displayed in your selected currency for reference. Orders are confirmed by email once payment is approved. We reserve the right to cancel orders in cases of pricing error, suspected fraud or stock unavailability.",
  },
  {
    title: "3. Intellectual property",
    body: "The Neutral State name, logo and all original designs are the intellectual property of Neutral State. You may not reproduce, copy or exploit any part of the store or its content without written permission.",
  },
  {
    title: "4. Product information",
    body: "We take care to describe products accurately, including materials and measurements. Colours may vary slightly between devices due to screen calibration. Sizing guidance is provided as a recommendation only.",
  },
  {
    title: "5. Limited drops",
    body: "Limited drops are produced in small runs and are not restocked. All sales of limited drops are final except for exchange where a sizing fault exists.",
  },
  {
    title: "6. Limitation of liability",
    body: "To the maximum extent permitted by law, Neutral State is not liable for indirect, incidental or consequential damages arising from the use of the store or its products.",
  },
  {
    title: "7. Governing law",
    body: "These terms are governed by the laws of Switzerland. Any disputes shall be subject to the exclusive jurisdiction of the courts of Zurich.",
  },
];

export default function TermsPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold uppercase tracking-tight">Terms of Service</h1>
        <p className="mt-3 text-sm text-muted">Last updated: August 2026</p>

        <div className="mt-10 flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 font-display text-base font-semibold uppercase tracking-wide">{section.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}