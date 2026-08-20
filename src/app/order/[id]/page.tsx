"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Package, PackageCheck, PackageOpen, Truck, CheckCircle2 } from "lucide-react";
import { Money } from "@/components/ui/price";
import { Badge } from "@/components/ui/badge";
import { getProductById } from "@/lib/data";
import { NsImage } from "@/components/ui/media";
import { cn } from "@/lib/utils";

const TIMELINE = [
  { key: "confirmed", label: "Order confirmed", desc: "Payment received and order verified.", icon: Package, date: "Today, 10:02" },
  { key: "packed", label: "Hand-inspected & packed", desc: "Checked in the Zurich atelier.", icon: PackageCheck, date: "Tomorrow, 08:00" },
  { key: "shipped", label: "Shipped", desc: "Dispatched with tracking.", icon: Truck, date: "Tomorrow, 17:00" },
  { key: "delivered", label: "Delivered", desc: "Safely in your hands.", icon: PackageOpen, date: "In 1–2 business days" },
];

const DEMO_ITEMS = [
  { productId: "ns-01", name: "Engineered Tech Hoodie", size: "M", color: "Black", quantity: 1, price: 189 },
  { productId: "ns-11", name: "State Cap", size: "One Size", color: "Black", quantity: 1, price: 49 },
];

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const orderId = params.id;

  const items = DEMO_ITEMS.map((item) => ({ ...item, product: getProductById(item.productId) }));
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const currentStep = 1;

  return (
    <div className="container-ns py-12">
      <div className="mb-10">
        <p className="text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground">Order tracking</p>
        <h1 className="mt-1 font-display text-3xl font-semibold uppercase tracking-tight">
          Order {orderId}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <Badge variant="success">Confirmed</Badge>
          <span className="text-sm text-muted">Placed Aug 20, 2026</span>
        </div>
      </div>

      <div className="mb-10 border border-border bg-card p-6">
        <h2 className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.25em]">
          Delivery status
        </h2>
        <ol className="grid gap-4 sm:grid-cols-4">
          {TIMELINE.map((step, i) => {
            const Icon = step.icon;
            const done = i <= currentStep;
            const active = i === currentStep;
            return (
              <li key={step.key} className="relative">
                <div
                  className={cn(
                    "mb-3 grid h-10 w-10 place-items-center border transition-colors",
                    done ? "border-accent bg-accent/10 text-accent" : "border-border text-muted-foreground"
                  )}
                >
                  <Icon size={17} />
                </div>
                <p className={cn("font-display text-xs font-bold uppercase tracking-[0.15em]", done ? "text-foreground" : "text-muted-foreground")}>
                  {step.label}
                </p>
                <p className="mt-1 text-xs text-muted">{step.desc}</p>
                <p className={cn("mt-1 text-[0.65rem]", active ? "text-accent" : "text-muted-foreground")}>
                  {step.date}
                </p>
                {i < TIMELINE.length - 1 && (
                  <span className="absolute -right-2 top-5 hidden h-px w-4 bg-border sm:block" />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="border border-border bg-card">
          <h2 className="border-b border-border p-5 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Items ({items.length})
          </h2>
          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li key={item.productId} className="flex items-center gap-4 p-5">
                <Link href={`/product/${item.product?.slug}`} className="w-16 shrink-0">
                  <NsImage src={item.product?.images[0]} ratio="aspect-[3/4]" placeholderLabel={item.name} />
                </Link>
                <div className="flex-1">
                  <Link href={`/product/${item.product?.slug}`} className="text-sm font-medium hover:text-accent">
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {item.color} · Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <Money amount={item.price * item.quantity} className="font-display text-sm" />
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit border border-border bg-card">
          <h2 className="border-b border-border p-5 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Summary
          </h2>
          <div className="space-y-2 p-5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <Money amount={subtotal} />
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>VAT (7.7%)</span>
              <Money amount={subtotal * 0.077} />
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-display font-semibold">
              <span>Total</span>
              <Money amount={subtotal + subtotal * 0.077} />
            </div>
          </div>
          <div className="border-t border-border p-5">
            <div className="flex items-center gap-2 text-xs text-muted">
              <CheckCircle2 size={14} className="text-emerald-400" /> Paid via Stripe · NS-10482
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}