import type { VerifierMap } from "../types";

/** Smallest positive x satisfying every (modulus, remainder) pair, by brute-force search. */
const smallestSolution = (conds: [number, number][]): number => {
  for (let x = 1; x < 1_000_000; x++) if (conds.every(([m, r]) => x % m === r)) return x;
  return NaN;
};

/** Positive root of a x^2 + b x = c, found by scanning x in steps of 1/1000. */
const positiveRoot = (a: number, b: number, c: number): number => {
  for (let k = 1; k < 100000; k++) {
    const x = k / 1000;
    if (Math.abs(a * x * x + b * x - c) < 1e-9) return x;
  }
  return NaN;
};

/** Does some x in 0..lcm-ish range satisfy x = r1 (m1) and x = r2 (m2)? */
const solvable = (m1: number, r1: number, m2: number, r2: number): boolean => {
  for (let x = 0; x < m1 * m2; x++) if (x % m1 === r1 && x % m2 === r2) return true;
  return false;
};

export const VERIFY: VerifierMap = {
  // chinese-remainder-theorem
  "chinese-remainder-theorem-sunzi": { kind: "numeric", value: () => smallestSolution([[3, 2], [5, 3], [7, 2]]) },
  "chinese-remainder-theorem-two-clues": { kind: "numeric", value: () => smallestSolution([[5, 3], [7, 4]]) },
  // 4, 9, 25 pairwise coprime: period 900 (option index 1). Confirm by search.
  "chinese-remainder-theorem-period": {
    kind: "choice",
    correct: [38, 900, 225, 100].indexOf(
      (() => {
        for (let p = 1; ; p++) if (p % 4 === 0 && p % 9 === 0 && p % 25 === 0) return p;
      })(),
    ),
  },
  // Options: (4:1, 6:2) unsolvable; the rest solvable.
  "chinese-remainder-theorem-no-solution": {
    kind: "choice",
    correct: [
      solvable(4, 1, 6, 2),
      solvable(4, 2, 6, 0),
      solvable(4, 3, 6, 1),
      solvable(5, 1, 6, 2),
    ].indexOf(false),
  },
  "chinese-remainder-theorem-general": { kind: "symbolic", f: ({ n }) => smallestSolution([[3, 2], [5, 3], [7, 2]]) + 3 * 5 * 7 * n },
  "chinese-remainder-theorem-recipe": { kind: "numeric", value: () => smallestSolution([[3, 1], [5, 4], [7, 6]]) },

  // aryabhata
  "aryabhata-pi-circumference": { kind: "numeric", value: () => (62832 / 20000) * 10000 },
  "aryabhata-half-chord-30": { kind: "numeric", value: () => Math.round(3438 * Math.sin(Math.PI / 6)) },
  "aryabhata-radius": { kind: "numeric", value: () => Math.round(21600 / (2 * 3.1416)) },
  // 3.1416 is closer to pi than 22/7; neither is exact.
  "aryabhata-pi-compare": {
    kind: "choice",
    correct: Math.abs(3.1416 - Math.PI) < Math.abs(22 / 7 - Math.PI) ? 1 : 2,
  },
  // Half-chord = R sin(theta): the sine scaled to radius 3438.
  "aryabhata-jya-word": { kind: "choice", correct: 2 },
  "aryabhata-pi-symbolic": { kind: "symbolic", f: ({ d }) => (62832 / 20000) * d },

  // brahmagupta-quadratic
  "brahmagupta-quadratic-rule-1": { kind: "numeric", value: () => positiveRoot(1, 6, 27) },
  "brahmagupta-quadratic-rule-2": { kind: "numeric", value: () => positiveRoot(2, 1, 15) },
  "brahmagupta-quadratic-rule-3": { kind: "numeric", value: () => positiveRoot(5, 4, 12) },
  "brahmagupta-quadratic-sign": { kind: "numeric", value: () => 0 - -7 },
  // (2ax+b)^2 = 4a^2x^2 + 4abx + b^2: multiply by 4a, add b^2.
  "brahmagupta-quadratic-why": { kind: "choice", correct: 1 },
  "brahmagupta-quadratic-formula": { kind: "symbolic", f: ({ a, b, c }) => (Math.sqrt(4 * a * c + b * b) - b) / (2 * a) },
  // Test options -3, 9, -9, 6 in x^2 + 6x = 27.
  "brahmagupta-quadratic-roots": {
    kind: "choice",
    correct: [-3, 9, -9, 6].findIndex((x) => x * x + 6 * x === 27),
  },

  // hindu-arabic-numerals
  "hindu-arabic-numerals-expand": { kind: "numeric", value: () => 4 * 1000 + 0 * 100 + 9 * 10 + 6 },
  "hindu-arabic-numerals-multiply": { kind: "numeric", value: () => 47 * 36 },
  "hindu-arabic-numerals-digit-value": {
    kind: "numeric",
    value: () => {
      const s = "85203";
      const i = s.indexOf("5");
      return Number(s[i]) * Math.pow(10, s.length - 1 - i);
    },
  },
  // India, via the Islamic world to Europe.
  "hindu-arabic-numerals-origin": { kind: "choice", correct: 2 },
  // Zero holds an empty place.
  "hindu-arabic-numerals-zero-role": { kind: "choice", correct: 2 },
  "hindu-arabic-numerals-symbolic": { kind: "symbolic", f: ({ a, b, c }) => 100 * a + 10 * b + c },
};
