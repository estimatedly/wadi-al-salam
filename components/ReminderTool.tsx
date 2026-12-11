"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { Dictionary } from "@/lib/content/types";
import type { ReminderKind } from "@/lib/content/types";
import { buildIcs, comingThursday, downloadIcs } from "@/lib/ics";

type Copy = Dictionary["reminder"];

type Reminder = {
  id: string;
  kind: ReminderKind;
  title: string;
  date: string;
  time: string;
  note: string;
  repeatWeekly: boolean;
};

const STORAGE_KEY = "wadi-al-salam:reminders";
const emptyReminders: Reminder[] = [];
let reminderCache: Reminder[] | null = null;
const reminderListeners = new Set<() => void>();

function emitReminders() {
  reminderListeners.forEach((listener) => listener());
}

function subscribeReminders(listener: () => void) {
  reminderListeners.add(listener);
  return () => reminderListeners.delete(listener);
}

function reminderSnapshot(): Reminder[] {
  if (reminderCache) return reminderCache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Reminder[]) : [];
    reminderCache = Array.isArray(parsed) ? parsed.filter((item) => item && item.id && item.title) : [];
  } catch {
    reminderCache = [];
  }
  return reminderCache;
}

function writeReminders(next: Reminder[]) {
  reminderCache = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  emitReminders();
}

function subscribeClock() {
  return () => {};
}

let thursdayCache = "";
function thursdaySnapshot(): string {
  if (!thursdayCache) thursdayCache = comingThursday();
  return thursdayCache;
}

function clean(value: string, max: number): string {
  return value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, max);
}

export function ReminderTool({ copy }: { copy: Copy }) {
  const items = useSyncExternalStore(subscribeReminders, reminderSnapshot, () => emptyReminders);
  const nextThursday = useSyncExternalStore(subscribeClock, thursdaySnapshot, () => "");
  const [kind, setKind] = useState<ReminderKind>("thursday");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("16:30");
  const [note, setNote] = useState("");
  const [repeatWeekly, setRepeatWeekly] = useState(true);
  const [error, setError] = useState("");
  const shownDate = date || (kind === "thursday" ? nextThursday : date);

  function persist(next: Reminder[]) {
    writeReminders(next);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const safeTitle = clean(title, 120);
    if (!safeTitle || !shownDate) {
      setError(copy.required);
      return;
    }
    const entry: Reminder = {
      id: crypto.randomUUID(),
      kind,
      title: safeTitle,
      date: shownDate,
      time: time || "16:30",
      note: clean(note, 400),
      repeatWeekly: kind === "thursday" && repeatWeekly,
    };
    persist([entry, ...items].slice(0, 30));
    setTitle("");
    setNote("");
    setError("");
  }

  function exportReminder(item: Reminder) {
    const kindLabel = copy.kinds.find((entry) => entry.id === item.kind)?.label ?? "";
    const ics = buildIcs({
      id: item.id,
      title: item.title,
      date: item.date,
      time: item.time,
      note: [kindLabel, item.note].filter(Boolean).join("\n"),
      repeatWeekly: item.repeatWeekly,
      location: "Wadi Al-Salam, Najaf",
    });
    downloadIcs(`wadi-al-salam-${item.date}.ics`, ics);
  }

  return (
    <div className="stack">
      <form className="panel stack" style={{ padding: "1rem 1.1rem" }} onSubmit={submit}>
        <h2 style={{ margin: 0, fontSize: "1.8rem" }}>{copy.formTitle}</h2>
        <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
          <legend className="ui">{copy.kindLabel}</legend>
          <div className="stack" style={{ marginTop: "0.5rem" }}>
            {copy.kinds.map((item) => (
              <label key={item.id} className="check ui">
                <input
                  type="radio"
                  name="kind"
                  value={item.id}
                  checked={kind === item.id}
                  onChange={() => {
                    setKind(item.id);
                    if (item.id === "thursday") {
                      setDate(comingThursday());
                      setTime("16:30");
                      setRepeatWeekly(true);
                    } else {
                      setRepeatWeekly(false);
                      setTime(item.id === "eid" ? "09:00" : "10:00");
                    }
                  }}
                />
                <span>
                  <strong>{item.label}</strong>
                  <span className="meta" style={{ display: "block" }}>
                    {item.hint}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="ui">
          {copy.titleLabel}
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder={copy.titlePlaceholder} required maxLength={120} />
        </label>
        <div className="form-grid">
          <label className="ui">
            {copy.dateLabel}
            <input type="date" value={shownDate} onChange={(event) => setDate(event.target.value)} required />
          </label>
          <label className="ui">
            {copy.timeLabel}
            <input type="time" value={time} onChange={(event) => setTime(event.target.value)} required />
          </label>
        </div>
        {kind === "thursday" ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center" }}>
            <button className="button-quiet ui" type="button" onClick={() => setDate(comingThursday())}>
              {copy.useThursday}
            </button>
            <label className="check ui">
              <input
                type="checkbox"
                checked={repeatWeekly}
                onChange={(event) => setRepeatWeekly(event.target.checked)}
              />
              {copy.repeat}
            </label>
          </div>
        ) : null}
        <label className="ui">
          {copy.noteLabel}
          <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder={copy.notePlaceholder} maxLength={400} />
        </label>
        {error ? <p role="alert">{error}</p> : <p className="meta">{copy.required}</p>}
        <button className="button-solid ui" type="submit">
          {copy.save}
        </button>
        <p className="meta">{copy.localNote}</p>
      </form>
      <section>
        <h2 style={{ fontSize: "1.8rem" }}>{copy.savedTitle}</h2>
        {items.length === 0 ? (
          <p>{copy.empty}</p>
        ) : (
          <div className="stack">
            {items.map((item) => (
              <article className="panel" key={item.id} style={{ padding: "0.95rem 1rem" }}>
                <h3 style={{ margin: 0 }}>{item.title}</h3>
                <p className="meta">
                  {copy.kinds.find((entry) => entry.id === item.kind)?.label}
                  {" · "}
                  {item.date} {item.time}
                  {item.repeatWeekly ? ` · ${copy.weeklySummary}` : ""}
                </p>
                {item.note ? <p>{item.note}</p> : null}
                <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                  <button className="button-solid ui" type="button" onClick={() => exportReminder(item)}>
                    {copy.export}
                  </button>
                  <button
                    className="button-quiet ui"
                    type="button"
                    onClick={() => persist(items.filter((entry) => entry.id !== item.id))}
                  >
                    {copy.remove}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
