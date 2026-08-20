import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Money } from "@/components/ui/price";
import { NsImage } from "@/components/ui/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { products } from "@/lib/data";

export function LimitedDrops() {
  const drops = products.filter((p) => p.limited);

  return (
    <section className="container-ns overflow-hidden py-20 lg:py-28">
      <SectionHeading
        eyebrow="Drop 03"
        title="Limited Drops"
        description="Small runs. Premium materials. No restock — ever. When it's gone, it's gone."
      />

      <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto pb-4 lg:gap-6">
        {drops.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            className="group w-64 shrink-0 lg:w-80"
          >
            <div className="relative overflow-hidden">
              <NsImage
                src={product.images[0]}
                ratio="aspect-[3/4]"
                placeholderLabel={product.name}
                className="transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute left-3 top-3">
                <Badge variant="limited">Limited</Badge>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/70 p-4 backdrop-blur-sm">
                <div>
                  <p className="text-sm font-medium text-white">{product.name}</p>
                  <p className="text-xs text-white/60">{product.type}</p>
                </div>
                <Money amount={product.price} className="font-display text-sm text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/collection/drops"
          className="inline-flex border border-border px-7 py-3.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Explore all drops
        </Link>
      </div>
    </section>
  );
}