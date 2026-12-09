import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ERAS, bundles, sequenceFor } from "@/lib/chronicle";
import { timelineEvents } from "@/lib/load-content";
import { eventSchema } from "@/lib/schema";

const base = {
  id: "ok",
  start: 1900,
  dateCertainty: "circa",
  category: "event",
  era: "modern",
  title: "T",
  summary: "S",
  whyItMatters: "W",
  region: "global",
  importance: 3,
  image: { src: "/images/eras/modern.jpg", alt: "a", credit: "c" },
  sources: [{ title: "X", url: "https://example.com", kind: "reference" }],
};

describe("schema", () => {
  it("accepts a well-formed event", () => {
    expect(eventSchema.safeParse(base).success).toBe(true);
  });

  it("rejects contested exact dates", () => {
    const result = eventSchema.safeParse({ ...base, dateCertainty: "exact", dispute: "contested" });
    expect(result.success).toBe(false);
  });

  it("rejects events missing sources", () => {
    expect(eventSchema.safeParse({ ...base, sources: [] }).success).toBe(false);
  });

  it("rejects events without an image", () => {
    const { image: _image, ...rest } = base;
    void _image;
    expect(eventSchema.safeParse(rest).success).toBe(false);
  });
});

describe("content", () => {
  it("has a rich, non-placeholder dataset", () => {
    expect(timelineEvents.length).toBeGreaterThanOrEqual(65);
    for (const e of timelineEvents) {
      expect(e.title).not.toMatch(/regional landmark/i);
      expect(e.summary).not.toMatch(/curated entry/i);
    }
  });

  it("has unique ids", () => {
    expect(new Set(timelineEvents.map((e) => e.id)).size).toBe(timelineEvents.length);
  });

  it("references image files that exist locally", () => {
    for (const e of timelineEvents) {
      const file = path.join(process.cwd(), "public", e.image.src);
      expect(existsSync(file), `${e.id} -> ${e.image.src}`).toBe(true);
    }
  });

  it("covers all eras with featured stages and all regions", () => {
    for (const b of bundles) {
      expect(b.all.length, b.era.key).toBeGreaterThan(0);
      expect(b.featured.length, b.era.key).toBeGreaterThanOrEqual(2);
      expect(b.context, b.era.key).toBeDefined();
    }
    const regions = new Set(timelineEvents.map((e) => e.region));
    for (const r of ["africa", "asia", "americas", "europe", "middle-east", "oceania", "global"]) {
      expect(regions.has(r as never), r).toBe(true);
    }
  });

  it("sequences every event exactly once, chronologically", () => {
    for (const b of bundles) {
      const ids: string[] = [];
      for (const item of sequenceFor(b)) {
        if (item.type === "stage") ids.push(item.event.id);
        else ids.push(...item.events.map((e) => e.id));
      }
      expect(ids).toEqual(b.all.map((e) => e.id));
    }
    expect(ERAS).toHaveLength(8);
  });
});
