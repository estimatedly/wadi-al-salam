"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { LayerGroup, Map as LeafletMap, Marker, TileLayer } from "leaflet";
import type { Ui } from "@/lib/content/ui";
import {
  MAP_CENTER,
  bearingDegrees,
  cardinalIndex,
  distanceMeters,
  matchesQuery,
  parseCoordinates,
  walkingDirectionsUrl,
  walkingMinutes,
  type LatLng,
} from "@/lib/places";

export type ExplorerPlace = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  keywords: string;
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

type DestKind = "place" | "coords" | "online" | "picked" | "saved";
type Dest = { kind: DestKind; id: string; name: string; lat: number; lng: number; sub?: string };
type SavedPlace = { id: string; name: string; lat: number; lng: number };
type GpsFix = { lat: number; lng: number; accuracy: number };
type GpsState = "idle" | "locating" | "ok" | "denied" | "unavailable" | "unsupported";
type OnlineState = "idle" | "loading" | "ok" | "none" | "error";
type NominatimItem = { lat: string; lon: string; name?: string; display_name?: string; place_id?: number };

const STORAGE_KEY = "was-saved-graves-v1";
const OSM_VIEWBOX = "44.28,32.04,44.36,31.98";
const SHRINE_ID = "shrine";
const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const ESRI_ATTR =
  'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community';

function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));
}

/** 0 = name match, 1 = keyword match, 2 = summary, 3 = detail, -1 = no match. */
function placeRank(place: ExplorerPlace, query: string): number {
  if (matchesQuery(place.name, query)) return 0;
  if (matchesQuery(place.name + " " + place.keywords, query)) return 1;
  if (matchesQuery(place.name + " " + place.keywords + " " + place.summary, query)) return 2;
  if (matchesQuery(place.name + " " + place.keywords + " " + place.summary + " " + place.detail, query)) return 3;
  return -1;
}

function rankPlaces(list: ExplorerPlace[], query: string, category: ExplorerPlace["category"] | "all"): ExplorerPlace[] {
  const inCategory = list.filter((place) => category === "all" || place.category === category);
  if (!query.trim()) return inCategory;
  return inCategory
    .map((place, index) => ({ place, index, rank: placeRank(place, query) }))
    .filter((item) => item.rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((item) => item.place);
}

function readSaved(): SavedPlace[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedPlace =>
        !!item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        Number.isFinite(item.lat) &&
        Number.isFinite(item.lng),
    );
  } catch {
    return [];
  }
}

function writeSaved(list: SavedPlace[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable (private mode) */
  }
}

function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 20000,
    });
  });
}

function formatDistance(meters: number, tools: Ui["sectorsMap"]): string {
  if (meters < 1000) return Math.round(meters) + " " + tools.m;
  const km = meters / 1000;
  return (km < 10 ? km.toFixed(2) : km.toFixed(1)) + " " + tools.km;
}

function formatMinutes(minutes: number, tools: Ui["sectorsMap"]): string {
  if (minutes < 60) return "~" + minutes + " " + tools.min;
  const h = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return "~" + h + " " + tools.hourShort + (rest ? " " + rest + " " + tools.min : "");
}

function Compass({ bearing, tools }: { bearing: number; tools: Ui["sectorsMap"] }) {
  const letters = tools.compassLetters;
  return (
    <svg className="compass" viewBox="0 0 100 100" role="img" aria-label={tools.bearing + " " + Math.round(bearing) + "°"}>
      <circle cx="50" cy="50" r="46" className="compass-ring" />
      <circle cx="50" cy="50" r="38" className="compass-inner" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="4"
          x2="50"
          y2={i % 6 === 0 ? 10 : 7}
          className="compass-tick"
          transform={"rotate(" + i * 15 + " 50 50)"}
        />
      ))}
      <text x="50" y="21" className="compass-letter is-north">{letters.n}</text>
      <text x="82" y="54" className="compass-letter">{letters.e}</text>
      <text x="50" y="87" className="compass-letter">{letters.s}</text>
      <text x="18" y="54" className="compass-letter">{letters.w}</text>
      <g className="compass-needle" style={{ "--to": bearing + "deg" } as React.CSSProperties}>
        <polygon points="50,24 57,52 50,47 43,52" className="needle-head" />
        <polygon points="50,76 55,52 50,47 45,52" className="needle-tail" />
      </g>
      <circle cx="50" cy="50" r="3.2" className="needle-pin" />
    </svg>
  );
}

