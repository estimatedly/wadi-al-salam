import { JsonLd } from "@/components/JsonLd";
import { FaqList } from "@/components/FaqList";
import { PageHeader } from "@/components/PageHeader";
import { faqTopics, getUi } from "@/lib/content/ui";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "faq");
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.faq;
  const ui = getUi(locale);
  const allItems = [...dict.faq.items, ...ui.faq.extra];
  const topicIds = ["about", "heritage", "visiting", "etiquette", "graves"] as const;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <article>
      <JsonLd data={schema} />
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow">
          <p>{dict.faq.intro}</p>
          <div style={{ marginTop: "1rem" }}>
            <FaqList
              items={allItems.map((item, index) => ({ ...item, topic: faqTopics[index] ?? "about" }))}
              topics={topicIds.map((id) => ({ id, label: ui.faq.topics[id] }))}
              copy={{
                label: ui.filters.searchLabel,
                placeholder: ui.faq.searchPlaceholder,
                all: ui.filters.all,
                results: ui.filters.results,
                empty: ui.filters.empty,
              }}
            />
          </div>
        </div>
      </section>
    </article>
  );
}
