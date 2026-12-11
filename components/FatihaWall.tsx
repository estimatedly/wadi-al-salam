"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { Dictionary } from "@/lib/content/types";

type Copy = Dictionary["fatiha"];

type Dedication = {
  id: string;
  name: string;
  relation: string;
  prayer: string;
  date: string;
};

const STORAGE_KEY = "wadi-al-salam:dedications";
const COUNT_KEY = "wadi-al-salam:fatiha-count";
const emptyDedications: Dedication[] = [];

let dedicationCache: Dedication[] | null = null;
const dedicationListeners = new Set<() => void>();
let countCache: number | null = null;
const countListeners = new Set<() => void>();
let todayCache = "";

function emit(listeners: Set<() => void>) {
  listeners.forEach((listener) => listener());
}

function subscribeDedications(listener: () => void) {
  dedicationListeners.add(listener);
  return () => dedicationListeners.delete(listener);
}

function dedicationSnapshot(): Dedication[] {
  if (dedicationCache) return dedicationCache;
  dedicationCache = readDedications();
  return dedicationCache;
}

function writeDedications(next: Dedication[]) {
  dedicationCache = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emit(dedicationListeners);
}

function subscribeCount(listener: () => void) {
  countListeners.add(listener);
  return () => countListeners.delete(listener);
}

function countSnapshot(): number {
  if (countCache !== null) return countCache;
  const stored = Number(localStorage.getItem(COUNT_KEY) || "0");
  countCache = Number.isFinite(stored) ? stored : 0;
  return countCache;
}

function writeCount(next: number) {
  countCache = next;
  localStorage.setItem(COUNT_KEY, String(next));
  emit(countListeners);
}

function subscribeToday() {
  return () => {};
}

function todaySnapshot(): string {
  if (todayCache) return todayCache;
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  todayCache = `${now.getFullYear()}-${month}-${day}`;
  return todayCache;
}

function clean(value: string, max: number): string {
  return value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, max);
}

function readDedications(): Dedication[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Dedication[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.name === "string" && typeof item.id === "string");
  } catch {
    return [];
  }
}

export function FatihaWall({ copy, locale }: { copy: Copy; locale: "ar" | "en" }) {
  const items = useSyncExternalStore(subscribeDedications, dedicationSnapshot, () => emptyDedications);
  const count = useSyncExternalStore(subscribeCount, countSnapshot, () => 0);
  const today = useSyncExternalStore(subscribeToday, todaySnapshot, () => "");
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [prayer, setPrayer] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const shownDate = date || today;

  function persist(next: Dedication[]) {
    writeDedications(next);
  }

  function recite() {
    writeCount(count + 1);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const safeName = clean(name, 80);
    const safeRelation = clean(relation, 80);
    if (!safeName || !safeRelation) {
      setError(copy.required);
      return;
    }
    const entry: Dedication = {
      id: crypto.randomUUID(),
      name: safeName,
      relation: safeRelation,
      prayer: clean(prayer, 280),
      date: shownDate,
    };
    persist([entry, ...items].slice(0, 40));
    setName("");
    setRelation("");
    setPrayer("");
    setError("");
  }

  const dateFormatter = new Intl.DateTimeFormat(locale === "ar" ? "ar-IQ" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="stack">
      <div className="stack">
        {copy.verses.map((verse) => (
          <article className="verse" key={verse.arabic}>
            <p className="arabic" lang="ar" dir="rtl">
              {verse.arabic}
            </p>
            <p className="meta" lang="en" dir="ltr">
              {verse.translation}
            </p>
          </article>
        ))}
      </div>
      <div className="panel" style={{ padding: "1rem 1.1rem" }}>
        <div className="counter">
          <b aria-live="polite">{count}</b>
          <div>
            <p style={{ margin: 0 }}>{copy.counterLabel}</p>
            <p className="meta" style={{ margin: 0 }}>
              {copy.counterNote}
            </p>
          </div>
          <button className="button-solid ui" type="button" onClick={recite}>
            {copy.counterButton}
          </button>
        </div>
      </div>
      <form className="panel stack" style={{ padding: "1rem 1.1rem" }} onSubmit={submit}>
        <h2 style={{ fontSize: "1.8rem", margin: 0 }}>{copy.formTitle}</h2>
        <div className="form-grid">
          <label className="ui">
            {copy.name}
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder={copy.namePlaceholder} required maxLength={80} />
          </label>
          <label className="ui">
            {copy.relation}
            <input value={relation} onChange={(event) => setRelation(event.target.value)} placeholder={copy.relationPlaceholder} required maxLength={80} />
          </label>
        </div>
        <label className="ui">
          {copy.prayer}
          <textarea value={prayer} onChange={(event) => setPrayer(event.target.value)} placeholder={copy.prayerPlaceholder} maxLength={280} />
        </label>
        <label className="ui">
          {copy.date}
          <input type="date" value={shownDate} onChange={(event) => setDate(event.target.value)} />
        </label>
        {error ? <p role="alert">{error}</p> : <p className="meta">{copy.required}</p>}
        <button className="button-solid ui" type="submit">
          {copy.submit}
        </button>
        <p className="meta">{copy.localNote}</p>
      </form>
      <section>
        <h2 style={{ fontSize: "1.8rem" }}>{copy.wallTitle}</h2>
        {items.length === 0 ? (
          <p>{copy.empty}</p>
        ) : (
          <div className="stack">
            {items.map((item) => (
              <article className="panel" key={item.id} style={{ padding: "0.95rem 1rem" }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <p className="meta" style={{ margin: "0.15rem 0 0.4rem" }}>
                  {item.relation}
                  {" · "}
                  {dateFormatter.format(new Date(`${item.date}T00:00:00`))}
                </p>
                {item.prayer ? <p style={{ margin: 0 }}>{item.prayer}</p> : null}
                <button
                  className="button-quiet ui"
                  type="button"
                  style={{ marginTop: "0.7rem" }}
                  onClick={() => persist(items.filter((entry) => entry.id !== item.id))}
                >
                  {copy.remove}
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
