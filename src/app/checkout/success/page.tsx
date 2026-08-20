"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

function SuccessInner() {
  const params = useSearchParams();
  const orderId = params.get("order") ?? "NS-" + Math.floor(10000 + Math.random() * 89999);

  return (
    <div className="container-ns flex flex-col items-center gap-6 py-24 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
        <CheckCircle2 size={36} />
      </span>
      <div>
        <h1 className="font-display text-3xl font-semibold uppercase tracking-tight">
          Order confirmed
        </h1>
        <p className="mt-2 text-sm text-muted">
          Thank you. Your order{" "}
          <span className="font-semibold text-foreground">{orderId}</span> has been received and a
          confirmation email is on its way.
        </p>
      </div>

      <div className="w-full max-w-lg border border-border bg-card p-6 text-left">
        <h2 className="mb-4 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em]">
          <PackageSearch size={16} className="text-accent" /> What happens next
        </h2>
        <ol className="space-y-3 text-sm text-muted">
          <li className="flex gap-3">
            <span className="font-display text-accent">01</span> We verify your payment and reserve
            your pieces.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-accent">02</span> Your order is inspected by hand in
            the Zurich atelier.
          </li>
          <li className="flex gap-3">
            <span className="font-display text-accent">03</span> Dispatched within 24 hours with
            tracking.
          </li>
        </ol>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link href={`/order/${orderId}`}>
          <Button>Track your order</Button>
        </Link>
        <Link href="/shop">
          <Button variant="outline">Continue shopping</Button>
        </Link>
        <Link href="/account">
          <Button variant="ghost">View dashboard</Button>
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="py-40 text-center text-sm text-muted">Loading…</div>}>
      <SuccessInner />
    </Suspense>
  );
}