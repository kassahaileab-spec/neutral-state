import type { Metadata } from "next";
import { SHIPPING_RATES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Shipping rates, delivery times and the Neutral State return policy.",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-6 bg-accent" /> Support
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold uppercase tracking-tight">
          Shipping & Returns
        </h1>

        <section className="mt-12">
          <h2 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide">Shipping</h2>
          <p className="mb-6 text-sm leading-relaxed text-muted">
            Orders are dispatched within 24 hours from the Zurich atelier. Orders over CHF 150 ship
            free worldwide. Duties and taxes are calculated at checkout for EU and US orders.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border border-border bg-white/[0.03] p-3 text-left font-display text-[0.65rem] uppercase tracking-widest text-muted">Region</th>
                  <th className="border border-border bg-white/[0.03] p-3 text-left font-display text-[0.65rem] uppercase tracking-widest text-muted">Service</th>
                  <th className="border border-border bg-white/[0.03] p-3 text-left font-display text-[0.65rem] uppercase tracking-widest text-muted">Cost</th>
                  <th className="border border-border bg-white/[0.03] p-3 text-left font-display text-[0.65rem] uppercase tracking-widest text-muted">Delivery</th>
                </tr>
              </thead>
              <tbody>
                {SHIPPING_RATES.map((rate) => (
                  <tr key={rate.id}>
                    <td className="border border-border p-3">{rate.label.split("—")[0].trim()}</td>
                    <td className="border border-border p-3 text-muted">{rate.label.split("—")[1]?.trim()}</td>
                    <td className="border border-border p-3 font-display font-semibold">{rate.price} CHF</td>
                    <td className="border border-border p-3 text-muted">{rate.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide">Returns & Exchanges</h2>
          <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted">
            <p>
              You have <span className="text-foreground">30 days</span> from delivery to return unworn
              items in original packaging for a full refund or exchange.
            </p>
            <p>
              Limited drops are exchange-only due to our no-restock policy. Items must include all
              original tags and packaging. Refunds are issued to the original payment method within 5
              business days of the return arriving at the atelier.
            </p>
            <p>
              To start a return, visit the{" "}
              <a href="/account/returns" className="text-accent underline underline-offset-2">
                returns portal
              </a>{" "}
              or contact support@neutralstate.example.com.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide">Care</h2>
          <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted">
            <p>
              Cold machine wash inside out with similar colours. Do not bleach. Tumble dry low. Cool
              iron. Air drying preserves the technical finish.
            </p>
            <p>
              Merino pieces should be washed on a wool cycle or hand-washed cold, then laid flat to dry.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}