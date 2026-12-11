import type { ImageId } from "@/lib/images";

export type ArticleCategoryId =
  | "history"
  | "heritage"
  | "architecture"
  | "scholarship"
  | "traditions"
  | "visiting"
  | "preservation";

export type ArticleSection = { id: string; heading: string; paragraphs: string[] };

export type ArticleText = {
  title: string;
  subtitle: string;
  summary: string;
  sections: ArticleSection[];
  takeaways: string[];
};

export type ArticleSource = {
  slug: string;
  category: ArticleCategoryId;
  publishedDate: string;
  coverImage: ImageId;
  related: string[];
  ar: ArticleText;
  en: ArticleText;
};
