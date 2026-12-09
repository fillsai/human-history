import type { VerifierMap } from "../types";

const matMul = (a: number[][], b: number[][]): number[][] =>
  a.map((row, i) => b[0].map((_, j) => row.reduce((s, _v, k) => s + a[i][k] * b[k][j], 0)));

export const VERIFY: VerifierMap = {
  // riemann-integral
  "riemann-integral-left-sum": {
    kind: "numeric",
    value: () => {
      const n = 4;
      const w = 2 / n;
      let s = 0;
      for (let i = 0; i < n; i++) s += i * w * w;
      return s;
    },
  },
  "riemann-integral-right-sum": {
    kind: "numeric",
    value: () => {
      const n = 4;
      let s = 0;
      for (let i = 1; i <= n; i++) s += ((i / n) * (i / n)) / n;
      return s;
    },
  },
  "riemann-integral-gap": {
    kind: "numeric",
    value: () => {
      const n = 10;
      let left = 0;
      let right = 0;
      for (let i = 0; i < n; i++) left += ((i / n) * (i / n)) / n;
      for (let i = 1; i <= n; i++) right += ((i / n) * (i / n)) / n;
      return right - left;
    },
  },
  "riemann-integral-width": { kind: "symbolic", f: ({ a, b, n }) => (b - a) / n },
  // D: upper sum 1, lower 0, gap never shrinks
  "riemann-integral-dirichlet": { kind: "choice", correct: 0 },
  // only the one-jump step function is integrable
  "riemann-integral-which-integrable": { kind: "choice", correct: 2 },

  // riemannian-geometry
  "riemannian-geometry-longitude": {
    kind: "numeric",
    value: () => {
      const R = 6371;
      return ((R * Math.cos((60 * Math.PI) / 180)) * Math.PI) / 180;
    },
  },
  "riemannian-geometry-octant": {
    kind: "numeric",
    value: () => {
      const R = 2;
      const excess = (3 * Math.PI) / 2 - Math.PI;
      return R * R * excess;
    },
  },
  "riemannian-geometry-curvature": { kind: "numeric", value: () => 1 / (2 * 2) },
  "riemannian-geometry-hyperbolic": {
    kind: "symbolic",
    f: ({ t }) => {
      const n = 200000;
      let s = 0;
      for (let i = 0; i < n; i++) s += (t - 1) / n / (1 + ((i + 0.5) * (t - 1)) / n);
      return s;
    },
  },
  "riemannian-geometry-cylinder": { kind: "choice", correct: 1 },
  "riemannian-geometry-ant": { kind: "choice", correct: 2 },

  // group-theory
  "group-theory-clock": { kind: "numeric", value: () => (9 + 7) % 12 },
  "group-theory-inverse-mod7": {
    kind: "numeric",
    value: () => {
      for (let x = 1; x <= 6; x++) if ((3 * x) % 7 === 1) return x;
      return NaN;
    },
  },
  "group-theory-square-order": {
    kind: "numeric",
    value: () => {
      // symmetries of a square = permutations of corners 0..3 that preserve adjacency
      const adj = (a: number, b: number) => (a - b + 4) % 4 === 1 || (b - a + 4) % 4 === 1;
      let count = 0;
      const perm = (p: number[], rest: number[]): void => {
        if (rest.length === 0) {
          if ([0, 1, 2, 3].every((i) => adj(i, (i + 1) % 4) === adj(p[i], p[(i + 1) % 4]))) count++;
          return;
        }
        rest.forEach((x, i) => perm([...p, x], rest.filter((_, j) => j !== i)));
      };
      perm([], [0, 1, 2, 3]);
      return count;
    },
  },
  "group-theory-order-of-element": {
    kind: "numeric",
    value: () => {
      let s = 2;
      let k = 1;
      while (s % 10 !== 0) {
        s += 2;
        k++;
      }
      return k;
    },
  },
  "group-theory-lagrange": { kind: "symbolic", f: ({ h }) => 12 / h },
  "group-theory-clock-inverse": { kind: "symbolic", f: ({ n, a }) => n - a },
  // only nonzero fractions under multiplication form a group
  "group-theory-which-group": { kind: "choice", correct: 2 },
  "group-theory-abelian": { kind: "choice", correct: 3 },

  // matrices-linear-algebra
  "matrices-linear-algebra-entry": {
    kind: "numeric",
    value: () =>
      matMul(
        [
          [1, 2],
          [3, 4],
        ],
        [
          [5, 6],
          [7, 8],
        ],
      )[1][0],
  },
  "matrices-linear-algebra-det": { kind: "numeric", value: () => 3 * 4 - 5 * 2 },
  "matrices-linear-algebra-system": {
    kind: "numeric",
    value: () => {
      for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (2 * x + y === 5 && x + 3 * y === 10) return x;
      return NaN;
    },
  },
  "matrices-linear-algebra-rotate": {
    kind: "numeric",
    value: () =>
      matMul(
        [
          [0, -1],
          [1, 0],
        ],
        [[3], [1]],
      )[0][0],
  },
  "matrices-linear-algebra-square": {
    kind: "symbolic",
    f: ({ a, b, c }) => matMul([[a, b], [c, 7]], [[a, b], [c, 7]])[0][0],
  },
  "matrices-linear-algebra-det-symbolic": { kind: "symbolic", f: ({ a, b, c, d }) => a * d - b * c },
  "matrices-linear-algebra-size": { kind: "choice", correct: 1 },
  "matrices-linear-algebra-commute": { kind: "choice", correct: 1 },
};
