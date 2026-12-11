# وادي السلام · Wadi Al-Salam

A bilingual static guide to Wadi Al-Salam (وادي السلام) in Najaf: Arabic under `/ar/` and English under `/en/`. `/` sends the reader to `/ar/`.

## Develop

```bash
npm install
npm run dev
```

## Static export

```bash
npm run build
```

The site is written to `./out`. For a GitHub Pages project site, build with a base path:

```bash
NEXT_PUBLIC_BASE_PATH=/wadi-al-salam npm run build
```

`assetPath()` prefixes every file in `public/images/` with that path. Optional `NEXT_PUBLIC_SITE_URL` sets the absolute origin used in the sitemap, Open Graph tags, and JSON-LD.

## GitHub Pages

`.github/workflows/deploy.yml` builds with `NEXT_PUBLIC_BASE_PATH=/wadi-al-salam` and publishes `./out`. In the repository settings, choose GitHub Actions as the Pages source. If the repository name is not `wadi-al-salam`, change the base path in the workflow to `/<repository-name>`.

## Photographs

Images in `public/images/` are from Wikimedia Commons (CC BY, CC BY-SA, CC0, or public domain). Captions name the photographer and the licence. A few large originals were reduced for the web; the captions say so.

## Content added in the December 2026 expansion

- `lib/content/articles/` — 12 bilingual long-form articles (`/[locale]/articles/` and `/[locale]/articles/[slug]/`).
- `lib/content/timeline.ts`, `lib/content/glossary.ts` — the timeline and glossary pages; `lib/search-index.ts` feeds `/[locale]/search/`.
- `components/FatihaBanner.tsx` — Surah Al-Fatiha banner at the top of the home page. Audio: `public/audio/al-fatiha.mp3`, recitation by Aaqib Azeez (Hafs ʿan ʿAsim), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chapter_1,_Al-Fatiha_(Murattal)_-_Recitation_of_the_Holy_Qur%27an.mp3), CC0.
- `components/MemorialRegistry.tsx` — memorial registry (home page and `/[locale]/memorial/`). Visitor entries are stored in the visitor's own `localStorage`. Approved public entries go in `public/data/memorials.json` as `{ "id", "name", "relation"?, "note"?, "photo"?, "addedAt" }` objects (a `photo` path such as `/data/photos/x.jpg` is prefixed with the base path automatically).

Build for GitHub Pages with an absolute site URL:

```bash
NEXT_PUBLIC_BASE_PATH=/wadi-al-salam NEXT_PUBLIC_SITE_URL=https://estimatedly.github.io npm run build
```
