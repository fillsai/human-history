import { gcd, factorial, isPrime, type VerifierMap } from "../types";

/** Smallest number of colours for a graph given as adjacency lists, by brute-force search. */
const chromatic = (adj: number[][]): number => {
  const n = adj.length;
  for (let k = 1; k <= n; k++) {
    const col: number[] = new Array(n).fill(-1);
    const go = (i: number): boolean => {
      if (i === n) return true;
      for (let c = 0; c < k; c++) {
        if (adj[i].every((j) => col[j] !== c)) {
          col[i] = c;
          if (go(i + 1)) return true;
          col[i] = -1;
        }
      }
      return false;
    };
    if (go(0)) return k;
  }
  return n;
};

const powMod = (b: number, e: number, m: number): number => {
  let r = 1;
  for (let i = 0; i < e; i++) r = (r * b) % m;
  return r;
};

/** Count colourings of 3 mutually meeting arcs where each crossing sees all-same or all-different colours. */
const trefoilColourings = (): number => {
  let count = 0;
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 3; b++)
      for (let c = 0; c < 3; c++) {
        const same = a === b && b === c;
        const diff = a !== b && b !== c && a !== c;
        if (same || diff) count++;
      }
  return count;
};

const composites = (n: number): number => {
  let m = n;
  let count = 0;
  for (let p = 2; m > 1; p++) {
    while (m % p === 0) {
      m /= p;
      count++;
    }
  }
  return count;
};

export const VERIFY: VerifierMap = {
  // four-colour-theorem
  "four-colour-theorem-triangle": {
    kind: "numeric",
    value: () =>
      chromatic([
        [1, 2],
        [0, 2],
        [0, 1],
      ]),
  },
  "four-colour-theorem-meaning": { kind: "choice", correct: 2 },
  "four-colour-theorem-wheel": {
    kind: "numeric",
    value: () => {
      // vertex 0 is the centre, 1..5 the ring
      const adj: number[][] = [[1, 2, 3, 4, 5]];
      for (let i = 1; i <= 5; i++) adj.push([0, i === 1 ? 5 : i - 1, i === 5 ? 1 : i + 1]);
      return chromatic(adj);
    },
  },
  "four-colour-theorem-euler": { kind: "numeric", value: () => 2 - 8 + 13 },
  "four-colour-theorem-edges": { kind: "symbolic", f: ({ n }) => 3 * n - 6 },
  "four-colour-theorem-history": { kind: "choice", correct: 1 },

  // rsa-cryptography
  "rsa-cryptography-factor": {
    kind: "numeric",
    value: () => {
      for (let p = 2; p < 143; p++) if (143 % p === 0 && isPrime(p)) return p;
      return -1;
    },
  },
  "rsa-cryptography-phi": {
    kind: "numeric",
    value: () => {
      let count = 0;
      for (let k = 1; k <= 77; k++) if (gcd(k, 77) === 1) count++;
      return count;
    },
  },
  "rsa-cryptography-encrypt": { kind: "numeric", value: () => powMod(8, 3, 55) },
  "rsa-cryptography-private": {
    kind: "numeric",
    value: () => {
      for (let d = 1; d < 120; d++) if ((7 * d) % 120 === 1) return d;
      return -1;
    },
  },
  "rsa-cryptography-decrypt": { kind: "numeric", value: () => powMod(31, 7, 33) },
  "rsa-cryptography-secret": { kind: "choice", correct: 0 },
  "rsa-cryptography-phi-formula": {
    kind: "symbolic",
    f: ({ p, q }) => p * q - p - q + 1,
  },
  "rsa-cryptography-security": { kind: "choice", correct: 1 },

  // finite-simple-groups
  "finite-simple-groups-prime": { kind: "choice", correct: 2 },
  "finite-simple-groups-sporadic": {
    kind: "numeric",
    // 5 Mathieu + 4 Janko-type J1,J2,J3,J4 + 3 Conway + 3 Fischer + HS, McL, He, Ru, Suz, O'N, HN, Ly, Th, B, M
    value: () => 5 + 4 + 3 + 3 + 9 + 2,
  },
  "finite-simple-groups-alternating": { kind: "numeric", value: () => factorial(6) / 2 },
  "finite-simple-groups-quotient": { kind: "symbolic", f: ({ g, n }) => g / n },
  "finite-simple-groups-factors": { kind: "numeric", value: () => composites(30) },
  "finite-simple-groups-odd-order": { kind: "choice", correct: 0 },

  // knot-theory
  "knot-theory-tricolour": { kind: "choice", correct: 1 },
  "knot-theory-crossing-number": { kind: "numeric", value: () => 3 },
  "knot-theory-jones-eval": { kind: "numeric", value: () => 2 + Math.pow(2, 3) - Math.pow(2, 4) },
  "knot-theory-determinant": {
    kind: "numeric",
    value: () => {
      const t = -1;
      return t * t - t + 1 - 1 / t + 1 / (t * t);
    },
  },
  "knot-theory-mirror": {
    kind: "symbolic",
    f: ({ t }) => {
      const s = 1 / t;
      return s + s * s * s - s * s * s * s;
    },
    domain: [0.5, 3],
  },
  "knot-theory-conclusion": { kind: "choice", correct: 3 },
  "knot-theory-colourings": { kind: "numeric", value: trefoilColourings },
};
