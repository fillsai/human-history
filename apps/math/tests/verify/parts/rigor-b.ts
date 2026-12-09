import type { VerifierMap } from "../types";

const euler = (v: number, e: number, f: number) => v - e + f;

// Largest delta (on a 1e-5 grid) such that |g(x) - L| <= eps for every sampled x with 0 < |x - a| < delta.
const largestDelta = (g: (x: number) => number, a: number, L: number, eps: number) => {
  let best = 0;
  for (let k = 1; k <= 100000; k++) {
    const d = k / 100000;
    let ok = true;
    for (let i = 1; i <= 50 && ok; i++) {
      const h = i === 50 ? d * (1 - 1e-9) : (d * i) / 50;
      if (Math.abs(g(a + h) - L) > eps + 1e-12 || Math.abs(g(a - h) - L) > eps + 1e-12) ok = false;
    }
    if (!ok) break;
    best = d;
  }
  return best;
};

// 2x2 eigenvalues via quadratic formula
const eig = (a: number, b: number, c: number, d: number) => {
  const tr = a + d;
  const det = a * d - b * c;
  const disc = Math.sqrt(tr * tr - 4 * det);
  return [(tr - disc) / 2, (tr + disc) / 2];
};
const matMul = (X: number[][], Y: number[][]) => X.map((r) => [0, 1].map((j) => r[0] * Y[0][j] + r[1] * Y[1][j]));

export const VERIFY: VerifierMap = {
  // topology-surfaces
  "topology-surfaces-octahedron": { kind: "numeric", value: () => euler(6, 12, 8) },
  "topology-surfaces-sides": { kind: "choice", correct: 2 },
  "topology-surfaces-genus": { kind: "numeric", value: () => 2 - 2 * 3 },
  "topology-surfaces-torus-mesh": {
    kind: "numeric",
    value: () => {
      for (let v = 0; v < 100; v++) if (euler(v, 21, 14) === 0) return v;
      return NaN;
    },
  },
  "topology-surfaces-cut": { kind: "choice", correct: 1 },
  "topology-surfaces-formula": { kind: "symbolic", f: ({ g }) => 2 * (1 - g) },

  // riemann-zeta
  "riemann-zeta-partial-product": {
    kind: "numeric",
    value: () => [2, 3].reduce((acc, p) => acc / (1 - Math.pow(p, -2)), 1),
  },
  "riemann-zeta-diverge": { kind: "choice", correct: 2 },
  "riemann-zeta-factor": { kind: "numeric", value: () => Math.round(1000 / (1 - Math.pow(2, -3))) / 1000 },
  "riemann-zeta-symbolic": { kind: "symbolic", f: ({ p }) => (p * p) / (p * p - 1) },
  "riemann-zeta-basel": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let n = 1; n <= 2000000; n++) s += 1 / (n * n);
      return Math.round((s + 1 / 2000000) * 1000) / 1000;
    },
  },
  "riemann-zeta-trivial": { kind: "choice", correct: 1 },
  "riemann-zeta-rh": { kind: "choice", correct: 2 },

  // epsilon-delta
  "epsilon-delta-linear": { kind: "numeric", value: () => largestDelta((x) => 3 * x + 1, 2, 7, 0.6) },
  "epsilon-delta-slope5": { kind: "numeric", value: () => largestDelta((x) => 5 * x - 2, 1, 3, 0.1) },
  "epsilon-delta-square": { kind: "numeric", value: () => Math.min(1, 0.07 / 7) },
  "epsilon-delta-symbolic": { kind: "symbolic", f: ({ t }) => t / 4 },
  "epsilon-delta-quantifiers": { kind: "choice", correct: 1 },
  "epsilon-delta-removable": {
    kind: "choice",
    // numeric check: values near 1 approach 2
    correct: ((): number => {
      const x = 1 + 1e-7;
      const v = (x * x - 1) / (x - 1);
      return [NaN, 0, 1, 2].findIndex((o) => Math.abs(v - o) < 1e-5);
    })(),
  },
  "epsilon-delta-step": { kind: "choice", correct: 1 },

  // eigenvalues-diagonalization
  "eigenvalues-diagonalization-largest": { kind: "numeric", value: () => Math.max(...eig(2, 1, 1, 2)) },
  "eigenvalues-diagonalization-trace": { kind: "numeric", value: () => eig(6, 2, 1, 3).reduce((a, b) => a + b, 0) },
  "eigenvalues-diagonalization-det": { kind: "numeric", value: () => { const [l1, l2] = eig(4, 1, 2, 3); return Math.round(l1 * l2); } },
  "eigenvalues-diagonalization-power": {
    kind: "numeric",
    value: () => {
      const A = [[4, 1], [2, 3]];
      const A3 = matMul(matMul(A, A), A);
      return A3[0][0] * 1 + A3[0][1] * 1;
    },
  },
  "eigenvalues-diagonalization-defective": { kind: "choice", correct: 2 },
  "eigenvalues-diagonalization-diag": { kind: "choice", correct: 3 },
  "eigenvalues-diagonalization-charpoly": {
    kind: "symbolic",
    f: ({ a, b, c, d, x }) => (a - x) * (d - x) - b * c,
  },
};
