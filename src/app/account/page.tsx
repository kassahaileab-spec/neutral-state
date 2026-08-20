import Link from "next/link";
import { Gift, Package, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const RECENT_ORDERS = [
  { id: "NS-10482", date: "Aug 19, 2026", items: 3, total: 438, status: "paid" as const },
  { id: "NS-10321", date: "Jul 02, 2026", items: 1, total: 189, status: "delivered" as const },
  { id: "NS-10118", date: "Apr 14, 2026", items: 2, total: 318, status: "delivered" as const },
];

export default function AccountOverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-border bg-card p-5">
          <Gift size={18} className="mb-3 text-accent" />
          <p className="font-display text-2xl font-semibold">2,480</p>
          <p className="text-xs text-muted">Reward points · ~CHF 24.80</p>
        </div>
        <div className="border border-border bg-card p-5">
          <Package size={18} className="mb-3 text-accent" />
          <p className="font-display text-2xl font-semibold">6</p>
          <p className="text-xs text-muted">Orders placed</p>
        </div>
        <div className="border border-border bg-card p-5">
          <ArrowRight size={18} className="mb-3 text-accent" />
          <p className="font-display text-2xl font-semibold">CHF 1,840</p>
          <p className="text-xs text-muted">Lifetime spend</p>
        </div>
      </div>

      <div className="border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Recent orders
          </h2>
          <Link href="/account/orders" className="text-xs text-accent hover:underline">
            View all
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {RECENT_ORDERS.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <Link href={`/order/${order.id}`} className="font-display text-sm font-semibold hover:text-accent">
                  {order.id}
                </Link>
                <p className="text-xs text-muted-foreground">
                  {order.date} · {order.items} {order.items === 1 ? "item" : "items"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-sm">CHF {order.total}</span>
                <Badge
                  variant={
                    order.status === "paid"
                      ? "accent"
                      : order.status === "delivered"
                        ? "success"
                        : "default"
                  }
                >
                  {order.status}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/account/rewards"
          className="flex items-center justify-between border border-border bg-card p-5 transition-colors hover:border-accent"
        >
          <span>
            <span className="block font-display text-sm font-semibold">Rewards program</span>
            <span className="block text-xs text-muted">Earn 10 points per CHF spent</span>
          </span>
          <ArrowRight size={16} className="text-muted" />
        </Link>
        <Link
          href="/account/addresses"
          className="flex items-center justify-between border border-border bg-card p-5 transition-colors hover:border-accent"
        >
          <span>
            <span className="block font-display text-sm font-semibold">Saved addresses</span>
            <span className="block text-xs text-muted">1 address on file</span>
          </span>
          <ArrowRight size={16} className="text-muted" />
        </Link>
      </div>
    </div>
  );
}