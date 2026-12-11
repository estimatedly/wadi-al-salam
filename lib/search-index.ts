import type { SearchEntry } from "@/components/SiteSearch";
import { getDictionary } from "@/lib/content";
import { articlePath, getArticles } from "@/lib/content/articles";
import { glossaryTerms } from "@/lib/content/glossary";
import { timelineEvents } from "@/lib/content/timeline";
import { getUi } from "@/lib/content/ui";
import { placeIds } from "@/lib/places";
import { localePath, type Locale } from "@/lib/site";

export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const entries: SearchEntry[] = [];
  for (const a of getArticles(locale)) {
    entries.push({ type: "article", title: a.title, text: `${a.subtitle}. ${a.summary}`, href: articlePath(locale, a.slug) });
    for (const s of a.sections) {
      entries.push({
        type: "article",
        title: `${a.title} — ${s.heading}`,
        text: s.paragraphs.join(" "),
        href: `${articlePath(locale, a.slug)}#${s.id}`,
      });
    }
  }
  dict.scholars.people.forEach((p, i) =>
    entries.push({ type: "scholar", title: p.name, text: `${p.dates}. ${p.body}`, href: `${localePath(locale, "scholars")}#scholar-${i + 1}` }),
  );
  for (const item of dict.landmarks.items) {
    entries.push({ type: "place", title: item.title, text: item.paragraphs.join(" "), href: `${localePath(locale, "landmarks")}#${item.id}` });
  }
  for (const id of placeIds) {
    const place = dict.sectors.places[id];
    entries.push({ type: "place", title: place.name, text: `${place.summary} ${place.detail}`, href: localePath(locale, "sectors") });
  }
  for (const e of timelineEvents) {
    const t = e[locale];
    entries.push({ type: "timeline", title: `${t.date} — ${t.title}`, text: t.body, href: `${localePath(locale, "timeline")}#${e.id}` });
  }
  for (const g of glossaryTerms) {
    entries.push({
      type: "glossary",
      title: locale === "ar" ? `${g.arabic} (${g.translit})` : `${g.english} — ${g.arabic} (${g.translit})`,
      text: g[locale],
      href: `${localePath(locale, "glossary")}#term-${g.id}`,
    });
  }
  [...dict.faq.items, ...ui.faq.extra].forEach((f, i) =>
    entries.push({ type: "faq", title: f.question, text: f.answer, href: `${localePath(locale, "faq")}#faq-${i + 1}` }),
  );
  return entries;
}
