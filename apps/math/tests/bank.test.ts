import { describe, expect, it } from "vitest";
import { AVAILABLE } from "@/content";
import { bankForEra, bankManifest } from "@/lib/bank";
import { ERA_KEYS } from "@/lib/schema";

describe("problem bank is split by era", () => {
  it("the era banks partition every authored problem exactly once", () => {
    const all = ERA_KEYS.flatMap((e) => bankForEra(e).map((b) => b.problem.id));
    const expected = AVAILABLE.flatMap((t) => t.problems.map((p) => p.id));
    expect(all.sort()).toEqual(expected.sort());
  });
  it("each era bank only holds topics of that era", () => {
    for (const e of ERA_KEYS) for (const b of bankForEra(e)) expect(AVAILABLE.find((t) => t.id === b.topicId)!.era).toBe(e);
  });
  it("the manifest has ids but no problem bodies", () => {
    const m = bankManifest();
    expect(m.length).toBe(AVAILABLE.length);
    for (const t of m) expect(Object.keys(t).sort()).toEqual(["era", "id", "prerequisites", "problemIds", "strand", "title", "year"]);
    for (const t of m) expect(t.problemIds.length).toBeGreaterThanOrEqual(4);
  });
});
