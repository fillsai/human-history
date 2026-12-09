import { contextSlices, timelineEvents } from "./load-content";
import type { ContextSlice, EventEra, TimelineEvent } from "./schema";

export type EraMeta = {
  key: EventEra;
  index: number;
  label: string;
  span: string;
  kicker: string;
  tagline: string;
  start: number;
  end: number;
  accent: string;
  bg: string;
  image: string;
};

export const ERAS: EraMeta[] = [
  {
    key: "deep-time",
    index: 0,
    label: "Deep Time",
    span: "7 million – 300,000 years ago",
    kicker: "Chapter I",
    tagline: "Before we were human, we learned to stand.",
    start: -7_000_000,
    end: -300_000,
    accent: "#e9a24f",
    bg: "#0d0906",
    image: "/images/eras/deep-time.jpg",
  },
  {
    key: "prehistory",
    index: 1,
    label: "Prehistory",
    span: "300,000 – 3000 BCE",
    kicker: "Chapter II",
    tagline: "Fire, art, and the first seeds of settled life.",
    start: -300_000,
    end: -3000,
    accent: "#ff8a3d",
    bg: "#0c0705",
    image: "/images/eras/prehistory.jpg",
  },
  {
    key: "early-states",
    index: 2,
    label: "Early States",
    span: "3000 – 1000 BCE",
    kicker: "Chapter III",
    tagline: "Writing, law, and the first monuments of power.",
    start: -3000,
    end: -1000,
    accent: "#e6c36a",
    bg: "#07100f",
    image: "/images/eras/early-states.jpg",
  },
  {
    key: "classical",
    index: 3,
    label: "Classical",
    span: "1000 BCE – 250 CE",
    kicker: "Chapter IV",
    tagline: "Empires, philosophies, and roads that joined the world.",
    start: -1000,
    end: 250,
    accent: "#ef6f94",
    bg: "#0e0813",
    image: "/images/eras/classical.jpg",
  },
  {
    key: "postclassical",
    index: 4,
    label: "Postclassical",
    span: "250 – 1440 CE",
    kicker: "Chapter V",
    tagline: "Caravans, cathedrals, and knowledge in motion.",
    start: 250,
    end: 1440,
    accent: "#5fd1a6",
    bg: "#0a0c08",
    image: "/images/eras/postclassical.jpg",
  },
  {
    key: "early-modern",
    index: 5,
    label: "Early Modern",
    span: "1440 – 1760 CE",
    kicker: "Chapter VI",
    tagline: "Print, oceans, and a universe made measurable.",
    start: 1440,
    end: 1760,
    accent: "#6ea6ff",
    bg: "#050a14",
    image: "/images/eras/early-modern.jpg",
  },
  {
    key: "modern",
    index: 6,
    label: "Modern",
    span: "1760 – 1945 CE",
    kicker: "Chapter VII",
    tagline: "Steam, revolution, and a planet wired together.",
    start: 1760,
    end: 1945,
    accent: "#ff6f45",
    bg: "#0d0806",
    image: "/images/eras/modern.jpg",
  },
  {
    key: "contemporary",
    index: 7,
    label: "Contemporary",
    span: "1945 – 2026 CE",
    kicker: "Chapter VIII",
    tagline: "Atoms, genes, networks, and the view from the Moon.",
    start: 1945,
    end: 2026,
    accent: "#4fd8ff",
    bg: "#03060f",
    image: "/images/eras/contemporary.jpg",
  },
];

export const ERA_BY_KEY = Object.fromEntries(ERAS.map((e) => [e.key, e])) as Record<
  EventEra,
  EraMeta
>;

export type EraBundle = {
  era: EraMeta;
  featured: TimelineEvent[];
  rail: TimelineEvent[];
  all: TimelineEvent[];
  context: ContextSlice | undefined;
};

const sortByTime = (a: TimelineEvent, b: TimelineEvent) =>
  a.start - b.start || (a.end ?? a.start) - (b.end ?? b.start);

