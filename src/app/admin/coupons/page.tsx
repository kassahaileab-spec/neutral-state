"use client";

import { useState } from "react";
import { Plus, Ticket } from "lucide-react";
import { AdminPageHeader, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { COUPONS } from "@/lib/constants";

interface CouponRow {
  code: string;
  type: "percent" | "flat";
  value: number;
  label: string;
  minSpend?: number;
  uses: number;
  enabled: boolean;
}

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponRow[]>(
    COUPONS.map((c) => ({ ...c, uses: Math.floor(Math.random() * 300), enabled: true }))
  );
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ code: "", value: "", type: "percent" as "percent" | "flat" });

  function addCoupon(e: React.FormEvent) {
    e.preventDefault();
    const value = Number(form.value);
    if (!form.code || !value) return;
    setCoupons((current) => [
      { code: form.code.toUpperCase(), type: form.type, value, label: `${form.type === "percent" ? value + "% off" : "CHF " + value + " off"}`, uses: 0, enabled: true },
      ...current,
    ]);
    setForm({ code: "", value: "", type: "percent" });
    setShowForm(false);
  }

  return (
    <div>
      <AdminPageHeader
        title="Coupons & Gift Cards"
        description={`${coupons.length} active rules`}
        action={
          <button
            type="button"
            onClick={() => setShowForm((s) => !s)}
            className="flex items-center gap-2 bg-white px-4 py-2.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-accent hover:text-white"
          >
            <Plus size={13} /> New coupon
          </button>
        }
      />

      {showForm && (
        <form onSubmit={addCoupon} className="mb-6 grid gap-4 border border-border bg-card p-6 sm:grid-cols-4">
          <Field label="Code">
            <Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="WELCOME20" required />
          </Field>
          <Field label="Type">
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as "percent" | "flat" })}
              className="h-11 w-full border border-border bg-background px-4 text-sm focus:border-accent focus:outline-none"
            >
              <option value="percent">Percent off</option>
              <option value="flat">Flat amount</option>
            </select>
          </Field>
          <Field label={form.type === "percent" ? "Value (%)" : "Value (CHF)"}>
            <Input type="number" min="1" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} required />
          </Field>
          <Button type="submit" className="self-end">
            Create
          </Button>
        </form>
      )}

      <TableWrap>
        <thead>
          <tr>
            <Th>Code</Th>
            <Th>Type</Th>
            <Th>Value</Th>
            <Th>Uses</Th>
            <Th>Status</Th>
            <Th></Th>
          </tr>
        </thead>
        <tbody>
          {coupons.map((coupon) => (
            <tr key={coupon.code} className="transition-colors hover:bg-white/[0.02]">
              <Td>
                <span className="flex items-center gap-2 font-display font-semibold">
                  <Ticket size={14} className="text-accent" /> {coupon.code}
                </span>
                <p className="text-xs text-muted-foreground">{coupon.label}</p>
              </Td>
              <Td className="text-xs uppercase tracking-wider text-muted">{coupon.type}</Td>
              <Td>{coupon.type === "percent" ? `${coupon.value}%` : `CHF ${coupon.value}`}</Td>
              <Td>{coupon.uses}</Td>
              <Td>
                <Badge variant={coupon.enabled ? "success" : "default"}>
                  {coupon.enabled ? "Active" : "Paused"}
                </Badge>
              </Td>
              <Td>
                <button
                  type="button"
                  onClick={() =>
                    setCoupons((current) =>
                      current.map((c) => (c.code === coupon.code ? { ...c, enabled: !c.enabled } : c))
                    )
                  }
                  className="text-xs text-accent hover:underline"
                >
                  {coupon.enabled ? "Pause" : "Activate"}
                </button>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}