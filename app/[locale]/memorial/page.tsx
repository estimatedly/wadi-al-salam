import { MemorialRegistry } from "@/components/MemorialRegistry";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/content";
import { getUi } from "@/lib/content/ui";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "memorial");
}

export default async function MemorialPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const page = dict.pages.memorial;
  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section" style={{ paddingTop: "1rem" }} id="memorial-registry">
        <div className="wrap">
          <MemorialRegistry locale={locale} copy={ui.memorial} />
        </div>
      </section>
    </article>
  );
}
