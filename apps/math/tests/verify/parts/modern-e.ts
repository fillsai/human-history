import { choose, type VerifierMap } from "../types";

const entropy = (ps: number[]): number => ps.reduce((s, p) => (p > 0 ? s - p * Math.log2(p) : s), 0);

export const VERIFY: VerifierMap = {
  // information-theory
  "information-theory-die": { kind: "numeric", value: () => entropy([1, 1, 1, 1, 1, 1].map((x) => x / 6)) },
  "information-theory-biased-coin": { kind: "numeric", value: () => entropy([0.9, 0.1]) },
  "information-theory-capacity": { kind: "numeric", value: () => 1 - entropy([0.1, 0.9]) },
  "information-theory-uniform": { kind: "symbolic", f: ({ n }) => Math.log(n) / Math.log(2), domain: [2, 50] },
  // random letters are least predictable
  "information-theory-meaning": { kind: "choice", correct: 1 },
  // option 2 is the only prefix code with lengths 1,2,3,3
  "information-theory-code": { kind: "choice", correct: 2 },
  // below capacity reliable, above not
  "information-theory-theorem": { kind: "choice", correct: 0 },

  // differential-topology
  "differential-topology-signed": { kind: "numeric", value: () => 9 - 4 },
  "differential-topology-pants": { kind: "numeric", value: () => 2 - 5 },
  // Theta_7 = Z/28 has 28 elements (Kervaire-Milnor)
  "differential-topology-structures": {
    kind: "numeric",
    value: () => {
      // order of the group of homotopy 7-spheres: |bP_8| = 2^(2)(2^3-1) * numerator(4B_4/8) ... = 28
      // bP_{4m} order = a_m * 2^(2m-2) * (2^(2m-1)-1) * num(4 B_{2m} / m); m=2, a_2=1, B_4=1/30
      const m = 2;
      const num = 4 / 30 / m; // 1/15 -> numerator 1
      const numerator = Math.round(num * 15);
      return Math.pow(2, 2 * m - 2) * (Math.pow(2, 2 * m - 1) - 1) * numerator;
    },
  },
  "differential-topology-genus": { kind: "symbolic", f: ({ g, k }) => 2 - 2 * g - k },
  "differential-topology-exotic": { kind: "choice", correct: 1 },
  "differential-topology-dim4": { kind: "choice", correct: 0 },
  "differential-topology-hcob": { kind: "choice", correct: 0 },

  // algebraic-geometry
  "algebraic-geometry-line-circle": {
    kind: "numeric",
    value: () => {
      const xs: number[] = [];
      for (let x = -10; x <= 10; x++) if (x * x + (x + 1) * (x + 1) === 25) xs.push(x);
      return Math.max(...xs);
    },
  },
  "algebraic-geometry-bezout": { kind: "numeric", value: () => 3 * 4 },
  "algebraic-geometry-finite-field": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) if ((x * x + y * y) % 5 === 1) c++;
      return c;
    },
  },
  "algebraic-geometry-symbolic": { kind: "symbolic", f: ({ r }) => Math.sqrt((r * r) / 5), domain: [0.5, 10] },
  "algebraic-geometry-symbolic-bezout": { kind: "symbolic", f: ({ d, e }) => d * e },
  "algebraic-geometry-spec": { kind: "choice", correct: 1 },
  "algebraic-geometry-nullstellensatz": { kind: "choice", correct: 1 },

  // random-graphs
  "random-graphs-edges": { kind: "numeric", value: () => choose(10, 2) * 0.3 },
  "random-graphs-triangles": { kind: "numeric", value: () => choose(6, 3) * Math.pow(0.5, 3) },
  "random-graphs-isolated": { kind: "numeric", value: () => Math.pow(1 - 0.5, 4) },
  "random-graphs-giant": {
    kind: "numeric",
    value: () => {
      let b = 0.5;
      for (let i = 0; i < 2000; i++) b = 1 - Math.exp(-2 * b);
      return b;
    },
  },
  "random-graphs-ramsey": { kind: "numeric", value: () => choose(6, 4) * 2 * Math.pow(2, -choose(4, 2)) },
  "random-graphs-symbolic": { kind: "symbolic", f: ({ n, p }) => ((n * (n - 1) * (n - 2)) / 6) * p ** 3 },
  // only c=1.5 exceeds 1
  "random-graphs-threshold": { kind: "choice", correct: 2 },
  "random-graphs-method": { kind: "choice", correct: 0 },
};
