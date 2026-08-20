import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/ui/marquee";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { BestSellers } from "@/components/home/best-sellers";
import { LimitedDrops } from "@/components/home/limited-drops";
import { Editorial } from "@/components/home/editorial";
import { ValueProps } from "@/components/home/value-props";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { NewsletterSection } from "@/components/home/newsletter";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Neutral State — Engineered for the Modern Mind",
  alternates: { canonical: "/" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: SITE.address.line2,
    addressCountry: SITE.address.country,
  },
  sameAs: [SITE.social.instagram, SITE.social.youtube],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE.url}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />

      <Hero />
      <Marquee />
      <FeaturedCollections />
      <BestSellers />
      <LimitedDrops />
      <Editorial />
      <ValueProps />
      <InstagramGallery />
      <NewsletterSection />
    </>
  );
}