"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { ArrowLeft, ArrowRight, CreditCard, Lock, Smartphone } from "lucide-react";
import { Input, Select, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { NsImage } from "@/components/ui/media";
import { Money } from "@/components/ui/price";
import { useCartStore } from "@/stores/cart";
import { COUPONS, COUNTRIES, FREE_SHIPPING_THRESHOLD, SHIPPING_RATES } from "@/lib/constants";
import { hasStripe } from "@/lib/env";
import { cn } from "@/lib/utils";

const checkoutSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address1: z.string().min(1, "Address is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  postcode: z.string().min(1, "Postcode is required"),
  country: z.string().min(1, "Country is required"),
  phone: z.string().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

function PaymentForm({
  values,
  shipping,
  coupon,
  onOrderComplete,
}: {
  values: CheckoutValues;
  shipping: (typeof SHIPPING_RATES)[number];
  coupon: (typeof COUPONS)[number] | null;
  onOrderComplete: (orderId: string) => void;
}) {
  const { items, getSubtotal, clearCart } = useCartStore();
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const subtotal = getSubtotal();
  const discount = coupon
    ? coupon.type === "percent"
      ? (subtotal * coupon.value) / 100
      : Math.min(coupon.value, subtotal)
    : 0;
  const shippingPrice = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shipping.price;
  const total = subtotal - discount + shippingPrice;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setProcessing(true);
    setError("");

    try {
      if (hasStripe && stripe && elements) {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, values, shipping: shipping.id, discount, total }),
        });
        const order = await res.json();
        if (!res.ok) throw new Error(order.error ?? "Failed to create order");

        const { error: confirmError } = await stripe.confirmPayment({
          elements,
          confirmParams: {
            return_url: `${window.location.origin}/checkout/success?order=${order.id}`,
          },
        });
        if (confirmError) {
          setError(confirmError.message ?? "Payment failed");
          setProcessing(false);
          return;
        }
      } else {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, values, shipping: shipping.id, discount, total, demo: true }),
        });
        const order = await res.json();
        if (!res.ok) throw new Error(order.error ?? "Failed to create order");
        clearCart();
        onOrderComplete(order.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {hasStripe ? (
        <div className="border border-border bg-card p-5">
          <p className="mb-3 flex items-center gap-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted">
            <Lock size={13} /> Card details
          </p>
          <PaymentElement />
        </div>
      ) : (
        <div className="border border-border bg-card p-5">
          <p className="mb-1 flex items-center gap-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted">
            <CreditCard size={13} /> Card details
          </p>
          <p className="mb-3 text-xs text-muted">
            Demo mode — Stripe keys not configured. Orders are created locally.
          </p>
          <div className="h-11 border border-border bg-white/5 px-4 py-3 text-sm text-muted-foreground">
            4242 4242 4242 4242 · 12/28 · CVC 123
          </div>
        </div>
      )}

      {error && (
        <p className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={processing || !stripe && hasStripe} className="w-full">
        <Lock size={14} />
        {processing ? "Processing…" : `Pay ${new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF", maximumFractionDigits: 0 }).format(total)}`}
      </Button>
      <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <Smartphone size={12} /> Apple Pay & Google Pay available at Stripe checkout
      </p>
    </form>
  );
}

export function CheckoutForm() {
  const { items, getSubtotal } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState<"shipping" | "payment">("shipping");
  const [shippingId, setShippingId] = useState("swiss");
  const [coupon, setCoupon] = useState<(typeof COUPONS)[number] | null>(null);

  const subtotal = getSubtotal();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      address1: "",
      address2: "",
      city: "",
      postcode: "",
      country: "Switzerland",
      phone: "",
    },
  });

  const shipping = SHIPPING_RATES.find((r) => r.id === shippingId)!;
  const shippingPrice = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shipping.price;
  const discount = coupon
    ? coupon.type === "percent"
      ? (subtotal * coupon.value) / 100
      : Math.min(coupon.value, subtotal)
    : 0;
  const total = subtotal - discount + shippingPrice;

  const [stripePromise] = useState<Promise<Stripe | null>>(() =>
    hasStripe
      ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      : Promise.resolve(null)
  );

  const expressPayments = useMemo(
    () => (hasStripe ? { applePay: true, googlePay: true } : undefined),
    []
  );

  function onShippingSubmit() {
    setStep("payment");
  }

  function handleOrderComplete(orderId: string) {
    router.push(`/checkout/success?order=${orderId}`);
  }

  if (items.length === 0 && step === "shipping") {
    return (
      <div className="container-ns flex flex-col items-center gap-5 py-28 text-center">
        <p className="font-display text-xl font-semibold">Your cart is empty</p>
        <p className="text-sm text-muted">Add something engineered before checking out.</p>
        <Link href="/shop">
          <Button>Continue shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-ns py-10">
      <h1 className="mb-8 font-display text-3xl font-semibold uppercase tracking-tight">
        Checkout
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          {/* Steps indicator */}
          <div className="mb-8 flex items-center gap-3">
            {(["shipping", "payment"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-full border font-display text-xs font-bold",
                    step === s ? "border-accent bg-accent text-white" : "border-border text-muted"
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "font-display text-[0.65rem] font-bold uppercase tracking-[0.25em]",
                    step === s ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {s === "shipping" ? "Shipping" : "Payment"}
                </span>
                {i === 0 && <span className="h-px w-10 bg-border" />}
              </div>
            ))}
          </div>

          {step === "shipping" ? (
            <form onSubmit={handleSubmit(onShippingSubmit)} className="flex flex-col gap-5">
              <div className="border border-border bg-card p-6">
                <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
                  Contact
                </h2>
                <Field label="Email" htmlFor="email" error={errors.email?.message}>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                  />
                </Field>
              </div>

              <div className="border border-border bg-card p-6">
                <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
                  Shipping address
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="First name" htmlFor="firstName" error={errors.firstName?.message}>
                    <Input id="firstName" placeholder="First name" {...register("firstName")} />
                  </Field>
                  <Field label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
                    <Input id="lastName" placeholder="Last name" {...register("lastName")} />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Address" htmlFor="address1" error={errors.address1?.message}>
                      <Input id="address1" placeholder="Street address" {...register("address1")} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Apartment, suite, etc. (optional)" htmlFor="address2">
                      <Input id="address2" placeholder="Apartment, suite…" {...register("address2")} />
                    </Field>
                  </div>
                  <Field label="City" htmlFor="city" error={errors.city?.message}>
                    <Input id="city" placeholder="City" {...register("city")} />
                  </Field>
                  <Field label="Postcode" htmlFor="postcode" error={errors.postcode?.message}>
                    <Input id="postcode" placeholder="Postcode" {...register("postcode")} />
                  </Field>
                  <Field label="Country" htmlFor="country" error={errors.country?.message}>
                    <Select id="country" {...register("country")}>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Phone (optional)" htmlFor="phone">
                    <Input id="phone" placeholder="+41…" {...register("phone")} />
                  </Field>
                </div>
              </div>

              <div className="border border-border bg-card p-6">
                <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
                  Delivery method
                </h2>
                <div className="flex flex-col gap-2">
                  {SHIPPING_RATES.map((rate) => {
                    const ratePrice = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : rate.price;
                    return (
                      <label
                        key={rate.id}
                        className={cn(
                          "flex cursor-pointer items-center justify-between border p-4 transition-colors",
                          shippingId === rate.id ? "border-accent bg-accent/5" : "border-border hover:border-foreground/50"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={rate.id}
                            checked={shippingId === rate.id}
                            onChange={() => setShippingId(rate.id)}
                            className="accent-[#2e6bff]"
                          />
                          <span>
                            <span className="block text-sm font-medium">{rate.label}</span>
                            <span className="block text-xs text-muted">{rate.eta}</span>
                          </span>
                        </span>
                        <span className="font-display text-sm">
                          {ratePrice === 0 ? "Free" : `${ratePrice} CHF`}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Link href="/cart" className="flex items-center gap-2 text-sm text-muted hover:text-accent">
                  <ArrowLeft size={15} /> Back to cart
                </Link>
                <Button type="submit" size="lg">
                  Continue to payment <ArrowRight size={15} />
                </Button>
              </div>
            </form>
          ) : (
            <Elements
              stripe={stripePromise}
              options={{
                mode: "payment",
                amount: Math.round(total * 100),
                currency: "chf",
                paymentMethodCreation: "manual",
                appearance: { theme: "night", variables: { colorPrimary: "#2e6bff" } },
                paymentMethodTypes: expressPayments ? ["card", "applePay", "googlePay"] : ["card"],
              }}
            >
              <div className="flex flex-col gap-5">
                <PaymentForm
                  values={getValues()}
                  shipping={shipping}
                  coupon={coupon}
                  onOrderComplete={handleOrderComplete}
                />
                <button
                  type="button"
                  onClick={() => setStep("shipping")}
                  className="flex items-center gap-2 self-start text-sm text-muted hover:text-accent"
                >
                  <ArrowLeft size={15} /> Back to shipping
                </button>
              </div>
            </Elements>
          )}
        </div>

        {/* Order summary */}
        <aside className="h-fit border border-border bg-card lg:sticky lg:top-28">
          <h2 className="border-b border-border p-5 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Order Summary
          </h2>
          <ul className="max-h-64 divide-y divide-border overflow-y-auto">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 p-4">
                <div className="relative w-14 shrink-0">
                  <NsImage src={item.image} ratio="aspect-[3/4]" placeholderLabel={item.name} />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-white font-display text-[0.55rem] font-bold text-black">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium leading-snug">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.color} · {item.size}
                  </p>
                </div>
                <Money amount={item.price * item.quantity} className="font-display text-sm" />
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-border p-5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <Money amount={subtotal} />
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount ({coupon?.code})</span>
                <span>
                  −<Money amount={discount} />
                </span>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? "Free" : `${shippingPrice} CHF`}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>VAT (7.7%)</span>
              <Money amount={(subtotal - discount) * 0.077} />
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-display text-base font-semibold">
              <span>Total</span>
              <Money amount={total} />
            </div>
          </div>
          <div className="border-t border-border p-5">
            <Button
              variant="outline"
              className="w-full"
              onClick={() =>
                setCoupon(
                  COUPONS.find((c) => c.code === "NEUTRAL10") ?? null
                )
              }
            >
              Apply test coupon NEUTRAL10
            </Button>
            <p className="mt-3 text-center text-[0.65rem] text-muted-foreground">
              <Lock size={10} className="mr-1 inline" /> Secure encrypted checkout
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}