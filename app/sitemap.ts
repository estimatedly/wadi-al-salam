import type { MetadataRoute } from "next";
import { articlePath, articles } from "@/lib/content/articles";
import { absoluteUrl, localePath, pages, type Locale } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales: Locale[] = ["ar", "en"];
  const pageEntries = locales.flatMap((locale) =>
    pages.map((page) => ({
      url: absoluteUrl(localePath(locale, page.id)),
      lastModified: "2026-12-11",
      changeFrequency: "monthly" as const,
      priority: page.id === "home" ? 1 : page.id === "articles" ? 0.8 : 0.7,
    })),
  );
  const articleEntries = locales.flatMap((locale) =>
    articles.map((article) => ({
      url: absoluteUrl(articlePath(locale, article.slug)),
      lastModified: article.publishedDate,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  );
  return [...pageEntries, ...articleEntries];
}
