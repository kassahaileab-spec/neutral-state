"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCompareStore } from "@/stores/compare";
import { getProductById } from "@/lib/data";
import { NsImage } from "@/components/ui/media";

export function CompareBar() {
  const items = useCompareStore((s) => s.items);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="fixed bottom-16 left-1/2 z-[70] -translate-x-1/2 lg:bottom-6"
        >
          <div className="flex items-center gap-4 border border-border bg-[#0b0b0d] px-4 py-3 shadow-2xl shadow-black/60">
            <div className="flex -space-x-2">
              {items.map((item) => {
                const product = getProductById(item.productId);
                return (
                  <div key={item.productId} className="relative h-11 w-9 overflow-hidden border border-background">
                    <NsImage src={product?.images[0]} ratio="h-full w-full" placeholderLabel={product?.name} />
                    <button
                      type="button"
                      aria-label={`Remove ${product?.name} from compare`}
                      onClick={() => remove(item.productId)}
                      className="absolute right-0 top-0 grid h-4 w-4 place-items-center bg-black/70 text-white hover:bg-red-500"
                    >
                      <X size={9} />
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="hidden font-display text-[0.65rem] uppercase tracking-[0.2em] text-muted sm:block">
              {items.length}/4 selected
            </p>
            <Link
              href="/compare"
              className="bg-white px-4 py-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
            >
              Compare
            </Link>
            <button
              type="button"
              onClick={clear}
              aria-label="Clear compare list"
              className="grid h-8 w-8 place-items-center text-muted hover:text-foreground"
            >
              <X size={15} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}