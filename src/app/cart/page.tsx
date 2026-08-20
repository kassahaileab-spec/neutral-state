"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Tag, Trash2 } from "lucide-react";
import { QuantityStepper } from "@/components/ui/quantity";
import { Money } from "@/components/ui/price";
import { NsImage } from "@/components/ui/media";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart";
import { COUPONS, FREE_SHIPPING_THRESHOLD, SHIPPING_RATES } from "@/lib/constants";
import { getRelatedProducts, getProductById } from "@/lib/data";
import { ProductCard } from "@/components/ui/product-card";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal } = useCartStore();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<(typeof COUPONS)[number] | null>(null);
  const [couponError, setCouponError] = useState("");
  const [region, setRegion] = useState("swiss");

  const subtotal = useMemo(() => getSubtotal(), [getSubtotal]);

  const discount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? (subtotal * appliedCoupon.value) / 100
      : Math.min(appliedCoupon.value, subtotal)
    : 0;

  const shippingRate = SHIPPING_RATES.find((r) => r.id === region)!;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : shippingRate.price;
  const tax = (subtotal - discount) * 0.077;
  const total = subtotal - discount + shipping + tax;

  const recommendations = useMemo(() => {
    const first = items[0] ? getProductById(items[0].productId) : undefined;
    return first ? getRelatedProducts(first, 4) : [];
  }, [items]);

  function applyCoupon() {
    const coupon = COUPONS.find((c) => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (!coupon) {
      setCouponError("Invalid coupon code.");
      setAppliedCoupon(null);
      return;
    }
    if (coupon.minSpend && subtotal < coupon.minSpend) {
      setCouponError(`Minimum spend of ${coupon.minSpend} CHF required.`);
      setAppliedCoupon(null);
      return;
    }
    setCouponError("");
    setAppliedCoupon(coupon);
  }

  if (items.length === 0) {
    return (
      <div className="container-ns flex flex-col items-center gap-5 py-28 text-center">
        <p className="font-display text-xl font-semibold">Your cart is empty</p>
        <p className="text-sm text-muted">Engineered pieces await. Start with the collection.</p>
        <Link href="/shop">
          <Button>
            Shop the collection <ArrowRight size={14} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-ns py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-tight">Your Cart</h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-muted-foreground underline-offset-4 hover:text-red-400 hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="border border-border bg-card">
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <Link href={`/product/${item.slug}`} className="w-20 shrink-0">
                  <NsImage src={item.image} ratio="aspect-[3/4]" placeholderLabel={item.name} />
                </Link>
                <div className="flex-1">
                  <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-accent">
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.color} · Size {item.size}
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <QuantityStepper
                      size="sm"
                      value={item.quantity}
                      onChange={(q) => updateQuantity(item.id, q)}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-red-400"
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <Money amount={item.price * item.quantity} className="font-display text-base" />
                  <p className="text-xs text-muted-foreground">
                    <Money amount={item.price} /> each
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit border border-border bg-card lg:sticky lg:top-28">
          <h2 className="border-b border-border p-5 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Order Summary
          </h2>

          <div className="p-5">
            <div className="mb-1 flex gap-2">
              <div className="relative flex-1">
                <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Coupon or gift card"
                  aria-label="Coupon code"
                  className="h-10 w-full border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={applyCoupon}
                className="h-10 shrink-0 border border-border px-4 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
              >
                Apply
              </button>
            </div>
            {appliedCoupon && <p className="mt-1 text-xs text-emerald-400">Applied: {appliedCoupon.label}</p>}
            {couponError && <p className="mt-1 text-xs text-red-400">{couponError}</p>}

            <label className="mt-4 block">
              <span className="mb-1 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Delivery region
              </span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-10 w-full border border-border bg-background px-3 text-sm focus:border-accent focus:outline-none"
              >
                {SHIPPING_RATES.map((rate) => (
                  <option key={rate.id} value={rate.id}>
                    {rate.label} — {rate.price} CHF
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-2 border-t border-border p-5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <Money amount={subtotal} />
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount</span>
                <span>
                  −<Money amount={discount} />
                </span>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : <Money amount={shipping} />}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>VAT (7.7%)</span>
              <Money amount={tax} />
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-display text-base font-semibold">
              <span>Total</span>
              <Money amount={total} />
            </div>
          </div>

          <div className="border-t border-border p-5">
            <Link href="/checkout">
              <Button size="lg" className="w-full">
                Checkout <ArrowRight size={15} />
              </Button>
            </Link>
          </div>
        </aside>
      </div>

      {recommendations.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 font-display text-xl font-semibold uppercase tracking-wide">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {recommendations.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}