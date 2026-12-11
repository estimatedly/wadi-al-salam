import { FatihaWall } from "@/components/FatihaWall";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "fatiha");
}

export default async function FatihaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.fatiha;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.fatiha.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="kicker">{dict.fatiha.translationLabel}</p>
          <p className="meta">{dict.fatiha.translationNote}</p>
          <FatihaWall copy={dict.fatiha} locale={locale} />
        </div>
      </section>
    </article>
  );
}
