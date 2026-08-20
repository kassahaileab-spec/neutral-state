"use client";

import { Heart, Scale } from "lucide-react";
import { useWishlistStore } from "@/stores/wishlist";
import { useCompareStore } from "@/stores/compare";
import { useUiStore } from "@/stores/ui";
import { cn } from "@/lib/utils";

export function ProductCardActions({ productId }: { productId: string }) {
  const inWishlist = useWishlistStore((s) => s.items.some((i) => i.productId === productId));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const inCompare = useCompareStore((s) => s.items.some((i) => i.productId === productId));
  const toggleCompare = useCompareStore((s) => s.toggle);
  const openQuickView = useUiStore((s) => s.setQuickViewProduct);

  return (
    <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
      <button
        type="button"
        aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggleWishlist(productId)}
        className={cn(
          "grid h-9 w-9 place-items-center border border-border bg-black/50 backdrop-blur-sm transition-all hover:border-accent hover:text-accent",
          inWishlist ? "text-accent" : "text-white"
        )}
      >
        <Heart size={15} className={inWishlist ? "fill-accent" : ""} />
      </button>
      <button
        type="button"
        aria-label="Compare"
        onClick={() => toggleCompare(productId)}
        className={cn(
          "grid h-9 w-9 place-items-center border border-border bg-black/50 backdrop-blur-sm transition-all hover:border-accent hover:text-accent",
          inCompare ? "text-accent" : "text-white"
        )}
      >
        <Scale size={15} />
      </button>
      <button
        type="button"
        aria-label="Quick view"
        onClick={() => openQuickView(productId)}
        className="grid h-9 w-9 place-items-center border border-border bg-black/50 text-white backdrop-blur-sm transition-all hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3M8 11h6M11 8v6" />
        </svg>
      </button>
    </div>
  );
}