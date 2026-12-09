import { REFERENCE_YEAR } from "./time-scale";

/** Format astronomical year for display (Ma / ka / BCE / CE). */
export function formatAstronomicalYear(year: number): string {
  const yearsAgo = REFERENCE_YEAR - year;
  if (yearsAgo >= 1_000_000) {
    const ma = yearsAgo / 1_000_000;
    return `${trimTrailingZero(ma)} million years ago`;
  }
  if (yearsAgo >= 10_000) {
    const ka = yearsAgo / 1_000;
    return `${trimTrailingZero(ka)} thousand years ago`;
  }
  if (year <= 0) {
    const bce = 1 - year;
    return `${bce.toLocaleString()} BCE`;
  }
  return `${year.toLocaleString()} CE`;
}

function trimTrailingZero(n: number): string {
  return n >= 10 ? n.toFixed(0) : n.toFixed(1).replace(/\.0$/, "");
}

export function formatYearShort(year: number): string {
  const yearsAgo = REFERENCE_YEAR - year;
  if (yearsAgo >= 1_000_000) {
    return `${trimTrailingZero(yearsAgo / 1_000_000)} Ma`;
  }
  if (yearsAgo >= 10_000) {
    return `${trimTrailingZero(yearsAgo / 1_000)} ka`;
  }
  if (year <= 0) {
    return `${(1 - year).toLocaleString()} BCE`;
  }
  return `${year} CE`;
}