"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Ui } from "@/lib/content/ui";
import { assetPath } from "@/lib/site";

type Entry = {
  id: string;
  name: string;
  relation?: string;
  note?: string;
  photo?: string;
  addedAt: string;
  source: "local" | "public";
};

const STORE_KEY = "was-memorials-v1";
const RECITE_KEY = "was-memorial-recited-v1";
const ISSUE_URL = "https://github.com/estimatedly/wadi-al-salam/issues/new";
const MAX_SIDE = 480;

function readLocal(): Entry[] {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Entry[]) : [];
    return Array.isArray(parsed) ? parsed.map((e) => ({ ...e, source: "local" as const })) : [];
  } catch {
    return [];
  }
}

function readRecited(): Record<string, number> {
  try {
    return JSON.parse(window.localStorage.getItem(RECITE_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("canvas"));
        return;
      }
      ctx.fillStyle = "#fbf7f1";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    img.src = url;
  });
}

function publicPhoto(photo?: string): string | undefined {
  if (!photo) return undefined;
  if (photo.startsWith("data:") || /^https?:\/\//.test(photo)) return photo;
  return assetPath(photo);
}

function Emblem() {
  return (
    <svg viewBox="0 0 120 120" className="memorial-emblem" aria-hidden="true">
      <rect width="120" height="120" fill="#164e4b" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#e7c98a" strokeOpacity="0.55" />
      <path d="M60 22 66 50 94 56 66 62 60 90 54 62 26 56 54 50Z" fill="#e7c98a" />
    </svg>
  );
}

export function MemorialRegistry({
  locale,
  copy,
  compact = false,
  fullPageHref,
}: {
  locale: "ar" | "en";
  copy: Ui["memorial"];
  compact?: boolean;
  fullPageHref?: string;
}) {
  const [local, setLocal] = useState<Entry[]>([]);
  const [published, setPublished] = useState<Entry[]>([]);
  const [recited, setRecited] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Hydrate from browser storage after mount (static export has no server state).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocal(readLocal());
    setRecited(readRecited());
    let cancelled = false;
    fetch(assetPath("/data/memorials.json"), { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: unknown) => {
        if (cancelled || !Array.isArray(data)) return;
        setPublished(
          data
            .filter((e): e is Entry => Boolean(e && typeof e === "object" && "name" in e))
            .map((e, i) => ({ ...e, id: e.id ?? `public-${i}`, source: "public" as const, photo: publicPhoto(e.photo) })),
        );
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = (next: Entry[]): boolean => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(next.map(({ id, name, relation, note, photo, addedAt }) => ({ id, name, relation, note, photo, addedAt }))));
      setLocal(next);
      return true;
    } catch {
      setError(copy.quotaError);
      return false;
    }
  };

  const onFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError("");
    if (!file) return;
    setBusy(true);
    try {
      setPhoto(await resizeImage(file));
    } catch {
      setError(copy.photoError);
      setPhoto(undefined);
    } finally {
      setBusy(false);
    }
  };

  const clearPhoto = () => {
    setPhoto(undefined);
    if (fileRef.current) fileRef.current.value = "";
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError(copy.required);
      return;
    }
    const entry: Entry = {
      id: `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim().slice(0, 120),
      relation: relation.trim().slice(0, 80) || undefined,
      note: note.trim().slice(0, 400) || undefined,
      photo,
      addedAt: new Date().toISOString(),
      source: "local",
    };
    if (persist([entry, ...local])) {
      setName("");
      setRelation("");
      setNote("");
      clearPhoto();
      setError("");
    }
  };

  const remove = (id: string) => {
    persist(local.filter((e) => e.id !== id));
  };

  const recite = (id: string) => {
    const next = { ...recited, [id]: (recited[id] ?? 0) + 1 };
    setRecited(next);
    try {
      window.localStorage.setItem(RECITE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const issueHref = () => {
    const body = copy.issueBody
      .replace("{name}", name.trim() || "—")
      .replace("{relation}", relation.trim() || "—")
      .replace("{note}", note.trim() || "—");
    const title = name.trim() ? `${copy.issueTitle}: ${name.trim()}` : copy.issueTitle;
    return `${ISSUE_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=memorial`;
  };

  const all = [...local, ...published];
  const shown = compact ? all.slice(0, 6) : all;
  const numberFmt = new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-GB");
  const dateFmt = new Intl.DateTimeFormat(locale === "ar" ? "ar-IQ" : "en-GB", { dateStyle: "medium" });

  return (
    <div className="memorial">
      <form className="memorial-form panel" onSubmit={submit} noValidate>
        <h3>{copy.formTitle}</h3>
        <p className="meta">{copy.lede}</p>
        <div className="memorial-fields">
          <label>
            {copy.name} *
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={copy.namePlaceholder} required maxLength={120} />
          </label>
          <label>
            {copy.relation}
            <input value={relation} onChange={(e) => setRelation(e.target.value)} placeholder={copy.relationPlaceholder} maxLength={80} />
          </label>
          <label className="span-2">
            {copy.note}
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={copy.notePlaceholder} maxLength={400} />
          </label>
          <label className="span-2">
            {copy.photo}
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} />
            <span className="meta">{copy.photoHint}</span>
          </label>
        </div>
        {busy ? <p className="meta ui">{copy.processing}</p> : null}
        {photo ? (
          <div className="memorial-preview">
            <img src={photo} alt={copy.preview} />
            <button type="button" className="button-quiet ui" onClick={clearPhoto}>
              {copy.removePhoto}
            </button>
          </div>
        ) : null}
        {error ? (
          <p className="memorial-error ui" role="alert">
            {error}
          </p>
        ) : null}
        <div className="memorial-actions">
          <button type="submit" className="jump-btn" disabled={busy}>
            {copy.submit}
          </button>
          <a className="ui memorial-github" href={issueHref()} target="_blank" rel="noopener noreferrer">
            {copy.github} ↗
          </a>
        </div>
        <p className="meta memorial-caption">{copy.caption}</p>
      </form>

      <div className="memorial-gallery">
        <h3>{copy.galleryTitle}</h3>
        {shown.length === 0 ? <p className="panel">{copy.empty}</p> : null}
        <ul className="memorial-grid">
          {shown.map((entry) => (
            <li key={entry.id} className="memorial-card">
              <div className="memorial-photo">
                {entry.photo ? (
                  <img src={entry.photo} alt={entry.name} loading="lazy" />
                ) : (
                  <Emblem />
                )}
              </div>
              <div className="memorial-body">
                <p className="memorial-rahma ui">{locale === "ar" ? "المرحوم/ة" : "In loving memory of"}</p>
                <h4>{entry.name}</h4>
                {entry.relation ? <p className="meta">{entry.relation}</p> : null}
                {entry.note ? <p className="memorial-note">{entry.note}</p> : null}
                <p className="meta ui">
                  {entry.addedAt ? `${copy.added} ${dateFmt.format(new Date(entry.addedAt))} · ` : ""}
                  {entry.source === "local" ? copy.local : copy.public}
                </p>
                <div className="memorial-card-actions ui">
                  <button type="button" className="button-quiet" onClick={() => recite(entry.id)}>
                    {copy.recite}
                    {recited[entry.id] ? ` (${numberFmt.format(recited[entry.id])} ${copy.times})` : ""}
                  </button>
                  {entry.source === "local" ? (
                    <button type="button" className="button-quiet" onClick={() => remove(entry.id)}>
                      {copy.remove}
                    </button>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
        {compact && fullPageHref ? (
          <p>
            <Link className="button-quiet ui" href={fullPageHref}>
              {copy.openPage}
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
