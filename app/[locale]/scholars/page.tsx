import { PageHeader } from "@/components/PageHeader";
import { ScholarsList } from "@/components/ScholarsList";
import { getUi, scholarEras } from "@/lib/content/ui";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "scholars");
}

export default async function ScholarsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.scholars;
  const ui = getUi(locale);
  const eraIds = ["classical", "renewal", "modern"] as const;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.scholars.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="meta">{dict.scholars.note}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ScholarsList
            people={dict.scholars.people.map((person, index) => ({ ...person, era: scholarEras[index] ?? "modern" }))}
            eras={eraIds.map((id) => ({ id, label: ui.scholars.eras[id] }))}
            copy={{
              label: ui.filters.searchLabel,
              placeholder: ui.scholars.searchPlaceholder,
              all: ui.filters.all,
              results: ui.filters.results,
              empty: ui.filters.empty,
            }}
          />
        </div>
      </section>
    </article>
  );
}
