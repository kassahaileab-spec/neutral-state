"use client";

import { useUiStore } from "@/stores/ui";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/utils";

export function Money({
  amount,
  className,
  strikethrough,
}: {
  amount: number;
  className?: string;
  strikethrough?: boolean;
}) {
  const currency = useUiStore((s) => s.currency);
  return (
    <span className={cn(strikethrough && "line-through text-muted-foreground", className)}>
      {formatMoney(amount, currency)}
    </span>
  );
}

export function MoneyServer({ amount, currency = "CHF", className }: { amount: number; currency?: string; className?: string }) {
  return <span className={className}>{formatMoney(amount, currency)}</span>;
}