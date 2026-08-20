import { DollarSign, ShoppingCart, Users, Package } from "lucide-react";
import Link from "next/link";
import { AdminPageHeader, StatCard, BarChart, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { adminOrders } from "@/lib/data";

const SALES_LAST_14 = [4200, 5300, 6100, 4800, 7200, 8900, 9400, 7600, 8100, 10500, 9800, 11200, 12400, 13600];
const DAYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14"];

export default function AdminOverviewPage() {
  const totalRevenue = SALES_LAST_14.reduce((a, b) => a + b, 0);
  const recent = adminOrders.slice(0, 6);

  return (
    <div>
      <AdminPageHeader
        title="Overview"
        description="Your store at a glance — Tuesday, Aug 20, 2026."
        action={
          <Link
            href="/admin/products"
            className="bg-white px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            + Add product
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Revenue (14 days)"
          value={`CHF ${totalRevenue.toLocaleString()}`}
          delta="+18.2% vs previous period"
          deltaPositive
          icon={<DollarSign size={16} />}
        />
        <StatCard
          label="Orders"
          value="148"
          delta="+12.4% vs previous period"
          deltaPositive
          icon={<ShoppingCart size={16} />}
        />
        <StatCard
          label="Customers"
          value="1,284"
          delta="+62 new this week"
          deltaPositive
          icon={<Users size={16} />}
        />
        <StatCard
          label="Conversion rate"
          value="3.42%"
          delta="-0.21% vs previous period"
          deltaPositive={false}
          icon={<Package size={16} />}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="border border-border bg-card p-6 lg:col-span-2">
          <h2 className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Sales — last 14 days
          </h2>
          <BarChart data={SALES_LAST_14} labels={DAYS} height={180} />
        </div>

        <div className="border border-border bg-card p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Order status
          </h2>
          <ul className="space-y-3">
            {[
              { label: "Pending", value: 9, color: "bg-amber-400" },
              { label: "Paid", value: 24, color: "bg-accent" },
              { label: "Shipped", value: 18, color: "bg-silver" },
              { label: "Delivered", value: 89, color: "bg-emerald-400" },
              { label: "Refunded", value: 5, color: "bg-red-400" },
              { label: "Cancelled", value: 3, color: "bg-muted" },
            ].map((item) => (
              <li key={item.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted">
                  <span className={`h-2 w-2 rounded-full ${item.color}`} /> {item.label}
                </span>
                <span className="font-display font-semibold">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Recent orders
          </h2>
          <Link href="/admin/orders" className="text-xs text-accent hover:underline">
            View all
          </Link>
        </div>
        <TableWrap>
          <thead>
            <tr>
              <Th>Order</Th>
              <Th>Customer</Th>
              <Th>Date</Th>
              <Th>Items</Th>
              <Th>Total</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {recent.map((order) => (
              <tr key={order.id} className="transition-colors hover:bg-white/[0.02]">
                <Td className="font-display font-semibold">{order.id}</Td>
                <Td>{order.customer}</Td>
                <Td className="text-muted">{order.date}</Td>
                <Td>{order.items}</Td>
                <Td className="font-display font-semibold">CHF {order.total}</Td>
                <Td>
                  <Badge variant={order.status === "delivered" ? "success" : order.status === "pending" ? "low" : order.status === "refunded" || order.status === "cancelled" ? "danger" : "accent"}>
                    {order.status}
                  </Badge>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    </div>
  );
}