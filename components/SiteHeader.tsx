"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localePath, otherLocale, swapLocalePath, type Locale, type PageId } from "@/lib/site";

type Item = { id: PageId; label: string; group: "guide" | "visit" };

function NavLinks({
  entries,
  locale,
  pathname,
  onNavigate,
}: {
  entries: Item[];
  locale: Locale;
  pathname: string;
  onNavigate: () => void;
}) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (
    <ul>
      {entries.map((item) => {
        const href = localePath(locale, item.id);
        return (
          <li key={item.id}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteHeader({
  locale,
  siteName,
  tagline,
  openMenu,
  closeMenu,
  languageLabel,
  otherLanguageName,
  guideLabel,
  visitLabel,
  items,
}: {
  locale: Locale;
  siteName: string;
  tagline: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  otherLanguageName: string;
  guideLabel: string;
  visitLabel: string;
  items: Item[];
}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const other = otherLocale(locale);
  const otherHref = swapLocalePath(pathname, other);
  const guide = items.filter((item) => item.group === "guide");
  const visit = items.filter((item) => item.group === "visit");
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-bar">
          <Link className="brand" href={localePath(locale, "home")}>
            <svg className="brand-mark" viewBox="0 0 36 36" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#164e4b" />
              <path
                d="M18 5.2 20.5 14 29.4 16.3 20.5 18.6 18 27.4 15.5 18.6 6.6 16.3 15.5 14Z"
                fill="#e7c98a"
              />
            </svg>
            <span>
              <strong>{siteName}</strong>
              <small className="ui">{tagline}</small>
            </span>
          </Link>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <Link className="lang-toggle ui" href={otherHref} hrefLang={other} lang={other}>
              <span className="sr">{languageLabel}</span>
              {otherLanguageName}
            </Link>
            <button
              className="menu-button ui"
              type="button"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? closeMenu : openMenu}
            </button>
          </div>
        </div>
        <nav className="nav-desktop ui" aria-label={siteName}>
          <p className="nav-label">{guideLabel}</p>
          <NavLinks entries={guide} locale={locale} pathname={pathname} onNavigate={close} />
          <p className="nav-label" style={{ marginTop: "0.55rem" }}>
            {visitLabel}
          </p>
          <NavLinks entries={visit} locale={locale} pathname={pathname} onNavigate={close} />
        </nav>
        {open ? (
          <nav className="nav-mobile ui" aria-label={siteName}>
            <div>
              <p className="nav-label">{guideLabel}</p>
              <NavLinks entries={guide} locale={locale} pathname={pathname} onNavigate={close} />
            </div>
            <div>
              <p className="nav-label">{visitLabel}</p>
              <NavLinks entries={visit} locale={locale} pathname={pathname} onNavigate={close} />
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
