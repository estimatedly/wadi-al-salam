import { PageHeader } from "@/components/PageHeader";
import { SiteSearch } from "@/components/SiteSearch";
import { getDictionary } from "@/lib/content";
import { getUi } from "@/lib/content/ui";
import { buildSearchIndex } from "@/lib/search-index";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "search");
}

export default async function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const page = dict.pages.search;
  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap-narrow">
          <SiteSearch
            entries={buildSearchIndex(locale)}
            copy={{
              label: ui.filters.searchLabel,
              placeholder: ui.search.placeholder,
              hint: ui.search.hint,
              results: ui.filters.results,
              empty: ui.filters.empty,
              types: ui.search.types,
            }}
          />
        </div>
      </section>
    </article>
  );
}
