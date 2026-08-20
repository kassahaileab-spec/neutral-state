"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { Input, Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/env";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginValues) {
    setError("");
    setLoading(true);
    const supabase = createClient();
    if (!supabase) {
      setError("Authentication is not configured. Add Supabase env vars to enable login.");
      setLoading(false);
      return;
    }
    const { error: authError } = await supabase.auth.signInWithPassword(values);
    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }
    router.push(searchParams.get("next") ?? "/account");
    router.refresh();
  }

  async function continueAsGuest() {
    router.push("/checkout");
  }

  return (
    <div className="container-ns flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-4">
          <Logo size="lg" />
          <h1 className="font-display text-2xl font-semibold uppercase tracking-wide">Sign In</h1>
          <p className="text-sm text-muted">Welcome back to the neutral state.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Field label="Email" htmlFor="email" error={errors.email?.message}>
            <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
          </Field>
          <Field label="Password" htmlFor="password" error={errors.password?.message}>
            <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
          </Field>

          <div className="flex justify-end">
            <Link
              href="/account/forgot-password"
              className="text-xs text-accent underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {error && (
            <p className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" disabled={loading} className="w-full">
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Mail size={15} />}
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        {hasSupabase && (
          <>
            <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
            </div>
            <button
              type="button"
              onClick={async () => {
                const supabase = createClient();
                if (supabase) {
                  await supabase.auth.signInWithOAuth({ provider: "google" });
                }
              }}
              className="flex w-full items-center justify-center gap-3 border border-border py-3.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M21.35 11.1H12v3.8h5.4c-.55 2.4-2.4 3.9-5.4 3.9a6 6 0 110-12c1.5 0 2.9.55 4 1.5l2.8-2.8A9.8 9.8 0 0012 2a10 10 0 100 20c5.6 0 9.8-3.9 9.8-9.4 0-.6-.06-1.05-.45-1.5z" />
              </svg>
              Continue with Google
            </button>
          </>
        )}

        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-sm text-muted">
            New here?{" "}
            <Link href="/account/register" className="text-accent underline-offset-4 hover:underline">
              Create an account
            </Link>
          </p>
          <button
            type="button"
            onClick={continueAsGuest}
            className="flex items-center gap-2 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Continue as guest <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-40 text-center text-sm text-muted">Loading…</div>}>
      <LoginInner />
    </Suspense>
  );
}