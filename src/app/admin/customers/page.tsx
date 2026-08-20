"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { AdminPageHeader, TableWrap, Th, Td, StatCard } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { adminCustomers } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AdminCustomersPage() {
  const [query, setQuery] = useState("");
  const filtered = adminCustomers.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <AdminPageHeader title="Customers" description="Your community, in one place." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total customers" value="1,284" delta="+62 this week" deltaPositive />
        <StatCard label="Repeat purchase rate" value="34.8%" delta="+2.1% vs last month" deltaPositive />
        <StatCard label="Avg. order value" value="CHF 187" delta="+4.6% vs last month" deltaPositive />
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customers…"
          className="h-10 w-full border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none"
        />
      </div>

      <TableWrap>
        <thead>
          <tr>
            <Th>Customer</Th>
            <Th>Email</Th>
            <Th>Orders</Th>
            <Th>Lifetime spend</Th>
            <Th>Joined</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((customer) => (
            <tr key={customer.id} className="transition-colors hover:bg-white/[0.02]">
              <Td className="font-medium">{customer.name}</Td>
              <Td className="text-muted">{customer.email}</Td>
              <Td>{customer.orders}</Td>
              <Td className="font-display font-semibold">CHF {customer.spent.toLocaleString()}</Td>
              <Td className="text-muted">{customer.joined}</Td>
              <Td>
                <Badge
                  variant={customer.status === "active" ? "success" : customer.status === "pending" ? "low" : "danger"}
                  className={cn("uppercase")}
                >
                  {customer.status}
                </Badge>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}