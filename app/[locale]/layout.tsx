import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { getDictionary } from "@/lib/content";
import { isLocale } from "@/lib/site";

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <Shell locale={locale} dict={dict}>
      {children}
    </Shell>
  );
}
