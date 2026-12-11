import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

const formImages = ["mudDomes", "cityEdge", "epigraphy", "tiles"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "architecture");
}

export default async function ArchitecturePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.architecture;
  const copy = dict.architecture;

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
      {copy.forms.map((form, index) => (
        <section className="section" key={form.title} style={{ paddingTop: 0 }}>
          <div className="wrap" style={{ display: "grid", gap: "1.2rem" }}>
            <div className="stack">
              <p className="arabic-name">{form.arabicName}</p>
              <h2>{form.title}</h2>
              {form.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Photo id={formImages[index]} alt={dict.gallery.captions[formImages[index]].alt} />
          </div>
        </section>
      ))}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap-narrow stack">
          <h2>{copy.epigraphyTitle}</h2>
          {copy.epigraphy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Photo id="inscriptions" alt={dict.gallery.captions.inscriptions.alt} />
        </div>
      </section>
    </article>
  );
}
