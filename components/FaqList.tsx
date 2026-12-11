"use client";

import { useMemo, useState } from "react";
import { FilterBar, normalize } from "@/components/FilterBar";

export type FaqItem = { question: string; answer: string; topic: string };

export function FaqList({
  items,
  topics,
  copy,
}: {
  items: FaqItem[];
  topics: { id: string; label: string }[];
  copy: { label: string; placeholder: string; all: string; results: string; empty: string };
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return items
      .map((item, index) => ({ ...item, anchor: `faq-${index + 1}` }))
      .filter(
        (item) =>
          (topic === "all" || item.topic === topic) &&
          (!q || normalize(`${item.question} ${item.answer}`).includes(q)),
      );
  }, [items, query, topic]);
  return (
    <div>
      <FilterBar
        label={copy.label}
        placeholder={copy.placeholder}
        query={query}
        onQuery={setQuery}
        allLabel={copy.all}
        options={topics}
        active={topic}
        onActive={setTopic}
        count={filtered.length}
        countLabel={copy.results}
      />
      {filtered.length === 0 ? <p className="panel">{copy.empty}</p> : null}
      <div className="stack" style={{ marginTop: "1rem" }}>
        {filtered.map((item) => (
          <details className="panel" key={item.anchor} id={item.anchor} style={{ padding: "0.85rem 1rem" }} open>
            <summary className="ui" style={{ cursor: "pointer", fontSize: "1.15rem" }}>
              {item.question}
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
