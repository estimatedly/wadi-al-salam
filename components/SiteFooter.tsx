import Link from "next/link";
import type { Dictionary } from "@/lib/content/types";
import { localePath, type Locale, type PageId } from "@/lib/site";

const footerIds: PageId[] = ["articles", "timeline", "glossary", "search", "memorial", "history", "visit", "faq"];

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{dict.siteName}</strong>
          <p>{dict.footer.blurb}</p>
          <p className="meta">{dict.footer.unescoNote}</p>
        </div>
        <nav className="footer-links ui" aria-label={dict.siteName}>
          {footerIds.map((id) => (
            <Link key={id} href={localePath(locale, id)}>
              {dict.nav[id]}
            </Link>
          ))}
        </nav>
        <div>
          <p>
            <Link href={`${localePath(locale, "gallery")}#credits`}>{dict.footer.credits}</Link>
          </p>
          <p className="meta">{dict.footer.photos}</p>
          <p className="meta">{dict.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
