export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

/** URL prefix for GitHub Pages project sites. Empty at the domain root. */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/$/,
  "",
);

/** Absolute origin used for Open Graph, sitemap, and JSON-LD. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.github.io"
).replace(/\/$/, "");

export const pages = [
  { id: "home", slug: "" },
  { id: "history", slug: "history" },
  { id: "architecture", slug: "architecture" },
  { id: "landmarks", slug: "landmarks" },
  { id: "scholars", slug: "scholars" },
  { id: "traditions", slug: "traditions" },
  { id: "visit", slug: "visit-guide" },
  { id: "gallery", slug: "gallery" },
  { id: "sectors", slug: "sectors" },
  { id: "fatiha", slug: "fatiha" },
  { id: "reminder", slug: "reminder" },
  { id: "faq", slug: "faq" },
  { id: "articles", slug: "articles" },
  { id: "timeline", slug: "timeline" },
  { id: "glossary", slug: "glossary" },
  { id: "search", slug: "search" },
  { id: "memorial", slug: "memorial" },
] as const;

export type PageId = (typeof pages)[number]["id"];

export function pageSlug(id: PageId): string {
  return pages.find((page) => page.id === id)?.slug ?? "";
}

export function localePath(locale: Locale, id: PageId = "home"): string {
  const slug = pageSlug(id);
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

/** Prefix a public-folder path so images survive a GitHub Pages subpath. */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

/** Absolute URL, including the base path when one is configured. */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${assetPath(path)}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export function swapLocalePath(pathname: string, target: Locale): string {
  const trimmed = pathname.replace(/\/+$/, "") || "/";
  const match = trimmed.match(/^\/(ar|en)(\/.*)?$/);
  const rest = match?.[2] ?? "";
  const suffix = rest && rest !== "/" ? rest : "";
  return `/${target}${suffix}/`;
}