export function SectorsExplorer({
  places,
  copy,
  tools,
  locale,
}: {
  places: ExplorerPlace[];
  copy: Copy;
  tools: Ui["sectorsMap"];
  locale: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExplorerPlace["category"] | "all">("all");
  const [dest, setDest] = useState<Dest | null>(null);
  const [startId, setStartId] = useState(SHRINE_ID);
  const [gps, setGps] = useState<GpsFix | null>(null);
  const [gpsState, setGpsState] = useState<GpsState>("idle");
  const [basemap, setBasemap] = useState<"osm" | "sat">("osm");
  const [mapReady, setMapReady] = useState(false);
  const [pickMode, setPickMode] = useState(false);
  const [saved, setSaved] = useState<SavedPlace[]>([]);
  const [saveName, setSaveName] = useState("");
  const [saveNote, setSaveNote] = useState("");
  const [online, setOnline] = useState<Dest[]>([]);
  const [onlineState, setOnlineState] = useState<OnlineState>("idle");
  const [onlineQuery, setOnlineQuery] = useState("");

  const mapNode = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const tileRef = useRef<TileLayer | null>(null);
  const routeRef = useRef<LayerGroup | null>(null);
  const savedLayerRef = useRef<LayerGroup | null>(null);
  const pickModeRef = useRef(false);
  const requestRef = useRef(0);

  useEffect(() => {
    // Saved places live in this browser only; read them after mount.
    let active = true;
    void Promise.resolve().then(() => {
      if (active) setSaved(readSaved());
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    pickModeRef.current = pickMode;
    mapNode.current?.classList.toggle("is-picking", pickMode);
  }, [pickMode]);

  const placeDest = (place: ExplorerPlace): Dest => ({
    kind: "place",
    id: place.id,
    name: place.name,
    lat: place.lat,
    lng: place.lng,
    sub: place.categoryLabel,
  });
  const savedDest = (item: SavedPlace): Dest => ({
    kind: "saved",
    id: item.id,
    name: item.name,
    lat: item.lat,
    lng: item.lng,
    sub: tools.kinds.saved,
  });
  const coordsDest = (point: LatLng): Dest => ({
    kind: "coords",
    id: "coords",
    name: fmt(tools.coordsName, { lat: point.lat.toFixed(5), lng: point.lng.toFixed(5) }),
    lat: point.lat,
    lng: point.lng,
    sub: tools.kinds.coords,
  });

  const matchedPlaces = useMemo(() => rankPlaces(places, query, category), [places, query, category]);
  const matchedSaved = useMemo(
    () => (query.trim().length === 0 ? saved : saved.filter((item) => matchesQuery(item.name, query))),
    [saved, query],
  );
  const coordHit = useMemo(() => parseCoordinates(query), [query]);

  const start = useMemo(() => {
    if (startId === "gps" && gps) return { id: "gps", name: tools.gpsName, lat: gps.lat, lng: gps.lng };
    const place = places.find((p) => p.id === startId) ?? places.find((p) => p.id === SHRINE_ID) ?? places[0];
    return { id: place.id, name: place.name, lat: place.lat, lng: place.lng };
  }, [startId, gps, places, tools.gpsName]);

  const info = useMemo(() => {
    if (!dest) return null;
    const bearing = bearingDegrees(start, dest);
    const meters = distanceMeters(start, dest);
    return { bearing, meters, idx: cardinalIndex(bearing), minutes: walkingMinutes(meters) };
  }, [start, dest]);

  const startOptions = places.filter((p) => p.category !== "quarter");

  const onQueryChange = (value: string) => {
    setQuery(value);
    setOnline([]);
    setOnlineState("idle");
    const coords = parseCoordinates(value);
    if (coords) {
      setDest(coordsDest(coords));
      return;
    }
    if (!value.trim()) return;
    const firstPlace = rankPlaces(places, value, category)[0];
    const firstSaved = saved.find((item) => matchesQuery(item.name, value));
    // A saved grave whose name matches wins over a loose match in a place description.
    if (firstSaved && (!firstPlace || placeRank(firstPlace, value) > 0)) {
      setDest(savedDest(firstSaved));
      return;
    }
    if (firstPlace) setDest(placeDest(firstPlace));
  };

  const searchOnline = async (text: string) => {
    const q = text.trim();
    if (!q) return;
    const id = ++requestRef.current;
    setOnlineQuery(q);
    setOnlineState("loading");
    setOnline([]);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);
    try {
      const url =
        "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&bounded=1&viewbox=" +
        OSM_VIEWBOX +
        "&accept-language=" +
        encodeURIComponent(locale) +
        "&q=" +
        encodeURIComponent(q);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error("status " + response.status);
      const data: unknown = await response.json();
      if (id !== requestRef.current) return;
      const items = (Array.isArray(data) ? (data as NominatimItem[]) : [])
        .map((item, index): Dest | null => {
          const lat = Number(item.lat);
          const lng = Number(item.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
          const full = item.display_name ?? "";
          return {
            kind: "online",
            id: "osm-" + (item.place_id ?? index),
            name: item.name || full.split(",")[0] || q,
            lat,
            lng,
            sub: full,
          };
        })
        .filter((item): item is Dest => item !== null);
      setOnline(items);
      setOnlineState(items.length ? "ok" : "none");
      if (items[0]) setDest(items[0]);
    } catch {
      if (id === requestRef.current) setOnlineState("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    const coords = parseCoordinates(q);
    if (coords) {
      setDest(coordsDest(coords));
      return;
    }
    if (matchedSaved[0] && (!matchedPlaces[0] || placeRank(matchedPlaces[0], q) > 0)) {
      setDest(savedDest(matchedSaved[0]));
      return;
    }
    if (matchedPlaces[0]) {
      setDest(placeDest(matchedPlaces[0]));
      return;
    }
    void searchOnline(q);
  };

  const locate = async () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsState("unsupported");
      return null;
    }
    setGpsState("locating");
    try {
      const position = await getPosition();
      const fix = { lat: position.coords.latitude, lng: position.coords.longitude, accuracy: position.coords.accuracy };
      setGps(fix);
      setGpsState("ok");
      return fix;
    } catch (error) {
      const code = (error as GeolocationPositionError | undefined)?.code;
      setGpsState(code === 1 ? "denied" : "unavailable");
      return null;
    }
  };

  const locateAsStart = async () => {
    const fix = await locate();
    if (fix) setStartId("gps");
  };

  const onStartChange = (value: string) => {
    if (value === "gps") {
      void locateAsStart();
      return;
    }
    setStartId(value);
    if (gpsState === "denied" || gpsState === "unavailable") setGpsState("idle");
  };

  const choose = (next: Dest, scroll = false) => {
    setDest(next);
    setSaveNote("");
    if (scroll) cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addSaved = (point: LatLng, name: string) => {
    const item: SavedPlace = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: name.trim() || tools.defaultSavedName,
      lat: point.lat,
      lng: point.lng,
    };
    const next = [item, ...saved];
    setSaved(next);
    writeSaved(next);
    setDest(savedDest(item));
    setSaveName("");
    setSaveNote(tools.saveDone);
  };

  const removeSaved = (id: string) => {
    const next = saved.filter((item) => item.id !== id);
    setSaved(next);
    writeSaved(next);
    if (dest?.kind === "saved" && dest.id === id) setDest(null);
  };

  const saveCurrentLocation = async () => {
    const fix = gps && gpsState === "ok" ? gps : await locate();
    if (fix) addSaved(fix, saveName);
  };

  // Map creation.
  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;
    const node = mapNode.current;
    if (!node) return;

    void import("leaflet").then((leaflet) => {
      if (cancelled || !mapNode.current) return;
      const L = "default" in leaflet ? leaflet.default : leaflet;
      leafletRef.current = L;
      map = L.map(mapNode.current, { scrollWheelZoom: false, maxZoom: 19 }).setView([MAP_CENTER.lat, MAP_CENTER.lng], 14);
      routeRef.current = L.layerGroup().addTo(map);
      savedLayerRef.current = L.layerGroup().addTo(map);
      places.forEach((place) => {
        const icon = L.divIcon({
          className: "was-pin-wrap",
          html: '<span class="was-pin" data-id="' + place.id + '"></span>',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        const marker = L.marker([place.lat, place.lng], { icon, keyboard: true, title: place.name })
          .addTo(map as LeafletMap)
          .on("click", () => {
            setDest({
              kind: "place",
              id: place.id,
              name: place.name,
              lat: place.lat,
              lng: place.lng,
              sub: place.categoryLabel,
            });
            setSaveNote("");
          });
        markersRef.current.set(place.id, marker);
      });
      map.on("click", (event) => {
        if (!pickModeRef.current) return;
        setDest({ kind: "picked", id: "picked", name: "", lat: event.latlng.lat, lng: event.latlng.lng });
        setPickMode(false);
        setSaveNote("");
      });
      mapRef.current = map;
      setMapReady(true);
    });

    const markers = markersRef.current;
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
      tileRef.current = null;
      routeRef.current = null;
      savedLayerRef.current = null;
      setMapReady(false);
      markers.clear();
    };
  }, [places]);

  // Base layer: street map or Esri satellite imagery.
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    if (!mapReady || !L || !map) return;
    tileRef.current?.remove();
    const layer =
      basemap === "sat"
        ? L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 19,
            attribution: ESRI_ATTR,
          })
        : L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: OSM_ATTR });
    layer.addTo(map);
    layer.bringToBack();
    tileRef.current = layer;
  }, [mapReady, basemap]);

  // Route line, start and destination markers.
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const group = routeRef.current;
    if (!mapReady || !L || !map || !group) return;
    group.clearLayers();
    if (!dest) return;
    const from: [number, number] = [start.lat, start.lng];
    const to: [number, number] = [dest.lat, dest.lng];
    const near = distanceMeters(start, dest) < 20;
    if (!near) {
      L.polyline([from, to], { color: "#ffffff", weight: 8, opacity: 0.75, lineCap: "round" }).addTo(group);
      L.polyline([from, to], {
        color: "#0f766e",
        weight: 4,
        opacity: 1,
        dashArray: "2 10",
        lineCap: "round",
        className: "was-route-line",
      }).addTo(group);
      L.marker(from, {
        icon: L.divIcon({ className: "was-pin-wrap", html: '<span class="was-start"></span>', iconSize: [20, 20], iconAnchor: [10, 10] }),
        interactive: false,
        keyboard: false,
      }).addTo(group);
    }
    L.marker(to, {
      icon: L.divIcon({ className: "was-pin-wrap", html: '<span class="was-dest"></span>', iconSize: [26, 26], iconAnchor: [13, 13] }),
      interactive: false,
      keyboard: false,
      zIndexOffset: 800,
    }).addTo(group);
    if (near) map.setView(to, 17, { animate: true });
    else map.fitBounds(L.latLngBounds([from, to]), { padding: [56, 56], maxZoom: 17, animate: true });
  }, [mapReady, start, dest]);

  // Saved pins.
  useEffect(() => {
    const L = leafletRef.current;
    const group = savedLayerRef.current;
    if (!mapReady || !L || !group) return;
    group.clearLayers();
    saved.forEach((item) => {
      L.marker([item.lat, item.lng], {
        icon: L.divIcon({ className: "was-pin-wrap", html: '<span class="was-saved-pin"></span>', iconSize: [18, 18], iconAnchor: [9, 9] }),
        title: item.name,
        keyboard: true,
      })
        .addTo(group)
        .on("click", () =>
          setDest({ kind: "saved", id: item.id, name: item.name, lat: item.lat, lng: item.lng, sub: tools.kinds.saved }),
        );
    });
  }, [mapReady, saved, tools.kinds.saved]);

  const selectedPlaceId = dest?.kind === "place" ? dest.id : "";

  useEffect(() => {
    const root = mapNode.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>(".was-pin").forEach((pin) => {
      pin.classList.toggle("is-active", pin.dataset.id === selectedPlaceId);
    });
  }, [selectedPlaceId, mapReady]);

  const destName = dest ? dest.name || (dest.kind === "picked" ? tools.pickedName : "") : "";
  const selectedPlace = dest?.kind === "place" ? places.find((p) => p.id === dest.id) : undefined;
  const canSave = dest !== null && (dest.kind === "coords" || dest.kind === "online" || dest.kind === "picked");
  const noMatches = query.trim().length > 0 && !coordHit && matchedPlaces.length === 0 && matchedSaved.length === 0;
  const gpsMessage =
    gpsState === "locating"
      ? tools.gpsLocating
      : gpsState === "ok" && gps
        ? fmt(tools.gpsOk, { m: Math.max(1, Math.round(gps.accuracy)) })
        : gpsState === "denied"
          ? tools.gpsDenied
          : gpsState === "unavailable"
            ? tools.gpsUnavailable
            : gpsState === "unsupported"
              ? tools.gpsUnsupported
              : "";

  return (
    <div className="map-tool">
      <div className="dir-top">
      <form className="dir-search" onSubmit={onSubmit} role="search">
        <label className="ui" htmlFor="place-search">
          {tools.searchLabel}
        </label>
        <div className="dir-search-row">
          <input
            id="place-search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={tools.searchPlaceholder}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            dir="auto"
          />
          <button className="button ui" type="submit">
            {tools.searchButton}
          </button>
        </div>
      </form>

      <div className="dir-from">
        <label className="ui" htmlFor="start-point">
          {tools.fromLabel}
        </label>
        <select id="start-point" value={startId} onChange={(event) => onStartChange(event.target.value)}>
          {gps ? <option value="gps">{tools.gpsName}</option> : null}
          {startOptions.map((place) => (
            <option key={place.id} value={place.id}>
              {place.name}
            </option>
          ))}
        </select>
        <button className="button-quiet ui gps-btn" type="button" onClick={() => void locateAsStart()} disabled={gpsState === "locating"}>
          <span aria-hidden="true">◎</span> {tools.gps}
        </button>
      </div>
      </div>
      {gpsMessage ? (
        <p className={"dir-note" + (gpsState === "denied" || gpsState === "unavailable" || gpsState === "unsupported" ? " is-warn" : "")} role="status">
          {gpsMessage}
        </p>
      ) : null}

      {noMatches && (onlineState === "idle" || onlineState === "loading") ? (
        <div className="dir-note" role="status">
          <span>{fmt(tools.noLocal, { q: query.trim() })}</span>
          <button className="button-quiet ui" type="button" onClick={() => void searchOnline(query)} disabled={onlineState === "loading"}>
            {onlineState === "loading" ? tools.searching : tools.searchOnline}
          </button>
        </div>
      ) : null}
      {onlineState === "error" ? (
        <p className="dir-note is-warn" role="status">
          {tools.onlineError}
        </p>
      ) : null}
      {onlineState === "none" ? (
        <p className="dir-note" role="status">
          {fmt(tools.onlineNone, { q: onlineQuery })}
        </p>
      ) : null}
      {online.length > 0 ? (
        <div className="dir-online" role="group" aria-label={tools.onlineTitle}>
          <p className="meta ui">{tools.onlineTitle}</p>
          {online.map((item) => (
            <button key={item.id} type="button" aria-current={dest?.id === item.id} onClick={() => choose(item, true)}>
              <strong className="ui">{item.name}</strong>
              <span className="meta">{item.sub}</span>
            </button>
          ))}
        </div>
      ) : null}

      <section className="dir-card" ref={cardRef} aria-label={tools.title} aria-live="polite" data-has-dest={dest ? "yes" : "no"}>
        <h2 className="dir-card-title ui">{tools.title}</h2>
        {dest && info ? (
          <div className="dir-card-body">
            <Compass bearing={info.bearing} tools={tools} />
            <div className="dir-card-info">
              <p className="dir-route">
                <span>{fmt(tools.routeFrom, { from: start.name })}</span>{" "}
                <strong>{fmt(tools.routeTo, { to: destName })}</strong>
              </p>
              {info.meters >= 20 ? (
                <p className="dir-cardinal" data-testid="cardinal">
                  {tools.cardinals[info.idx]} ({Math.round(info.bearing)}°)
                </p>
              ) : null}
              <dl className="dir-stats">
                <div>
                  <dt className="meta ui">{tools.distance}</dt>
                  <dd data-testid="distance">{formatDistance(info.meters, tools)}</dd>
                </div>
                <div>
                  <dt className="meta ui">{tools.walk}</dt>
                  <dd data-testid="walk">{formatMinutes(info.minutes, tools)}</dd>
                </div>
              </dl>
              {info.meters < 20 ? <p className="dir-note">{tools.here}</p> : null}
              {info.meters > 60000 ? <p className="dir-note is-warn">{tools.far}</p> : null}
            </div>
            <div className="dir-actions">
              <a className="dir-walk ui" href={walkingDirectionsUrl(start, dest)} target="_blank" rel="noopener noreferrer">
                <span>{tools.walkLink}</span>
                <span className="jump-arrow" aria-hidden="true">↗</span>
              </a>
              <p className="meta">{tools.approx}</p>
            </div>
          </div>
        ) : (
          <p className="dir-empty">{tools.cardEmpty}</p>
        )}
      </section>

      <div className="explorer">
        <div className="map-shell">
          <div ref={mapNode} className="map-frame" role="region" aria-label={copy.mapLabel} />
          <div className="map-layer-toggle ui" role="group" aria-label={tools.layerLabel}>
            <button type="button" aria-pressed={basemap === "osm"} onClick={() => setBasemap("osm")}>
              {tools.baseMap}
            </button>
            <button type="button" aria-pressed={basemap === "sat"} onClick={() => setBasemap("sat")}>
              {tools.satellite}
            </button>
          </div>
        </div>
        <aside className="panel map-aside">
          {selectedPlace ? (
            <div className="aside-block">
              <p className="kicker">{selectedPlace.categoryLabel}</p>
              <h2 style={{ fontSize: "1.6rem", margin: "0.3rem 0" }}>{selectedPlace.name}</h2>
              <p>{selectedPlace.detail}</p>
              <p className="meta">{copy.approximate}</p>
            </div>
          ) : dest ? (
            <div className="aside-block">
              <p className="kicker">{dest.sub && dest.kind !== "online" ? dest.sub : tools.kinds[dest.kind === "place" ? "saved" : dest.kind]}</p>
              <h2 style={{ fontSize: "1.4rem", margin: "0.3rem 0" }}>{destName}</h2>
              {dest.kind === "online" && dest.sub ? <p className="meta">{dest.sub}</p> : null}
              <p className="meta">
                {dest.lat.toFixed(5)}, {dest.lng.toFixed(5)}
              </p>
            </div>
          ) : null}

          <div className="aside-block">
            <button
              className={"button-quiet ui pick-btn"}
              type="button"
              aria-pressed={pickMode}
              onClick={() => setPickMode((value) => !value)}
            >
              {pickMode ? tools.pickActive : tools.pick}
            </button>
          </div>

          {canSave ? (
            <form
              className="aside-block save-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (dest) addSaved(dest, saveName || destName);
              }}
            >
              <h3 className="ui">{tools.saveTitle}</h3>
              <label className="ui" htmlFor="save-name">
                {tools.saveName}
              </label>
              <input
                id="save-name"
                value={saveName}
                onChange={(event) => setSaveName(event.target.value)}
                placeholder={tools.saveNamePlaceholder}
                dir="auto"
              />
              <button className="button ui" type="submit">
                {tools.saveButton}
              </button>
            </form>
          ) : null}

          <div className="aside-block">
            <h3 className="ui">{tools.savedTitle}</h3>
            {saveNote ? (
              <p className="dir-note" role="status">
                {saveNote}
              </p>
            ) : null}
            {saved.length === 0 ? (
              <p className="meta">{tools.savedEmpty}</p>
            ) : (
              <ul className="saved-list">
                {saved.map((item) => (
                  <li key={item.id}>
                    <button type="button" className="saved-go" aria-current={dest?.id === item.id} onClick={() => choose(savedDest(item), true)}>
                      {item.name}
                    </button>
                    <button type="button" className="saved-del ui" onClick={() => removeSaved(item.id)} aria-label={tools.remove + ": " + item.name}>
                      {tools.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="saved-actions">
              <button className="button-quiet ui" type="button" onClick={() => void saveCurrentLocation()} disabled={gpsState === "locating"}>
                {tools.saveGps}
              </button>
            </div>
            <p className="meta">{tools.savedNote}</p>
            {basemap === "sat" ? <p className="meta">{tools.esri}</p> : null}
          </div>
        </aside>
      </div>

      <div className="filters" role="group" aria-label={copy.searchLabel}>
        <button className="button-quiet ui" type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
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
        {matchedPlaces.length} {copy.results}
      </p>
      {matchedPlaces.length === 0 && matchedSaved.length === 0 && !coordHit ? (
        <p>{copy.empty}</p>
      ) : (
        <div className="place-list">
          {matchedSaved.map((item) => (
            <button key={item.id} type="button" aria-current={dest?.id === item.id} onClick={() => choose(savedDest(item), true)}>
              <strong className="ui">{item.name}</strong>
              <span className="meta" style={{ display: "block" }}>
                {tools.kinds.saved}
              </span>
            </button>
          ))}
          {matchedPlaces.map((place) => (
            <button key={place.id} type="button" aria-current={place.id === selectedPlaceId} onClick={() => choose(placeDest(place), true)}>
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
