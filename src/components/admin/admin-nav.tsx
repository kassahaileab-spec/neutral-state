"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Boxes,
  Ticket,
  BarChart3,
  FileText,
  Newspaper,
  Send,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/collections", label: "Collections", icon: FileText },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/blog", label: "Journal", icon: Newspaper },
  { href: "/admin/emails", label: "Email Campaigns", icon: Send },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-3">
      <Link
        href="/"
        className="mb-2 flex items-center gap-2 px-3 py-2 text-xs text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft size={13} /> Back to store
      </Link>
      {LINKS.map((link) => {
        const Icon = link.icon;
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors",
              active
                ? "bg-accent/10 font-medium text-accent"
                : "text-muted hover:bg-white/[0.03] hover:text-foreground"
            )}
          >
            <Icon size={16} />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}