import type { VerifierMap } from "../types";

const isTriple = (x: number, y: number, z: number): boolean => {
  const s = [x, y, z].sort((m, n) => m - n);
  return s[0] ** 2 + s[1] ** 2 === s[2] ** 2;
};
/** One Babylonian averaging step. */
const step = (x: number, S: number): number => (x + S / x) / 2;
/** Frustum volume computed as full pyramid minus tip, via similar triangles (independent of the closed formula). */
const frustumBySubtraction = (h: number, a: number, b: number): number => {
  const H = (h * a) / (a - b);
  return (a * a * H) / 3 - (b * b * (H - h)) / 3;
};

export const VERIFY: VerifierMap = {
  // plimpton-322
  "plimpton-322-missing-leg": { kind: "numeric", value: () => Math.sqrt(169 ** 2 - 119 ** 2) },
  "plimpton-322-recipe-hyp": { kind: "numeric", value: () => 9 ** 2 + 4 ** 2 },
  "plimpton-322-which-triple": {
    kind: "choice",
    correct: [[5, 11, 13], [8, 15, 17], [9, 12, 16], [7, 23, 25]].findIndex(([x, y, z]) => isTriple(x, y, z)),
  },
  "plimpton-322-scaled-row": {
    kind: "numeric",
    value: () => {
      for (let m = 1; m < 75; m++) if (45 ** 2 + m ** 2 === 75 ** 2) return m;
      return NaN;
    },
  },
  "plimpton-322-purpose": { kind: "choice", correct: 2 },
  "plimpton-322-symbolic": { kind: "symbolic", f: ({ p, q }) => (p * p - q * q) ** 2 + (2 * p * q) ** 2 },

  // babylonian-square-roots
  "babylonian-square-roots-sqrt9": { kind: "numeric", value: () => step(4, 9) },
  "babylonian-square-roots-sqrt16": { kind: "numeric", value: () => step(8, 16) },
  "babylonian-square-roots-two": { kind: "numeric", value: () => step(step(1.5, 2), 2) },
  "babylonian-square-roots-which-rule": { kind: "choice", correct: 0 },
  "babylonian-square-roots-diagonal": {
    kind: "numeric",
    value: () => {
      const root2 = 1 + 24 / 60 + 51 / 3600 + 10 / 216000;
      return 30 * root2;
    },
  },
  "babylonian-square-roots-symbolic": { kind: "symbolic", f: ({ x, n }) => (x + n / x) / 2, domain: [1, 5] },

  // frustum-volume
  "frustum-volume-moscow": { kind: "numeric", value: () => frustumBySubtraction(6, 4, 2) },
  "frustum-volume-small": { kind: "numeric", value: () => frustumBySubtraction(9, 5, 1) },
  "frustum-volume-wrong-rule": { kind: "choice", correct: 1 },
  "frustum-volume-full-height": { kind: "numeric", value: () => (4 * 6) / (6 - 3) },
  "frustum-volume-subtract": { kind: "numeric", value: () => (36 * 8) / 3 - (9 * 4) / 3 },
  "frustum-volume-symbolic": { kind: "symbolic", f: ({ h, a, b }) => (h * (a * a + a * b + b * b)) / 3, domain: [1, 5] },
};
