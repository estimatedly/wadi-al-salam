"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { normalize } from "@/components/FilterBar";

export type SearchType = "article" | "scholar" | "place" | "timeline" | "glossary" | "faq";
export type SearchEntry = { type: SearchType; title: string; text: string; href: string };

function excerpt(text: string, q: string): string {
  if (text.length <= 220) return text;
  const at = normalize(text).indexOf(q);
  if (at < 0) return `${text.slice(0, 200)}…`;
  const start = Math.max(0, at - 80);
  return `${start > 0 ? "…" : ""}${text.slice(start, start + 220)}…`;
}

export function SiteSearch({
  entries,
  copy,
}: {
  entries: SearchEntry[];
  copy: {
    label: string;
    placeholder: string;
    hint: string;
    results: string;
    empty: string;
    types: Record<SearchType | "all", string>;
  };
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<SearchType | "all">("all");
  const indexed = useMemo(
    () => entries.map((entry) => ({ ...entry, haystack: normalize(`${entry.title} ${entry.text}`) })),
    [entries],
  );
  const q = normalize(query.trim());
  const matches = useMemo(() => {
    if (q.length < 2) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return indexed
      .filter((entry) => terms.every((term) => entry.haystack.includes(term)))
      .sort((a, b) => Number(normalize(b.title).includes(q)) - Number(normalize(a.title).includes(q)));
  }, [indexed, q]);
  const counts = useMemo(() => {
    const result: Record<string, number> = { all: matches.length };
    for (const m of matches) result[m.type] = (result[m.type] ?? 0) + 1;
    return result;
  }, [matches]);
  const shown = matches.filter((m) => type === "all" || m.type === type);
  const types: (SearchType | "all")[] = ["all", "article", "scholar", "place", "timeline", "glossary", "faq"];

  return (
    <div>
      <label className="ui">
        <span className="sr">{copy.label}</span>
        <input
          type="search"
          className="search-input"
          value={query}
          autoFocus
          placeholder={copy.placeholder}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="filters" role="group" aria-label={copy.label}>
        {types.map((item) => (
          <button
            key={item}
            type="button"
            className="button-quiet ui"
            aria-pressed={type === item}
            onClick={() => setType(item)}
          >
            {copy.types[item]}
            {q.length >= 2 ? ` (${counts[item] ?? 0})` : ""}
          </button>
        ))}
      </div>
      {q.length < 2 ? (
        <p className="meta ui">{copy.hint}</p>
      ) : (
        <p className="meta ui" aria-live="polite">
          {shown.length} {copy.results}
        </p>
      )}
      {q.length >= 2 && shown.length === 0 ? <p className="panel">{copy.empty}</p> : null}
      <ul className="search-results">
        {shown.slice(0, 80).map((entry, index) => (
          <li key={`${entry.href}-${index}`}>
            <Link href={entry.href} className="panel search-hit">
              <span className="badge ui">{copy.types[entry.type]}</span>
              <strong>{entry.title}</strong>
              <span>{excerpt(entry.text, q)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
