"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AdminPageHeader, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AdminInventoryPage() {
  const [stock, setStock] = useState<Record<string, Record<string, number>>>(
    () =>
      Object.fromEntries(products.map((p) => [p.id, { ...p.stock }]))
  );

  function change(productId: string, size: string, delta: number) {
    setStock((current) => {
      const product = { ...current[productId] };
      const next = Math.max(0, (product[size] ?? 0) + delta);
      product[size] = next;
      return { ...current, [productId]: product };
    });
  }

  const totalUnits = Object.values(stock).reduce(
    (sum, sizes) => sum + Object.values(sizes).reduce((a, b) => a + b, 0),
    0
  );

  return (
    <div>
      <AdminPageHeader
        title="Inventory"
        description={`${totalUnits} units across ${products.length} products`}
      />

      <TableWrap>
        <thead>
          <tr>
            <Th>Product</Th>
            <Th>Category</Th>
            <Th>Colours</Th>
            <Th>Sizes & stock</Th>
            <Th>Total</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const sizes = stock[product.id] ?? {};
            const total = Object.values(sizes).reduce((a, b) => a + b, 0);
            return (
              <tr key={product.id} className="align-top transition-colors hover:bg-white/[0.02]">
                <Td>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.id}</p>
                </Td>
                <Td>{product.category}</Td>
                <Td>
                  <div className="flex flex-wrap gap-1">
                    {product.colors.map((color) => (
                      <span
                        key={color.name}
                        title={color.name}
                        className="h-3.5 w-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </Td>
                <Td>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((size) => (
                      <div
                        key={size}
                        className={cn(
                          "flex items-center border",
                          (sizes[size] ?? 0) === 0 ? "border-red-500/40" : "border-border"
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => change(product.id, size, -1)}
                          className="grid h-7 w-7 place-items-center text-muted hover:text-accent"
                          aria-label={`Decrease ${size} stock`}
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-8 text-center font-display text-xs tabular-nums">
                          {sizes[size] ?? 0}
                        </span>
                        <button
                          type="button"
                          onClick={() => change(product.id, size, 1)}
                          className="grid h-7 w-7 place-items-center text-muted hover:text-accent"
                          aria-label={`Increase ${size} stock`}
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </Td>
                <Td className="font-display font-semibold">{total}</Td>
                <Td>
                  <Badge variant={total === 0 ? "soldout" : total <= 10 ? "low" : "success"}>
                    {total === 0 ? "Out of stock" : total <= 10 ? "Low" : "In stock"}
                  </Badge>
                </Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
    </div>
  );
}