export function buildBundles(
  events: TimelineEvent[] = timelineEvents,
  contexts: ContextSlice[] = contextSlices,
): EraBundle[] {
  return ERAS.map((era) => {
    const all = events.filter((e) => e.era === era.key).sort(sortByTime);
    const mid = Math.round((Math.max(era.start, -12000) + era.end) / 2);
    const context =
      contexts.find((c) => mid >= c.start && mid <= c.end) ??
      contexts.find((c) => era.end >= c.start && era.end <= c.end);
    return {
      era,
      all,
      featured: all.filter((e) => e.featured),
      rail: all.filter((e) => !e.featured),
      context,
    };
  });
}

export const bundles = buildBundles();

/** Approximate world population (HYDE / UN / Our World in Data style estimates). */
export const POPULATION_POINTS: { year: number; people: number }[] = [
  { year: -10000, people: 4_000_000 },
  { year: -5000, people: 18_000_000 },
  { year: -1000, people: 50_000_000 },
  { year: 1, people: 230_000_000 },
  { year: 1000, people: 300_000_000 },
  { year: 1500, people: 460_000_000 },
  { year: 1800, people: 1_000_000_000 },
  { year: 1900, people: 1_650_000_000 },
  { year: 1950, people: 2_500_000_000 },
  { year: 2000, people: 6_100_000_000 },
  { year: 2025, people: 8_200_000_000 },
];

export function populationAt(year: number): number | null {
  const pts = POPULATION_POINTS;
  if (year < pts[0].year) return null;
  if (year >= pts[pts.length - 1].year) return pts[pts.length - 1].people;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (year >= a.year && year <= b.year) {
      const t = (year - a.year) / (b.year - a.year);
      return Math.exp(Math.log(a.people) + (Math.log(b.people) - Math.log(a.people)) * t);
    }
  }
  return null;
}

export function formatPopulation(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)} billion`;
  if (n >= 1e6) return `${Math.round(n / 1e6)} million`;
  return n.toLocaleString();
}

export function formatEventDate(e: TimelineEvent): string {
  const f = (y: number) => formatYear(y);
  const prefix = e.dateCertainty === "circa" ? "c. " : "";
  if (e.end !== undefined && e.end !== e.start) {
    return `${prefix}${f(e.start)} – ${f(e.end)}`;
  }
  return `${prefix}${f(e.start)}`;
}

/** Compact year label for display: "7 million BCE", "3,400 BCE", "1969 CE". */
export function formatYear(year: number): string {
  const ago = 2026 - year;
  if (ago >= 1_000_000) {
    const m = ago / 1_000_000;
    return `${m >= 10 ? m.toFixed(0) : m.toFixed(1).replace(/\.0$/, "")} million years ago`;
  }
  if (ago >= 10_000) {
    return `${Math.round(ago / 1000).toLocaleString()},000 years ago`;
  }
  if (year <= 0) return `${(1 - year).toLocaleString()} BCE`;
  return `${year} CE`;
}

export const REGION_LABEL: Record<TimelineEvent["region"], string> = {
  africa: "Africa",
  asia: "Asia",
  americas: "Americas",
  europe: "Europe",
  "middle-east": "Middle East",
  oceania: "Oceania",
  global: "Global",
};

export type SequenceItem =
  | { type: "stage"; event: TimelineEvent; index: number }
  | { type: "rail"; events: TimelineEvent[]; key: string };

/** Chronologically interleaves pinned stages with rails of the remaining events. */
export function sequenceFor(bundle: EraBundle): SequenceItem[] {
  const out: SequenceItem[] = [];
  let pending: TimelineEvent[] = [];
  let stageIndex = 0;
  const flush = (key: string) => {
    if (pending.length) out.push({ type: "rail", events: pending, key });
    pending = [];
  };
  for (const e of bundle.all) {
    if (e.featured) {
      flush(`rail-before-${e.id}`);
      out.push({ type: "stage", event: e, index: stageIndex++ });
    } else {
      pending.push(e);
    }
  }
  flush(`rail-end-${bundle.era.key}`);
  return out;
}

export function eventById(id: string | null | undefined): TimelineEvent | undefined {
  return id ? timelineEvents.find((e) => e.id === id) : undefined;
}

export const chronological = [...timelineEvents].sort(
  (a, b) => a.start - b.start || (a.end ?? a.start) - (b.end ?? b.start),
);
