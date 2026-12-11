import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "visit");
}

export default async function VisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.visit;
  const copy = dict.visit;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {copy.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{copy.seasonsTitle}</h2>
          <ul className="season-list">
            {copy.seasons.map((season) => (
              <li className="panel" key={season.title}>
                <h3>{season.title}</h3>
                <p>{season.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap-narrow stack">
          <h2>{copy.approachTitle}</h2>
          {copy.approach.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap-narrow">
          <h2>{copy.etiquetteTitle}</h2>
          <ul>
            {copy.etiquette.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" id="duas" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{copy.duasTitle}</h2>
          <p className="lede">{copy.duasLede}</p>
          <div className="stack" style={{ marginTop: "1rem" }}>
            {copy.duas.map((dua) => (
              <article className="dua" key={dua.title} style={{ padding: "1rem 1.05rem" }}>
                <h3>{dua.title}</h3>
                <p className="arabic" lang="ar" dir="rtl">
                  {dua.arabic}
                </p>
                <p lang="en" dir="ltr">
                  {dua.translation}
                </p>
                <p className="meta">{dua.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap-narrow stack">
          <h2>{copy.familiesTitle}</h2>
          {copy.families.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>{copy.internationalTitle}</h2>
          {copy.international.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </article>
  );
}
