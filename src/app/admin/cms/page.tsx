import { AdminPageHeader } from "@/components/admin/admin-ui";
import { hasSanity } from "@/lib/env";
import { NsImage } from "@/components/ui/media";

export default function AdminCmsPage() {
  return (
    <div>
      <AdminPageHeader
        title="CMS"
        description="Sanity-powered content management."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { title: "Products", desc: "Catalog, pricing, variants and imagery", count: "18" },
          { title: "Collections", desc: "Storefront merchandising and ordering", count: "6" },
          { title: "Journal", desc: "Editorial stories and campaign pages", count: "6" },
          { title: "Pages", desc: "Static content, legal and support pages", count: "14" },
        ].map((block) => (
          <div key={block.title} className="border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em]">{block.title}</h3>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/10 font-display text-xs font-bold text-accent">
                {block.count}
              </span>
            </div>
            <p className="text-sm text-muted">{block.desc}</p>
            <button
              type="button"
              className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent hover:underline"
            >
              Open in Sanity →
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border border-dashed border-border bg-card/50 p-6">
        <p className="text-sm text-muted">
          {hasSanity
            ? "Sanity Studio is connected. Content edits publish to the live storefront."
            : "Sanity Studio not configured. Set NEXT_PUBLIC_SANITY_PROJECT_ID to enable live CMS content."}
        </p>
        <NsImage src="" ratio="aspect-[21/9]" placeholderLabel="Sanity Studio preview" />
      </div>
    </div>
  );
}