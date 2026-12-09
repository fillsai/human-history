import { choose, type VerifierMap } from "../types";

/** Probability A (needs a, fair rounds) beats B (needs b), by enumerating all 2^(a+b-1) round strings. */
const aWins = (a: number, b: number): number => {
  const n = a + b - 1;
  let wins = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    let count = 0;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) count++;
    if (count >= a) wins++;
  }
  return wins / (1 << n);
};

/** Probability A wins by simulating the stopped game round by round (independent of the enumeration). */
const aWinsRecursive = (a: number, b: number): number => {
  if (a === 0) return 1;
  if (b === 0) return 0;
  return 0.5 * aWinsRecursive(a - 1, b) + 0.5 * aWinsRecursive(a, b - 1);
};

/** Standard deviation of the head count in n fair flips, from the exact binomial distribution. */
const headSd = (n: number): number => {
  let mean = 0;
  let sq = 0;
  for (let k = 0; k <= n; k++) {
    const p = choose(n, k) / Math.pow(2, n);
    mean += p * k;
    sq += p * k * k;
  }
  return Math.sqrt(sq - mean * mean);
};

export const VERIFY: VerifierMap = {
  // probability-pascal-fermat
  "probability-pascal-fermat-needs-2-3": { kind: "numeric", value: () => aWins(2, 3) * 160 },
  "probability-pascal-fermat-needs-1-3": { kind: "numeric", value: () => aWins(1, 3) },
  // A needs 1, B needs 2 of a 64 pot: A's share 3/4 -> 48/16 (option index 1).
  "probability-pascal-fermat-share-choice": { kind: "choice", correct: 1 },
  "probability-pascal-fermat-recursion": { kind: "numeric", value: () => aWinsRecursive(2, 1) },
  "probability-pascal-fermat-symbolic": { kind: "symbolic", f: ({ n }) => 1 - Math.pow(0.5, n) },
  "probability-pascal-fermat-why-extra": { kind: "choice", correct: 2 },

  // expected-value
  "expected-value-die": {
    kind: "numeric",
    value: () => [1, 2, 3, 4, 5, 6].reduce((s, x) => s + x, 0) / 6,
  },
  "expected-value-simple-game": { kind: "numeric", value: () => (1 / 5) * 10 + (4 / 5) * -2 },
  "expected-value-roulette": { kind: "numeric", value: () => (1 * 35 + 37 * -1) / 38 },
  // 0.03 * 100 = 3 coins (option index 2).
  "expected-value-fair-price": { kind: "choice", correct: 2 },
  "expected-value-two-dice": {
    kind: "numeric",
    value: () => {
      let total = 0;
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) total += a + b;
      return total / 36;
    },
  },
  "expected-value-formula": { kind: "symbolic", f: ({ w, p, c }) => p * w - (1 - p) * c },
  "expected-value-meaning": { kind: "choice", correct: 1 },

  // bernoulli-large-numbers
  "bernoulli-large-numbers-wobble-400": { kind: "numeric", value: () => headSd(400) / 400 },
  "bernoulli-large-numbers-gambler": { kind: "choice", correct: 1 },
  "bernoulli-large-numbers-flips-needed": {
    kind: "numeric",
    value: () => {
      for (let n = 1; n < 1e6; n++) if (Math.abs(0.5 / Math.sqrt(n) - 0.005) < 1e-12) return n;
      return NaN;
    },
  },
  "bernoulli-large-numbers-wobble-formula": { kind: "symbolic", f: ({ n }) => Math.sqrt(0.25 / n) },
  "bernoulli-large-numbers-chebyshev": { kind: "numeric", value: () => 0.25 / (1000 * 0.05 * 0.05) },
  "bernoulli-large-numbers-meaning": { kind: "choice", correct: 1 },

  // normal-distribution
  "normal-distribution-zscore": { kind: "numeric", value: () => (185 - 170) / 10 },
  "normal-distribution-coin-sd": { kind: "numeric", value: () => 400 / 2 - 2 * headSd(400) },
  // Above +1 sd: (1 - 0.6827) / 2 ~ 16% (option index 1).
  "normal-distribution-above-one-sd": { kind: "choice", correct: 1 },
  "normal-distribution-density": {
    kind: "symbolic",
    f: ({ x }) => Math.exp(-(x * x) / 2) / Math.sqrt(2 * Math.PI),
  },
  "normal-distribution-peak": { kind: "numeric", value: () => 1 / Math.sqrt(2 * Math.PI) },
  "normal-distribution-everything": { kind: "choice", correct: 1 },
};
