/**
 * Builds content/events.json from:
 *  - scripts/base-events.json  (curated, sourced core events)
 *  - scripts/event-extras.ts   (new events + enrichment: metrics, quotes, featured flags)
 *  - content/media.json        (images fetched by scripts/fetch-media.ts, with attribution)
 * Events without a fetched photo fall back to bespoke generated era artwork.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { eventsFileSchema, type TimelineEvent } from "../lib/schema";
import { enrich, eraOverrides, newEvents } from "./event-extras";

type Media = { src: string; alt: string; credit: string; sourceUrl?: string };

const base = JSON.parse(
  readFileSync(new URL("./base-events.json", import.meta.url), "utf8"),
).events as Omit<TimelineEvent, "image" | "featured">[];

const mediaPath = new URL("../content/media.json", import.meta.url);
const media: Record<string, Media> = existsSync(mediaPath)
  ? JSON.parse(readFileSync(mediaPath, "utf8"))
  : {};

/** Optional per-event generated images (public/images/generated/<id>.jpg). */
const generatedPath = new URL("../content/generated-media.json", import.meta.url);
const generated: Record<string, { alt: string; focalPoint?: string }> = existsSync(generatedPath)
  ? JSON.parse(readFileSync(generatedPath, "utf8"))
  : {};

const eraArt: Record<string, string> = {
  "deep-time": "Generated artwork: a hominin walks a Pliocene lakeshore at dawn",
  prehistory: "Generated artwork: an Ice Age artist paints bison by firelight",
  "early-states": "Generated artwork: the Giza pyramids and the Nile at golden hour",
  classical: "Generated artwork: a classical acropolis above a Mediterranean harbour",
  postclassical: "Generated artwork: a caravan approaches a domed city across the dunes",
  "early-modern": "Generated artwork: tall ships and a candlelit print shop at dusk",
  modern: "Generated artwork: an industrial city and a steam locomotive at sunset",
  contemporary: "Generated artwork: Earth at night with city lights and a rocket",
};

const raw = [...base, ...(newEvents as typeof base)];
const events = raw.map((e) => {
  const x = enrich[e.id];
  const era = eraOverrides[e.id] ?? x?.era ?? e.era;
  const m = media[e.id];
  const g = generated[e.id];
  const image = g
    ? {
        src: `/images/generated/${e.id}.jpg`,
        alt: g.alt,
        credit: "Generated artwork for this project",
        generated: true,
        focalPoint: g.focalPoint,
      }
    : m
      ? { ...m, focalPoint: undefined }
      : {
          src: `/images/eras/${era}.jpg`,
          alt: eraArt[era],
          credit: "Generated artwork for this project",
          generated: true,
        };
  return {
    ...e,
    era,
    image,
    featured: x?.featured ?? false,
    metrics: x?.metrics,
    quote: x?.quote,
    detail: x?.detail,
  };
});

const ids = new Set<string>();
for (const e of events) {
  if (ids.has(e.id)) throw new Error(`duplicate id ${e.id}`);
  ids.add(e.id);
}
events.sort((a, b) => a.start - b.start || (a.end ?? a.start) - (b.end ?? b.start));

const parsed = eventsFileSchema.parse({ events });
writeFileSync(
  new URL("../content/events.json", import.meta.url),
  JSON.stringify(parsed, null, 2),
);

const byEra: Record<string, number> = {};
for (const e of parsed.events) byEra[e.era] = (byEra[e.era] ?? 0) + 1;
console.log(`Wrote ${parsed.events.length} events`, byEra);
console.log(
  `Featured: ${parsed.events.filter((e) => e.featured).length}; real photos: ${
    parsed.events.filter((e) => !e.image.generated).length
  }`,
);
