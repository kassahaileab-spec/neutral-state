import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Neutral State collects, uses and protects your personal data.",
  robots: { index: true, follow: true },
};

const SECTIONS = [
  {
    title: "1. Data we collect",
    body: "We collect the personal data you provide when creating an account, placing an order or subscribing to our newsletter — including your name, email, shipping address and payment details. We also collect technical data such as device and browser information to keep the store secure and fast.",
  },
  {
    title: "2. How we use your data",
    body: "Your data is used to process orders, deliver shipments, manage returns, provide customer support and send you updates you have opted into. We never sell your personal data to third parties.",
  },
  {
    title: "3. Payments",
    body: "Payments are processed by Stripe. We never store full card numbers. Stripe's privacy practices apply to payment data and are available at stripe.com/privacy.",
  },
  {
    title: "4. Cookies & analytics",
    body: "We use essential cookies to operate the store, analytics cookies to understand how the store performs, and marketing cookies only with your consent. See our Cookie Policy for details.",
  },
  {
    title: "5. Data retention",
    body: "Order data is retained for the period required by Swiss law and our accounting obligations. Newsletter data is retained until you unsubscribe.",
  },
  {
    title: "6. Your rights",
    body: `Under Swiss and EU law you may request access to, correction of, or deletion of your personal data. Contact ${SITE.supportEmail} to exercise these rights.`,
  },
  {
    title: "7. Contact",
    body: `For any privacy questions, contact ${SITE.supportEmail} or write to ${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.country}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold uppercase tracking-tight">Privacy Policy</h1>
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