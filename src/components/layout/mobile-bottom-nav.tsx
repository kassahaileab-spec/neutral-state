"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, Search, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useUiStore } from "@/stores/ui";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const openCart = useCartStore((s) => s.openCart);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);

  const item = (active: boolean) =>
    cn(
      "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[0.55rem] font-display font-semibold uppercase tracking-[0.15em] transition-colors",
      active ? "text-accent" : "text-muted hover:text-foreground"
    );

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
    >
      <div className="flex h-14 items-stretch">
        <Link href="/" className={item(pathname === "/")}>
          <Home size={18} />
          Home
        </Link>
        <Link href="/shop" className={item(pathname.startsWith("/shop"))}>
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 7l2-4h12l2 4M4 7h16v13a1 1 0 01-1 1H5a1 1 0 01-1-1V7zM4 7h16M9 11h6" />
          </svg>
          Shop
        </Link>
        <button type="button" onClick={() => setSearchOpen(true)} className={item(false)}>
          <Search size={18} />
          Search
        </button>
        <Link href="/wishlist" className={cn(item(pathname === "/wishlist"), "relative")}>
          <Heart size={18} />
          {wishlistCount > 0 && (
            <span className="absolute right-[18%] top-1 grid h-4 w-4 place-items-center rounded-full bg-accent font-display text-[0.55rem] font-bold text-white">
              {wishlistCount}
            </span>
          )}
          Saved
        </Link>
        <button type="button" onClick={openCart} className={cn(item(false), "relative")}>
          <ShoppingBag size={18} />
          {cartCount > 0 && (
            <span className="absolute right-[18%] top-1 grid h-4 w-4 place-items-center rounded-full bg-accent font-display text-[0.55rem] font-bold text-white">
              {cartCount}
            </span>
          )}
          Cart
        </button>
        <Link href="/account" className={item(pathname.startsWith("/account"))}>
          <User size={18} />
          Account
        </Link>
      </div>
    </nav>
  );
}