import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopClient } from "@/components/shop/shop-client";
import { collections, getCollectionProducts } from "@/lib/data";
import type { Category } from "@/lib/types";

const CATEGORY_META: Record<Category, { title: string; description: string }> = {
  Men: {
    title: "Men",
    description:
      "Engineered silhouettes for men — technical hoodies, parachute cargos and Alpine field shells built on the layer system.",
  },
  Women: {
    title: "Women",
    description:
      "Sculpted minimalism for women — architectural trenches, fluid trousers and technical outerwear with Alpine precision.",
  },
  Accessories: {
    title: "Accessories",
    description:
      "Neutral hardware — structured caps, technical crossbodies and merino essentials to complete the system.",
  },
};

export function generateStaticParams() {
  return ["men", "women", "accessories"].map((id) => ({ collection: id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;
  const collectionId = collection.charAt(0).toUpperCase() + collection.slice(1);
  const meta = CATEGORY_META[collectionId as Category];
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/shop/${collection}` },
  };
}

export default async function ShopCollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const collectionId = collection.charAt(0).toUpperCase() + collection.slice(1);
  const meta = CATEGORY_META[collectionId as Category];
  if (!meta) notFound();

  const collectionInfo = collections.find((c) => c.id === collection);

  return (
    <ShopClient
      products={getCollectionProducts(collection)}
      title={meta.title}
      description={collectionInfo?.tagline ? `${meta.description} ${collectionInfo.tagline}.` : meta.description}
    />
  );
}