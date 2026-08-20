"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";

export default function CheckEmailPage() {
  return (
    <div className="container-ns flex min-h-[70vh] items-center justify-center py-16">
      <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
        <Logo size="lg" />
        <span className="grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent">
          <MailCheck size={28} />
        </span>
        <div>
          <h1 className="font-display text-2xl font-semibold uppercase tracking-wide">
            Check your email
          </h1>
          <p className="mt-2 text-sm text-muted">
            We&apos;ve sent a confirmation link to your inbox. Click it to activate your account —
            then sign in to start earning rewards.
          </p>
        </div>
        <Link href="/account/login">
          <Button>Go to sign in</Button>
        </Link>
      </div>
    </div>
  );
}