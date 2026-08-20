import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Mail, MapPin, Clock, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Neutral State — support, wholesale and press.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-ns py-16 lg:py-24">
      <div className="mb-12 max-w-2xl">
        <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-6 bg-accent" /> Contact
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold uppercase tracking-tight sm:text-5xl">
          We reply within 24 hours
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Questions about sizing, shipping or a specific piece? The team in Zurich is here to help.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <ContactForm />

        <div className="flex flex-col gap-4">
          {[
            { icon: <Mail size={17} />, title: "Email", lines: ["support@neutralstate.example.com", "hello@neutralstate.example.com"] },
            { icon: <Phone size={17} />, title: "Phone", lines: ["+41 44 000 00 00", "Mon–Fri, 09:00–17:00 CET"] },
            { icon: <MapPin size={17} />, title: "Atelier", lines: ["Limmatstrasse 21", "8005 Zürich, Switzerland"] },
            { icon: <Clock size={17} />, title: "Wholesale & press", lines: ["press@neutralstate.example.com", "Replies within 3 business days"] },
          ].map((item) => (
            <div key={item.title} className="border border-border bg-card p-5">
              <div className="mb-2 flex items-center gap-2 text-accent">{item.icon}</div>
              <p className="mb-1 font-display text-sm font-semibold uppercase tracking-wide">{item.title}</p>
              {item.lines.map((line) => (
                <p key={line} className="text-sm text-muted">{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}