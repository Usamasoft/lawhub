# Global Rights & Legal Knowledge Hub

Production build: static export (`out/`) for Vercel or any static host.

## Commands

```bash
npm install
npm run build
npm run start
```

- `prebuild` / `predev` regenerates `public/search-index.json` and `public/robots.txt`.
- `postbuild` writes `out/sitemap.xml` from content files and `NEXT_PUBLIC_SITE_URL`.

## Environment

Copy [`.env.example`](.env.example) to `.env.local` for local development.

- `NEXT_PUBLIC_SITE_URL` — canonical site origin (no trailing slash), used in sitemap, JSON-LD, and `robots.txt`.
- `NEXT_PUBLIC_ADSENSE_CLIENT` — optional AdSense client ID; omit until approved.
- `INCLUDE_DRAFTS` — set `true` to include `status: "draft"` JSON in routes (default `false`).

## Content

JSON files live under `content/`. Add pages by adding validated JSON; use `npm run scaffold -- --type=rights --count=20` to create draft stubs.

## Vercel

This repo uses `output: 'export'` (static HTML in **`out/`**). The included [`vercel.json`](vercel.json) sets **`outputDirectory`: `out`** and **`framework`: `null`** so Vercel deploys it as a **static** site instead of the default Next.js server layout (which would 404 for this setup).

If you already created the project with the Next.js preset, open **Project → Settings → General → Build & Development Settings**, clear overrides that conflict, or redeploy after this `vercel.json` is on your default branch.

## SEO map (how this repo implements your checklist)

0. **Sitemap** — `npm run build` runs `scripts/generate-sitemap.mjs` after export and writes **`out/sitemap.xml`** (all published routes) using `NEXT_PUBLIC_SITE_URL`.

1. **On-page** — Unique `title` / `description`, exactly **100** `keywords` per route via `lib/seo/hundred-keywords.ts`, semantic headings, and a long **Extended legal reference manual** block (~**4000+** words) from `lib/seo/seo-longform-markdown.ts` rendered with `SeoLongFormSection`.

2. **Off-page** — Not automatable in static HTML: pursue reputable backlinks, digital PR, legal directories or university `.edu` references where appropriate, and consistent brand mentions. Track referring domains in Search Console.

3. **Technical** — Static export, absolute **canonical** URLs + `en` / `x-default` alternates in `buildPageMetadata`, `robots` defaults, `viewport.themeColor`, global **WebSite** + **Organization** JSON-LD (with `SearchAction`), `metadataBase`, and `formatDetection` flags.

4. **Semantic HTML** — `lang="en-US"`, `<main id="main-content">`, articles/sections on content pages, TOC-linked landmark for the longform block.

5. **Schema** — Per page: **Article**, **WebPage**, **BreadcrumbList**; optional **FAQPage** and **HowTo** (process guides). Globals: **WebSite**, **Organization**.

6. **Canonical links** — Every `buildPageMetadata` call sets `alternates.canonical` to the full absolute URL.

7. **100 keywords** — `buildOneHundredKeywords` guarantees up to **100** unique strings derived from hub stems plus page title/slug/context.

> **Editorial caution:** machine-expanded long copy is useful for internal completeness checks, but search engines may treat repetitive boilerplate as low value. Replace longform markdown with human-edited jurisdiction text when you move toward production SEO.
