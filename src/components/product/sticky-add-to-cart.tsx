"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import { Money } from "@/components/ui/price";
import type { Product } from "@/lib/types";

export function StickyAddToCart({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-xl lg:hidden"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-semibold">{product.name}</p>
            <Money amount={product.price} className="text-xs text-muted" />
          </div>
          <button
            type="button"
            onClick={() =>
              addItem({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: product.images[0],
                price: product.price,
                size: product.sizes[0] ?? "One Size",
                color: product.colors[0]?.name ?? "Black",
                colorHex: product.colors[0]?.hex ?? "#0b0b0c",
                quantity: 1,
                category: product.category,
              })
            }
            className="flex h-11 items-center gap-2 bg-accent px-5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white"
          >
            <ShoppingBag size={15} /> Add to Cart
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}