import type { VerifierMap } from "../types";

const slope = (f: (x: number) => number, x: number): number => {
  const e = 1e-6;
  return (f(x + e) - f(x - e)) / (2 * e);
};

export const VERIFY: VerifierMap = {
  // logarithms
  "logarithms-base2": {
    kind: "numeric",
    value: () => {
      let p = 1;
      let n = 0;
      while (p < 64) {
        p *= 2;
        n++;
      }
      return n;
    },
  },
  "logarithms-from-table": { kind: "numeric", value: () => 3 * 0.301 },
  "logarithms-digits": { kind: "numeric", value: () => String(Math.pow(2, 20)).length },
  "logarithms-solve-power": {
    kind: "numeric",
    value: () => {
      for (let x = 0; x < 20; x++) if (Math.pow(3, x) === 81) return x;
      return NaN;
    },
  },
  // (M+N) no; log(MN)=logM*logN no; product law yes; quotient not ratio of logs
  "logarithms-law-choice": { kind: "choice", correct: 2 },
  "logarithms-symbolic": { kind: "symbolic", f: ({ u, v }) => 2 * u + v },

  // cartesian-coordinates
  "cartesian-coordinates-distance": { kind: "numeric", value: () => Math.hypot(4 - 1, 6 - 2) },
  "cartesian-coordinates-line-circle": {
    kind: "numeric",
    value: () => {
      const xs: number[] = [];
      for (let x = -10; x <= 10; x += 0.5) if (Math.abs(x * x + (x + 1) * (x + 1) - 25) < 1e-9) xs.push(x);
      return Math.max(...xs);
    },
  },
  "cartesian-coordinates-circle-eq": { kind: "choice", correct: 2 },
  "cartesian-coordinates-on-curve": { kind: "choice", correct: 2 },
  "cartesian-coordinates-symbolic-dist": { kind: "symbolic", f: ({ x, y }) => Math.hypot(x, y) },
  "cartesian-coordinates-symbolic-line": { kind: "symbolic", f: ({ x }) => 2 * x + 1 },

  // cavalieri-indivisibles
  "cavalieri-indivisibles-prism": { kind: "numeric", value: () => 3 * 5 },
  "cavalieri-indivisibles-ellipse": { kind: "numeric", value: () => Math.PI * 5 * 2 },
  "cavalieri-indivisibles-hemisphere": {
    kind: "numeric",
    value: () => {
      // integrate slice area pi(R^2-h^2) from 0 to R (midpoint rule)
      const R = 3;
      const n = 100000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const h = ((i + 0.5) * R) / n;
        s += Math.PI * (R * R - h * h) * (R / n);
      }
      return s;
    },
  },
  "cavalieri-indivisibles-condition": { kind: "choice", correct: 1 },
  "cavalieri-indivisibles-worry": { kind: "choice", correct: 3 },
  "cavalieri-indivisibles-symbolic": { kind: "symbolic", f: ({ r, h }) => Math.PI * (r * r - h * h), domain: [2, 5] },

  // fermat-tangents
  "fermat-tangents-split20": {
    kind: "numeric",
    value: () => {
      let best = 0;
      for (let a = 0; a <= 20; a += 0.5) best = Math.max(best, a * (20 - a));
      return best;
    },
  },
  "fermat-tangents-slope-sq": { kind: "numeric", value: () => slope((x) => x * x, 5) },
  "fermat-tangents-slope-cube": { kind: "numeric", value: () => slope((x) => x * x * x, 2) },
  "fermat-tangents-intercept": {
    kind: "numeric",
    value: () => {
      const m = slope((x) => x * x, 3);
      return 9 - m * 3;
    },
  },
  "fermat-tangents-why-divide": { kind: "choice", correct: 2 },
  "fermat-tangents-symbolic": { kind: "symbolic", f: ({ a, b }) => b - 2 * a },
  "fermat-tangents-symbolic-slope": { kind: "symbolic", f: ({ a }) => 2 * a },
};
