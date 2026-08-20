import { NewsletterForm } from "@/components/layout/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-accent">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container-ns relative flex flex-col items-center gap-6 py-20 text-center lg:py-28">
        <span className="font-display text-[0.6rem] font-bold uppercase tracking-[0.4em] text-white/70">
          Join the neutral state
        </span>
        <h2 className="max-w-2xl text-balance font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
          First access to drops & CHF 50 off
        </h2>
        <p className="max-w-md text-sm text-white/75">
          Private releases, early access and material notes — delivered with restraint, not spam.
        </p>
        <NewsletterForm className="mx-auto justify-center" />
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-white/60">
          Unsubscribe anytime · No noise · Swiss precision
        </p>
      </div>
    </section>
  );
}