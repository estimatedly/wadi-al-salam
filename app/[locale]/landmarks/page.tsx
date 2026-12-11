import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import type { ImageId } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

const imagesById: Record<string, ImageId> = {
  shrine: "shrine",
  hud: "turquoise",
  mahdi: "domeNight",
  sadiq: "domeNight",
  zayn: "aerial",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "landmarks");
}

export default async function LandmarksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.landmarks;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.landmarks.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      {dict.landmarks.items.map((item) => {
        const image = imagesById[item.id];
        return (
          <section className="section" id={item.id} key={item.id} style={{ paddingTop: 0 }}>
            <div className="wrap" style={{ display: "grid", gap: "1rem" }}>
              <Photo id={image} alt={dict.gallery.captions[image].alt} />
              <div className="wrap-narrow stack" style={{ width: "100%", margin: 0 }}>
                <h2>{item.title}</h2>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </article>
  );
}
