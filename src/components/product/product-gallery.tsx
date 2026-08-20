"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, ZoomOut } from "lucide-react";
import { NsImage } from "@/components/ui/media";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const images = product.images.length > 0 ? product.images : [""];

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-4">
      {/* Thumbnails */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-y-auto">
        {images.map((image, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              "relative w-16 shrink-0 overflow-hidden border transition-colors lg:w-20",
              active === i ? "border-accent" : "border-border hover:border-foreground/50"
            )}
          >
            <NsImage src={image} ratio="aspect-[3/4]" placeholderLabel={`${product.name} ${i + 1}`} />
          </button>
        ))}
      </div>

      {/* Main image with zoom */}
      <div className="relative flex-1 overflow-hidden bg-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn("relative", zoom ? "cursor-zoom-out" : "cursor-zoom-in")}
            onClick={() => setZoom((z) => !z)}
            role="button"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
          >
            <NsImage
              src={images[active]}
              ratio="aspect-[3/4] w-full"
              placeholderLabel={product.name}
              className={cn(
                "transition-transform duration-500",
                zoom && "scale-150"
              )}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute right-3 top-3 flex gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            className="grid h-9 w-9 place-items-center border border-border bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            {zoom ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
          </button>
        </div>

        <span className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 font-display text-[0.6rem] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          {active + 1} / {images.length}
        </span>
      </div>
    </div>
  );
}