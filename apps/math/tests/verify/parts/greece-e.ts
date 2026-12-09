import type { VerifierMap } from "../types";

/** Solve a 3x3 linear system by Cramer's rule. */
const det3 = (m: number[][]): number =>
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const solve3 = (A: number[][], b: number[]): number[] => {
  const D = det3(A);
  return [0, 1, 2].map((c) => det3(A.map((row, r) => row.map((v, k) => (k === c ? b[r] : v)))) / D);
};
const heron = (a: number, b: number, c: number): number => {
  const s = (a + b + c) / 2;
  return Math.sqrt(s * (s - a) * (s - b) * (s - c));
};
const dist = (p: [number, number], q: [number, number]): number => Math.hypot(p[0] - q[0], p[1] - q[1]);

export const VERIFY: VerifierMap = {
  // counting-rods
  "counting-rods-sum": {
    kind: "numeric",
    value: () => {
      let carry = 0;
      const a = [6, 5, 3], b = [8, 7, 2];
      const out: number[] = [];
      for (let i = 0; i < 3; i++) { const t = a[i] + b[i] + carry; out.push(t % 10); carry = Math.floor(t / 10); }
      if (carry) out.push(carry);
      return Number(out.reverse().join(""));
    },
  },
  "counting-rods-gap": { kind: "choice", correct: 2 },
  "counting-rods-signed": { kind: "numeric", value: () => 15 + -40 },
  "counting-rods-value": { kind: "symbolic", f: ({ a, b, c }) => 100 * a + 10 * b + c },
  "counting-rods-why": { kind: "choice", correct: 0 },
  "counting-rods-sub": {
    kind: "numeric",
    value: () => {
      for (let x = 0; x < 1000; x++) if (x + 278 === 503) return x;
      return NaN;
    },
  },

  // nine-chapters
  "nine-chapters-two": { kind: "numeric", value: () => solve3([[3, 2, 0], [1, 2, 0], [0, 0, 1]], [21, 11, 0])[0] },
  "nine-chapters-medium": { kind: "numeric", value: () => solve3([[3, 2, 1], [2, 3, 1], [1, 2, 3]], [39, 34, 26])[1] },
  "nine-chapters-row": { kind: "choice", correct: 1 },
  "nine-chapters-symbolic": { kind: "symbolic", f: ({ s, d }) => (s + d) / 2 },
  "nine-chapters-history": { kind: "choice", correct: 1 },
  "nine-chapters-three": { kind: "numeric", value: () => solve3([[1, 1, 1], [0, 2, 5], [2, 5, -1]], [6, -4, 27])[2] },

  // heron-formula
  "heron-formula-345": { kind: "numeric", value: () => heron(3, 4, 5) },
  "heron-formula-13-14-15": { kind: "numeric", value: () => heron(13, 14, 15) },
  "heron-formula-7-15-20": { kind: "numeric", value: () => heron(7, 15, 20) },
  "heron-formula-equilateral": { kind: "numeric", value: () => (Math.sqrt(3) / 4) * 2 * 2 },
  "heron-formula-impossible": {
    kind: "choice",
    correct: [[5, 6, 7], [3, 4, 5], [2, 3, 6], [6, 6, 6]].findIndex(([a, b, c]) => a + b <= c || a + c <= b || b + c <= a),
  },
  "heron-formula-s": { kind: "symbolic", f: ({ a, b, c }) => (a + b + c) / 2 },

  // ptolemy-trig
  "ptolemy-trig-square": { kind: "numeric", value: () => dist([0, 0], [1, 1]) },
  "ptolemy-trig-trapezoid": {
    kind: "numeric",
    // bottom 10, top 4, legs 5: each leg offsets (10-4)/2 = 3 horizontally, so height 4
    value: () => {
      const off = (10 - 4) / 2;
      const h = Math.sqrt(5 * 5 - off * off);
      return dist([0, 0], [off + 4, h]);
    },
  },
  "ptolemy-trig-which": { kind: "choice", correct: 2 },
  "ptolemy-trig-chord60": {
    kind: "numeric",
    value: () => {
      const r = 60, th = Math.PI / 3;
      return dist([r, 0], [r * Math.cos(th), r * Math.sin(th)]);
    },
  },
  "ptolemy-trig-chord90": {
    kind: "numeric",
    value: () => {
      const r = 60, th = Math.PI / 2;
      return dist([r, 0], [r * Math.cos(th), r * Math.sin(th)]);
    },
  },
  "ptolemy-trig-chord": {
    kind: "symbolic",
    f: ({ r, t }) => Math.hypot(r - r * Math.cos(t), r * Math.sin(t)),
    domain: [0.1, 3],
  },
};
