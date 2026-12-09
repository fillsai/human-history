import { describe, expect, it } from "vitest";
import { TOPICS, TOPIC_BY_ID, AVAILABLE } from "@/content";
import { SKELETON } from "@/content/skeleton";
import { ERAS, STRAND_META, eraForYear } from "@/content/meta";
import { computeLayout, LAYOUT } from "@/lib/layout";
import { renderMd, renderMath } from "@/lib/md";
import { ERA_KEYS, STRANDS, topicSchema } from "@/lib/schema";

describe("curriculum skeleton", () => {
  it("covers all of mathematics: 150+ topics across every era and strand", () => {
    expect(TOPICS.length).toBeGreaterThanOrEqual(150);
    for (const e of ERA_KEYS) expect(TOPICS.some((t) => t.era === e), e).toBe(true);
    for (const s of STRANDS) expect(TOPICS.some((t) => t.strand === s), s).toBe(true);
    for (const e of ERA_KEYS) expect(TOPICS.filter((t) => t.era === e).length, e).toBeGreaterThanOrEqual(5);
  });

  it("has unique ids and no skeleton stub duplicates a full lesson", () => {
    const ids = TOPICS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const skeletonIds = SKELETON.map((s) => s.id);
    expect(new Set(skeletonIds).size).toBe(skeletonIds.length);
    for (const t of AVAILABLE) expect(skeletonIds, `${t.id} is both full and stub`).not.toContain(t.id);
  });

  it("every prerequisite exists, is never later in time, and the graph is acyclic", () => {
    const bad: string[] = [];
    for (const t of TOPICS) {
      for (const p of t.prerequisites) {
        const pre = TOPIC_BY_ID[p];
        if (!pre) bad.push(`${t.id} -> missing prerequisite ${p}`);
        else if (pre.year > t.year) bad.push(`${p} (${pre.year}) is later than ${t.id} (${t.year})`);
      }
    }
    expect(bad).toEqual([]);
    const state = new Map<string, 0 | 1 | 2>();
    const visit = (id: string, path: string[]) => {
      if (state.get(id) === 2) return;
      expect(state.get(id), `cycle: ${[...path, id].join(" -> ")}`).not.toBe(1);
      state.set(id, 1);
      for (const p of TOPIC_BY_ID[id].prerequisites) visit(p, [...path, id]);
      state.set(id, 2);
    };
    for (const t of TOPICS) visit(t.id, []);
  });

  it("era matches year and every topic is reachable from a root", () => {
    for (const t of TOPICS) expect(t.era, t.id).toBe(eraForYear(t.year));
    const roots = TOPICS.filter((t) => t.prerequisites.length === 0).map((t) => t.id);
    expect(roots).toContain("tally-counting");
    expect(roots.length).toBeLessThanOrEqual(3);
  });

  it("era ranges tile the timeline and strands are all defined", () => {
    for (let i = 1; i < ERAS.length; i++) expect(ERAS[i].start).toBe(ERAS[i - 1].end);
    expect(STRAND_META.map((s) => s.key)).toEqual([...STRANDS]);
  });
});

describe("seed lessons", () => {
  it("has at least 12 fully authored topics that pass the schema", () => {
    expect(AVAILABLE.length).toBeGreaterThanOrEqual(12);
    for (const t of AVAILABLE) expect(topicSchema.safeParse(t).success, t.id).toBe(true);
  });

  it("renders every lesson, hint, solution, option and cheat sheet through KaTeX without error", () => {
    for (const t of AVAILABLE) {
      expect(() => renderMd(t.lesson!), t.id).not.toThrow();
      for (const p of t.problems) {
        expect(() => renderMd(p.prompt), p.id).not.toThrow();
        expect(() => renderMd(p.solution), p.id).not.toThrow();
        for (const h of p.hints) expect(() => renderMd(h), p.id).not.toThrow();
        if (p.kind === "choice") for (const o of p.options) expect(() => renderMd(o), p.id).not.toThrow();
      }
      for (const f of t.sheet!.formulas) expect(() => renderMath(f.tex, true), `${t.id}:${f.name}`).not.toThrow();
      for (const k of t.sheet!.keyIdeas) expect(() => renderMd(k), t.id).not.toThrow();
    }
  });

  it("has globally unique problem ids and sensible problem mixes", () => {
    const ids = AVAILABLE.flatMap((t) => t.problems.map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of AVAILABLE) {
      expect(new Set(t.problems.map((p) => p.kind)).size, `${t.id} kinds`).toBeGreaterThanOrEqual(2);
      for (const p of t.problems) expect(p.solution.length, p.id).toBeGreaterThan(8);
    }
  });

  it("lessons are substantial and prose has no unrendered math delimiters", () => {
    for (const t of AVAILABLE) {
      expect(t.lesson!.length, t.id).toBeGreaterThan(1800);
      const html = renderMd(t.lesson!);
      expect(html, t.id).not.toMatch(/\$\$|\\\(|\\\)/);
    }
  });
});

describe("map layout", () => {
  const layout = computeLayout(TOPICS);
  it("places every topic exactly once, inside its era band", () => {
    expect(Object.keys(layout.nodes)).toHaveLength(TOPICS.length);
    for (const t of TOPICS) {
      const n = layout.nodes[t.id];
      const band = layout.bands.find((b) => b.key === t.era)!;
      expect(n.x, t.id).toBeGreaterThanOrEqual(band.x0);
      expect(n.x, t.id).toBeLessThanOrEqual(band.x1);
    }
  });
  it("never overlaps two nodes in the same lane and keeps chronological order", () => {
    const byLane = new Map<number, typeof TOPICS>();
    for (const t of TOPICS) {
      const l = layout.nodes[t.id].lane;
      byLane.set(l, [...(byLane.get(l) ?? []), t]);
    }
    for (const list of byLane.values()) {
      const sorted = [...list].sort((a, b) => layout.nodes[a.id].x - layout.nodes[b.id].x);
      for (let i = 1; i < sorted.length; i++) {
        expect(layout.nodes[sorted[i].id].x - layout.nodes[sorted[i - 1].id].x).toBeGreaterThanOrEqual(LAYOUT.gap - 0.001);
        expect(sorted[i].year).toBeGreaterThanOrEqual(sorted[i - 1].year);
      }
    }
  });
});
