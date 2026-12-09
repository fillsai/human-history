import { describe, expect, it } from "vitest";
import { TOPICS } from "@/content";
import { ERAS } from "@/content/meta";
import { auditTopics, yearsMentioned } from "@/lib/audit";
import { LAYOUT, computeLayout, computeVertical, verticalPpy } from "@/lib/layout";
import { MAP_SCALE, createTimeScale, rulerTicks, scaleForZoom, tickLabel, tickStep } from "@/lib/timescale";
import type { Strand } from "@/lib/schema";

describe("time scale", () => {
  const first = ERAS[0].start;
  const last = ERAS[ERAS.length - 1].end;

  it("is strictly increasing in year and continuous at every scale break", () => {
    let prev = MAP_SCALE.xOf(first);
    for (let y = first + 1; y <= last; y += y < -3000 ? 500 : 1) {
      const x = MAP_SCALE.xOf(y);
      expect(x, `year ${y}`).toBeGreaterThan(prev);
      prev = x;
    }
    for (let i = 1; i < MAP_SCALE.segments.length; i++) {
      expect(MAP_SCALE.segments[i].x0).toBeCloseTo(MAP_SCALE.segments[i - 1].x1, 9);
      expect(MAP_SCALE.xOf(ERAS[i].start)).toBeCloseTo(MAP_SCALE.segments[i].x0, 9);
    }
  });

  it("yearOf inverts xOf", () => {
    for (const y of [-40000, -20000, -3000, -300, 0, 628, 1202, 1665, 1905, 1995, 2030]) {
      expect(MAP_SCALE.yearOf(MAP_SCALE.xOf(y))).toBeCloseTo(y, 6);
    }
  });

  it("gives the dense modern centuries more pixels per year than prehistory", () => {
    const ppy = (k: string) => MAP_SCALE.segments.find((s) => s.key === k)!.ppy;
    expect(ppy("rigor")).toBeGreaterThan(ppy("renaissance"));
    expect(ppy("counting")).toBeLessThan(ppy("rivers"));
  });

  it("scales linearly with zoom", () => {
    const z2 = scaleForZoom(2);
    for (const y of [-5000, -300, 1665, 2000]) expect(z2.xOf(y)).toBeCloseTo(MAP_SCALE.xOf(y) * 2, 6);
  });

  it("ruler ticks sit at round years, match the scale, and cover every era with BCE and CE labels", () => {
    for (const zoom of [0.5, 1, 2.5]) {
      const sc = scaleForZoom(zoom);
      const ticks = rulerTicks(sc);
      for (const t of ticks) {
        expect(t.x, `tick ${t.year}`).toBeCloseTo(sc.xOf(t.year), 9);
        if (!t.scaleBreak && t.year !== sc.segments[sc.segments.length - 1].end) {
          const step = tickStep(sc.segmentAt(t.year).ppy, 14);
          expect(Math.abs(t.year % step), `${t.year} is a multiple of ${step}`).toBe(0);
        }
      }
      expect(ticks.some((t) => t.label?.endsWith("BCE"))).toBe(true);
      expect(ticks.some((t) => t.label?.endsWith("CE") && !t.label.endsWith("BCE"))).toBe(true);
      for (const e of ERAS) expect(ticks.some((t) => t.year === e.start && t.scaleBreak)).toBe(true);
      for (let i = 1; i < ticks.length; i++) expect(ticks[i].x).toBeGreaterThanOrEqual(ticks[i - 1].x);
    }
    expect(tickLabel(-300)).toBe("300 BCE");
    expect(tickLabel(1665)).toBe("1,665 CE");
    expect(tickLabel(0)).toBe("BCE | CE");
  });

  it("builds a custom scale from any ppy table", () => {
    const sc = createTimeScale(Object.fromEntries(ERAS.map((e) => [e.key, 1])), 0);
    expect(sc.xOf(ERAS[0].start)).toBe(0);
    expect(sc.width).toBe(ERAS[ERAS.length - 1].end - ERAS[0].start);
  });
});

