import type { VerifierMap } from "../types";

const sumProper = (n: number) => {
  let s = 0;
  for (let d = 1; d < n; d++) if (n % d === 0) s += d;
  return s;
};

export const VERIFY: VerifierMap = {
  // Aristotle
  "aristotle-logic-moods": { kind: "numeric", value: () => [..."AEIO"].length ** 3 },
  "aristotle-logic-forms": {
    kind: "numeric",
    value: () => {
      let n = 0;
      for (let fig = 0; fig < 4; fig++) for (const a of "AEIO") for (const b of "AEIO") for (const c of "AEIO") if (a && b && c) n++;
      return n;
    },
  },
  // Only option 1 (Barbara) is valid: option 0 undistributed middle, 2 same, 3 draws universal from particular.
  "aristotle-logic-valid": { kind: "choice", correct: 1 },
  // Valid form, false premise => unsound, conclusion not guaranteed.
  "aristotle-logic-sound": { kind: "choice", correct: 1 },
  // Middle term appears in both premises, not the conclusion: "reptiles".
  "aristotle-logic-middle": { kind: "choice", correct: 2 },
  "aristotle-logic-count": { kind: "symbolic", f: ({ k }) => 4 ** k },

  // Platonic solids
  "platonic-solids-edges": { kind: "numeric", value: () => (20 * 3) / 2 },
  "platonic-solids-vertices": { kind: "numeric", value: () => (12 * 5) / 3 },
  "platonic-solids-angle": { kind: "numeric", value: () => 5 * (180 / 3) },
  // Three hexagons: 3*120 = 360, flat.
  "platonic-solids-why": { kind: "choice", correct: 1 },
  "platonic-solids-euler": { kind: "symbolic", f: ({ x, f }) => 2 + x - f },
  "platonic-solids-count": { kind: "choice", correct: 2 },

  // Perfect numbers
  "perfect-numbers-sum": { kind: "numeric", value: () => sumProper(28) },
  "perfect-numbers-twelve": { kind: "numeric", value: () => sumProper(12) },
  "perfect-numbers-recipe": { kind: "numeric", value: () => 2 ** 6 * (2 ** 7 - 1) },
  "perfect-numbers-fifth": { kind: "numeric", value: () => 2 ** 12 * 8191 },
  // 2^11 - 1 = 2047 = 23*89; the others are prime.
  "perfect-numbers-which": { kind: "choice", correct: 3 },
  "perfect-numbers-odd": { kind: "choice", correct: 2 },
  "perfect-numbers-formula": { kind: "symbolic", f: ({ p }) => 2 ** (p - 1) * (2 ** p - 1) },

  // Eratosthenes
  "eratosthenes-earth-fraction": { kind: "numeric", value: () => Math.round(360 / 7.2) },
  "eratosthenes-earth-circ": { kind: "numeric", value: () => 5000 * (360 / 7.2) },
  "eratosthenes-earth-km": { kind: "numeric", value: () => 250000 * 0.1575 },
  "eratosthenes-earth-modern": { kind: "numeric", value: () => (360 / 6) * 800 },
  "eratosthenes-earth-radius": { kind: "numeric", value: () => Math.round(39375 / (2 * Math.PI)) },
  "eratosthenes-earth-parallel": { kind: "choice", correct: 0 },
  "eratosthenes-earth-formula": { kind: "symbolic", f: ({ d, t }) => (360 * d) / t },
};
