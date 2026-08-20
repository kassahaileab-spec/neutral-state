import Link from "next/link";
import { Gift, Star } from "lucide-react";

const TIERS = [
  { name: "Neutral", points: 0, perks: "250 signup bonus · Order tracking" },
  { name: "Graphite", points: 1000, perks: "+ Free express shipping on drops" },
  { name: "Silver", points: 5000, perks: "+ Early access to all drops (24h)" },
  { name: "Black", points: 15000, perks: "+ Private releases · Lifetime returns" },
];

export default function RewardsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-lg font-semibold uppercase tracking-wide">Rewards</h2>
        <p className="text-sm text-muted">Earn 10 points per CHF spent. 100 points = CHF 1.</p>
      </div>

      <div className="border border-accent/40 bg-accent/5 p-6">
        <div className="flex items-center gap-4">
          <Gift size={28} className="text-accent" />
          <div>
            <p className="font-display text-3xl font-semibold">2,480 points</p>
            <p className="text-sm text-muted">≈ CHF 24.80 in rewards · Tier: Silver</p>
          </div>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-accent" style={{ width: "49.6%" }} />
        </div>
        <p className="mt-2 text-xs text-muted">2,520 points to the Black tier</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className="border border-border bg-card p-5 transition-colors hover:border-accent/40"
          >
            <div className="mb-2 flex items-center justify-between">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em]">{tier.name}</p>
              <Star size={14} className="text-accent" />
            </div>
            <p className="text-xs text-muted">{tier.perks}</p>
            <p className="mt-2 font-display text-xs text-accent">{tier.points.toLocaleString()} pts</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        Points are credited when your order ships. See the{" "}
        <Link href="/faq" className="text-accent hover:underline">
          FAQ
        </Link>{" "}
        for full terms.
      </p>
    </div>
  );
}