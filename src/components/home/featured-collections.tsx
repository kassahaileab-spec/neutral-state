import Link from "next/link";
import { NsImage } from "@/components/ui/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { collections } from "@/lib/data";

export function FeaturedCollections() {
  return (
    <section className="container-ns py-20 lg:py-28">
      <div className="mb-10 flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Collections"
          title="Curated by Design"
          description="Engineered silhouettes, sculpted minimalism and neutral hardware — organised into collections built for the modern wardrobe."
        />
        <Link
          href="/shop"
          className="hidden shrink-0 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent hover:underline underline-offset-4 sm:block"
        >
          View all →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
        {collections.map((collection, i) => (
          <Link
            key={collection.id}
            href={`/collection/${collection.id}`}
            className={`group relative overflow-hidden bg-card ${
              i === 0 || i === 3 ? "row-span-2" : ""
            }`}
          >
            <NsImage
              src=""
              ratio={i === 0 || i === 3 ? "h-full min-h-[26rem]" : "aspect-[3/4]"}
              placeholderLabel={collection.title}
              className="transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 lg:p-6">
              <div>
                <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white lg:text-xl">
                  {collection.title}
                </h3>
                <p className="text-xs text-white/60">{collection.tagline}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center border border-white/40 text-white transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}