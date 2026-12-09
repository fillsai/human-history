import { describe, expect, it } from "vitest";
import {
  buildScaleLayout,
  SEGMENTS,
  xToYear,
  yearToX,
} from "@/lib/time-scale";

const WIDTH = 1440;
const TOL = 0.49;

describe("time-scale", () => {
  it("round-trips segment edges, midpoints, year 0, and 2026", () => {
    const years: number[] = [0, 2026];
    for (const seg of SEGMENTS) {
      years.push(seg.yearStart, seg.yearEnd);
      years.push(Math.round((seg.yearStart + seg.yearEnd) / 2));
    }
    const layout = buildScaleLayout(WIDTH);
    for (const br of layout.breaks) {
      years.push(xToYear(br.x0 + 0.1, WIDTH));
      years.push(xToYear(br.x1 - 0.1, WIDTH));
    }
    for (const year of years) {
      const x = yearToX(year, WIDTH);
      const back = xToYear(x, WIDTH);
      expect(Math.abs(yearToX(back, WIDTH) - x)).toBeLessThan(TOL);
    }
  });
});