import type { Locale } from "@/lib/site";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";
import { part4 } from "./part4";
import type { ArticleCategoryId, ArticleSource, ArticleText } from "./types";

export type { ArticleCategoryId, ArticleSource, ArticleText } from "./types";

export const articles: ArticleSource[] = [...part1, ...part2, ...part3, ...part4];

export const articleCategoryIds: ArticleCategoryId[] = [
  "history",
  "heritage",
  "architecture",
  "scholarship",
  "traditions",
  "visiting",
  "preservation",
];

export const articleCategoryLabels: Record<Locale, Record<ArticleCategoryId, string>> = {
  ar: {
    history: "التاريخ والرواية",
    heritage: "التراث واليونسكو",
    architecture: "العمارة والنقوش",
    scholarship: "العلم والأعلام",
    traditions: "التقاليد والزيارة",
    visiting: "دليل عملي",
    preservation: "الحفظ والتوثيق",
  },
  en: {
    history: "History & tradition",
    heritage: "Heritage & UNESCO",
    architecture: "Architecture & epigraphy",
    scholarship: "Scholarship & figures",
    traditions: "Customs & visitation",
    visiting: "Practical guide",
    preservation: "Preservation",
  },
};

export type Article = ArticleText & {
  slug: string;
  category: ArticleCategoryId;
  publishedDate: string;
  coverImage: ArticleSource["coverImage"];
  related: string[];
  readingTimeMinutes: number;
};

function readingTime(text: ArticleText, locale: Locale): number {
  const all = [text.summary, ...text.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...text.takeaways].join(" ");
  const words = all.split(/\s+/).filter(Boolean).length;
  const perMinute = locale === "ar" ? 140 : 200;
  return Math.max(3, Math.round(words / perMinute));
}

export function localizeArticle(source: ArticleSource, locale: Locale): Article {
  const text = source[locale];
  return {
    ...text,
    slug: source.slug,
    category: source.category,
    publishedDate: source.publishedDate,
    coverImage: source.coverImage,
    related: source.related,
    readingTimeMinutes: readingTime(text, locale),
  };
}

export function getArticles(locale: Locale): Article[] {
  return articles.map((a) => localizeArticle(a, locale));
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  const source = articles.find((a) => a.slug === slug);
  return source ? localizeArticle(source, locale) : undefined;
}

export function articlePath(locale: Locale, slug: string): string {
  return `/${locale}/articles/${slug}/`;
}
