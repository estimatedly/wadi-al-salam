import { GlossaryView } from "@/components/GlossaryView";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { glossaryCategoryIds, glossaryCategoryLabels, glossaryTerms } from "@/lib/content/glossary";
import { getUi } from "@/lib/content/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, isLocale, localePath } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "glossary");
}

export default async function GlossaryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const page = dict.pages.glossary;
  const labels = glossaryCategoryLabels[locale];
  const other = locale === "ar" ? "en" : "ar";
  const items = glossaryTerms.map((term) => ({
    id: term.id,
    arabic: term.arabic,
    translit: term.translit,
    english: term.english,
    category: term.category,
    categoryLabel: labels[term.category],
    text: term[locale],
    otherText: term[other],
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: page.title,
    url: absoluteUrl(localePath(locale, "glossary")),
    hasDefinedTerm: glossaryTerms.map((term) => ({
      "@type": "DefinedTerm",
      name: locale === "ar" ? term.arabic : `${term.english} (${term.translit})`,
      description: term[locale],
    })),
  };
  return (
    <article>
      <JsonLd data={schema} />
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <GlossaryView
            items={items}
            categories={glossaryCategoryIds.map((id) => ({ id, label: labels[id] }))}
            copy={{
              label: ui.filters.searchLabel,
              placeholder: ui.glossary.searchPlaceholder,
              all: ui.filters.all,
              terms: ui.glossary.terms,
              empty: ui.filters.empty,
              translit: ui.glossary.translit,
              english: ui.glossary.english,
            }}
          />
        </div>
      </section>
    </article>
  );
}
