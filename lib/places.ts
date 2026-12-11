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
