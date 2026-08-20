import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, RefreshCcw, ShieldCheck, MapPin } from "lucide-react";
import { ProductGallery } from "@/components/product/product-gallery";
import { AddToCart } from "@/components/product/add-to-cart";
import { StickyAddToCart } from "@/components/product/sticky-add-to-cart";
import { Reviews } from "@/components/product/reviews";
import { ProductCard } from "@/components/ui/product-card";
import { Accordion } from "@/components/ui/accordion";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Money } from "@/components/ui/price";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProductBySlug, getRelatedProducts, getFrequentlyBoughtTogether } from "@/lib/data";
import { SITE } from "@/lib/constants";
import { discountPercent, getStockStatus } from "@/lib/utils";

export function generateStaticParams() {
  return [
    "engineered-tech-hoodie",
    "engineered-parachute-cargo",
    "alpine-field-shell",
    "neutral-knit-crew",
    "zero-graphic-tee",
    "merino-quarter-zip",
    "glacier-puffer-vest",
    "fluid-wide-leg-trouser",
    "alp-trench-coat",
    "mono-sculpted-jacket",
    "state-cap",
    "utility-crossbody-bag",
    "polar-windbreaker",
    "alpine-base-layer",
    "berlin-scarf",
    "trinity-technical-tee",
    "zurich-leather-tote",
    "storm-parka",
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name}`,
    description: product.description,
    openGraph: {
      type: "website",
      title: `${product.name} · Neutral State`,
      description: product.description,
      url: `${SITE.url}/product/${product.slug}`,
      images: product.images[0] ? [{ url: product.images[0], alt: product.name }] : [],
    },
    alternates: { canonical: `/product/${product.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const together = getFrequentlyBoughtTogether(product);
  const sale = discountPercent(product.price, product.comparePrice);
  const stock = getStockStatus(product.stock);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    brand: { "@type": "Brand", name: "Neutral State" },
    category: product.category,
    image: product.images.map((img) => `${SITE.url}${img}`),
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/product/${product.slug}`,
      priceCurrency: "CHF",
      price: product.price,
      availability: stock.status === "out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="container-ns py-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link href={`/shop/${product.category.toLowerCase()}`} className="hover:text-accent">
            {product.category}
          </Link>
          <span>/</span>
          <Link href={`/shop?type=${product.type}`} className="hover:text-accent">
            {product.type}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery product={product} />

          <div className="flex flex-col gap-7">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
                  {product.type}
                </span>
                {sale > 0 && <Badge variant="accent">-{sale}%</Badge>}
                {product.limited && <Badge variant="limited">Limited</Badge>}
                {product.new && <Badge variant="new">New</Badge>}
              </div>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-tight lg:text-4xl">
                {product.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3">
                  <Money amount={product.price} className="font-display text-2xl" />
                  {product.comparePrice > 0 && (
                    <Money amount={product.comparePrice} className="text-lg" strikethrough />
                  )}
                </div>
                <Rating value={product.rating} count={product.reviewCount} />
              </div>

              <div className="mt-3 flex items-center gap-2">
                {stock.status === "in" && (
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> In stock
                  </span>
                )}
                {stock.status === "low" && (
                  <span className="flex items-center gap-1.5 text-xs text-amber-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Low stock — {stock.total} left
                  </span>
                )}
                {stock.status === "out" && (
                  <span className="flex items-center gap-1.5 text-xs text-red-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> Sold out
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted">{product.description}</p>
            <p className="border-l-2 border-accent/40 bg-accent/5 px-4 py-3 text-xs italic leading-relaxed text-muted">
              {product.story}
            </p>

            <AddToCart product={product} />

            <Accordion
              items={[
                {
                  title: "Materials & Care",
                  content: (
                    <div className="space-y-3">
                      <p>{product.materials}</p>
                      <p>
                        Care: cold machine wash with similar colours, inside out. Do not bleach,
                        tumble dry low, cool iron. Air dry recommended to preserve the technical
                        finish.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Shipping & Delivery",
                  content: (
                    <div className="space-y-2">
                      <p>Switzerland: 1–2 business days (A-Post, CHF 8). Free over CHF 150.</p>
                      <p>European Union: 3–5 business days (CHF 15). United States: 4–6 days (CHF 25). Rest of world: 7–12 days (CHF 35).</p>
                      <p>Duties and taxes calculated at checkout for EU and US orders.</p>
                    </div>
                  ),
                },
                {
                  title: "Returns & Exchanges",
                  content: (
                    <div className="space-y-2">
                      <p>30-day return window for unworn items in original packaging. Full refund or exchange.</p>
                      <p>Limited drops are exchange-only due to no-restock policy.</p>
                    </div>
                  ),
                },
              ]}
              defaultOpen={0}
            />
          </div>
        </div>
      </div>

      {together.length > 0 && (
        <section className="border-y border-border bg-[#08080a] py-16">
          <div className="container-ns">
            <SectionHeading eyebrow="Bundle" title="Frequently Bought Together" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {together.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-ns py-16">
          <div className="mb-8 flex items-end justify-between">
            <SectionHeading eyebrow="Keep Exploring" title="You May Also Like" />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="container-ns pb-16">
        <Reviews product={product} />
      </section>

      <section className="container-ns pb-20">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Truck size={18} />, title: "Fast Shipping", text: "1–2 days in Switzerland" },
            { icon: <RefreshCcw size={18} />, title: "30-Day Returns", text: "Unworn, in original packaging" },
            { icon: <ShieldCheck size={18} />, title: "Secure Checkout", text: "Stripe encrypted payments" },
            { icon: <MapPin size={18} />, title: "Swiss Engineered", text: "Designed in Zurich" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 bg-background p-5">
              <span className="text-accent">{item.icon}</span>
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-wide">{item.title}</p>
                <p className="text-xs text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <StickyAddToCart product={product} />
    </>
  );
}