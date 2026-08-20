"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Tag, Trash2 } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Money } from "@/components/ui/price";
import { NsImage } from "@/components/ui/media";
import { QuantityStepper } from "@/components/ui/quantity";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart";
import { COUPONS, FREE_SHIPPING_THRESHOLD, SHIPPING_RATES } from "@/lib/constants";
import { getProductById, getRelatedProducts } from "@/lib/data";

function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className="border-b border-border px-5 py-4">
      <p className="mb-2 text-xs text-muted">
        {remaining > 0 ? (
          <>
            You&apos;re <span className="font-semibold text-foreground">{remaining.toFixed(0)} CHF</span>{" "}
            away from free shipping
          </>
        ) : (
          <span className="font-semibold text-emerald-400">Free shipping unlocked</span>
        )}
      </p>
      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getSubtotal } = useCartStore();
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
  const tax = subtotal > 0 ? (subtotal - discount) * 0.077 : 0;
  const total = subtotal - discount + shipping + tax;

  const crossSell = useMemo(() => {
    const first = items[0] ? getProductById(items[0].productId) : undefined;
    return first ? getRelatedProducts(first, 2) : [];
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

  return (
    <Sheet open={isOpen} onClose={closeCart} side="right" title="Your Cart">
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
          <div className="grid h-16 w-16 place-items-center border border-border">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-muted" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M6 7h12l-1.5 12h-9L6 7zM9 10V6a3 3 0 016 0v4" />
            </svg>
          </div>
          <div>
            <h3 className="mb-1 font-display text-lg font-semibold">Your cart is empty</h3>
            <p className="text-sm text-muted">Engineered pieces await. Start with the collection.</p>
          </div>
          <Link href="/shop" onClick={closeCart}>
            <Button>
              Shop the collection <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <FreeShippingBar subtotal={subtotal} />
          <div className="flex-1 overflow-y-auto">
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-5 py-4">
                  <Link href={`/product/${item.slug}`} onClick={closeCart} className="w-20 shrink-0">
                    <NsImage src={item.image} ratio="aspect-[3/4]" placeholderLabel={item.name} />
                  </Link>
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium leading-snug text-foreground hover:text-accent"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground transition-colors hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {item.color} · Size {item.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityStepper
                        size="sm"
                        value={item.quantity}
                        onChange={(q) => updateQuantity(item.id, q)}
                      />
                      <span className="font-display text-sm">
                        <Money amount={item.price * item.quantity} />
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {crossSell.length > 0 && (
              <div className="border-t border-border px-5 py-4">
                <h4 className="mb-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted">
                  Complete the system
                </h4>
                <div className="flex flex-col gap-3">
                  {crossSell.map((product) => (
                    <div key={product.id} className="flex items-center gap-3">
                      <NsImage
                        src={product.images[0]}
                        ratio="aspect-square w-12"
                        placeholderLabel={product.name}
                      />
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={closeCart}
                        className="flex-1 text-sm text-foreground hover:text-accent"
                      >
                        {product.name}
                      </Link>
                      <Money amount={product.price} className="font-display text-sm" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border">
            <div className="px-5 py-4">
              <div className="mb-1 flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon or gift card"
                    aria-label="Coupon or gift card code"
                    className="h-10 w-full border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="h-10 shrink-0 border border-border px-4 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <p className="mt-1 text-xs text-emerald-400">Applied: {appliedCoupon.label}</p>
              )}
              {couponError && <p className="mt-1 text-xs text-red-400">{couponError}</p>}

              <label className="mt-3 block">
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
                      {rate.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="space-y-2 border-t border-border px-5 py-4 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="text-foreground">
                  <Money amount={subtotal} />
                </span>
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
                <span className="text-foreground">
                  {shipping === 0 ? "Free" : <Money amount={shipping} />}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>VAT (7.7%)</span>
                <span className="text-foreground">
                  <Money amount={tax} />
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 font-display text-base font-semibold">
                <span>Total</span>
                <span>
                  <Money amount={total} />
                </span>
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link href="/checkout" onClick={closeCart} className="block">
                <Button className="w-full" size="lg">
                  Checkout · <Money amount={total} />
                </Button>
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Continue shopping
              </button>
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}