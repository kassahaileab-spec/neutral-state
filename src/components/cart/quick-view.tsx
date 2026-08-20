"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Eye, ShoppingBag } from "lucide-react";
import { Modal } from "@/components/ui/sheet";
import { NsImage } from "@/components/ui/media";
import { Money } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/stores/ui";
import { useCartStore } from "@/stores/cart";
import { getProductById } from "@/lib/data";
import { cn } from "@/lib/utils";

export function QuickViewModal() {
  const productId = useUiStore((s) => s.quickViewProduct);
  const setQuickView = useUiStore((s) => s.setQuickViewProduct);
  const addItem = useCartStore((s) => s.addItem);
  const product = useMemo(() => (productId ? getProductById(productId) : undefined), [productId]);

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [error, setError] = useState("");

  function addToCart() {
    if (!product) return;
    if (!size) {
      setError("Please select a size.");
      return;
    }
    const selectedColor = product.colors.find((c) => c.name === color) ?? product.colors[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity: 1,
      category: product.category,
    });
    setSize(null);
    setError("");
    setQuickView(null);
  }

  return (
    <Modal open={Boolean(product)} onClose={() => setQuickView(null)} className="max-w-3xl">
      {product && (
        <div className="grid sm:grid-cols-2">
          <div className="relative">
            <NsImage src={product.images[0]} ratio="aspect-[3/4]" placeholderLabel={product.name} />
            <div className="absolute left-3 top-3 flex gap-1.5">
              {product.limited && <Badge variant="limited">Limited</Badge>}
              {product.new && <Badge variant="new">New</Badge>}
            </div>
          </div>
          <div className="flex flex-col gap-4 p-6">
            <div>
              <p className="mb-1 text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
                {product.type}
              </p>
              <h3 className="font-display text-xl font-semibold">{product.name}</h3>
              <div className="mt-2 flex items-center gap-3">
                <Money amount={product.price} className="font-display text-lg" />
                {product.comparePrice > 0 && (
                  <Money amount={product.comparePrice} className="text-sm" strikethrough />
                )}
              </div>
              <Rating value={product.rating} count={product.reviewCount} className="mt-2" />
            </div>

            <p className="line-clamp-3 text-sm leading-relaxed text-muted">{product.description}</p>

            <div>
              <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-muted">
                Colour — {color ?? product.colors[0].name}
              </p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    onClick={() => setColor(c.name)}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 transition-all",
                      (color ?? product.colors[0].name) === c.name
                        ? "border-accent ring-2 ring-accent/30"
                        : "border-white/20 hover:border-white/50"
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-muted">
                  Size
                </p>
                <button
                  type="button"
                  onClick={() => useUiStore.getState().setSizeGuideOpen(true)}
                  className="text-xs text-accent underline-offset-4 hover:underline"
                >
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSize(s);
                      setError("");
                    }}
                    className={cn(
                      "min-w-10 border px-2 py-2 text-sm transition-all",
                      size === s
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-border text-muted hover:border-foreground"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
            </div>

            <div className="mt-auto flex gap-3 pt-2">
              <Button className="flex-1" onClick={addToCart}>
                <ShoppingBag size={15} /> Add to Cart
              </Button>
              <Link href={`/product/${product.slug}`} onClick={() => setQuickView(null)}>
                <Button variant="outline">
                  <Eye size={15} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}