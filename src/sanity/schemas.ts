/**
 * Sanity schema definitions for Neutral State.
 *
 * These are plain-object schema descriptors compatible with the Sanity Studio
 * `defineType` format. To run the Sanity Studio locally, install the `sanity`
 * package (requires React ^19.2) and a `sanity.config.ts` that imports these
 * schemas — see README.md "Content management (Sanity)".
 *
 * The storefront never imports these files; it reads published content via
 * `src/lib/sanity.ts` (GROQ queries against `@sanity/client`).
 */

export interface FieldDef {
  name: string;
  title: string;
  type: string;
  description?: string;
  required?: boolean;
  options?: Record<string, unknown>;
  of?: { type: string; title?: string; name?: string; options?: Record<string, unknown>; fields?: FieldDef[]; to?: { type: string }[] }[];
  fields?: FieldDef[];
}

export interface SchemaDef {
  name: string;
  title: string;
  type: string;
  fields: FieldDef[];
}

const imageField = (name = "image", title = "Image"): FieldDef => ({
  name,
  title,
  type: "image",
  options: { hotspot: true },
  description: "Leave empty to use the placeholder graphic on the storefront.",
});

const slugField = (source: string): FieldDef => ({
  name: "slug",
  title: "Slug",
  type: "slug",
  options: { source },
});

export const productSchema: SchemaDef = {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", required: true },
    slugField("name"),
    { name: "tagline", title: "Tagline", type: "string", description: "Short line shown under the product name." },
    { name: "category", title: "Category", type: "string", options: { list: ["men", "women", "accessories"] }, required: true },
    { name: "type", title: "Type", type: "string", description: "e.g. Jacket, Hoodie, T-Shirt" },
    { name: "description", title: "Description", type: "text" },
    imageField("coverImage", "Cover image"),
    { name: "gallery", title: "Gallery", type: "array", of: [{ type: "image" }], description: "Leave empty for placeholder gallery." },
    { name: "price", title: "Price (CHF)", type: "number", required: true },
    { name: "compareAtPrice", title: "Compare-at price (CHF)", type: "number", description: "Shows a strikethrough if higher than price." },
    { name: "colors", title: "Colours", type: "array", of: [{ type: "string" }] },
    { name: "sizes", title: "Sizes", type: "array", of: [{ type: "string" }] },
    { name: "stock", title: "Stock", type: "object", fields: [{ name: "xs", title: "XS", type: "number" }, { name: "s", title: "S", type: "number" }, { name: "m", title: "M", type: "number" }, { name: "l", title: "L", type: "number" }, { name: "xl", title: "XL", type: "number" }, { name: "xxl", title: "XXL", type: "number" }] },
    { name: "featured", title: "Featured in Best Sellers", type: "boolean" },
    { name: "limited", title: "Limited drop", type: "boolean" },
    { name: "onSale", title: "On sale", type: "boolean" },
    { name: "isNew", title: "New arrival", type: "boolean" },
    { name: "rating", title: "Rating (0–5)", type: "number" },
    { name: "reviewCount", title: "Review count", type: "number" },
    { name: "material", title: "Material", type: "string" },
    { name: "care", title: "Care instructions", type: "string" },
    { name: "fit", title: "Fit", type: "string" },
    { name: "sustainability", title: "Sustainability", type: "string" },
    { name: "shipping", title: "Shipping note", type: "string" },
  ],
};

export const collectionSchema: SchemaDef = {
  name: "collection",
  title: "Collection",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", required: true },
    slugField("title"),
    { name: "tagline", title: "Tagline", type: "string" },
    { name: "description", title: "Description", type: "text" },
    imageField("coverImage", "Cover image"),
    { name: "sortOrder", title: "Sort order", type: "number" },
    { name: "featured", title: "Featured on homepage", type: "boolean" },
    { name: "products", title: "Products", type: "array", of: [{ type: "reference", to: [{ type: "product" }] }] },
  ],
};

export const journalSchema: SchemaDef = {
  name: "journal",
  title: "Journal",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", required: true },
    slugField("title"),
    { name: "category", title: "Category", type: "string", options: { list: ["Philosophy", "Design", "Materials", "Studio", "Drops", "News"] } },
    { name: "date", title: "Date", type: "date" },
    { name: "excerpt", title: "Excerpt", type: "text" },
    imageField("coverImage", "Cover image"),
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }] },
  ],
};

export const pageSchema: SchemaDef = {
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", required: true },
    slugField("title"),
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }] },
  ],
};

export const schemas = [productSchema, collectionSchema, journalSchema, pageSchema];