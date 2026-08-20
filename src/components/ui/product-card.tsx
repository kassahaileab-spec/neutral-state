import Link from "next/link";
import type { Product } from "@/lib/types";
import { discountPercent } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Money } from "@/components/ui/price";
import { NsImage } from "@/components/ui/media";
import { ProductCardActions } from "@/components/ui/product-card-actions";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const sale = discountPercent(product.price, product.comparePrice);
  const soldOut = Object.values(product.stock).every((n) => n === 0);

  return (
    <article className={`group relative flex flex-col ${className ?? ""}`}>
      <div className="relative overflow-hidden bg-card">
        <Link href={`/product/${product.slug}`} aria-label={product.name} tabIndex={-1}>
          <NsImage
            src={product.images[0]}
            ratio="aspect-[3/4]"
            placeholderLabel={product.name}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-3">
          {sale > 0 && <Badge variant="accent">-{sale}%</Badge>}
          {product.new && !sale && <Badge variant="new">New</Badge>}
          {product.limited && <Badge variant="limited">Limited</Badge>}
          {soldOut && <Badge variant="soldout">Sold out</Badge>}
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20 lg:flex">
          <span className="translate-y-3 border border-white/40 bg-black/60 px-5 py-2.5 font-display text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Product
          </span>
        </div>

        <ProductCardActions productId={product.id} />
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/product/${product.slug}`} className="line-clamp-2 text-sm font-medium text-foreground transition-colors hover:text-accent">
            {product.name}
          </Link>
          <span className="shrink-0 font-display text-sm text-foreground">
            <Money amount={product.price} />
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {product.type}
          </span>
          <Rating value={product.rating} size={12} />
        </div>
        <div className="flex items-center gap-1.5 pt-1">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3 w-3 rounded-full border border-white/20"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}