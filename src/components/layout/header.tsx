"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { NAV_LINKS, CURRENCIES } from "@/lib/constants";
import { useCartStore } from "@/stores/cart";
import { useWishlistStore } from "@/stores/wishlist";
import { useUiStore } from "@/stores/ui";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const ANNOUNCEMENTS = [
  "Free worldwide shipping on orders over CHF 150",
  "Drop 03 — Alpine Field Shell. 50 units. No restock.",
  "Zero-branding. Engineered in Switzerland.",
];

function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % ANNOUNCEMENTS.length), 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="relative h-8 overflow-hidden bg-accent">
      <div
        className="flex h-full items-center justify-center transition-transform duration-500"
        style={{ transform: `translateY(-${index * 100}%)` }}
      >
        {ANNOUNCEMENTS.map((message, i) => (
          <p
            key={i}
            className="absolute flex h-8 w-full items-center justify-center px-4 text-center text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white"
            style={{ top: `${i * 100}%` }}
          >
            {message}
          </p>
        ))}
      </div>
    </div>
  );
}

function CurrencySwitcher() {
  const currency = useUiStore((s) => s.currency);
  const setCurrency = useUiStore((s) => s.setCurrency);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Select currency"
        aria-expanded={open}
        className="flex h-10 items-center gap-1 px-2 font-display text-[0.7rem] font-semibold uppercase tracking-widest text-muted transition-colors hover:text-foreground"
      >
        {currency}
        <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-1 w-44 border border-border bg-[#0d0d10] py-1">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  setCurrency(c.code);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors hover:bg-white/5",
                  currency === c.code ? "text-accent" : "text-muted"
                )}
              >
                <span className="font-display font-semibold">{c.code}</span>
                <span className="text-[0.65rem] text-muted-foreground">{c.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <AnnouncementBar />
      <div
        className={cn(
          "border-b border-border bg-background/85 backdrop-blur-xl transition-all duration-300",
          scrolled && "bg-background/95"
        )}
      >
        <div className="container-ns flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="grid h-10 w-10 place-items-center text-foreground"
            >
              <Menu size={20} />
            </button>
          </div>

          <Logo href="/" size="md" />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="hidden h-10 w-10 place-items-center text-muted transition-colors hover:text-foreground sm:grid"
            >
              <Search size={18} />
            </button>
            <span className="hidden sm:block">
              <CurrencySwitcher />
            </span>
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden h-10 w-10 place-items-center text-muted transition-colors hover:text-foreground sm:grid"
            >
              <User size={18} />
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className="relative hidden h-10 w-10 place-items-center text-muted transition-colors hover:text-foreground sm:grid"
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-accent font-display text-[0.55rem] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative grid h-10 w-10 place-items-center text-muted transition-colors hover:text-foreground"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-accent font-display text-[0.55rem] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}