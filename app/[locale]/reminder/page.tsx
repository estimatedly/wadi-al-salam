import { PageHeader } from "@/components/PageHeader";
import { ReminderTool } from "@/components/ReminderTool";
import { getDictionary } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "reminder");
}

export default async function ReminderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const page = dict.pages.reminder;

  return (
    <article>
      <PageHeader kicker={page.kicker} heading={page.heading} lede={page.lede} />
      <section className="section">
        <div className="wrap-narrow stack">
          {dict.reminder.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ReminderTool copy={dict.reminder} />
        </div>
      </section>
    </article>
  );
}
