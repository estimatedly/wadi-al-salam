import { PageHeader } from "@/components/PageHeader";
import { TimelineView } from "@/components/TimelineView";
import { getDictionary } from "@/lib/content";
import { eraIds, eraLabels, timelineEvents } from "@/lib/content/timeline";
import { getUi } from "@/lib/content/ui";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "timeline");
}

export default async function TimelinePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const ui = getUi(locale);
  const page = dict.pages.timeline;
  const labels = eraLabels[locale];
  const items = timelineEvents.map((event) => ({
    id: event.id,
    era: event.era,
    eraLabel: labels[event.era],
    ...event[locale],
  }));
  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap-narrow">
          <TimelineView
            items={items}
            eras={eraIds.map((id) => ({ id, label: labels[id] }))}
            copy={{ label: ui.timeline.filterLabel, all: ui.filters.all, events: ui.timeline.events }}
          />
        </div>
      </section>
    </article>
  );
}
