"use client";

import { useState } from "react";
import { AdminPageHeader, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { adminOrders } from "@/lib/data";
import type { AdminOrder } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUSES: AdminOrder["status"][] = [
  "pending",
  "paid",
  "fulfilled",
  "shipped",
  "delivered",
  "refunded",
  "cancelled",
];

const VARIANT: Record<AdminOrder["status"], "default" | "accent" | "success" | "danger" | "low"> = {
  pending: "low",
  paid: "accent",
  fulfilled: "accent",
  shipped: "accent",
  delivered: "success",
  refunded: "danger",
  cancelled: "danger",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(adminOrders);
  const [filter, setFilter] = useState<string>("all");

  const visible = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  function updateStatus(id: string, status: AdminOrder["status"]) {
    setOrders((current) => current.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  return (
    <div>
      <AdminPageHeader title="Orders" description={`${orders.length} orders · ${orders.filter((o) => o.status === "pending").length} pending`} />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {["all", ...STATUSES].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={cn(
              "border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors",
              filter === status ? "border-accent bg-accent/10 text-accent" : "border-border text-muted hover:text-foreground"
            )}
          >
            {status}
          </button>
        ))}
      </div>

      <TableWrap>
        <thead>
          <tr>
            <Th>Order</Th>
            <Th>Customer</Th>
            <Th>Date</Th>
            <Th>Items</Th>
            <Th>Total</Th>
            <Th>Payment</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {visible.map((order) => (
            <tr key={order.id} className="transition-colors hover:bg-white/[0.02]">
              <Td className="font-display font-semibold">{order.id}</Td>
              <Td>
                <p>{order.customer}</p>
                <p className="text-xs text-muted-foreground">{order.email}</p>
              </Td>
              <Td className="text-muted">{order.date}</Td>
              <Td>{order.items}</Td>
              <Td className="font-display font-semibold">CHF {order.total}</Td>
              <Td className="text-xs uppercase tracking-wider text-muted">{order.payment}</Td>
              <Td>
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value as AdminOrder["status"])}
                  className="border border-border bg-background px-2 py-1 text-xs focus:border-accent focus:outline-none"
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <span className="ml-2">
                  <Badge variant={VARIANT[order.status]}>{order.status}</Badge>
                </span>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}