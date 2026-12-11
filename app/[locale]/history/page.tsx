import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "history");
}

export default async function HistoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.history;
  const copy = dict.history;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <div className="wrap">
        <div className="band">
          <Photo id="panorama" alt={dict.gallery.captions.panorama.alt} className="band-media" />
        </div>
      </div>
      {copy.sections.map((section) => (
        <section className="section" key={section.heading}>
          <div className="wrap-narrow stack">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{copy.timelineTitle}</h2>
          <ol className="timeline">
            {copy.timeline.map((item) => (
              <li key={item.year}>
                <p className="kicker">{item.year}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{copy.criteriaTitle}</h2>
          <ul className="criteria">
            {copy.criteria.map((item) => (
              <li className="panel" key={item.code}>
                <p className="kicker">{item.code}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{copy.dossierTitle}</h2>
          <dl className="dossier">
            {copy.dossierFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="ui">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </article>
  );
}
