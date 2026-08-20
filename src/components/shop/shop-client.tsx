"use client";

import { useMemo, useRef, useState, useCallback, useEffect } from "react";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ui/product-card";
import { ProductCardSkeleton } from "@/components/ui/skeleton";
import { NsImage } from "@/components/ui/media";
import type { Product } from "@/lib/types";
import { getColors, getProductTypes } from "@/lib/data";
import { cn } from "@/lib/utils";

export type SortKey = "newest" | "popular" | "price-asc" | "price-desc" | "alphabetical";
export type ViewMode = "grid" | "list";

const PAGE_SIZE = 8;
const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "newest", label: "Newest" },
  { key: "popular", label: "Popular" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "alphabetical", label: "Alphabetical" },
];

interface ShopFilters {
  categories: string[];
  types: string[];
  colors: string[];
  sizes: string[];
  maxPrice: number | null;
  availability: string[];
}

export function ShopClient({ products, title = "Shop All", description }: { products: Product[]; title?: string; description?: string }) {
  const types = getProductTypes();
  const colors = getColors();

  const [filters, setFilters] = useState<ShopFilters>({
    categories: [],
    types: [],
    colors: [],
    sizes: [],
    maxPrice: null,
    availability: [],
  });
  const [sort, setSort] = useState<SortKey>("newest");
  const [view, setView] = useState<ViewMode>("grid");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [showFilters, setShowFilters] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const allSizesAvailable = useMemo(() => {
    const sizeList = [
      ...new Set(products.flatMap((p) => p.sizes.map((s) => s))),
    ].sort();
    return sizeList;
  }, [products]);

  const maxProductPrice = useMemo(
    () => Math.max(...products.map((p) => p.price)),
    [products]
  );

  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.types.length > 0) {
      result = result.filter((p) => filters.types.includes(p.type));
    }
    if (filters.colors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => filters.colors.includes(c.name)));
    }
    if (filters.sizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => filters.sizes.includes(s)));
    }
    if (filters.maxPrice !== null) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.availability.length > 0) {
      if (filters.availability.includes("in-stock")) {
        result = result.filter((p) => Object.values(p.stock).some((n) => n > 0));
      }
      if (filters.availability.includes("on-sale")) {
        result = result.filter((p) => p.comparePrice > p.price);
      }
    }

    switch (sort) {
      case "newest":
        result.sort((a, b) => new Date(b.release).getTime() - new Date(a.release).getTime());
        break;
      case "popular":
        result.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "alphabetical":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return result;
  }, [products, filters, sort]);

  const toggle = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const activeFilterCount =
    filters.categories.length +
    filters.types.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.maxPrice !== null ? 1 : 0) +
    filters.availability.length;

  const hasMore = visible < filtered.length;
  const loadMore = useCallback(() => setVisible((v) => v + PAGE_SIZE), []);

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore, filtered.length]);

  function resetFilters() {
    setFilters({
      categories: [],
      types: [],
      colors: [],
      sizes: [],
      maxPrice: null,
      availability: [],
    });
    setVisible(PAGE_SIZE);
  }

  const FilterGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="border-b border-border py-5">
      <h3 className="mb-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-foreground">
        {title}
      </h3>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );

  const Checkbox = ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted transition-colors hover:text-foreground">
      <span
        className={cn(
          "grid h-4 w-4 place-items-center border transition-colors",
          checked ? "border-accent bg-accent" : "border-border"
        )}
      >
        {checked && <X size={9} className="text-white" />}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  );

  const filtersPanel = (
    <div className="flex flex-col">
      <FilterGroup title="Category">
        {["Men", "Women", "Accessories"].map((category) => (
          <Checkbox
            key={category}
            label={category}
            checked={filters.categories.includes(category)}
            onChange={() =>
              setFilters((f) => ({ ...f, categories: toggle(f.categories, category) }))
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Type">
        {types.map((type) => (
          <Checkbox
            key={type}
            label={type}
            checked={filters.types.includes(type)}
            onChange={() => setFilters((f) => ({ ...f, types: toggle(f.types, type) }))}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-1.5">
          {allSizesAvailable.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, sizes: toggle(f.sizes, size) }))}
              className={cn(
                "min-w-9 border px-2 py-1.5 text-xs transition-all",
                filters.sizes.includes(size)
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-foreground"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                onClick={() => setFilters((f) => ({ ...f, colors: toggle(f.colors, color.name) }))}
                className={cn(
                  "h-7 w-7 rounded-full border-2 transition-all",
                  active ? "border-accent ring-2 ring-accent/30" : "border-white/20 hover:border-white/50"
                )}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Price">
        <input
          type="range"
          min={0}
          max={maxProductPrice}
          step={10}
          value={filters.maxPrice ?? maxProductPrice}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              maxPrice: e.target.value === String(maxProductPrice) ? null : Number(e.target.value),
            }))
          }
          className="w-full accent-[#2e6bff]"
          aria-label="Maximum price"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>CHF 0</span>
          <span>{filters.maxPrice ? `Max CHF ${filters.maxPrice}` : `Up to CHF ${maxProductPrice}`}</span>
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <Checkbox
          label="In stock"
          checked={filters.availability.includes("in-stock")}
          onChange={() =>
            setFilters((f) => ({ ...f, availability: toggle(f.availability, "in-stock") }))
          }
        />
        <Checkbox
          label="On sale"
          checked={filters.availability.includes("on-sale")}
          onChange={() =>
            setFilters((f) => ({ ...f, availability: toggle(f.availability, "on-sale") }))
          }
        />
      </FilterGroup>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="mt-5 border border-border py-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted transition-colors hover:border-accent hover:text-accent"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="container-ns py-10 lg:py-14">
      <div className="mb-8 flex flex-col gap-3">
        <span className="flex items-center gap-2 font-display text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-6 bg-accent" /> Storefront
        </span>
        <h1 className="font-display text-3xl font-semibold uppercase tracking-tight lg:text-4xl">
          {title}
        </h1>
        {description && <p className="max-w-2xl text-sm text-muted">{description}</p>}
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center gap-2 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent lg:hidden"
          >
            <SlidersHorizontal size={15} />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
          <p className="hidden font-display text-[0.65rem] uppercase tracking-[0.2em] text-muted sm:block">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex border border-border">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setView("grid")}
              className={cn("grid h-9 w-9 place-items-center transition-colors", view === "grid" ? "bg-white text-black" : "text-muted hover:text-foreground")}
            >
              <LayoutGrid size={14} />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setView("list")}
              className={cn("grid h-9 w-9 place-items-center transition-colors", view === "list" ? "bg-white text-black" : "text-muted hover:text-foreground")}
            >
              <List size={14} />
            </button>
          </div>
          <label className="sr-only" htmlFor="sort">Sort products</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as SortKey);
              setVisible(PAGE_SIZE);
            }}
            className="h-9 border border-border bg-background px-3 text-xs text-foreground focus:border-accent focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{filtersPanel}</aside>

        {showFilters && (
          <div className="border border-border bg-[#0a0a0c] p-5 lg:hidden">
            {filtersPanel}
          </div>
        )}

        <div>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <p className="font-display text-xl font-semibold">No products match</p>
              <p className="text-sm text-muted">Try removing a filter or two.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="border border-border px-6 py-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-foreground hover:border-accent hover:text-accent"
              >
                Reset filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
              {filtered.slice(0, visible).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <ul className="flex flex-col divide-y divide-border">
              {filtered.slice(0, visible).map((product) => (
                <li key={product.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-6">
                  <NsImage
                    src={product.images[0]}
                    ratio="aspect-[3/4] w-full sm:w-28"
                    placeholderLabel={product.name}
                  />
                  <div className="flex-1">
                    <ProductCard product={product} />
                  </div>
                </li>
              ))}
            </ul>
          )}

          {hasMore && (
            <>
              <div ref={loadMoreRef} className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={loadMore}
                  className="border border-border px-8 py-3.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Load more
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}