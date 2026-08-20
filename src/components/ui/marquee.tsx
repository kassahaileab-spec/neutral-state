import { cn } from "@/lib/utils";

const ITEMS = [
  "Engineered for the modern mind",
  "Free shipping over CHF 150",
  "Zero branding. Just the cut.",
  "Swiss precision",
  "Limited drops. No restock.",
  "Organic cotton · Recycled nylon · Traceable merino",
];

export function Marquee({ className, reverse }: { className?: string; reverse?: boolean }) {
  const track = [...ITEMS, ...ITEMS];
  return (
    <div className={cn("relative overflow-hidden border-y border-border py-4", className)}>
      <div
        className={cn("marquee-track flex w-max items-center gap-8", reverse && "[animation-direction:reverse]")}
      >
        {track.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xs font-medium uppercase tracking-[0.35em] text-muted">
              {item}
            </span>
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-accent/70" fill="currentColor">
              <path d="M6 0l1.6 4.4L12 6 7.6 7.6 6 12 4.4 7.6 0 6l4.4-1.6z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}