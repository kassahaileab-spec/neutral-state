import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopClient } from "@/components/shop/shop-client";
import { collections, getCollectionProducts } from "@/lib/data";

const COLLECTION_META: Record<string, { title: string; description: string }> = {
  men: { title: "Men", description: "Engineered silhouettes for men, built on the Alpine layer system." },
  women: { title: "Women", description: "Sculpted minimalism for women with technical Swiss precision." },
  accessories: { title: "Accessories", description: "Neutral hardware and essentials to complete the system." },
  new: { title: "New Arrivals", description: "The latest pieces to land — just released and ready to wear." },
  bestsellers: { title: "Best Sellers", description: "The most-worn pieces in the Neutral State community." },
  drops: { title: "Limited Drops", description: "Small runs, premium materials, no restock. When it's gone, it's gone." },
};

export function generateStaticParams() {
  return Object.keys(COLLECTION_META).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const meta = COLLECTION_META[id];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/collection/${id}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const meta = COLLECTION_META[id];
  if (!meta) notFound();

  const collectionInfo = collections.find((c) => c.id === id);
  const products = getCollectionProducts(id);

  return (
    <ShopClient
      products={products}
      title={collectionInfo?.title ?? meta.title}
      description={meta.description}
    />
  );
}