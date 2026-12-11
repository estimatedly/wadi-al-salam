import Link from "next/link";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale, localePath, type PageId } from "@/lib/site";
import { notFound } from "next/navigation";

const previewIds = ["aerial", "domeNight", "mudDomes", "shrine"] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "home");
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.home;

  return (
    <>
      <section className="hero">
        <Photo id="aerial" alt={dict.gallery.captions.aerial.alt} className="hero-media" priority />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="kicker">{page.kicker}</p>
          <h1>{page.heading}</h1>
          <p className="hero-lede">{page.lede}</p>
          <div className="hero-actions">
            <Link className="button ui" href={localePath(locale, "visit")}>
              {dict.home.primaryCta}
            </Link>
            <Link className="button-ghost ui" href={localePath(locale, "history")}>
              {dict.home.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <dl className="facts">
          {dict.facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <b>{fact.value}</b>
              <strong className="ui">{fact.label}</strong>
              <span className="meta" style={{ display: "block" }}>
                {fact.note}
              </span>
            </div>
          ))}
        </dl>
      </div>
      <section className="section">
        <div className="wrap">
          <p className="kicker">{dict.navGroupGuide}</p>
          <h2>{dict.home.sectionsTitle}</h2>
          <p className="lede">{dict.home.sectionsLede}</p>
          <div className="card-grid" style={{ marginTop: "1.2rem" }}>
            {dict.home.cards.map((card) => (
              <Link className="card" key={card.id} href={localePath(locale, card.id as PageId)}>
                <p className="kicker">{dict.nav[card.id]}</p>
                <p>{card.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>{dict.home.landmarksTitle}</h2>
          <div className="feature-grid">
            {dict.home.featured.map((item) => {
              const [path, hash] = item.href.split("#");
              const slug = path.replace(/^\/+|\/+$/g, "") as "landmarks";
              const href = `${localePath(locale, slug)}${hash ? `#${hash}` : ""}`;
              return (
                <Link className="feature" key={item.title} href={href}>
                  <Photo id={item.image} alt={item.title} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "end" }}>
            <h2>{dict.home.galleryTitle}</h2>
            <Link className="ui" href={localePath(locale, "gallery")}>
              {dict.home.seeAll}
            </Link>
          </div>
          <div className="gallery-strip">
            {previewIds.map((id) => (
              <Link key={id} href={`${localePath(locale, "gallery")}#${id}`}>
                <Photo id={id} alt={dict.gallery.captions[id].alt} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap-narrow">
          <blockquote className="quote">
            <p>{dict.home.quote}</p>
          </blockquote>
          <p className="meta">{dict.home.quoteNote}</p>
        </div>
      </section>
      </>
  );
}
