"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Money } from "@/components/ui/price";
import { NsImage } from "@/components/ui/media";
import { useUiStore } from "@/stores/ui";
import { searchProducts } from "@/lib/data";

const POPULAR = ["Tech Hoodie", "Parachute Cargo", "Alp Trench", "Crossbody", "Merino", "Limited Drops"];

export function SearchOverlay() {
  const open = useUiStore((s) => s.searchOpen);
  const setOpen = useUiStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      inputRef.current?.focus();
      const stored = localStorage.getItem("ns-search-history");
      if (stored) setHistory(JSON.parse(stored));
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const results = query.trim() ? searchProducts(query).slice(0, 8) : [];

  function submit(term: string) {
    const q = term.trim();
    if (!q) return;
    const next = [q, ...history.filter((h) => h !== q)].slice(0, 5);
    setHistory(next);
    localStorage.setItem("ns-search-history", JSON.stringify(next));
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[85] bg-black/70 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mx-auto mt-0 max-h-[90vh] w-full max-w-2xl overflow-hidden border-b border-border bg-[#0a0a0c] p-0 sm:mt-16 sm:border"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <div className="flex items-center gap-3 border-b border-border px-5">
              <Search size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit(query)}
                placeholder="Search the collection…"
                aria-label="Search products"
                className="h-14 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="grid h-9 w-9 place-items-center text-muted hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-5">
              {!query.trim() ? (
                <div className="space-y-6">
                  {history.length > 0 && (
                    <section>
                      <h3 className="mb-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted">
                        Recent searches
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {history.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => submit(term)}
                            className="border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </section>
                  )}
                  <section>
                    <h3 className="mb-3 flex items-center gap-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted">
                      <TrendingUp size={13} /> Popular searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => submit(term)}
                          className="border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </section>
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="mb-1 font-display text-base font-semibold">No results</p>
                  <p className="text-sm text-muted">
                    Nothing matched &quot;{query}&quot;. Try a different term.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-4 py-3 transition-colors hover:bg-white/[0.03]"
                      >
                        <NsImage
                          src={product.images[0]}
                          ratio="aspect-square w-14"
                          placeholderLabel={product.name}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{product.name}</p>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">
                            {product.type}
                          </p>
                        </div>
                        <span className="font-display text-sm">
                          <Money amount={product.price} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}