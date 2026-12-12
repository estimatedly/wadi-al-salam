import { PageHeader } from "@/components/PageHeader";
import { SectorsExplorer } from "@/components/SectorsExplorer";
import { getDictionary } from "@/lib/content";
import { getUi } from "@/lib/content/ui";
import { directionsUrl, placeKeywords, placePoints } from "@/lib/places";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "sectors");
}

export default async function SectorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.sectors;
  const places = placePoints.map((point) => {
    const copy = dict.sectors.places[point.id];
    return {
      id: point.id,
      name: copy.name,
      summary: copy.summary,
      keywords: placeKeywords[point.id],
      detail: copy.detail,
      category: point.category,
      categoryLabel: dict.sectors.categories[point.category],
      lat: point.lat,
      lng: point.lng,
      directions: directionsUrl(point.lat, point.lng),
    };
  });

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.sectors.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="wrap" style={{ marginTop: "1.3rem" }}>
          <SectorsExplorer
            places={places}
            tools={getUi(locale).sectorsMap}
            locale={locale}
            copy={{
              searchLabel: dict.sectors.searchLabel,
              searchPlaceholder: dict.sectors.searchPlaceholder,
              all: dict.sectors.all,
              results: dict.sectors.results,
              empty: dict.sectors.empty,
              directions: dict.sectors.directions,
              approximate: dict.sectors.approximate,
              mapLabel: dict.sectors.mapLabel,
              closeDetail: dict.sectors.closeDetail,
              categories: (["landmark", "approach", "quarter"] as const).map((id) => ({
                id,
                label: dict.sectors.categories[id],
              })),
            }}
          />
        </div>
      </section>
    </article>
  );
}
