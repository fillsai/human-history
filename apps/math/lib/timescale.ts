import { ERAS } from "@/content/meta";

/**
 * One time scale for the whole app. x is a PURE function of the year: the same piecewise-linear
 * function positions nodes, era bands, the ruler and the navigator. Each segment has its own constant
 * pixels-per-year, so the scale changes only at the (labelled) scale breaks, which are the era boundaries.
 * Prehistory is compressed and the dense modern centuries are stretched.
 */
export interface Segment {
  key: string;
  start: number;
  end: number;
  /** Pixels per year inside this segment. */
  ppy: number;
  /** Pixel position of `start`. */
  x0: number;
  /** Pixel position of `end`. */
  x1: number;
}

export interface TimeScale {
  segments: Segment[];
  /** Total width in px, including the left and right padding. */
  width: number;
  pad: number;
  xOf(year: number): number;
  yearOf(x: number): number;
  segmentAt(year: number): Segment;
}

/** Horizontal map: pixels per year for each era (index-aligned with ERAS). */
export const MAP_PPY: Record<string, number> = {
  counting: 0.0085,
  rivers: 0.2,
  greece: 0.9,
  transmission: 0.55,
  renaissance: 1.2,
  calculus: 5.2,
  enlightenment: 8,
  rigor: 12,
  modern: 10,
};

export function createTimeScale(ppyByEra: Record<string, number>, pad: number): TimeScale {
  const segments: Segment[] = [];
  let cursor = pad;
  for (const e of ERAS) {
    const ppy = ppyByEra[e.key];
    const w = (e.end - e.start) * ppy;
    segments.push({ key: e.key, start: e.start, end: e.end, ppy, x0: cursor, x1: cursor + w });
    cursor += w;
  }
  const first = segments[0];
  const last = segments[segments.length - 1];
  const segmentAt = (year: number): Segment => {
    if (year <= first.start) return first;
    if (year >= last.end) return last;
    return segments.find((s) => year >= s.start && year < s.end) ?? last;
  };
  return {
    segments,
    pad,
    width: cursor + pad,
    segmentAt,
    xOf(year) {
      const y = Math.min(Math.max(year, first.start), last.end);
      const s = segmentAt(y);
      return s.x0 + (y - s.start) * s.ppy;
    },
    yearOf(x) {
      const c = Math.min(Math.max(x, first.x0), last.x1);
      const s = segments.find((g) => c >= g.x0 && c <= g.x1) ?? last;
      return s.start + (c - s.x0) / s.ppy;
    },
  };
}

export const MAP_PAD = 40;
export const MAP_SCALE = createTimeScale(MAP_PPY, MAP_PAD);

const zoomCache = new Map<number, TimeScale>();
/** The map scale at a zoom factor: every ppy and the padding are multiplied by `zoom`. */
export function scaleForZoom(zoom: number): TimeScale {
  const key = Math.round(zoom * 1000) / 1000;
  let sc = zoomCache.get(key);
  if (!sc) {
    sc = createTimeScale(Object.fromEntries(Object.entries(MAP_PPY).map(([k, v]) => [k, v * key])), MAP_PAD * key);
    zoomCache.set(key, sc);
  }
  return sc;
}

// ---------- ruler ticks ----------
const NICE = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];

/** Smallest "round" step (in years) whose spacing is at least `minPx` on screen. */
export function tickStep(ppy: number, minPx: number): number {
  return NICE.find((s) => s * ppy >= minPx) ?? NICE[NICE.length - 1];
}

export interface Tick {
  year: number;
  x: number;
  major: boolean;
  label?: string;
  /** True for the first tick of a segment, where the scale changes. */
  scaleBreak: boolean;
}

export function tickLabel(year: number): string {
  if (year === 0) return "BCE | CE";
  if (year < 0) return `${Math.abs(year).toLocaleString("en-US")} BCE`;
  return `${year.toLocaleString("en-US")} CE`;
}

/**
 * Ruler ticks at round years. Minor ticks sit at every step, major ticks (with labels) every
 * `minLabelPx` pixels or more. Position always comes from `scale.xOf(year)`.
 */
export function rulerTicks(scale: TimeScale, minTickPx = 14, minLabelPx = 64): Tick[] {
  const out: Tick[] = [];
  for (const s of scale.segments) {
    const step = tickStep(s.ppy, minTickPx);
    const labelStep = NICE.find((n) => n % step === 0 && n * s.ppy >= minLabelPx) ?? step;
    out.push({ year: s.start, x: scale.xOf(s.start), major: true, label: tickLabel(s.start), scaleBreak: true });
    let lastLabelX = scale.xOf(s.start);
    for (let y = Math.ceil(s.start / step) * step; y < s.end; y += step) {
      if (y === s.start) continue;
      const x = scale.xOf(y);
      const major = y % labelStep === 0 && x - lastLabelX >= minLabelPx * 0.85;
      if (major) lastLabelX = x;
      out.push({ year: y, x, major, label: major ? tickLabel(y) : undefined, scaleBreak: false });
    }
  }
  const last = scale.segments[scale.segments.length - 1];
  out.push({ year: last.end, x: scale.xOf(last.end), major: true, label: tickLabel(last.end), scaleBreak: false });
  return out;
}

/** Human description of a segment's scale, e.g. "100 years = 90 px". */
export function scaleNote(s: Segment): string {
  const span = tickStep(s.ppy, 40);
  return `${span.toLocaleString("en-US")} yr = ${Math.round(span * s.ppy)} px`;
}
