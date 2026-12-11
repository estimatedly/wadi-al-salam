import Link from "next/link";
import type { Dictionary } from "@/lib/content/types";
import { localePath, type Locale } from "@/lib/site";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>{dict.siteName}</strong>
          <p>{dict.footer.blurb}</p>
          <p className="meta">{dict.footer.unescoNote}</p>
        </div>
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