describe("map layout", () => {
  for (const zoom of [0.5, 1, 1.6, 2.5]) {
    describe(`zoom ${zoom}`, () => {
      const layout = computeLayout(TOPICS, { zoom });

      it("places every topic exactly at x = scale(year): collisions never move x", () => {
        expect(Object.keys(layout.nodes)).toHaveLength(TOPICS.length);
        for (const t of TOPICS) expect(layout.nodes[t.id].x, t.id).toBeCloseTo(layout.scale.xOf(t.year), 9);
      });

      it("keeps every node inside its era band", () => {
        for (const t of TOPICS) {
          const band = layout.bands.find((b) => b.key === t.era)!;
          const x = layout.nodes[t.id].x;
          expect(x, t.id).toBeGreaterThanOrEqual(band.x0 - 1e-6);
          expect(x, t.id).toBeLessThan(band.x1 + 1e-6);
        }
      });

      it("era bands are exactly the scale segments and tile the width", () => {
        layout.bands.forEach((b, i) => {
          expect(b.x0).toBeCloseTo(layout.scale.xOf(b.start), 9);
          expect(b.x1).toBeCloseTo(layout.scale.xOf(b.end), 9);
          if (i) expect(b.x0).toBeCloseTo(layout.bands[i - 1].x1, 9);
        });
      });

      it("never overlaps two footprints in the same lane and sub-row", () => {
        const byCell = new Map<string, { left: number; right: number; id: string }[]>();
        const add = (lane: number, row: number, e: { left: number; right: number; id: string }) => {
          const k = `${lane}:${row}`;
          byCell.set(k, [...(byCell.get(k) ?? []), e]);
        };
        for (const t of TOPICS) {
          const n = layout.nodes[t.id];
          if (!n.cluster) add(n.lane, n.row, { left: n.left, right: n.right, id: t.id });
        }
        for (const c of layout.clusters) add(c.lane, c.row, { left: c.left, right: c.right, id: c.id });
        for (const list of byCell.values()) {
          list.sort((a, b) => a.left - b.left);
          for (let i = 1; i < list.length; i++) expect(list[i].left, `${list[i - 1].id} / ${list[i].id}`).toBeGreaterThanOrEqual(list[i - 1].right + LAYOUT.gap - 1e-6);
        }
      });

      it("keeps rows inside their lane and lanes stacked without gaps", () => {
        for (const t of TOPICS) {
          const n = layout.nodes[t.id];
          if (n.cluster) continue;
          const lane = layout.lanes[n.lane];
          expect(n.y, t.id).toBeGreaterThanOrEqual(lane.top);
          expect(n.y, t.id).toBeLessThanOrEqual(lane.top + lane.height);
        }
        layout.lanes.forEach((l, i) => {
          if (i) expect(l.top).toBeCloseTo(layout.lanes[i - 1].top + layout.lanes[i - 1].height, 9);
        });
      });
    });
  }

  it("clusters planned topics only when zoomed out, and never lesson topics", () => {
    expect(computeLayout(TOPICS, { zoom: 1 }).clusters).toHaveLength(0);
    const far = computeLayout(TOPICS, { zoom: 0.4 });
    // Once every topic is authored there are no planned topics left to cluster.
    if (TOPICS.some((x) => x.status === "planned")) expect(far.clusters.length).toBeGreaterThan(0);
    else expect(far.clusters).toHaveLength(0);
    const members = new Set(far.clusters.flatMap((c) => c.ids));
    for (const t of TOPICS.filter((x) => x.status === "available")) expect(members.has(t.id)).toBe(false);
    for (const c of far.clusters) expect(c.ids.length).toBeGreaterThanOrEqual(LAYOUT.minCluster);
  });

  it("resolves overlap by adding sub-rows, so dense lanes grow taller than sparse ones", () => {
    const layout = computeLayout(TOPICS, { zoom: 1 });
    expect(Math.max(...layout.lanes.map((l) => l.rows))).toBeGreaterThan(1);
    const sparse = layout.lanes.find((l) => l.key === "topology")!;
    const dense = layout.lanes.find((l) => l.key === "analysis")!;
    expect(dense.height).toBeGreaterThan(sparse.height);
  });

  it("collapsing a branch changes y only, never x", () => {
    const open = computeLayout(TOPICS, { zoom: 1 });
    const closed = computeLayout(TOPICS, { zoom: 1, collapsed: new Set<Strand>(["algebra", "discrete"]) });
    for (const t of TOPICS) expect(closed.nodes[t.id].x).toBe(open.nodes[t.id].x);
    expect(closed.height).toBeLessThan(open.height);
  });
});

describe("vertical (mobile) timeline", () => {
  const scale = createTimeScale(verticalPpy(TOPICS), 0);
  const { items } = computeVertical(TOPICS, scale);
  it("puts every dot at its true-year position and never overlaps cards", () => {
    const byId = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
    for (const it of items) expect(it.dotY, it.id).toBeCloseTo(20 + scale.xOf(byId[it.id].year), 9);
    for (let i = 1; i < items.length; i++) expect(items[i].cardY).toBeGreaterThanOrEqual(items[i - 1].cardY + 54);
  });
});

describe("content audit", () => {
  it("passes on the real curriculum with no errors", () => {
    const r = auditTopics(TOPICS);
    expect(r.errors).toEqual([]);
  });
  it("gives every topic a yearNote that cites a year near the year used", () => {
    for (const t of TOPICS) expect(t.yearNote, t.id).toBeTruthy();
    expect(auditTopics(TOPICS).warnings).toEqual([]);
  });
  it("catches a prerequisite that is later in time, a missing id and a cycle", () => {
    const base = { title: "x", era: "greece" as const, origin: "x", yearNote: "c. -300" };
    const r = auditTopics([
      { ...base, id: "a", year: -300, prerequisites: ["b", "zzz"] },
      { ...base, id: "b", year: -200, prerequisites: ["a"] },
    ]);
    expect(r.errors.join("\n")).toMatch(/later in time/);
    expect(r.errors.join("\n")).toMatch(/missing prerequisite zzz/);
    expect(r.errors.join("\n")).toMatch(/cycle/);
  });
  it("parses years from notes", () => {
    expect(yearsMentioned("Rhind Papyrus c. 1650 BCE")).toContain(-1650);
    expect(yearsMentioned("tablet c. 1800-1600 BCE")).toEqual(expect.arrayContaining([-1800, -1600]));
    expect(yearsMentioned("43,000 years ago")).toEqual([]);
  });
});
