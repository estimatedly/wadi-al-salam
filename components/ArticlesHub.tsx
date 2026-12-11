"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FilterBar, normalize } from "@/components/FilterBar";
import { Photo } from "@/components/Photo";
import type { ImageId } from "@/lib/images";

export type ArticleCard = {
  slug: string;
  href: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  categoryLabel: string;
  minutes: number;
  image: ImageId;
};

export function ArticlesHub({
  items,
  categories,
  copy,
}: {
  items: ArticleCard[];
  categories: { id: string; label: string }[];
  copy: {
    label: string;
    placeholder: string;
    all: string;
    results: string;
    empty: string;
    minutes: string;
    read: string;
  };
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return items.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (!q || normalize(`${item.title} ${item.subtitle} ${item.summary}`).includes(q)),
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
        countLabel={copy.results}
      />
      {filtered.length === 0 ? <p className="panel">{copy.empty}</p> : null}
      <div className="article-grid">
        {filtered.map((item) => (
          <Link className="article-card" href={item.href} key={item.slug}>
            <Photo id={item.image} alt={item.title} />
            <div className="article-card-body">
              <p className="article-meta ui">
                <span className="badge">{item.categoryLabel}</span>
                <span>
                  {item.minutes} {copy.minutes}
                </span>
              </p>
              <h3>{item.title}</h3>
              <p className="article-sub">{item.subtitle}</p>
              <p>{item.summary}</p>
              <span className="read-more ui">{copy.read}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
