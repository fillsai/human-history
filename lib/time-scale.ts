/** Astronomical years: 1 BCE = 0; no missing year 0. */
export const REFERENCE_YEAR = 2026;

export const BREAK_WIDTH_PX = 8;

const WIDTH_SHARES = [0.16, 0.14, 0.14, 0.22, 0.16, 0.18] as const;

/** Keyboard step per segment (oldest → newest). */
export const KEYBOARD_STEPS = [100_000, 5_000, 200, 10, 1, 1] as const;

type Segment = {
  yearStart: number;
  yearEnd: number;
  share: number;
};

function yearsAgoToYear(yearsAgo: number): number {
  return REFERENCE_YEAR - yearsAgo;
}

export const SEGMENTS: Segment[] = [
  {
    yearStart: yearsAgoToYear(7_000_000),
    yearEnd: yearsAgoToYear(300_000),
    share: WIDTH_SHARES[0],
  },
  {
    yearStart: yearsAgoToYear(300_000),
    yearEnd: yearsAgoToYear(12_000),
    share: WIDTH_SHARES[1],
  },
  {
    yearStart: yearsAgoToYear(12_000),
    yearEnd: -2999,
    share: WIDTH_SHARES[2],
  },
  { yearStart: -2999, yearEnd: 1500, share: WIDTH_SHARES[3] },
  { yearStart: 1500, yearEnd: 1900, share: WIDTH_SHARES[4] },
  { yearStart: 1900, yearEnd: REFERENCE_YEAR, share: WIDTH_SHARES[5] },
];

export type ScaleLayout = {
  width: number;
  contentWidth: number;
  segments: {
    index: number;
    x0: number;
    x1: number;
    yearStart: number;
    yearEnd: number;
  }[];
  breaks: { x0: number; x1: number; afterSegment: number }[];
};

export function buildScaleLayout(width: number): ScaleLayout {
  const breakCount = SEGMENTS.length - 1;
  const contentWidth = width - breakCount * BREAK_WIDTH_PX;
  const segments: ScaleLayout["segments"] = [];
  const breaks: ScaleLayout["breaks"] = [];
  let x = 0;

  for (let i = 0; i < SEGMENTS.length; i++) {
    const seg = SEGMENTS[i];
    const segWidth = contentWidth * seg.share;
    segments.push({
      index: i,
      x0: x,
      x1: x + segWidth,
      yearStart: seg.yearStart,
      yearEnd: seg.yearEnd,
    });
    x += segWidth;
    if (i < breakCount) {
      breaks.push({ x0: x, x1: x + BREAK_WIDTH_PX, afterSegment: i });
      x += BREAK_WIDTH_PX;
    }
  }

  return { width, contentWidth, segments, breaks };
}

function clampYear(year: number): number {
  const min = SEGMENTS[0].yearStart;
  const max = SEGMENTS[SEGMENTS.length - 1].yearEnd;
  return Math.min(max, Math.max(min, year));
}

function findSegmentIndex(year: number): number {
  const y = clampYear(year);
  for (let i = 0; i < SEGMENTS.length; i++) {
    const seg = SEGMENTS[i];
    const isLast = i === SEGMENTS.length - 1;
    if (y >= seg.yearStart && (isLast ? y <= seg.yearEnd : y < seg.yearEnd)) {
      return i;
    }
  }
  return SEGMENTS.length - 1;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function inverseLerp(a: number, b: number, v: number): number {
  if (b === a) return 0;
  return (v - a) / (b - a);
}

export function yearToX(year: number, width: number): number {
  const layout = buildScaleLayout(width);
  const y = clampYear(year);
  const segIndex = findSegmentIndex(y);
  const seg = layout.segments[segIndex];
  const t = inverseLerp(seg.yearStart, seg.yearEnd, y);
  return lerp(seg.x0, seg.x1, t);
}

export function xToYear(x: number, width: number): number {
  const layout = buildScaleLayout(width);
  const clampedX = Math.min(layout.width, Math.max(0, x));

  for (const br of layout.breaks) {
    if (clampedX >= br.x0 && clampedX < br.x1) {
      const left = layout.segments[br.afterSegment];
      const right = layout.segments[br.afterSegment + 1];
      const mid = (br.x0 + br.x1) / 2;
      return clampedX < mid ? left.yearEnd : right.yearStart;
    }
  }

  for (const seg of layout.segments) {
    if (clampedX >= seg.x0 && clampedX <= seg.x1) {
      const t = inverseLerp(seg.x0, seg.x1, clampedX);
      return lerp(seg.yearStart, seg.yearEnd, t);
    }
  }

  return clampYear(
    clampedX <= 0
      ? SEGMENTS[0].yearStart
      : SEGMENTS[SEGMENTS.length - 1].yearEnd,
  );
}

export function getKeyboardStep(year: number): number {
  const idx = findSegmentIndex(year);
  return KEYBOARD_STEPS[idx];
}

export function stepYear(year: number, direction: 1 | -1): number {
  const step = getKeyboardStep(year);
  return clampYear(year + direction * step);
}

export function minYear(): number {
  return SEGMENTS[0].yearStart;
}

export function maxYear(): number {
  return SEGMENTS[SEGMENTS.length - 1].yearEnd;
}