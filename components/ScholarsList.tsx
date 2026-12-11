"use client";

import { useMemo, useState } from "react";
import { FilterBar, normalize } from "@/components/FilterBar";

export type ScholarItem = { name: string; dates: string; body: string; era: string };

export function ScholarsList({
  people,
  eras,
  copy,
}: {
  people: ScholarItem[];
  eras: { id: string; label: string }[];
  copy: { label: string; placeholder: string; all: string; results: string; empty: string };
}) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState("all");
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return people
      .map((person, index) => ({ ...person, anchor: `scholar-${index + 1}` }))
      .filter(
        (person) =>
          (era === "all" || person.era === era) &&
          (!q || normalize(`${person.name} ${person.dates} ${person.body}`).includes(q)),
      );
  }, [people, query, era]);
  return (
    <div>
      <FilterBar
        label={copy.label}
        placeholder={copy.placeholder}
        query={query}
        onQuery={setQuery}
        allLabel={copy.all}
        options={eras}
        active={era}
        onActive={setEra}
        count={filtered.length}
        countLabel={copy.results}
      />
      {filtered.length === 0 ? <p className="panel">{copy.empty}</p> : null}
      <div className="people-grid" style={{ marginTop: "0.8rem" }}>
        {filtered.map((person) => (
          <article className="person" key={person.anchor} id={person.anchor} style={{ padding: "1rem 1.05rem" }}>
            <h2 style={{ fontSize: "1.55rem", margin: "0 0 0.25rem" }}>{person.name}</h2>
            <p className="meta">{person.dates}</p>
            <p>{person.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
