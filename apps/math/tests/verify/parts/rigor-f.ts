import { type VerifierMap } from "../types";

export const VERIFY: VerifierMap = {
  // hilbert-foundations
  "hilbert-foundations-count-lines-4": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) c++;
      return c;
    },
  },
  "hilbert-foundations-pasch-group": { kind: "choice", correct: 1 },
  "hilbert-foundations-count-lines-5": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let j = 1; j < 5; j++) c++; // pairs (0, j)
      return c;
    },
  },
  "hilbert-foundations-model-parallels": {
    kind: "choice",
    correct: (() => {
      // points 0,1,2 (A,B,C); lines are pairs; line AB = {0,1}; lines through C=2 that miss AB
      const lines = [[0, 1], [1, 2], [0, 2]];
      const miss = lines.filter((l) => l.includes(2) && !l.includes(0) && !l.includes(1)).length;
      // options: 0 "exactly one", 1 "two", 2 "zero"
      return miss === 1 ? 0 : miss === 2 ? 1 : miss === 0 ? 2 : -1;
    })(),
  },
  "hilbert-foundations-count-formula": { kind: "symbolic", f: ({ n }) => (n * n - n) / 2 },
  "hilbert-foundations-model-use": { kind: "choice", correct: 3 },

  // chi-squared-test
  "chi-squared-test-coin-60": {
    kind: "numeric",
    value: () => {
      const o = [60, 40];
      return o.reduce((s, x) => s + (x - 50) * (x - 50) / 50, 0);
    },
  },
  "chi-squared-test-die-df": { kind: "choice", correct: 2 },
  "chi-squared-test-die-score": {
    kind: "numeric",
    value: () => {
      const o = [8, 12, 9, 11, 10, 10];
      const e = o.reduce((s, x) => s + x, 0) / 6;
      return o.reduce((s, x) => s + (x - e) * (x - e) / e, 0);
    },
  },
  "chi-squared-test-coin-formula": {
    kind: "symbolic",
    f: ({ h, n }) => (h - n / 2) ** 2 / (n / 2) + (n - h - n / 2) ** 2 / (n / 2),
  },
  "chi-squared-test-expected-cell": { kind: "numeric", value: () => (40 * 30) / 100 },
  "chi-squared-test-meaning": { kind: "choice", correct: 3 },

  // tensor-calculus
  "tensor-calculus-slope-units": { kind: "numeric", value: () => 5 / 100 },
  "tensor-calculus-contraction": {
    kind: "numeric",
    value: () => {
      const w = [4, -1];
      const v = [2, 6];
      return w.reduce((s, x, i) => s + x * v[i], 0);
    },
  },
  "tensor-calculus-polar-ds2": {
    kind: "numeric",
    value: () => {
      const r = 3;
      const dr = 0.2;
      const dth = 0.1;
      return dr * dr + r * r * dth * dth;
    },
  },
  "tensor-calculus-sphere-metric": {
    kind: "symbolic",
    f: ({ a, b, t }) => a * a + Math.sin(t) * Math.sin(t) * b * b,
  },
  "tensor-calculus-what-is-tensor": { kind: "choice", correct: 2 },
  "tensor-calculus-scaling-direction": { kind: "choice", correct: 0 },

  // russell-paradox
  "russell-paradox-diagonal-size": {
    kind: "numeric",
    value: () => {
      const labels: Record<number, number[]> = { 1: [2], 2: [1, 2], 3: [], 4: [4] };
      return [1, 2, 3, 4].filter((n) => !labels[n].includes(n)).length;
    },
  },
  "russell-paradox-self-member": { kind: "choice", correct: 2 },
  "russell-paradox-years": { kind: "numeric", value: () => 1903 - 1901 },
  "russell-paradox-power-set": { kind: "symbolic", f: ({ n }) => Math.pow(2, n), domain: [0, 10] },
  "russell-paradox-fix": { kind: "choice", correct: 3 },
};
