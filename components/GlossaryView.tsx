"use client";

import { useMemo, useState } from "react";
import { FilterBar, normalize } from "@/components/FilterBar";

export type GlossaryItem = {
  id: string;
  arabic: string;
  translit: string;
  english: string;
  category: string;
  categoryLabel: string;
  text: string;
  otherText: string;
};

export function GlossaryView({
  items,
  categories,
  copy,
}: {
  items: GlossaryItem[];
  categories: { id: string; label: string }[];
  copy: { label: string; placeholder: string; all: string; terms: string; empty: string; translit: string; english: string };
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return items.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (!q || normalize(`${item.arabic} ${item.translit} ${item.english} ${item.text} ${item.otherText}`).includes(q)),
    );
  }, [items, query, category]);

  return (
    <div>
      <FilterBar
        label={copy.label}
        placeholder={copy.placeholder}
        query={query}
        onQuery={setQuery}
        allLabel={copy.all}
        options={categories}
        active={category}
        onActive={setCategory}
        count={filtered.length}
        countLabel={copy.terms}
      />
      {filtered.length === 0 ? <p className="panel">{copy.empty}</p> : null}
      <dl className="glossary">
        {filtered.map((item) => (
          <div className="panel glossary-item" key={item.id} id={`term-${item.id}`}>
            <dt>
              <span className="glossary-arabic" lang="ar" dir="rtl">
                {item.arabic}
              </span>
              <span className="meta ui">
                <i lang="en" dir="ltr">{item.translit}</i> · <span lang="en" dir="ltr">{item.english}</span>
              </span>
              <span className="badge ui">{item.categoryLabel}</span>
            </dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
