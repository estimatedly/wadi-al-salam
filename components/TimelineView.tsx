"use client";

import { useState } from "react";

export type TimelineItem = { id: string; era: string; eraLabel: string; date: string; title: string; body: string };

export function TimelineView({
  items,
  eras,
  copy,
}: {
  items: TimelineItem[];
  eras: { id: string; label: string }[];
  copy: { label: string; all: string; events: string };
}) {
  const [era, setEra] = useState("all");
  const filtered = items.filter((item) => era === "all" || item.era === era);
  return (
    <div>
      <div className="filters" role="group" aria-label={copy.label}>
        <button type="button" className="button-quiet ui" aria-pressed={era === "all"} onClick={() => setEra("all")}>
          {copy.all}
        </button>
        {eras.map((item) => (
          <button
            key={item.id}
            type="button"
            className="button-quiet ui"
            aria-pressed={era === item.id}
            onClick={() => setEra(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="meta ui" aria-live="polite">
        {filtered.length} {copy.events}
      </p>
      <ol className="timeline timeline-rich">
        {filtered.map((item) => (
          <li key={item.id} id={item.id}>
            <p className="kicker">
              {item.date} <span className="badge">{item.eraLabel}</span>
            </p>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
