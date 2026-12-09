import type { VerifierMap } from "../types";

/** One gradient descent step on x^2 (slope 2x). */
const stepSquare = (x: number, h: number): number => x - h * 2 * x;

export const VERIFY: VerifierMap = {
  // gradient-descent
  "gradient-descent-one-step": { kind: "numeric", value: () => stepSquare(3, 0.1) },
  // d/dx x^2 at -2 by central difference
  "gradient-descent-slope-sign": { kind: "numeric", value: () => ((-2 + 1e-4) ** 2 - (-2 - 1e-4) ** 2) / 2e-4 },
  "gradient-descent-two-steps": {
    kind: "numeric",
    value: () => {
      let x = 3;
      for (let i = 0; i < 2; i++) x = stepSquare(x, 0.1);
      return x;
    },
  },
  "gradient-descent-update-rule": { kind: "symbolic", f: ({ x, h }) => (1 - 2 * h) * x },
  // multiplier 1-2.2=-1.2: sign flips, magnitude grows -> option 2
  "gradient-descent-too-big": { kind: "choice", correct: 2 },
  "gradient-descent-two-inputs": {
    kind: "numeric",
    value: () => {
      const f = (x: number, y: number) => x * x + 3 * y * y;
      const h = 0.1;
      const [x, y] = [2, 1];
      // numeric gradient
      const e = 1e-6;
      const gx = (f(x + e, y) - f(x - e, y)) / (2 * e);
      const gy = (f(x, y + e) - f(x, y - e)) / (2 * e);
      return f(x - h * gx, y - h * gy);
    },
  },
  // flat slope at any valley bottom, local minima trap the walk -> option 1
  "gradient-descent-stuck": { kind: "choice", correct: 1 },

  // boolean-logic
  "boolean-logic-and-not": {
    kind: "numeric",
    value: () => {
      const x = true;
      const y = false;
      return x && !y ? 1 : 0;
    },
  },
  // only product matches AND on all four pairs
  "boolean-logic-and-meaning": { kind: "choice", correct: 1 },
  "boolean-logic-or-value": {
    kind: "numeric",
    value: () => {
      const x = true;
      const y = true;
      const z = false;
      return (x && y) || z ? 1 : 0;
    },
  },
  "boolean-logic-or-formula": { kind: "symbolic", f: ({ x, y }) => x + y - x * y },
  // NOT(x AND y) == (NOT x) OR (NOT y): option 3
  "boolean-logic-de-morgan": { kind: "choice", correct: 3 },
  "boolean-logic-not-and-formula": { kind: "symbolic", f: ({ x, y }) => 1 - x * y },
  "boolean-logic-count": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let m = 0; m < 8; m++) {
        const x = (m & 1) === 1;
        const y = (m & 2) === 2;
        const z = (m & 4) === 4;
        if (x && (y || z)) c++;
      }
      return c;
    },
  },
};
