import type { Metadata } from "next";
import { ProductCard } from "@/components/ui/product-card";
import { searchProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Neutral State collection.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q ?? "";
  const results = query ? searchProducts(query) : [];

  return (
    <div className="container-ns py-12">
      <h1 className="mb-2 font-display text-3xl font-semibold uppercase tracking-tight">
        Search Results
      </h1>
      <p className="mb-10 text-sm text-muted">
        {query ? (
          <>
            {results.length} {results.length === 1 ? "result" : "results"} for{" "}
            <span className="font-semibold text-foreground">&quot;{query}&quot;</span>
          </>
        ) : (
          "Type a search term to find engineered pieces."
        )}
      </p>

      {results.length === 0 && query ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <p className="font-display text-xl font-semibold">Nothing found</p>
          <p className="text-sm text-muted">
            We couldn&apos;t find anything matching your search. Try &quot;hoodie&quot;,
            &quot;trench&quot; or &quot;merino&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}