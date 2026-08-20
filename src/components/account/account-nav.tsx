"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  Gift,
  RotateCcw,
  User,
  ShieldCheck,
  Bell,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", label: "Overview", icon: LayoutDashboard },
  { href: "/account/orders", label: "Order History", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/rewards", label: "Rewards", icon: Gift },
  { href: "/account/returns", label: "Returns", icon: RotateCcw },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/security", label: "Security", icon: ShieldCheck },
  { href: "/account/notifications", label: "Notifications", icon: Bell },
];

export function AccountNav() {
  const pathname = usePathname();

  async function signOut() {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <nav className="flex flex-col">
      {LINKS.map((link) => {
        const Icon = link.icon;
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 border-l-2 px-4 py-3 text-sm transition-colors",
              active
                ? "border-accent bg-accent/5 text-foreground"
                : "border-transparent text-muted hover:bg-white/[0.03] hover:text-foreground"
            )}
          >
            <Icon size={16} className={active ? "text-accent" : ""} />
            {link.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={signOut}
        className="flex items-center gap-3 border-l-2 border-transparent px-4 py-3 text-left text-sm text-muted transition-colors hover:bg-white/[0.03] hover:text-red-400"
      >
        <LogOut size={16} />
        Sign out
      </button>
    </nav>
  );
}