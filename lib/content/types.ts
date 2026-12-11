import type { ImageId } from "@/lib/images";
import type { PageId } from "@/lib/site";
import type { PlaceId } from "@/lib/places";

export type NavId = PageId;

export type PlaceCategoryId = "landmark" | "approach" | "quarter";

export type ReminderKind = "thursday" | "anniversary" | "eid" | "custom";

export type Dictionary = {
  siteName: string;
  siteNameShort: string;
  tagline: string;
  skip: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
  otherLanguageName: string;
  nav: Record<NavId, string>;
  navGroupGuide: string;
  navGroupVisit: string;
  footer: {
    blurb: string;
    rights: string;
    unescoNote: string;
    credits: string;
    photos: string;
  };
  pages: Record<
    PageId,
    { title: string; description: string; kicker: string; heading: string; lede: string }
  >;
  facts: { value: string; label: string; note: string }[];
  home: {
    primaryCta: string;
    secondaryCta: string;
    sectionsTitle: string;
    sectionsLede: string;
    landmarksTitle: string;
    galleryTitle: string;
    seeAll: string;
    cards: { id: Exclude<PageId, "home">; text: string }[];
    featured: { href: string; title: string; text: string; image: ImageId }[];
    quote: string;
    quoteNote: string;
  };
  history: {
    sections: { heading: string; paragraphs: string[] }[];
    timelineTitle: string;
    timeline: { year: string; title: string; body: string }[];
    criteriaTitle: string;
    criteria: { code: string; title: string; body: string }[];
    dossierTitle: string;
    dossierFacts: { label: string; value: string }[];
  };
  architecture: {
    intro: string[];
    forms: { title: string; arabicName: string; paragraphs: string[] }[];
    epigraphyTitle: string;
    epigraphy: string[];
  };
  landmarks: {
    intro: string[];
    items: { id: string; title: string; paragraphs: string[] }[];
  };
  scholars: {
    intro: string[];
    note: string;
    people: { name: string; dates: string; body: string }[];
  };
  traditions: {
    intro: string[];
    sections: { heading: string; paragraphs: string[] }[];
  };
  visit: {
    intro: string[];
    seasonsTitle: string;
    seasons: { title: string; body: string }[];
    approachTitle: string;
    approach: string[];
    etiquetteTitle: string;
    etiquette: string[];
    duasTitle: string;
    duasLede: string;
    duas: { title: string; arabic: string; translation: string; note: string }[];
    familiesTitle: string;
    families: string[];
    internationalTitle: string;
    international: string[];
  };
  gallery: {
    intro: string[];
    open: string;
    close: string;
    previous: string;
    next: string;
    source: string;
    resized: string;
    captions: Record<ImageId, { alt: string; caption: string }>;
  };
  faq: {
    intro: string;
    items: { question: string; answer: string }[];
  };
  sectors: {
    intro: string[];
    searchLabel: string;
    searchPlaceholder: string;
    all: string;
    results: string;
    empty: string;
    directions: string;
    approximate: string;
    mapLabel: string;
    closeDetail: string;
    categories: Record<PlaceCategoryId, string>;
    places: Record<PlaceId, { name: string; summary: string; detail: string }>;
  };
  fatiha: {
    intro: string[];
    translationLabel: string;
    translationNote: string;
    verses: { arabic: string; translation: string }[];
    counterLabel: string;
    counterButton: string;
    counterNote: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    relation: string;
    relationPlaceholder: string;
    prayer: string;
    prayerPlaceholder: string;
    date: string;
    submit: string;
    required: string;
    wallTitle: string;
    empty: string;
    remove: string;
    localNote: string;
  };
  reminder: {
    intro: string[];
    formTitle: string;
    kindLabel: string;
    kinds: { id: ReminderKind; label: string; hint: string }[];
    titleLabel: string;
    titlePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    repeat: string;
    useThursday: string;
    save: string;
    savedTitle: string;
    empty: string;
    export: string;
    remove: string;
    localNote: string;
    required: string;
    weeklySummary: string;
  };
  gate: {
    kicker: string;
    title: string;
    body: string;
    enter: string;
    orEnglish: string;
  };
  notFound: { title: string; body: string; home: string };
};
