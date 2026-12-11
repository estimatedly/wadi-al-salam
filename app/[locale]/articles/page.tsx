import { ArticlesHub } from "@/components/ArticlesHub";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { articleCategoryIds, articleCategoryLabels, articlePath, getArticles } from "@/lib/content/articles";
import { getUi } from "@/lib/content/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "articles");
}

export default async function ArticlesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const page = dict.pages.articles;
  const labels = articleCategoryLabels[locale];
  const list = getArticles(locale);
  const items = list.map((a) => ({
    slug: a.slug,
    href: articlePath(locale, a.slug),
    title: a.title,
    subtitle: a.subtitle,
    summary: a.summary,
    category: a.category,
    categoryLabel: labels[a.category],
    minutes: a.readingTimeMinutes,
    image: a.coverImage,
  }));
  const used = articleCategoryIds.filter((id) => list.some((a) => a.category === id));
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.title,
    description: page.description,
    inLanguage: locale,
    hasPart: list.map((a) => ({
      "@type": "Article",
      headline: a.title,
      url: absoluteUrl(articlePath(locale, a.slug)),
    })),
  };

  return (
    <article>
      <JsonLd data={schema} />
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <p className="meta" style={{ maxWidth: "48rem" }}>{ui.articles.note}</p>
          <ArticlesHub
            items={items}
            categories={used.map((id) => ({ id, label: labels[id] }))}
            copy={{
              label: ui.filters.searchLabel,
              placeholder: ui.articles.searchPlaceholder,
              all: ui.filters.all,
              results: ui.filters.results,
              empty: ui.filters.empty,
              minutes: ui.articles.minutes,
              read: ui.articles.read,
            }}
          />
        </div>
      </section>
    </article>
  );
}
