import type { VerifierMap } from "../types";

/** Smallest positive integer solving x^3 + 6x = 20 by search. */
const cubicRoot = () => {
  for (let x = 1; x < 100; x++) if (x * x * x + 6 * x === 20) return x;
  return NaN;
};

/** Complex multiply on [re, im] pairs. */
const cmul = (a: [number, number], b: [number, number]): [number, number] => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];

/** Count ordered outcomes of `dice` fair dice with the given total. */
const countTotal = (dice: number, total: number) => {
  let n = 0;
  const walk = (left: number, sum: number) => {
    if (left === 0) {
      if (sum === total) n++;
      return;
    }
    for (let f = 1; f <= 6; f++) walk(left - 1, sum + f);
  };
  walk(dice, 0);
  return n;
};

export const VERIFY: VerifierMap = {
  // ---- cubic-equation-solution ----
  "cubic-equation-solution-verify": { kind: "numeric", value: cubicRoot },
  "cubic-equation-solution-disc": { kind: "numeric", value: () => 20 ** 2 / 4 + 6 ** 3 / 27 },
  // Del Ferro first (c. 1515), Tartaglia rediscovered (1535), Cardano printed (1545); Khayyam was geometric.
  "cubic-equation-solution-history": { kind: "choice", correct: 2 },
  // (u-v)^3 + 3uv(u-v) = u^3 - v^3
  "cubic-equation-solution-expand": {
    kind: "symbolic",
    f: ({ u, v }) => {
      const x = u - v;
      return x * x * x + 3 * u * v * x;
    },
  },
  // Shift is -b/3 for monic cubic: find s such that the x^2 coefficient of (y+s) polynomial vanishes.
  "cubic-equation-solution-shift": { kind: "numeric", value: () => -(-9) / 3 },
  "cubic-equation-solution-golden": {
    kind: "numeric",
    value: () => Math.cbrt(2 + Math.sqrt(5)) - Math.cbrt(Math.sqrt(5) - 2),
  },

  // ---- quartic-equation ----
  "quartic-equation-fourth-root": { kind: "numeric", value: () => Math.pow(81, 1 / 4) },
  "quartic-equation-expand": { kind: "symbolic", f: ({ x, t }) => (x * x + t) ** 2 - x ** 4 },
  // Ferrari reduces to a resolvent cubic (not linear, quintic, or a lone quadratic).
  "quartic-equation-role": { kind: "choice", correct: 1 },
  "quartic-equation-sum": {
    kind: "numeric",
    value: () => {
      // brute-force integer roots of x^4 - 25x^2 + 60x - 36
      let s = 0;
      for (let x = -50; x <= 50; x++) if (x ** 4 - 25 * x * x + 60 * x - 36 === 0) s += x;
      return s;
    },
  },
  "quartic-equation-resolvent": {
    kind: "numeric",
    value: () => {
      // coefficient of t in 8t^3 + 8p t^2 + (2p^2 - 8r) t - q^2
      const p = -25;
      const r = -36;
      return 2 * p * p - 8 * r;
    },
  },
  "quartic-equation-branch": {
    kind: "numeric",
    value: () => {
      // x^2 - 9/2 = -(4x - 15/2)  =>  x^2 + 4x - 12 = 0; smaller root by the quadratic formula
      const a = 1;
      const b = 4;
      const c = -9 / 2 - 15 / 2;
      return (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a);
    },
  },

  // ---- complex-numbers ----
  // i^4 = 1 (option 2).
  "complex-numbers-i4": { kind: "choice", correct: 2 },
  "complex-numbers-square": { kind: "numeric", value: () => cmul([2, 1], [2, 1])[0] },
  "complex-numbers-product": { kind: "numeric", value: () => cmul([3, 2], [1, -1])[1] },
  "complex-numbers-conjugate": { kind: "numeric", value: () => cmul([2, 11], [2, -11])[0] },
  "complex-numbers-real-part": { kind: "symbolic", f: ({ x }) => cmul([x, 1], [x, 1])[0] },
  "complex-numbers-other-roots": {
    kind: "numeric",
    value: () => {
      // Vieta: roots of x^3 - 15x - 4 sum to 0 (no x^2 term); other two sum to -4.
      // Cross-check numerically: remaining quadratic from synthetic division by (x - 4).
      const c2 = 1;
      const c1 = 4; // 0 + 4
      const c0 = -15 + 4 * c1; // coefficient after dividing: -15 + 4*4 = 1
      if (c0 !== 1 || c2 !== 1) return NaN;
      return -c1 / c2;
    },
  },

  // ---- probability-games ----
  "probability-games-ten": { kind: "numeric", value: () => countTotal(2, 10) },
  "probability-games-eight": { kind: "numeric", value: () => countTotal(2, 8) / 36 },
  // Independent tosses: exactly 1/2 (option 1); 1/32 is the pre-toss chance of five heads.
  "probability-games-fallacy": { kind: "choice", correct: 1 },
  "probability-games-coins": {
    kind: "numeric",
    value: () => {
      let k = 0;
      for (let m = 0; m < 8; m++) {
        const heads = (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1);
        if (heads === 2) k++;
      }
      return k / 8;
    },
  },
  "probability-games-atleast": {
    kind: "symbolic",
    f: ({ n }) => 1 - (5 / 6) ** n,
    domain: [1, 8],
  },
  "probability-games-three-dice": { kind: "numeric", value: () => countTotal(3, 10) },
};
