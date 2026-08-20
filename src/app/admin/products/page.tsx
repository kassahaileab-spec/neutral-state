"use client";

import { useState } from "react";
import { Pencil, Plus, X } from "lucide-react";
import { AdminPageHeader, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [list, setList] = useState<Product[]>(products);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", category: "Men" as Product["category"] });

  function addProduct(e: React.FormEvent) {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name || !price) return;
    setList((current) => [
      {
        id: `ns-${Date.now()}`,
        slug: form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: form.name,
        category: form.category,
        type: "New",
        price,
        comparePrice: 0,
        currency: "CHF",
        rating: 0,
        reviewCount: 0,
        colors: [{ name: "Black", hex: "#0b0b0c" }],
        sizes: ["S", "M", "L"],
        stock: { S: 10, M: 10, L: 10 },
        featured: false,
        bestseller: false,
        limited: false,
        new: true,
        tags: ["New"],
        images: [],
        description: "Newly added product.",
        materials: "TBC",
        story: "New arrival.",
        release: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ]);
    setForm({ name: "", price: "", category: "Men" });
    setShowForm(false);
  }

  return (
    <div>
      <AdminPageHeader
        title="Products"
        description={`${list.length} products · 4 collections`}
        action={
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="flex items-center gap-2 bg-white px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            {showForm ? <X size={13} /> : <Plus size={13} />}
            {showForm ? "Cancel" : "Add product"}
          </button>
        }
      />

      {showForm && (
        <form onSubmit={addProduct} className="mb-6 grid gap-4 border border-border bg-card p-6 sm:grid-cols-3">
          <Field label="Product name">
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </Field>
          <Field label="Price (CHF)">
            <Input
              type="number"
              min="1"
              step="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </Field>
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as Product["category"] })}
              className="h-11 w-full border border-border bg-background px-4 text-sm focus:border-accent focus:outline-none"
            >
              <option>Men</option>
              <option>Women</option>
              <option>Accessories</option>
            </select>
          </Field>
          <Button type="submit" className="sm:col-span-3">
            Create product
          </Button>
        </form>
      )}

      <TableWrap>
        <thead>
          <tr>
            <Th>Product</Th>
            <Th>Category</Th>
            <Th>Type</Th>
            <Th>Price</Th>
            <Th>Stock</Th>
            <Th>Status</Th>
            <Th></Th>
          </tr>
        </thead>
        <tbody>
          {list.map((product) => {
            const stock = Object.values(product.stock).reduce((a, b) => a + b, 0);
            return (
              <tr key={product.id} className="transition-colors hover:bg-white/[0.02]">
                <Td>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.id}</p>
                </Td>
                <Td>{product.category}</Td>
                <Td className="text-muted">{product.type}</Td>
                <Td className="font-display font-semibold">CHF {product.price}</Td>
                <Td className={stock === 0 ? "text-red-400" : stock <= 10 ? "text-amber-400" : "text-muted"}>
                  {stock} units
                </Td>
                <Td>
                  <div className="flex flex-wrap gap-1">
                    {product.limited && <Badge variant="limited">Limited</Badge>}
                    {product.new && <Badge variant="new">New</Badge>}
                    {product.bestseller && <Badge variant="bestseller">Best seller</Badge>}
                  </div>
                </Td>
                <Td>
                  <button type="button" className="grid h-8 w-8 place-items-center text-muted hover:text-accent">
                    <Pencil size={14} />
                  </button>
                </Td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
    </div>
  );
}