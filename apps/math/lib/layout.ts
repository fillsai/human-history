import { ERAS, STRAND_META } from "@/content/meta";
import type { EraKey, Strand, Topic } from "@/lib/schema";

type LayoutTopic = Pick<Topic, "id" | "era" | "year" | "strand">;

export const LAYOUT = {
  laneH: 60,
  top: 72, // room for the ruler
  bottom: 28,
  gap: 96, // minimum x distance between nodes in one lane
  eraPad: 48,
  minEraW: 300,
};

export interface NodePos {
  id: string;
  x: number;
  y: number;
  lane: number;
}

export interface EraBand {
  key: EraKey;
  name: string;
  x0: number;
  x1: number;
  start: number;
  end: number;
  count: number;
}

export interface MapLayout {
  nodes: Record<string, NodePos>;
  bands: EraBand[];
  width: number;
  height: number;
  lanes: { key: Strand; y: number }[];
}

/**
 * Subway-map layout. X is chronological. Each era is stretched horizontally to fit its topics
 * (mathematics is far denser after 1600 than before 1000), and topics sit on a lane per strand.
 * Within a lane, nodes are pushed right so they never overlap while keeping chronological order.
 */
export function computeLayout(topics: LayoutTopic[]): MapLayout {
  const L = LAYOUT;
  const laneIndex = Object.fromEntries(STRAND_META.map((s, i) => [s.key, i])) as Record<Strand, number>;
  const nodes: Record<string, NodePos> = {};
  const bands: EraBand[] = [];
  let cursor = 0;

  for (const era of ERAS) {
    const members = topics.filter((t) => t.era === era.key).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
    const perLane = new Map<number, LayoutTopic[]>();
    for (const t of members) {
      const l = laneIndex[t.strand];
      perLane.set(l, [...(perLane.get(l) ?? []), t]);
    }
    const maxLane = Math.max(0, ...[...perLane.values()].map((v) => v.length));
    const baseW = Math.max(L.minEraW, maxLane * L.gap + L.eraPad * 2);
    const x0 = cursor;
    let maxX = x0 + L.eraPad;
    for (const [lane, list] of perLane) {
      let prev = -Infinity;
      for (const t of list) {
        const frac = (t.year - era.start) / (era.end - era.start);
        const natural = x0 + L.eraPad + frac * (baseW - L.eraPad * 2);
        const x = Math.max(natural, prev + L.gap);
        prev = x;
        nodes[t.id] = { id: t.id, x, y: L.top + lane * L.laneH + L.laneH / 2, lane };
        maxX = Math.max(maxX, x);
      }
    }
    const x1 = Math.max(x0 + baseW, maxX + L.eraPad);
    bands.push({ key: era.key, name: era.name, x0, x1, start: era.start, end: era.end, count: members.length });
    cursor = x1;
  }

  return {
    nodes,
    bands,
    width: cursor,
    height: L.top + STRAND_META.length * L.laneH + L.bottom,
    lanes: STRAND_META.map((s, i) => ({ key: s.key, y: L.top + i * L.laneH + L.laneH / 2 })),
  };
}

export function edgePath(a: NodePos, b: NodePos): string {
  const dx = Math.max(24, Math.min(140, (b.x - a.x) / 2));
  return `M${a.x} ${a.y} C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}`;
}
