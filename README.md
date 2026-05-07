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
