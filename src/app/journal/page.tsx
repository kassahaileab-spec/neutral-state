import type { Metadata } from "next";
import Link from "next/link";
import { NsImage } from "@/components/ui/media";
import { SectionHeading } from "@/components/ui/section-heading";
import { journalPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Stories from the neutral state — field notes from the Alps, material breakdowns and the philosophy behind zero-branding.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [featured, ...rest] = journalPosts;

  return (
    <div className="container-ns py-16 lg:py-24">
      <SectionHeading
        eyebrow="The Journal"
        title="Notes from the Neutral State"
        description="Design philosophy, Alpine field notes and the quiet engineering behind every piece."
      />

      <div className="mt-12">
        <Link
          href={`/journal/${featured.slug}`}
          className="group grid gap-6 border border-border bg-card p-4 lg:grid-cols-2 lg:items-center lg:p-6"
        >
          <NsImage
            src={featured.image}
            ratio="aspect-[16/9]"
            placeholderLabel={featured.title}
            className="transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="p-2 lg:p-4">
            <div className="mb-3 flex items-center gap-3 text-xs">
              <span className="font-display font-bold uppercase tracking-[0.25em] text-accent">
                {featured.category}
              </span>
              <span className="text-muted-foreground">
                {featured.date} · {featured.read}
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold uppercase tracking-tight group-hover:text-accent sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{featured.excerpt}</p>
            <span className="mt-4 inline-block font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent">
              Read the story →
            </span>
          </div>
        </Link>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link key={post.id} href={`/journal/${post.slug}`} className="group flex flex-col">
            <NsImage
              src={post.image}
              ratio="aspect-[16/10]"
              placeholderLabel={post.title}
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="mt-4 flex flex-1 flex-col">
              <div className="mb-2 flex items-center gap-3 text-xs">
                <span className="font-display font-bold uppercase tracking-[0.25em] text-accent">
                  {post.category}
                </span>
                <span className="text-muted-foreground">
                  {post.date} · {post.read}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold uppercase tracking-tight group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}