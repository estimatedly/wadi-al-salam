import type { MetadataRoute } from "next";
import { absoluteUrl, localePath, pages, type Locale } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ["ar", "en"];
  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: absoluteUrl(localePath(locale, page.id)),
      lastModified: "2026-12-11",
      changeFrequency: "monthly" as const,
      priority: page.id === "home" ? 1 : 0.7,
    })),
  );
}
