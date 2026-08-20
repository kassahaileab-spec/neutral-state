import { createClient } from "@sanity/client";
import { env, hasSanity } from "@/lib/env";

export function getSanityClient() {
  if (!hasSanity) return null;
  return createClient({
    projectId: env.sanityProjectId!,
    dataset: env.sanityDataset,
    apiVersion: env.sanityApiVersion,
    useCdn: process.env.NODE_ENV === "production",
  });
}

export async function fetchSanityContent<T>(query: string, params?: Record<string, unknown>): Promise<T | null> {
  const client = getSanityClient();
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params as never);
  } catch (error) {
    console.error("[sanity] fetch failed", error);
    return null;
  }
}