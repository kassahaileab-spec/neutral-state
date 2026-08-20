"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Smartphone, KeyRound } from "lucide-react";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function SecurityPage() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState({ current: "", next: "", confirm: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setPassword({ current: "", next: "", confirm: "" });
      setTimeout(() => setDone(false), 3000);
    }, 700);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Security</h2>
        <p className="text-sm text-muted">Manage your password and two-factor authentication.</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4 border border-border bg-card p-6">
        <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em]">
          <KeyRound size={15} className="text-accent" /> Change password
        </h3>
        <Field label="Current password">
          <Input
            type="password"
            value={password.current}
            onChange={(e) => setPassword({ ...password, current: e.target.value })}
            required
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="New password" hint="At least 8 characters">
            <Input
              type="password"
              value={password.next}
              onChange={(e) => setPassword({ ...password, next: e.target.value })}
              required
            />
          </Field>
          <Field label="Confirm new password">
            <Input
              type="password"
              value={password.confirm}
              onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
              required
            />
          </Field>
        </div>
        {done && (
          <p className="flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 size={15} /> Password updated.
          </p>
        )}
        <Button type="submit" disabled={loading} className="w-fit">
          {loading && <Loader2 size={15} className="animate-spin" />}
          Update password
        </Button>
      </form>

      <div className="border border-border bg-card p-6">
        <h3 className="mb-2 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em]">
          <Smartphone size={15} className="text-accent" /> Two-factor authentication
        </h3>
        <p className="mb-4 text-sm text-muted">
          Protect your account with an authenticator app. Recommended for reward members.
        </p>
        <Button variant="outline">Enable 2FA</Button>
      </div>
    </div>
  );
}