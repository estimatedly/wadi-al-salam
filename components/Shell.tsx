import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { Dictionary } from "@/lib/content/types";
import { getUi } from "@/lib/content/ui";
import { absoluteUrl, localePath, type Locale, type PageId } from "@/lib/site";

const guideIds: PageId[] = [
  "history",
  "architecture",
  "landmarks",
  "scholars",
  "traditions",
  "visit",
  "gallery",
];

const exploreIds: PageId[] = ["articles", "timeline", "glossary", "search"];

const visitIds: PageId[] = ["sectors", "memorial", "fatiha", "reminder", "faq"];

export function Shell({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const ui = getUi(locale);
  const items = [...guideIds, ...exploreIds, ...visitIds].map((id) => ({
    id,
    label: dict.nav[id],
    group: guideIds.includes(id)
      ? ("guide" as const)
      : exploreIds.includes(id)
        ? ("explore" as const)
        : ("visit" as const),
  }));

  const place = {
    "@context": "https://schema.org",
    "@type": "Cemetery",
    name: locale === "ar" ? "وادي السلام" : "Wadi Al-Salam",
    alternateName: locale === "ar" ? "Wadi Al-Salam" : "وادي السلام",
    description: dict.pages.home.description,
    url: absoluteUrl(localePath(locale, "home")),
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "ar" ? "النجف" : "Najaf",
      addressRegion: locale === "ar" ? "محافظة النجف" : "Najaf Governorate",
      addressCountry: "IQ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 32.0055,
      longitude: 44.315,
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: dict.siteName,
    description: dict.pages.home.description,
    url: absoluteUrl(localePath(locale, "home")),
    inLanguage: ["ar", "en"],
  };

  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="locale-root">
      <JsonLd data={place} />
      <JsonLd data={website} />
      <a className="skip ui" href="#content">
        {dict.skip}
      </a>
      <SiteHeader
        locale={locale}
        siteName={dict.siteName}
        tagline={dict.tagline}
        openMenu={dict.openMenu}
        closeMenu={dict.closeMenu}
        languageLabel={dict.languageLabel}
        otherLanguageName={dict.otherLanguageName}
        guideLabel={dict.navGroupGuide}
        visitLabel={dict.navGroupVisit}
        exploreLabel={ui.nav.explore}
        searchLabel={dict.nav.search}
        items={items}
      />
      <main id="content">{children}</main>
      <SiteFooter locale={locale} dict={dict} />
    </div>
  );
}
