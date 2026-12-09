import { describe, expect, it } from "vitest";
import { TOPICS } from "@/content";
import baseline from "./baseline-topics.json";

/**
 * Turning a planned stub into a full lesson must not silently change its place on the map.
 * Any deliberate correction (an actual error found during verification) is recorded here with the reason.
 */
const FIXES: Record<string, { reason: string; patch: Partial<(typeof baseline)[number]> }> = {};

describe("authored topics keep the planned metadata", () => {
  it("id, title, strand, era, year, difficulty and prerequisites match the Sprint A baseline (except logged fixes)", () => {
    const byId = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
    expect(TOPICS.length).toBe(baseline.length);
    const bad: string[] = [];
    for (const b of baseline) {
      const t = byId[b.id];
      if (!t) { bad.push(`${b.id}: missing`); continue; }
      const want = { ...b, ...(FIXES[b.id]?.patch ?? {}) };
      const got = { id: t.id, title: t.title, strand: t.strand, era: t.era, year: t.year, difficulty: t.difficulty, prerequisites: t.prerequisites };
      if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${b.id}: expected ${JSON.stringify(want)} got ${JSON.stringify(got)}`);
    }
    expect(bad).toEqual([]);
  });
});
