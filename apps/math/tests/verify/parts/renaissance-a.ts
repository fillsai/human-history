import type { VerifierMap } from "../types";

const fib = (n: number): number => {
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return n <= 2 ? 1 : b;
};
const digitRoot = (n: number): number => (n % 9 === 0 ? 0 : n % 9);
const deg = (d: number) => (d * Math.PI) / 180;
/** Count compositions of n into parts 1 and 2 by brute force. */
const rhythm = (n: number): number => (n === 0 ? 1 : n < 0 ? 0 : rhythm(n - 1) + rhythm(n - 2));
const harmonic = (n: number): number => {
  let s = 0;
  for (let i = 1; i <= n; i++) s += 1 / i;
  return s;
};

export const VERIFY: VerifierMap = {
  "fibonacci-liber-abaci-money": { kind: "numeric", value: () => (2 * 20 + 7) * 12 + 5 },
  "fibonacci-liber-abaci-multiply": { kind: "numeric", value: () => 47 * 36 },
  // Book of Calculation with Hindu-Arabic numerals and merchant problems.
  "fibonacci-liber-abaci-book": { kind: "choice", correct: 1 },
  // 38 -> 2, 27 -> 0, product check 0; 1016 -> 8; mismatch.
  "fibonacci-liber-abaci-nines": {
    kind: "choice",
    // option 1: the factor checks multiply to 0 but 1016 reduces to 8.
    correct: (digitRoot(38) * digitRoot(27)) % 9 !== digitRoot(1016) && digitRoot(1016) === 8 ? 1 : 0,
  },
  "fibonacci-liber-abaci-profit": {
    kind: "numeric",
    value: () => {
      const parts = [2, 3, 4];
      const total = parts.reduce((s, x) => s + x, 0);
      return Math.max(...parts.map((p) => (360 * p) / total));
    },
  },
  "fibonacci-liber-abaci-interest": { kind: "symbolic", f: ({ p, r, t }) => p + r * t * p },

  "fibonacci-sequence-tenth": { kind: "numeric", value: () => fib(10) },
  "fibonacci-sequence-rhythm": { kind: "choice", correct: ["5", "6", "8", "10"].indexOf(String(rhythm(5))) },
  "fibonacci-sequence-ratio": { kind: "numeric", value: () => Math.round((fib(12) / fib(11)) * 100) / 100 },
  "fibonacci-sequence-sum": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let i = 1; i <= 8; i++) s += fib(i);
      return s;
    },
  },
  "fibonacci-sequence-rule": { kind: "symbolic", f: ({ a, b }) => b + a },
  // Only the statement about ratios tending to the golden ratio is true.
  "fibonacci-sequence-claim": { kind: "choice", correct: 2 },

  "oresme-graphs-bunch": { kind: "numeric", value: () => Math.round((1 / 3 + 1 / 4 - 1 / 2) * 1000) / 1000 },
  "oresme-graphs-distance": { kind: "numeric", value: () => (0 + 12) / 2 * 5 },
  "oresme-graphs-misconception": { kind: "choice", correct: 2 },
  "oresme-graphs-bound": { kind: "symbolic", f: ({ k }) => 1 + k / 2, domain: [1, 10] },
  "oresme-graphs-eight": {
    kind: "numeric",
    value: () => {
      const k = Math.log2(8);
      const bound = 1 + k / 2;
      // sanity: true value must exceed the bound
      return harmonic(8) > bound ? bound : NaN;
    },
  },
  "oresme-graphs-shape": { kind: "choice", correct: 1 },

  "law-of-cosines-side": {
    kind: "numeric",
    value: () => Math.round(Math.sqrt(6 * 6 + 10 * 10 - 2 * 6 * 10 * Math.cos(deg(60))) * 100) / 100,
  },
  "law-of-cosines-obtuse": {
    kind: "numeric",
    value: () => Math.round(Math.sqrt(9 + 25 - 2 * 3 * 5 * Math.cos(deg(120))) * 1e9) / 1e9,
  },
  "law-of-cosines-angle": {
    kind: "numeric",
    value: () => Math.round((Math.acos((25 + 64 - 49) / (2 * 5 * 8)) * 180) / Math.PI * 1e6) / 1e6,
  },
  "law-of-cosines-sines": {
    kind: "numeric",
    value: () => Math.round(((10 * Math.sin(deg(45))) / Math.sin(deg(30))) * 100) / 100,
  },
  // cos 90 = 0 leaves c^2 = a^2 + b^2.
  "law-of-cosines-right": { kind: "choice", correct: 2 },
  "law-of-cosines-choose": { kind: "choice", correct: 1 },
  "law-of-cosines-formula": { kind: "symbolic", f: ({ a, b, x }) => a * a + b * b - 2 * a * b * Math.cos(x) },
};
