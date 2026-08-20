import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { NsImage } from "@/components/ui/media";
import { ShareButton } from "@/components/journal/share-button";
import { getJournalPost, journalPosts } from "@/lib/data";

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: `${post.title} · Neutral State Journal`,
      description: post.excerpt,
      publishedTime: post.date,
      section: post.category,
    },
    alternates: { canonical: `/journal/${post.slug}` },
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    wordCount: post.body.join(" ").split(" ").length,
    author: { "@type": "Organization", name: "Neutral State" },
  };

  const others = journalPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="container-ns py-12 lg:py-16">
        <Link
          href="/journal"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} /> All stories
        </Link>

        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-xs">
            <span className="font-display font-bold uppercase tracking-[0.25em] text-accent">
              {post.category}
            </span>
            <span className="text-muted-foreground">
              {post.date} · {post.read} read
            </span>
          </div>

          <h1 className="text-balance font-display text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{post.excerpt}</p>

          <div className="mt-8">
            <NsImage src={post.image} ratio="aspect-[16/9]" placeholderLabel={post.title} />
          </div>

          <div className="mt-8 flex flex-col gap-5">
            {post.body.map((paragraph, i) => (
              <p key={i} className="text-[0.95rem] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
            <p className="text-xs text-muted-foreground">Neutral State — Engineered for the modern mind</p>
            <ShareButton />
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-12">
          <h2 className="mb-6 font-display text-xl font-semibold uppercase tracking-wide">
            More from the journal
          </h2>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {others.map((other) => (
              <Link key={other.id} href={`/journal/${other.slug}`} className="group">
                <NsImage
                  src={other.image}
                  ratio="aspect-[16/10]"
                  placeholderLabel={other.title}
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <p className="mt-3 text-xs font-display font-bold uppercase tracking-[0.2em] text-accent">
                  {other.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold leading-snug group-hover:text-accent">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}