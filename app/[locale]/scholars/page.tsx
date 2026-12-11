import { PageHeader } from "@/components/PageHeader";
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
        <div className="wrap people-grid">
          {dict.scholars.people.map((person) => (
            <article className="person" key={person.name} style={{ padding: "1rem 1.05rem" }}>
              <h2 style={{ fontSize: "1.55rem", margin: "0 0 0.25rem" }}>{person.name}</h2>
              <p className="meta">{person.dates}</p>
              <p>{person.body}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
