"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { MAP_CENTER } from "@/lib/places";

export type ExplorerPlace = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  category: "landmark" | "approach" | "quarter";
  categoryLabel: string;
  lat: number;
  lng: number;
  directions: string;
};

type Copy = {
  searchLabel: string;
  searchPlaceholder: string;
  all: string;
  results: string;
  empty: string;
  directions: string;
  approximate: string;
  mapLabel: string;
  closeDetail: string;
  categories: { id: ExplorerPlace["category"]; label: string }[];
};

export function SectorsExplorer({ places, copy }: { places: ExplorerPlace[]; copy: Copy }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExplorerPlace["category"] | "all">("all");
  const [selectedId, setSelectedId] = useState(places[0]?.id ?? "");
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return places.filter((place) => {
      const inCategory = category === "all" || place.category === category;
      const haystack = `${place.name} ${place.summary} ${place.detail}`.toLowerCase();
      return inCategory && (needle.length === 0 || haystack.includes(needle));
    });
  }, [places, query, category]);

  const selected = places.find((place) => place.id === selectedId) ?? filtered[0] ?? null;

  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    const node = mapNode.current;
    if (!node) return;

    void import("leaflet").then((leaflet) => {
      if (cancelled || !mapNode.current) return;
      const L = "default" in leaflet ? leaflet.default : leaflet;
      map = L.map(mapNode.current, {
        scrollWheelZoom: false,
      }).setView([MAP_CENTER.lat, MAP_CENTER.lng], 14);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      places.forEach((place) => {
        const icon = L.divIcon({
          className: "was-pin-wrap",
          html: `<span class="was-pin" data-id="${place.id}"></span>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        const marker = L.marker([place.lat, place.lng], {
          icon,
          keyboard: true,
          title: place.name,
        })
          .addTo(map as LeafletMap)
          .on("click", () => setSelectedId(place.id));
        markersRef.current.set(place.id, marker);
      });
      mapRef.current = map;
    });

    const markers = markersRef.current;
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
      markers.clear();
    };
  }, [places]);

  useEffect(() => {
    const root = mapNode.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>(".was-pin").forEach((pin) => {
      pin.classList.toggle("is-active", pin.dataset.id === selectedId);
    });
    const marker = markersRef.current.get(selectedId);
    if (marker && mapRef.current) mapRef.current.panTo(marker.getLatLng(), { animate: true });
  }, [selectedId]);

  return (
    <div>
      <label className="ui">
        {copy.searchLabel}
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.searchPlaceholder}
          type="search"
        />
      </label>
      <div className="filters" role="group" aria-label={copy.searchLabel}>
        <button
          className="button-quiet ui"
          type="button"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
        >
          {copy.all}
        </button>
        {copy.categories.map((item) => (
          <button
            key={item.id}
            className="button-quiet ui"
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="meta ui" aria-live="polite">
        {filtered.length} {copy.results}
      </p>
      <div className="explorer">
        <div ref={mapNode} className="map-frame" role="region" aria-label={copy.mapLabel} />
        <aside className="panel" aria-live="polite">
          {selected ? (
            <div style={{ padding: "1rem" }}>
              <p className="kicker">{selected.categoryLabel}</p>
              <h2 style={{ fontSize: "1.8rem", margin: "0.3rem 0" }}>{selected.name}</h2>
              <p>{selected.detail}</p>
              <p className="meta">{copy.approximate}</p>
              <p>
                <a href={selected.directions} target="_blank" rel="noopener noreferrer">
                  {copy.directions}
                </a>
              </p>
            </div>
          ) : (
            <p style={{ padding: "1rem" }}>{copy.empty}</p>
          )}
        </aside>
      </div>
      {filtered.length === 0 ? (
        <p>{copy.empty}</p>
      ) : (
        <div className="place-list">
          {filtered.map((place) => (
            <button
              key={place.id}
              type="button"
              aria-current={place.id === selectedId}
              onClick={() => setSelectedId(place.id)}
            >
              <strong className="ui">{place.name}</strong>
              <span className="meta" style={{ display: "block" }}>
                {place.categoryLabel}
              </span>
              <span>{place.summary}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
