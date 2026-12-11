import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/site";
import { ar } from "@/lib/content/ar";
import { en } from "@/lib/content/en";
import type { Dictionary } from "@/lib/content/types";

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: string): Dictionary {
  if (!isLocale(locale)) notFound();
  return dictionaries[locale];
}

export type { Dictionary } from "@/lib/content/types";
