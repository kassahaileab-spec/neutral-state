"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/account/security`,
      });
    }
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="container-ns flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-4">
          <Logo size="lg" />
          <h1 className="font-display text-2xl font-semibold uppercase tracking-wide">Reset Password</h1>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-4 border border-border bg-card p-8 text-center">
            <CheckCircle2 size={32} className="text-emerald-400" />
            <p className="text-sm text-muted">
              If an account exists for <span className="text-foreground">{email}</span>, a reset link
              is on its way. Check your inbox.
            </p>
            <Link href="/account/login" className="text-xs text-accent hover:underline">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <p className="text-sm text-muted">
              Enter your email and we&apos;ll send you a secure reset link.
            </p>
            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </Field>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 size={15} className="animate-spin" />}
              Send reset link
            </Button>
            <Link href="/account/login" className="text-center text-xs text-muted hover:text-accent">
              Back to sign in
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}