"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/stores/wishlist";
import { useCartStore } from "@/stores/cart";
import { getProductById } from "@/lib/data";
import { NsImage } from "@/components/ui/media";
import { Money } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const remove = useWishlistStore((s) => s.remove);
  const clear = useWishlistStore((s) => s.clear);
  const addItem = useCartStore((s) => s.addItem);

  const products = items
    .map((item) => ({ item, product: getProductById(item.productId) }))
    .filter((entry) => entry.product);

  return (
    <div className="container-ns py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold uppercase tracking-tight">Wishlist</h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} {products.length === 1 ? "item" : "items"} saved
          </p>
        </div>
        {products.length > 0 && (
          <button
            type="button"
            onClick={clear}
            className="text-xs text-muted-foreground underline-offset-4 hover:text-red-400 hover:underline"
          >
            Clear wishlist
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="flex flex-col items-center gap-5 py-24 text-center">
          <div className="grid h-16 w-16 place-items-center border border-border text-muted">
            <Heart size={26} />
          </div>
          <div>
            <p className="mb-1 font-display text-xl font-semibold">Your wishlist is empty</p>
            <p className="text-sm text-muted">
              Save pieces you love and they&apos;ll appear here.
            </p>
          </div>
          <Link
            href="/shop"
            className="bg-white px-8 py-3.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(({ item, product }) => (
            <article key={item.productId} className="group border border-border bg-card p-4">
              <Link href={`/product/${product!.slug}`}>
                <NsImage
                  src={product!.images[0]}
                  ratio="aspect-[3/4]"
                  placeholderLabel={product!.name}
                  className="transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="mt-4">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/product/${product!.slug}`}
                    className="text-sm font-medium hover:text-accent"
                  >
                    {product!.name}
                  </Link>
                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => remove(item.productId)}
                    className="text-muted-foreground transition-colors hover:text-red-400"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <Money amount={product!.price} className="font-display text-sm" />
                  <Rating value={product!.rating} size={11} />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      productId: product!.id,
                      slug: product!.slug,
                      name: product!.name,
                      image: product!.images[0],
                      price: product!.price,
                      size: product!.sizes[0] ?? "One Size",
                      color: product!.colors[0]?.name ?? "Black",
                      colorHex: product!.colors[0]?.hex ?? "#0b0b0c",
                      quantity: 1,
                      category: product!.category,
                    })
                  }
                  className="mt-3 flex w-full items-center justify-center gap-2 border border-border py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <ShoppingBag size={13} /> Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}