import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center gap-1 font-display text-[0.55rem] font-bold uppercase tracking-[0.25em] px-2.5 py-1",
  {
    variants: {
      variant: {
        default: "bg-white/10 text-foreground border border-border",
        accent: "bg-accent/15 text-accent border border-accent/40",
        outline: "border border-border text-muted",
        bestseller: "bg-white text-black",
        new: "bg-accent text-white",
        limited: "bg-silver text-black",
        soldout: "bg-black text-white border border-border",
        low: "bg-amber-500/15 text-amber-400 border border-amber-500/40",
        success: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/40",
        danger: "bg-red-500/15 text-red-400 border border-red-500/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}