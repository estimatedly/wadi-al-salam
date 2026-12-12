import Link from "next/link";
import { FatihaBanner } from "@/components/FatihaBanner";
import { MemorialRegistry } from "@/components/MemorialRegistry";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import { articleCategoryLabels, articlePath, getArticles } from "@/lib/content/articles";
import { getUi } from "@/lib/content/ui";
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
  const ui = getUi(locale);
  const latest = getArticles(locale).slice(0, 3);
  const exploreIds = ["articles", "timeline", "glossary", "search", "memorial"] as const;

  return (
    <>
      <FatihaBanner copy={ui.fatiha} />
      <nav className="jump-nav wrap" aria-label={dict.siteName}>
        <a className="jump-btn" href="#surah-fatiha">
          <span>{ui.jump.fatiha}</span>
          <span className="jump-arrow" aria-hidden="true">↓</span>
        </a>
        <a className="jump-btn" href="#memorial-registry">
          <span>{ui.jump.memorial}</span>
          <span className="jump-arrow" aria-hidden="true">↓</span>
        </a>
      </nav>
      <p className="map-teaser">
        <Link href={localePath(locale, "sectors")}>
          <span aria-hidden="true">◎</span> {ui.sectorsMap.teaser} <span aria-hidden="true" className="map-teaser-arrow">→</span>
        </Link>
      </p>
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
      <section className="section memorial-home" id="memorial-registry">
        <div className="wrap">
          <p className="kicker">{ui.memorial.sectionKicker}</p>
          <h2>{ui.memorial.formTitle}</h2>
          <MemorialRegistry
            locale={locale}
            copy={ui.memorial}
            compact
            fullPageHref={localePath(locale, "memorial")}
          />
        </div>
      </section>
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
          <p className="kicker">{ui.nav.explore}</p>
          <h2>{ui.home.exploreTitle}</h2>
          <p className="lede">{ui.home.exploreLede}</p>
          <div className="card-grid explore-grid" style={{ marginTop: "1.2rem" }}>
            {exploreIds.map((id) => (
              <Link className="card" key={id} href={localePath(locale, id)}>
                <p className="kicker">{dict.nav[id]}</p>
                <p>{ui.home.cards[id]}</p>
              </Link>
            ))}
          </div>
          <h3 style={{ marginTop: "2rem", fontSize: "1.6rem" }}>{ui.home.latestArticles}</h3>
          <div className="article-grid compact">
            {latest.map((a) => (
              <Link className="article-card" key={a.slug} href={articlePath(locale, a.slug)}>
                <Photo id={a.coverImage} alt={a.title} />
                <div className="article-card-body">
                  <p className="article-meta ui">
                    <span className="badge">{articleCategoryLabels[locale][a.category]}</span>
                    <span>
                      {a.readingTimeMinutes} {ui.articles.minutes}
                    </span>
                  </p>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                </div>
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
