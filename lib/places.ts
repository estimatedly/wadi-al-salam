export const placeIds = [
  "shrine",
  "tusi",
  "mahdi",
  "hud",
  "historic",
  "enclosures",
  "north",
  "northwest",
  "southEdge",
] as const;

export type PlaceId = (typeof placeIds)[number];

export type PlaceCategory = "landmark" | "approach" | "quarter";

export type PlacePoint = {
  id: PlaceId;
  category: PlaceCategory;
  lat: number;
  lng: number;
};

/** Visitor orientations. These are not a cadastral survey. */
export const MAP_CENTER = { lat: 32.0055, lng: 44.315 } as const;

export const placePoints: PlacePoint[] = [
  { id: "shrine", category: "landmark", lat: 31.9959, lng: 44.3147 },
  { id: "tusi", category: "approach", lat: 31.9987, lng: 44.3136 },
  { id: "mahdi", category: "landmark", lat: 32.0022, lng: 44.3127 },
  { id: "hud", category: "landmark", lat: 32.0015, lng: 44.3144 },
  { id: "historic", category: "quarter", lat: 32.004, lng: 44.3154 },
  { id: "enclosures", category: "quarter", lat: 32.0074, lng: 44.3176 },
  { id: "north", category: "quarter", lat: 32.0112, lng: 44.3162 },
  { id: "northwest", category: "quarter", lat: 32.0098, lng: 44.3088 },
  { id: "southEdge", category: "approach", lat: 32.0006, lng: 44.3166 },
];

export function directionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/** Extra Arabic and English search words per place (spellings people actually type). */
export const placeKeywords: Record<PlaceId, string> = {
  shrine: "imam ali shrine holy haram najaf amir al-muminin alawi العتبة العلوية الحرم الشريف الامام علي مرقد صحن القبة الذهبية العتبه",
  tusi: "sheikh shaykh tusi toosi street road شارع الشيخ الطوسي طوسي",
  mahdi: "mahdi sadiq jafar maqam imam station مقام المهدي الصادق الامام صاحب الزمان",
  hud: "hud hood salih saleh prophets nabi maqam turquoise dome هود صالح النبي النبيين مقام قبة فيروزية",
  historic: "old oldest historic quarter nearest city القديمة القديم الاقدم الاقرب المدينة نواة",
  enclosures: "enclosure enclosures courts family hosh hawsh awhash حوش احواش اسوار عوائل",
  north: "north northern extension new modern شمال شمالي امتداد الجديد",
  northwest: "northwest north-west edge desert شمال غرب غربي الصحراء حافة",
  southEdge: "south southern edge entrance gate جنوب جنوبي طرف حافة مدخل بوابة",
};

export type LatLng = { lat: number; lng: number };

/**
 * Lower-cases and folds Arabic spelling variants so that any common spelling matches:
 * أ إ آ ٱ -> ا, ة -> ه, ى -> ي, ؤ -> و, ئ -> ي, diacritics and tatweel removed, Arabic digits -> 0-9.
 */
export function normalizeSearch(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0300-\u036F]/g, "")
    .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
    .replace(/\u0629/g, "\u0647")
    .replace(/[\u0649\u0626]/g, "\u064A")
    .replace(/\u0624/g, "\u0648")
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .toLowerCase()
    .replace(/['’ʿʾ`]/g, "")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Every word typed must appear (a leading Arabic "ال" on a word is optional). */
export function matchesQuery(haystack: string, query: string): boolean {
  const hay = normalizeSearch(haystack);
  const tokens = normalizeSearch(query).split(" ").filter(Boolean);
  return tokens.every((token) => hay.includes(token) || (token.startsWith("\u0627\u0644") && token.length > 3 && hay.includes(token.slice(2))));
}

/**
 * Reads "32.008, 44.316", "32.008 44.316", Arabic digits, "٫" decimals and "،" separators,
 * or a Google Maps link containing "@lat,lng". Returns null when it is not a coordinate pair.
 */
export function parseCoordinates(input: string): LatLng | null {
  const text = normalizeSearch(input)
    .replace(/\u066B/g, ".")
    .replace(/[\u060C\u061B;]/g, ",")
    .replace(/°/g, " ");
  const at = text.match(/@(-?\d{1,3}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)/);
  const pair = at ?? text.match(/^\s*(-?\d{1,3}(?:\.\d+)?)\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
  if (!pair) return null;
  const lat = Number(pair[1]);
  const lng = Number(pair[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle initial bearing from a to b, 0-360 degrees clockwise from north. */
export function bearingDegrees(a: LatLng, b: LatLng): number {
  const phi1 = toRad(a.lat);
  const phi2 = toRad(b.lat);
  const dLng = toRad(b.lng - a.lng);
  const y = Math.sin(dLng) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/** Haversine straight-line distance in metres. */
export function distanceMeters(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Index into [N, NE, E, SE, S, SW, W, NW]. */
export function cardinalIndex(bearing: number): number {
  return Math.round((((bearing % 360) + 360) % 360) / 45) % 8;
}

/** About 75 metres a minute on foot. */
export function walkingMinutes(meters: number): number {
  return Math.max(1, Math.round(meters / 75));
}

export function walkingDirectionsUrl(from: LatLng, to: LatLng): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}&travelmode=walking`;
}
