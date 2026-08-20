import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const ORDERS = [
  { id: "NS-10482", date: "Aug 19, 2026", items: 3, total: 438, status: "paid" as const, payment: "Stripe" },
  { id: "NS-10321", date: "Jul 02, 2026", items: 1, total: 189, status: "delivered" as const, payment: "Apple Pay" },
  { id: "NS-10289", date: "Jun 18, 2026", items: 2, total: 318, status: "delivered" as const, payment: "PayPal" },
  { id: "NS-10118", date: "Apr 14, 2026", items: 1, total: 429, status: "delivered" as const, payment: "Stripe" },
  { id: "NS-10002", date: "Jan 09, 2026", items: 4, total: 506, status: "delivered" as const, payment: "Google Pay" },
];

const STATUS_VARIANT: Record<string, "accent" | "success" | "default" | "danger"> = {
  paid: "accent",
  delivered: "success",
  shipped: "accent",
  pending: "default",
  refunded: "danger",
  cancelled: "danger",
};

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Order History</h2>
        <p className="text-sm text-muted">Track deliveries, download invoices and manage returns.</p>
      </div>

      <div className="border border-border bg-card">
        <ul className="divide-y divide-border">
          {ORDERS.map((order) => (
            <li key={order.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Link href={`/order/${order.id}`} className="font-display text-sm font-semibold hover:text-accent">
                    {order.id}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {order.date} · {order.items} {order.items === 1 ? "item" : "items"} · Paid via {order.payment}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm">CHF {order.total}</span>
                  <Badge variant={STATUS_VARIANT[order.status] ?? "default"}>{order.status}</Badge>
                </div>
              </div>
              <div className="mt-3 flex gap-4 text-xs">
                <Link href={`/order/${order.id}`} className="text-accent hover:underline">
                  Track order
                </Link>
                <Link href="/account/returns" className="text-muted hover:text-accent">
                  Return items
                </Link>
                <button type="button" className="text-muted hover:text-accent">
                  Download invoice
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}