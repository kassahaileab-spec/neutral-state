import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { InstagramIcon, YoutubeIcon, XIcon, TiktokIcon } from "@/components/ui/social-icons";
import { SITE } from "@/lib/constants";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "Men", href: "/shop/men" },
      { label: "Women", href: "/shop/women" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Limited Drops", href: "/collection/drops" },
      { label: "New Arrivals", href: "/collection/new" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Store Locator", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", href: "/shipping-returns" },
      { label: "Returns & Exchanges", href: "/shipping-returns" },
      { label: "Size Guide", href: "/faq" },
      { label: "Track Order", href: "/order/NS-10482" },
      { label: "Care Instructions", href: "/journal/materials-the-alpine-material-bible" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Imprint", href: "/about" },
    ],
  },
];

const PAYMENTS = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay", "PayPal", "Klarna"];

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#070708]">
      <div className="container-ns py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex flex-col gap-6">
            <Logo size="lg" />
            <p className="max-w-xs text-sm leading-relaxed text-muted">{SITE.tagline}</p>
            <div className="flex items-center gap-2">
              {[
                { label: "Instagram", href: SITE.social.instagram, icon: <InstagramIcon size={16} /> },
                { label: "Twitter / X", href: SITE.social.tiktok, icon: <XIcon size={16} /> },
                { label: "YouTube", href: SITE.social.youtube, icon: <YoutubeIcon size={16} /> },
                { label: "TikTok", href: SITE.social.tiktok, icon: <TiktokIcon size={16} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 font-display text-[0.65rem] font-bold uppercase tracking-[0.3em] text-foreground">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-[0.8rem] text-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="mb-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.3em] text-foreground">
              Stay in the neutral state
            </h3>
            <NewsletterForm compact />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PAYMENTS.map((p) => (
              <span
                key={p}
                className="border border-border px-2.5 py-1 font-display text-[0.55rem] font-semibold uppercase tracking-[0.15em] text-muted"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-ns flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Neutral State. Engineered in Switzerland.
          </p>
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground">
            Neutral by design · Zero branding · Swiss precision
          </p>
        </div>
      </div>
    </footer>
  );
}