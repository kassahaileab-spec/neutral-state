import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const limit = Math.min(Number(searchParams.get("limit") ?? 12), 48);

  if (!q.trim()) {
    return NextResponse.json({ results: [] });
  }

  const results = searchProducts(q).slice(0, limit).map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    type: p.type,
    price: p.price,
    image: p.images[0] ?? null,
    rating: p.rating,
  }));

  return NextResponse.json({ query: q, results });
}