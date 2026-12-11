"use client";

export function FilterBar<T extends string>({
  label,
  placeholder,
  query,
  onQuery,
  allLabel,
  options,
  active,
  onActive,
  count,
  countLabel,
}: {
  label: string;
  placeholder: string;
  query: string;
  onQuery: (value: string) => void;
  allLabel: string;
  options: { id: T; label: string }[];
  active: T | "all";
  onActive: (value: T | "all") => void;
  count: number;
  countLabel: string;
}) {
  return (
    <div className="filter-bar">
      <label className="ui">
        <span className="sr">{label}</span>
        <input
          type="search"
          value={query}
          placeholder={placeholder}
          onChange={(event) => onQuery(event.target.value)}
        />
      </label>
      <div className="filters" role="group" aria-label={label}>
        <button
          type="button"
          className="button-quiet ui"
          aria-pressed={active === "all"}
          onClick={() => onActive("all")}
        >
          {allLabel}
        </button>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="button-quiet ui"
            aria-pressed={active === option.id}
            onClick={() => onActive(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="meta ui" aria-live="polite" style={{ margin: 0 }}>
        {count} {countLabel}
      </p>
    </div>
  );
}

/** Lower-cases and strips Arabic diacritics/tatweel so searches match unvoweled input. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640\u0300-\u036f]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/['’ʿʾ]/g, "");
}
