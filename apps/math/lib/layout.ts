import { ERAS, STRAND_META } from "@/content/meta";
import type { EraKey, Strand, Topic } from "@/lib/schema";
import { scaleForZoom, type TimeScale } from "@/lib/timescale";

export type LayoutTopic = Pick<Topic, "id" | "era" | "year" | "strand" | "title" | "status">;

export const LAYOUT = {
  /** Height of the ruler zone at the top of the map. */
  top: 84,
  bottom: 24,
  /** Height of one vertical sub-row. */
  rowH: 34,
  /** Vertical padding inside a lane. */
  lanePad: 14,
  /** Height of a collapsed lane. */
  collapsedH: 26,
  /** Horizontal clearance between two footprints in the same sub-row. */
  gap: 4,
  /** Half width of a plain node footprint. */
  half: 15,
  /** Half width of a cluster bubble footprint. */
  bubbleHalf: 24,
  /** Zoom below which planned topics merge into cluster bubbles. */
  clusterBelow: 0.7,
  /** Zoom at which every node gets its label. */
  labelAllAt: 2,
  /** Width in px of a cluster bucket. */
  bucket: 64,
  /** Minimum members before a bucket becomes a bubble. */
  minCluster: 4,
};

export interface NodePos {
  id: string;
  /** Always `scale.xOf(year)` where the scale is already zoomed. Never adjusted for collisions. */
  x: number;
  y: number;
  lane: number;
  row: number;
  /** Cluster bubble that currently stands in for this node, if any. */
  cluster?: string;
  /** Whether this node's label is drawn to its right (also reserved in its footprint). */
  labelled: boolean;
  /** Footprint (left, right) in px, used for collision packing. */
  left: number;
  right: number;
}

