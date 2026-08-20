"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/stores/wishlist";
import { getProductById } from "@/lib/data";
import { NsImage } from "@/components/ui/media";
import { Money } from "@/components/ui/price";

export default function AccountWishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const remove = useWishlistStore((s) => s.remove);

  const products = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((entry) => entry.product);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Wishlist</h2>
        <p className="text-sm text-muted">{products.length} saved pieces</p>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <Heart size={26} className="text-muted" />
          <p className="text-sm text-muted">Nothing saved yet.</p>
          <Link href="/shop" className="text-xs text-accent hover:underline">
            Browse the collection
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {products.map(({ item, product }) => (
            <div key={item.productId} className="flex gap-4 border border-border bg-card p-4">
              <Link href={`/product/${product!.slug}`} className="w-16 shrink-0">
                <NsImage src={product!.images[0]} ratio="aspect-[3/4]" placeholderLabel={product!.name} />
              </Link>
              <div className="flex flex-1 flex-col">
                <Link href={`/product/${product!.slug}`} className="text-sm font-medium hover:text-accent">
                  {product!.name}
                </Link>
                <Money amount={product!.price} className="mt-1 font-display text-sm" />
                <div className="mt-auto flex items-center justify-between pt-2">
                  <Link href={`/product/${product!.slug}`} className="text-xs text-accent hover:underline">
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(item.productId)}
                    className="text-xs text-muted-foreground hover:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}