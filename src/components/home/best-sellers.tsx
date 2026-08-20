import Link from "next/link";
import { ProductCard } from "@/components/ui/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data";

export function BestSellers() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <section className="border-y border-border bg-[#08080a] py-20 lg:py-28">
      <div className="container-ns">
        <div className="mb-10 flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Most Worn"
            title="Best Sellers"
            description="The pieces our community reaches for most. Proven silhouettes, technical fabrics and zero compromise."
          />
          <Link
            href="/collection/bestsellers"
            className="hidden shrink-0 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent hover:underline underline-offset-4 sm:block"
          >
            Shop best sellers →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}