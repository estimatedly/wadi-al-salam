import type { Metadata } from "next";
import { getDictionary } from "@/lib/content";
import { images } from "@/lib/images";
import {
  absoluteUrl,
  isLocale,
  localePath,
  type PageId,
} from "@/lib/site";

export function pageMetadata(locale: string, page: PageId): Metadata {
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const meta = dict.pages[page];
  const path = localePath(locale, page);
  const image = images.aerial;
  const imageUrl = absoluteUrl(`/images/${image.file}`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: {
        ar: localePath("ar", page),
        en: localePath("en", page),
        "x-default": localePath("ar", page),
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      siteName: dict.siteName,
      locale: locale === "ar" ? "ar_IQ" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_IQ"],
      type: "website",
      images: [
        {
          url: imageUrl,
          width: image.width,
          height: image.height,
          alt: dict.gallery.captions.aerial.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [imageUrl],
    },
  };
}
