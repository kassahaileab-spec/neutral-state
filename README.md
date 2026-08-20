# Neutral State

**Engineered in Switzerland. Worn by the modern mind.**

A production-ready luxury fashion e-commerce platform — Swiss premium streetwear with zero branding,
technical construction and a minimal aesthetic. Built with Next.js 15 (App Router), TypeScript,
Tailwind CSS v4 and Zustand.

## Stack

- **Framework** — Next.js 15.5, React 19, App Router, Turbopack
- **Styling** — Tailwind CSS v4 (CSS-based config), Geist + Space Grotesk, GSAP + Framer Motion
- **State** — Zustand (cart, wishlist, compare, recently-viewed, UI), persisted to localStorage
- **Auth & database** — Supabase (email OTP + Google OAuth, RLS-protected tables)
- **Payments** — Stripe (Payment Element, Apple Pay / Google Pay, Checkout Sessions, webhooks)
- **CMS** — Sanity (optional; fetch-only client is wired, schemas provided)
- **Analytics** — Google Analytics, Vercel Analytics, Vercel Speed Insights

Everything runs in **demo mode** until you add keys — no provider required to explore the store.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command            | Description                       |
| ------------------ | --------------------------------- |
| `npm run dev`      | Start the dev server (Turbopack)  |
| `npm run build`    | Production build (Turbopack)      |
| `npm run start`    | Serve the production build        |
| `npm run lint`     | Run ESLint                        |
| `npx tsc --noEmit` | Type-check the project            |

## Configuration

Copy `.env.example` to `.env.local` and fill in the providers you want:

- **Supabase** — create a project, then run `supabase/schema.sql` in the SQL editor. Enables accounts,
  address book and order persistence.
- **Stripe** — add publishable + secret keys. For local webhooks run
  `stripe listen --forward-to localhost:3000/api/stripe/webhook`.
- **Sanity** — add a project ID. The storefront reads content via GROQ in `src/lib/sanity.ts`.

The store falls back gracefully when any provider is missing (checkout uses a demo mode, auth pages
show a "not configured" notice).

## Structure

```
src/
  app/            # Routes: shop, product, cart, checkout, account, admin, journal, legal…
  components/     # UI primitives, layout, cart, checkout, shop, product, admin, home
  lib/            # data (seed catalog), constants, env, money, stripe, supabase, sanity
  stores/         # Zustand stores
  sanity/         # Sanity schema definitions (Studio-compatible plain objects)
supabase/
  schema.sql      # Production tables: orders, newsletter, contact, profiles, addresses
```

## Content & product data

The seed catalog lives in `src/lib/data.ts` (18 products, 6 collections, 6 journal posts). Product
cards and page sections read from it. To drive the store from Sanity instead, map the fields in
`src/sanity/schemas.ts` to the existing `Product`/`Collection`/`JournalPost` types in `src/lib/types.ts`.

## Imagery

All image slots render a branded placeholder until you add your own files. The `NsImage` /
`PlaceholderBlock` components in `src/components/ui/media.tsx` accept a `src` — drop your images into
`public/` (e.g. `public/images/…`) and reference them, or point `src` at a remote URL configured in
`next.config.ts`.

Logo files are in `public/logo/logo-white.png` (default) and `public/logo/logo-black.png`.

## Pages

Storefront: homepage, shop (with filters/sort), collections, product detail (gallery, sizes, reviews,
related, bundle), search, wishlist, compare, cart, checkout (+ success), order tracking, journal,
about, contact, FAQ, shipping/returns, legal pages.

Customer: login, register, dashboard (orders, wishlist, addresses, rewards, returns, profile,
security, notifications).

Admin (`/admin`): overview with sales chart, products, orders, customers, inventory, coupons,
collections, analytics, blog/journal, emails, CMS.

## Deploy

Deploy to Vercel (`vercel` or connect the repo). Set the provider keys in Vercel's environment
variables. The `NEXT_PUBLIC_SITE_URL` variable controls canonical URLs, the sitemap and robots.txt.

## Disclaimer

Brand names, pricing and contact details in this codebase are placeholder demo data — replace them
before going live.