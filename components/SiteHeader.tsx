"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localePath, otherLocale, swapLocalePath, type Locale, type PageId } from "@/lib/site";

type Item = { id: PageId; label: string; group: "guide" | "explore" | "visit" };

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
  exploreLabel,
  searchLabel,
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
  exploreLabel: string;
  searchLabel: string;
  items: Item[];
}) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const other = otherLocale(locale);
  const otherHref = swapLocalePath(pathname, other);
  const guide = items.filter((item) => item.group === "guide");
  const visit = items.filter((item) => item.group === "visit");
  const explore = items.filter((item) => item.group === "explore");
  const groups = [
    { key: "guide", label: guideLabel, entries: guide },
    { key: "explore", label: exploreLabel, entries: explore },
    { key: "visit", label: visitLabel, entries: visit },
  ];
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
            <Link className="search-toggle ui" href={localePath(locale, "search")} aria-label={searchLabel} title={searchLabel}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Link>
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
          {groups.map((group) => (
            <div className="nav-group" key={group.key}>
              <p className="nav-label">{group.label}</p>
              <NavLinks entries={group.entries} locale={locale} pathname={pathname} onNavigate={close} />
            </div>
          ))}
        </nav>
        {open ? (
          <nav className="nav-mobile ui" aria-label={siteName}>
            {groups.map((group) => (
              <div key={group.key}>
                <p className="nav-label">{group.label}</p>
                <NavLinks entries={group.entries} locale={locale} pathname={pathname} onNavigate={close} />
              </div>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
