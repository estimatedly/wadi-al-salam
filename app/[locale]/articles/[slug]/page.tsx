import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/lib/content";
import { articleCategoryLabels, articlePath, articles, getArticle, getArticles } from "@/lib/content/articles";
import { getUi } from "@/lib/content/ui";
import { images } from "@/lib/images";
import { absoluteUrl, isLocale, localePath } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getArticle(locale, slug);
  if (!article) return {};
  const dict = getDictionary(locale);
  const path = articlePath(locale, slug);
  const image = images[article.coverImage];
  const imageUrl = absoluteUrl(`/images/${image.file}`);
  const title = `${article.title} | ${dict.siteName}`;
  return {
    title,
    description: article.summary,
    alternates: {
      canonical: path,
      languages: { ar: articlePath("ar", slug), en: articlePath("en", slug), "x-default": articlePath("ar", slug) },
    },
    openGraph: {
      title,
      description: article.summary,
      url: path,
      siteName: dict.siteName,
      locale: locale === "ar" ? "ar_IQ" : "en_US",
      type: "article",
      publishedTime: article.publishedDate,
      images: [{ url: imageUrl, width: image.width, height: image.height, alt: article.title }],
    },
    twitter: { card: "summary_large_image", title, description: article.summary, images: [imageUrl] },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getArticle(locale, slug);
  if (!article) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const all = getArticles(locale);
  const index = all.findIndex((a) => a.slug === slug);
  const prev = index > 0 ? all[index - 1] : undefined;
  const next = index < all.length - 1 ? all[index + 1] : undefined;
  const related = article.related
    .map((s) => all.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const image = images[article.coverImage];
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-IQ" : "en-GB", { dateStyle: "long" }).format(
    new Date(`${article.publishedDate}T12:00:00Z`),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    alternativeHeadline: article.subtitle,
    description: article.summary,
    inLanguage: locale,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    image: [absoluteUrl(`/images/${image.file}`)],
    mainEntityOfPage: absoluteUrl(articlePath(locale, slug)),
    articleSection: articleCategoryLabels[locale][article.category],
    author: { "@type": "Organization", name: dict.siteName },
    publisher: { "@type": "Organization", name: dict.siteName },
    about: { "@type": "Place", name: locale === "ar" ? "وادي السلام" : "Wadi Al-Salam" },
  };

  return (
    <article className="article-page">
      <JsonLd data={schema} />
      <header className="page-hero wrap-narrow">
        <p className="kicker">
          <Link href={localePath(locale, "articles")}>{dict.nav.articles}</Link>
          {" · "}
          {articleCategoryLabels[locale][article.category]}
        </p>
        <h1>{article.title}</h1>
        <p className="lede">{article.subtitle}</p>
        <p className="meta ui">
          {ui.articles.published} {date} · {article.readingTimeMinutes} {ui.articles.minutes}
        </p>
      </header>
      <div className="wrap">
        <div className="band article-cover">
          <Photo id={article.coverImage} alt={dict.gallery.captions[article.coverImage].alt} className="band-media" priority />
        </div>
        <p className="meta" style={{ marginTop: "0.4rem" }}>
          {dict.gallery.captions[article.coverImage].caption} — {image.photographer}, {image.license}
        </p>
      </div>
      <div className="wrap article-layout">
        <aside className="toc panel ui" aria-label={ui.articles.contents}>
          <p className="nav-label">{ui.articles.contents}</p>
          <ol>
            {article.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.heading}</a>
              </li>
            ))}
            <li>
              <a href="#takeaways">{ui.articles.takeaways}</a>
            </li>
          </ol>
        </aside>
        <div className="prose">
          <p className="article-summary">{article.summary}</p>
          {article.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section id="takeaways" className="takeaways">
            <h2>{ui.articles.takeaways}</h2>
            <ul>
              {article.takeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <nav className="prev-next ui" aria-label={ui.articles.allArticles}>
            {prev ? (
              <Link href={articlePath(locale, prev.slug)} className="card">
                <span className="meta">{ui.articles.previous}</span>
                <strong>{prev.title}</strong>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={articlePath(locale, next.slug)} className="card">
                <span className="meta">{ui.articles.next}</span>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <h2>{ui.articles.related}</h2>
          <div className="article-grid compact">
            {related.map((a) => (
              <Link className="article-card" href={articlePath(locale, a.slug)} key={a.slug}>
                <Photo id={a.coverImage} alt={a.title} />
                <div className="article-card-body">
                  <p className="article-meta ui">
                    <span className="badge">{articleCategoryLabels[locale][a.category]}</span>
                    <span>
                      {a.readingTimeMinutes} {ui.articles.minutes}
                    </span>
                  </p>
                  <h3>{a.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            <Link className="button-quiet ui" href={localePath(locale, "articles")}>
              {ui.articles.allArticles}
            </Link>
          </p>
        </div>
      </section>
    </article>
  );
}
