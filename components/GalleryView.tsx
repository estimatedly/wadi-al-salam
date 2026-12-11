"use client";

import { useEffect, useRef, useState } from "react";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  credit: string;
  width: number;
  height: number;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
};

export function GalleryView({
  items,
  openLabel,
  closeLabel,
  previousLabel,
  nextLabel,
  sourceLabel,
}: {
  items: GalleryItem[];
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  sourceLabel: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const active = index === null ? null : items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [index]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (index === null) return;
      if (event.key === "ArrowRight") {
        setIndex((current) => (current === null ? current : (current + 1) % items.length));
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) =>
          current === null ? current : (current - 1 + items.length) % items.length,
        );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length]);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, itemIndex) => (
          <figure key={item.id} id={item.id}>
            <button type="button" onClick={() => setIndex(itemIndex)}>
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
              />
              <span className="sr">{openLabel}</span>
            </button>
            <figcaption>
              <p className="caption">{item.caption}</p>
              <p className="credit">
                {item.credit}{" "}
                <a href={item.licenseUrl}>{item.license}</a>
                {" · "}
                <a href={item.sourceUrl}>{sourceLabel}</a>
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={active?.alt ?? openLabel}
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIndex(null);
        }}
      >
        {active ? (
          <figure className="lightbox">
            <div className="lightbox-nav">
              <button className="button-quiet ui" type="button" onClick={() => setIndex(null)}>
                {closeLabel}
              </button>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                <button
                  className="button-quiet ui"
                  type="button"
                  onClick={() =>
                    setIndex((current) =>
                      current === null ? current : (current - 1 + items.length) % items.length,
                    )
                  }
                >
                  {previousLabel}
                </button>
                <button
                  className="button-quiet ui"
                  type="button"
                  onClick={() =>
                    setIndex((current) => (current === null ? current : (current + 1) % items.length))
                  }
                >
                  {nextLabel}
                </button>
              </div>
            </div>
            <img src={active.src} alt={active.alt} width={active.width} height={active.height} />
            <figcaption>
              <p className="caption">{active.caption}</p>
              <p className="credit">{active.credit}</p>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
