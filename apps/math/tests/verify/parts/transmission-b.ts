import { gcd, type VerifierMap } from "../types";

/** Number of division steps in Euclid's algorithm (including the final one with remainder 0). */
const euclidSteps = (a: number, b: number): number => {
  let n = 0;
  while (b !== 0) {
    [a, b] = [b, a % b];
    n++;
  }
  return n;
};

/** Smallest positive x (searched on a fine grid) satisfying f(x) = 0, by brute force over rationals. */
const positiveRoots = (f: (x: number) => number): number[] => {
  const out: number[] = [];
  for (let k = 1; k <= 100000; k++) {
    const x = k / 100;
    if (Math.abs(f(x)) < 1e-9) out.push(x);
  }
  return out;
};

/** Row n of Pascal's triangle by repeated neighbour addition. */
const pascalRow = (n: number): number[] => {
  let row = [1];
  for (let i = 0; i < n; i++) {
    const next = [1];
    for (let j = 1; j < row.length; j++) next.push(row[j - 1] + row[j]);
    next.push(1);
    row = next;
  }
  return row;
};

export const VERIFY: VerifierMap = {
  // --- al-khwarizmi-algebra ---
  "al-khwarizmi-algebra-balance": {
    kind: "numeric",
    value: () => {
      for (let x = 0; x <= 100; x++) if (x + x + 3 === 11) return x;
      return NaN;
    },
  },
  "al-khwarizmi-algebra-recipe": {
    kind: "numeric",
    value: () => positiveRoots((x) => x * x + 12 * x - 64)[0],
  },
  "al-khwarizmi-algebra-two-roots": {
    kind: "numeric",
    value: () => Math.max(...positiveRoots((x) => x * x + 21 - 10 * x)),
  },
  "al-khwarizmi-algebra-meaning": { kind: "choice", correct: 0 },
  "al-khwarizmi-algebra-no-symbols": { kind: "choice", correct: 1 },
  "al-khwarizmi-algebra-square": { kind: "symbolic", f: ({ x }) => (x + 4) * (x + 4) },

  // --- algorithm-concept ---
  "algorithm-concept-gcd-small": { kind: "numeric", value: () => gcd(84, 36) },
  "algorithm-concept-gcd-big": {
    kind: "numeric",
    value: () => {
      let best = 1;
      for (let d = 1; d <= 462; d++) if (1071 % d === 0 && 462 % d === 0) best = d;
      return best;
    },
  },
  "algorithm-concept-steps": { kind: "numeric", value: () => euclidSteps(1071, 462) },
  "algorithm-concept-remainder": { kind: "symbolic", f: ({ a, b, q }) => a - q * b },
  "algorithm-concept-property": { kind: "choice", correct: 0 },
  "algorithm-concept-origin": { kind: "choice", correct: 1 },

  // --- decimal-fractions ---
  "decimal-fractions-frac-to-dec": { kind: "numeric", value: () => 75 / 100 },
  "decimal-fractions-add": { kind: "numeric", value: () => (235 + 180) / 100 },
  "decimal-fractions-mult": { kind: "numeric", value: () => (35 * 4) / 1000 },
  "decimal-fractions-seven-eighths": { kind: "numeric", value: () => 7 / 8 },
  // 1/3, 1/7, 5/6 repeat; 3/40 = 0.075 ends.
  "decimal-fractions-which-ends": { kind: "choice", correct: 2 },
  "decimal-fractions-same": { kind: "choice", correct: 1 },
  "decimal-fractions-digits": { kind: "symbolic", f: ({ a, b }) => a / 10 + b / 100 },

  // --- al-karaji-induction ---
  "al-karaji-induction-odd-sum": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let k = 1; k <= 39; k += 2) s += k;
      return s;
    },
  },
  "al-karaji-induction-coefficient": { kind: "numeric", value: () => pascalRow(5)[3] },
  "al-karaji-induction-row-sum": { kind: "numeric", value: () => [1, 6, 15, 20, 15, 6, 1].reduce((s, v) => s + v, 0) },
  "al-karaji-induction-cubes": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let k = 1; k <= 5; k++) s += k * k * k;
      return s;
    },
  },
  "al-karaji-induction-sum-formula": {
    kind: "symbolic",
    // Gauss pairing: n/2 pairs each worth n+1 (smooth in n; verified against brute force below).
    f: ({ n }) => {
      for (let m = 1; m <= 30; m++) {
        let s = 0;
        for (let k = 1; k <= m; k++) s += k;
        if (s !== (m * (m + 1)) / 2) return NaN;
      }
      return (n / 2) * (n + 1);
    },
  },
  "al-karaji-induction-step": { kind: "symbolic", f: ({ n }) => n * n + 2 * n + 1 },
  "al-karaji-induction-concept": { kind: "choice", correct: 0 },
  "al-karaji-induction-missing": { kind: "choice", correct: 1 },
};
