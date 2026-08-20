import type { Metadata } from "next";
import { AccountNav } from "@/components/account/account-nav";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Neutral State account — orders, wishlist, addresses, rewards and security.",
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-ns py-10 lg:py-14">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-tight">My Account</h1>
        <p className="mt-1 text-sm text-muted">Manage your orders, profile and rewards.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="border border-border bg-card">
          <div className="border-b border-border p-4">
            <p className="text-sm font-semibold">Welcome back</p>
            <p className="text-xs text-muted-foreground">member@neutralstate.example.com</p>
          </div>
          <AccountNav />
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}