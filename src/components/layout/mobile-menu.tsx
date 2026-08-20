"use client";

import Link from "next/link";
import { Sheet } from "@/components/ui/sheet";
import { Logo } from "@/components/ui/logo";
import { NAV_LINKS } from "@/lib/constants";
import { useUiStore } from "@/stores/ui";
import { Search } from "lucide-react";

export function MobileMenu() {
  const open = useUiStore((s) => s.mobileMenuOpen);
  const setOpen = useUiStore((s) => s.setMobileMenuOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);

  return (
    <Sheet open={open} onClose={() => setOpen(false)} side="left" widthClass="max-w-sm">
      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="border-b border-border px-5 py-5">
          <Logo href="/" size="sm" onClick={() => setOpen(false)} />
        </div>
        <nav className="flex flex-col">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-border px-5 py-4 font-display text-sm font-semibold uppercase tracking-[0.25em] text-foreground transition-colors hover:text-accent"
            >
              <span>{link.label}</span>
              <span className="text-[0.6rem] text-muted-foreground">0{i + 1}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(true);
              setOpen(false);
            }}
            className="flex items-center gap-3 border-b border-border px-5 py-4 font-display text-sm font-semibold uppercase tracking-[0.25em] text-foreground transition-colors hover:text-accent"
          >
            <Search size={16} /> Search
          </button>
        </nav>
        <div className="mt-auto p-5">
          <p className="text-[0.62rem] uppercase tracking-[0.3em] text-muted-foreground">
            Engineered in Switzerland
          </p>
        </div>
      </div>
    </Sheet>
  );
}