export interface ClusterPos {
  id: string;
  x: number;
  y: number;
  lane: number;
  row: number;
  ids: string[];
  from: number;
  to: number;
  left: number;
  right: number;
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

export interface LaneInfo {
  key: Strand;
  index: number;
  top: number;
  height: number;
  /** Vertical centre. */
  y: number;
  rows: number;
  collapsed: boolean;
}

export interface MapLayout {
  zoom: number;
  scale: TimeScale;
  nodes: Record<string, NodePos>;
  clusters: ClusterPos[];
  bands: EraBand[];
  width: number;
  height: number;
  lanes: LaneInfo[];
}

export interface LayoutOptions {
  zoom?: number;
  collapsed?: ReadonlySet<Strand>;
  scale?: TimeScale;
}

export function labelWidth(title: string): number {
  const shown = title.length > 24 ? 24 : title.length;
  return Math.round(shown * 6.4) + 8;
}

export function shortTitle(title: string): string {
  return title.length > 24 ? `${title.slice(0, 23)}…` : title;
}

/**
 * Subway-map layout on the true-year scale. Horizontal position is x = scale.xOf(year) (the zoomed time scale) for every
 * node, band, tick and minimap mark. Collisions are resolved ONLY vertically: within a strand lane, nodes
 * are packed into sub-rows (greedy interval packing) and the lane grows taller when it needs more rows.
 */
export function computeLayout(topics: LayoutTopic[], opts: LayoutOptions = {}): MapLayout {
  const L = LAYOUT;
  const zoom = opts.zoom ?? 1;
  const scale = opts.scale ?? scaleForZoom(zoom);
  const collapsed = opts.collapsed ?? new Set<Strand>();
  const laneIndex = Object.fromEntries(STRAND_META.map((s, i) => [s.key, i])) as Record<Strand, number>;
  const labelAll = zoom >= L.labelAllAt;
  const cluster = zoom < L.clusterBelow;

  // ---- 1. natural x (pure function of year) and footprint
  const items: { kind: "node" | "bubble"; id: string; lane: number; x: number; left: number; right: number; ref?: NodePos; bubble?: ClusterPos }[] = [];
  const nodes: Record<string, NodePos> = {};
  for (const t of topics) {
    const x = scale.xOf(t.year);
    const labelled = labelAll || t.status === "available";
    const lane = laneIndex[t.strand];
    const left = x - L.half;
    const right = labelled ? x + L.half + labelWidth(t.title) : x + L.half;
    nodes[t.id] = { id: t.id, x, y: 0, lane, row: 0, labelled, left, right };
  }

  // ---- 2. semantic zoom: merge dense planned topics into bubbles when zoomed out
  const clusters: ClusterPos[] = [];
  const clustered = new Set<string>();
  if (cluster) {
    const buckets = new Map<string, LayoutTopic[]>();
    for (const t of topics) {
      if (t.status !== "planned" || collapsed.has(t.strand)) continue;
      const key = `${Math.floor(nodes[t.id].x / L.bucket)}`;
      buckets.set(key, [...(buckets.get(key) ?? []), t]);
    }
    for (const [key, members] of buckets) {
      if (members.length < L.minCluster) continue;
      const years = members.map((m) => m.year);
      const from = Math.min(...years);
      const to = Math.max(...years);
      const x = (scale.xOf(from) + scale.xOf(to)) / 2;
      const perLane = new Map<number, number>();
      for (const m of members) perLane.set(nodes[m.id].lane, (perLane.get(nodes[m.id].lane) ?? 0) + 1);
      const lane = [...perLane.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
      const c: ClusterPos = {
        id: `cluster-${key}`,
        x,
        y: 0,
        lane,
        row: 0,
        ids: members.map((m) => m.id).sort(),
        from,
        to,
        left: x - L.bubbleHalf,
        right: x + L.bubbleHalf,
      };
      clusters.push(c);
      for (const m of members) {
        clustered.add(m.id);
        nodes[m.id].cluster = c.id;
      }
    }
  }

  for (const t of topics) {
    if (clustered.has(t.id)) continue;
    const n = nodes[t.id];
    items.push({ kind: "node", id: t.id, lane: n.lane, x: n.x, left: n.left, right: n.right, ref: n });
  }
  for (const c of clusters) items.push({ kind: "bubble", id: c.id, lane: c.lane, x: c.x, left: c.left, right: c.right, bubble: c });

  // ---- 3. vertical sub-row packing, lane by lane
  const lanes: LaneInfo[] = [];
  let cursorY = L.top;
  for (const s of STRAND_META) {
    const i = laneIndex[s.key];
    const isCollapsed = collapsed.has(s.key);
    const laneItems = items.filter((it) => it.lane === i).sort((a, b) => a.x - b.x || a.id.localeCompare(b.id));
    const rowEnds: number[] = [];
    for (const it of laneItems) {
      let row = isCollapsed ? 0 : rowEnds.findIndex((end) => it.left >= end + L.gap);
      if (row === -1) row = rowEnds.length;
      if (!isCollapsed) rowEnds[row] = it.right;
      const target = it.kind === "node" ? it.ref! : it.bubble!;
      target.row = row;
    }
    const rows = isCollapsed ? 1 : Math.max(1, rowEnds.length);
    const height = isCollapsed ? L.collapsedH : rows * L.rowH + L.lanePad;
    const top = cursorY;
    for (const it of laneItems) {
      const target = it.kind === "node" ? it.ref! : it.bubble!;
      target.y = isCollapsed ? top + height / 2 : top + L.lanePad / 2 + target.row * L.rowH + L.rowH / 2;
    }
    lanes.push({ key: s.key, index: i, top, height, y: top + height / 2, rows, collapsed: isCollapsed });
    cursorY += height;
  }
  // clustered members sit at their bubble
  for (const c of clusters) for (const id of c.ids) {
    nodes[id].y = c.y;
    nodes[id].row = c.row;
  }

  const bands: EraBand[] = ERAS.map((era) => {
    const seg = scale.segments.find((s) => s.key === era.key)!;
    return {
      key: era.key,
      name: era.name,
      x0: seg.x0,
      x1: seg.x1,
      start: era.start,
      end: era.end,
      count: topics.filter((t) => t.era === era.key).length,
    };
  });

  return { zoom, scale, nodes, clusters, bands, width: scale.width, height: cursorY + L.bottom, lanes };
}

export function edgePath(a: { x: number; y: number }, b: { x: number; y: number }): string {
  const dx = Math.max(16, Math.min(120, Math.abs(b.x - a.x) / 2));
  return `M${a.x} ${a.y} C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}`;
}

// ---------- vertical (mobile) timeline ----------
export const VERTICAL = { cardH: 54, gap: 6, spineX: 76, top: 20 };

export interface VerticalItem {
  id: string;
  /** True-year position of the dot on the spine. */
  dotY: number;
  /** Where the card is drawn; pushed down only when cards would collide. */
  cardY: number;
}

/** Pixels per year for the vertical timeline: each era is tall enough to hold its topics as cards. */
export function verticalPpy(topics: Pick<Topic, "era">[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const e of ERAS) {
    const n = topics.filter((t) => t.era === e.key).length;
    const px = Math.max(220, n * (VERTICAL.cardH + VERTICAL.gap) * 0.92);
    out[e.key] = px / (e.end - e.start);
  }
  return out;
}

export function computeVertical(topics: LayoutTopic[], scale: TimeScale): { items: VerticalItem[]; height: number } {
  const sorted = [...topics].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const items: VerticalItem[] = [];
  let bottom = -Infinity;
  for (const t of sorted) {
    const dotY = VERTICAL.top + scale.xOf(t.year);
    const cardY = Math.max(dotY - VERTICAL.cardH / 2, bottom + VERTICAL.gap);
    bottom = cardY + VERTICAL.cardH;
    items.push({ id: t.id, dotY, cardY });
  }
  return { items, height: Math.max(bottom, VERTICAL.top + scale.width) + VERTICAL.top };
}
