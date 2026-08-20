"use client";

import Link from "next/link";
import { Scale, ShoppingBag, X } from "lucide-react";
import { useCompareStore } from "@/stores/compare";
import { useCartStore } from "@/stores/cart";
import { getProductById } from "@/lib/data";
import { NsImage } from "@/components/ui/media";
import { Money } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import type { Product } from "@/lib/types";

const ROWS: { key: keyof Product | "price"; label: string }[] = [
  { key: "price", label: "Price" },
  { key: "category", label: "Category" },
  { key: "type", label: "Type" },
  { key: "rating", label: "Rating" },
  { key: "description", label: "Description" },
  { key: "materials", label: "Materials" },
];

export default function ComparePage() {
  const items = useCompareStore((s) => s.items);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);
  const addItem = useCartStore((s) => s.addItem);

  const products = items
    .map((item) => getProductById(item.productId))
    .filter((p): p is Product => Boolean(p));

  if (products.length === 0) {
    return (
      <div className="container-ns flex flex-col items-center gap-5 py-28 text-center">
        <div className="grid h-16 w-16 place-items-center border border-border text-muted">
          <Scale size={26} />
        </div>
        <div>
          <p className="mb-1 font-display text-xl font-semibold">Nothing to compare</p>
          <p className="text-sm text-muted">
            Add up to 4 products to compare them side by side.
          </p>
        </div>
        <Link
          href="/shop"
          className="bg-white px-8 py-3.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
        >
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="container-ns py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold uppercase tracking-tight">Compare</h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} of 4 products selected
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="text-xs text-muted-foreground underline-offset-4 hover:text-red-400 hover:underline"
        >
          Clear all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr>
              <th className="w-32 border border-border bg-white/[0.02] p-3 text-left align-top" />
              {products.map((product) => (
                <th key={product.id} className="border border-border p-3 align-top">
                  <div className="relative">
                    <NsImage
                      src={product.images[0]}
                      ratio="aspect-[3/4]"
                      placeholderLabel={product.name}
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => remove(product.id)}
                      className="absolute right-2 top-2 grid h-6 w-6 place-items-center bg-black/70 text-white hover:bg-red-500"
                    >
                      <X size={12} />
                    </button>
                    <div className="mt-3">
                      <Link href={`/product/${product.slug}`} className="text-sm font-medium hover:text-accent">
                        {product.name}
                      </Link>
                      <div className="mt-1 flex items-center gap-2">
                        <Money amount={product.price} className="font-display text-sm" />
                        {product.comparePrice > 0 && (
                          <Money amount={product.comparePrice} className="text-xs" strikethrough />
                        )}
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
                        className="mt-2 flex w-full items-center justify-center gap-1.5 border border-border py-2 font-display text-[0.6rem] font-bold uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
                      >
                        <ShoppingBag size={12} /> Add
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.key}>
                <td className="border border-border bg-white/[0.02] p-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                  {row.label}
                </td>
                {products.map((product) => (
                  <td key={product.id} className="border border-border p-3 align-top text-sm text-muted">
                    {row.key === "price" && <Money amount={product.price} className="font-display text-foreground" />}
                    {row.key === "category" && product.category}
                    {row.key === "type" && product.type}
                    {row.key === "rating" && (
                      <Rating value={product.rating} count={product.reviewCount} />
                    )}
                    {row.key === "description" && (
                      <span className="line-clamp-3">{product.description}</span>
                    )}
                    {row.key === "materials" && product.materials}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="border border-border bg-white/[0.02] p-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                Colours
              </td>
              {products.map((product) => (
                <td key={product.id} className="border border-border p-3">
                  <div className="flex flex-wrap gap-1.5">
                    {product.colors.map((color) => (
                      <span
                        key={color.name}
                        title={color.name}
                        className="h-4 w-4 rounded-full border border-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="border border-border bg-white/[0.02] p-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                Sizes
              </td>
              {products.map((product) => (
                <td key={product.id} className="border border-border p-3 text-sm text-muted">
                  {product.sizes.join(", ")}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}