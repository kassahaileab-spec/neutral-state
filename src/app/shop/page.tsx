import type { Metadata } from "next";
import { ShopClient } from "@/components/shop/shop-client";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Shop the full Neutral State collection — engineered hoodies, technical outerwear, merino knitwear and neutral hardware. Premium Swiss streetwear.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <ShopClient
      products={products}
      title="Shop All"
      description="The complete Neutral State collection. Zero branding, technical fabrics and Swiss precision — in every silhouette we make."
    />
  );
}