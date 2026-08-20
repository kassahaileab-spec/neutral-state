"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Input, Select, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function ReturnsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    orderId: "",
    email: "",
    reason: "Sizing",
    details: "",
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Returns</h2>
        <p className="text-sm text-muted">
          30-day returns on unworn items. Limited drops are exchange-only.
        </p>
      </div>

      {submitted ? (
        <div className="flex flex-col items-center gap-4 border border-emerald-500/40 bg-emerald-500/5 p-10 text-center">
          <CheckCircle2 size={32} className="text-emerald-400" />
          <p className="font-display text-base font-semibold">Return request submitted</p>
          <p className="text-sm text-muted">
            A prepaid return label has been sent to your email. Refunds are issued within 5 business
            days of arrival.
          </p>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Submit another
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-5 border border-border bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Order number">
              <Input
                value={form.orderId}
                onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                placeholder="NS-10482"
                required
              />
            </Field>
            <Field label="Email used at checkout">
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </Field>
            <Field label="Return reason">
              <Select value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })}>
                <option>Sizing</option>
                <option>Fit / cut not as expected</option>
                <option>Changed my mind</option>
                <option>Damaged or defective</option>
                <option>Other</option>
              </Select>
            </Field>
          </div>
          <Field label="Details (optional)">
            <textarea
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              placeholder="Tell us anything we should know…"
              className="min-h-[100px] w-full border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </Field>
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 size={15} className="animate-spin" />}
            Submit return request
          </Button>
        </form>
      )}
    </div>
  );
}