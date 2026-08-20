import { AdminPageHeader } from "@/components/admin/admin-ui";
import { NsImage } from "@/components/ui/media";
import { collections, products } from "@/lib/data";
import { getCollectionProducts } from "@/lib/data";

export default function AdminCollectionsPage() {
  return (
    <div>
      <AdminPageHeader title="Collections" description="How your storefront is organised." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {collections.map((collection) => {
          const count = getCollectionProducts(collection.id).length;
          return (
            <div key={collection.id} className="group overflow-hidden border border-border bg-card">
              <div className="relative">
                <NsImage src="" ratio="aspect-[16/10]" placeholderLabel={collection.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                    {collection.title}
                  </h3>
                  <p className="text-xs text-white/60">{collection.tagline}</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4">
                <p className="text-sm text-muted">
                  {count} {count === 1 ? "product" : "products"}
                </p>
                <span className="text-xs text-accent">Edit →</span>
              </div>
            </div>
          );
        })}
        <div className="grid place-items-center border border-dashed border-border bg-card/50 p-6">
          <button type="button" className="font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted hover:text-accent">
            + Create collection
          </button>
        </div>
      </div>

      <p className="mt-6 text-xs text-muted-foreground">
        Catalog total: {products.length} products across {collections.length} collections.
      </p>
    </div>
  );
}