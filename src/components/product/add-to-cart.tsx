"use client";

import { useEffect, useState } from "react";
import { Heart, Scale, Share2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useCompareStore } from "@/stores/compare";
import { useUiStore } from "@/stores/ui";
import { useRecentlyViewedStore } from "@/stores/recentlyViewed";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AddToCart({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const wishlisted = useWishlistStore((s) => s.items.some((i) => i.productId === product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const compared = useCompareStore((s) => s.items.some((i) => i.productId === product.id));
  const toggleCompare = useCompareStore((s) => s.toggle);
  const setSizeGuideOpen = useUiStore((s) => s.setSizeGuideOpen);
  const addRecent = useRecentlyViewedStore((s) => s.add);

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(product.colors[0]?.name ?? null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    addRecent(product.id);
  }, [product.id, addRecent]);

  const selectedColor = product.colors.find((c) => c.name === color) ?? product.colors[0];

  function handleAdd() {
    if (!size) {
      setError("Please select a size before adding to cart.");
      return;
    }
    const stockLeft = product.stock[size] ?? 0;
    if (stockLeft === 0) {
      setError("This size is currently sold out.");
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity,
      category: product.category,
    });
  }

  async function handleShare() {
    try {
      await navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
    }
  }

  return (
    <>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-muted">
            Colour — {selectedColor?.name}
          </p>
        </div>
        <div className="flex gap-2">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-label={`Select ${c.name}`}
              onClick={() => setColor(c.name)}
              className={cn(
                "h-9 w-9 rounded-full border-2 transition-all",
                color === c.name ? "border-accent ring-2 ring-accent/30" : "border-white/20 hover:border-white/50"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-muted">Size</p>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="text-xs text-accent underline-offset-4 hover:underline"
          >
            Size guide
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const stockLeft = product.stock[s] ?? 0;
            return (
              <button
                key={s}
                type="button"
                disabled={stockLeft === 0}
                onClick={() => {
                  setSize(s);
                  setError("");
                }}
                className={cn(
                  "min-w-12 border px-3 py-2.5 text-sm transition-all disabled:cursor-not-allowed disabled:opacity-30",
                  size === s
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted hover:border-foreground"
                )}
              >
                {s}
                {stockLeft > 0 && stockLeft <= 5 && (
                  <span className="ml-1 text-[0.55rem] text-amber-400">· {stockLeft} left</span>
                )}
              </button>
            );
          })}
        </div>
        {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-12 border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-12 text-muted transition-colors hover:text-accent"
          >
            −
          </button>
          <span className="grid w-10 place-items-center font-display text-sm tabular-nums">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-12 text-muted transition-colors hover:text-accent"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex h-12 flex-1 items-center justify-center gap-2 bg-white font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
        >
          <ShoppingBag size={16} /> Add to Cart
        </button>
        <button
          type="button"
          aria-label="Toggle wishlist"
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            "grid h-12 w-12 place-items-center border transition-colors",
            wishlisted ? "border-accent text-accent" : "border-border text-muted hover:border-accent hover:text-accent"
          )}
        >
          <Heart size={17} className={wishlisted ? "fill-accent" : ""} />
        </button>
        <button
          type="button"
          aria-label="Compare"
          onClick={() => toggleCompare(product.id)}
          className={cn(
            "grid h-12 w-12 place-items-center border transition-colors",
            compared ? "border-accent text-accent" : "border-border text-muted hover:border-accent hover:text-accent"
          )}
        >
          <Scale size={17} />
        </button>
        <button
          type="button"
          aria-label="Share product"
          onClick={handleShare}
          className="grid h-12 w-12 place-items-center border border-border text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <Share2 size={17} />
        </button>
      </div>
    </>
  );
}