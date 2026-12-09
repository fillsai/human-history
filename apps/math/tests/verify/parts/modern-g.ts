import type { VerifierMap } from "../types";

/** Number of (x, y) mod p with y^2 + y = x^3 - x^2 (affine points). */
const countPoints = (p: number): number => {
  let n = 0;
  for (let x = 0; x < p; x++) {
    for (let y = 0; y < p; y++) {
      const lhs = (y * y + y) % p;
      const rhs = (((x * x * x - x * x) % p) + p) % p;
      if (lhs === rhs) n++;
    }
  }
  return n;
};

const hasRootMinusOne = (p: number): boolean => {
  for (let x = 0; x < p; x++) if ((x * x + 1) % p === 0) return true;
  return false;
};

const subsetCount = (items: number[], target: number): number => {
  let c = 0;
  for (let mask = 0; mask < 1 << items.length; mask++) {
    let s = 0;
    for (let i = 0; i < items.length; i++) if (mask & (1 << i)) s += items[i];
    if (s === target) c++;
  }
  return c;
};

/** Does the orbit of 0 under z -> z^2 + c stay bounded (escape test |z| > 2)? */
const bounded = (cr: number, ci: number): boolean => {
  let zr = 0;
  let zi = 0;
  for (let k = 0; k < 1000; k++) {
    const nr = zr * zr - zi * zi + cr;
    const ni = 2 * zr * zi + ci;
    zr = nr;
    zi = ni;
    if (zr * zr + zi * zi > 4) return false;
  }
  return true;
};

export const VERIFY: VerifierMap = {
  // langlands-program
  "langlands-program-count-primes": {
    kind: "numeric",
    value: () => [3, 5, 7, 11, 13, 17, 19, 23, 29].filter(hasRootMinusOne).length,
  },
  "langlands-program-ap-seven": { kind: "numeric", value: () => 7 - countPoints(7) },
  "langlands-program-ap-five": { kind: "numeric", value: () => countPoints(5) },
  "langlands-program-nature-choice": { kind: "choice", correct: 1 },
  "langlands-program-class-field-choice": { kind: "choice", correct: 2 },
  "langlands-program-ap-symbolic": { kind: "symbolic", f: ({ p, m }) => p + 1 - m },

  // np-completeness
  "np-completeness-assignments": { kind: "numeric", value: () => Math.pow(2, 20) },
  "np-completeness-proved": { kind: "choice", correct: 2 },
  "np-completeness-subset-sum": { kind: "numeric", value: () => subsetCount([3, 34, 4, 12, 5, 2], 9) },
  "np-completeness-cover": { kind: "numeric", value: () => 12 - 5 },
  "np-completeness-reduction": { kind: "choice", correct: 1 },
  "np-completeness-brute": { kind: "symbolic", f: ({ n }) => Math.pow(2, n) },

  // type-theory
  "type-theory-identity-choice": { kind: "choice", correct: 1 },
  "type-theory-function-count": {
    kind: "numeric",
    value: () => {
      // enumerate all maps from a 2-element domain to a 4-element codomain
      let c = 0;
      for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) c++;
      return c;
    },
  },
  "type-theory-sum-pair-count": {
    kind: "numeric",
    value: () => {
      // values of Bool + Bool are tagged (side, bool); then pair each with a Bool
      const sum: string[] = [];
      for (const side of ["left", "right"]) for (const b of [false, true]) sum.push(`${side}:${b}`);
      const pairs = new Set<string>();
      for (const s of sum) for (const b of [false, true]) pairs.add(`${s}|${b}`);
      return pairs.size;
    },
  },
  "type-theory-assistant-choice": { kind: "choice", correct: 0 },
  "type-theory-count-symbolic": { kind: "symbolic", f: ({ a, b }) => Math.pow(b, a) },
  "type-theory-and-choice": { kind: "choice", correct: 3 },

  // fractals
  "fractals-koch-dim": { kind: "numeric", value: () => Math.log(4) / Math.log(3) },
  "fractals-sierpinski-dim": { kind: "numeric", value: () => Math.log(3) / Math.log(2) },
  "fractals-koch-length": {
    kind: "numeric",
    value: () => {
      let segs = 1;
      let len = 1;
      for (let i = 0; i < 4; i++) {
        segs *= 4;
        len /= 3;
      }
      return segs * len;
    },
  },
  "fractals-mandelbrot-choice": {
    kind: "choice",
    correct: [bounded(1, 0), bounded(2, 0), bounded(-1, 0), bounded(1, 1)].indexOf(true),
  },
  "fractals-koch-symbolic": { kind: "symbolic", f: ({ n }) => 3 * Math.pow(4 / 3, n) },
  "fractals-dimension-choice": { kind: "choice", correct: 2 },
};
