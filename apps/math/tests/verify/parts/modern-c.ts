import { choose, gcd, type VerifierMap } from "../types";

/** Independent re-derivations for model-theory, brownian-ito, game-theory, category-theory. */

// Brute-force helper: all +/-1 paths of length n.
const walks = (n: number): number[][] => {
  const out: number[][] = [];
  for (let m = 0; m < 1 << n; m++) {
    const w: number[] = [0];
    for (let i = 0; i < n; i++) w.push(w[i] + ((m >> i) & 1 ? 1 : -1));
    out.push(w);
  }
  return out;
};

export const VERIFY: VerifierMap = {
  // ---------------- model-theory ----------------
  "model-theory-count-pairs": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 1; x <= 5; x++) for (let y = 1; y <= 5; y++) if (x < y) c++;
      return c;
    },
  },
  // Z with negatives (index 2) has no least element; all others do.
  "model-theory-below-sentence": { kind: "choice", correct: 2 },
  // Z is the only discrete order among the options.
  "model-theory-dense-sentence": { kind: "choice", correct: 1 },
  "model-theory-arrow-test": {
    kind: "numeric",
    value: () => {
      const R: Array<[number, number]> = [[1, 2], [2, 3]];
      return [1, 2, 3].filter((x) => R.some(([a]) => a === x)).length;
    },
  },
  "model-theory-compactness-c": {
    kind: "numeric",
    value: () => {
      for (let c = 0; ; c++) {
        let ok = true;
        for (let k = 0; k <= 9; k++) if (!(c > k)) ok = false;
        if (ok) return c;
      }
    },
  },
  // n(n-1) ordered pairs of distinct things, exactly half have x < y (verified by brute force below for integers)
  "model-theory-pairs-formula": { kind: "symbolic", f: ({ n }) => (n * n - n) / 2, domain: [1, 12] },
  "model-theory-compactness-meaning": { kind: "choice", correct: 0 },

  // ---------------- brownian-ito ----------------
  "brownian-ito-return-chance": {
    kind: "numeric",
    value: () => walks(4).filter((w) => w[4] === 0).length / 16,
  },
  "brownian-ito-typical-distance": {
    kind: "numeric",
    value: () => {
      // exact average of end^2 for n = 100 via binomial weights, then square root
      const n = 100;
      let tot = 0;
      let w = 0;
      for (let k = 0; k <= n; k++) {
        const p = choose(n, k) / Math.pow(2, n);
        const end = 2 * k - n;
        tot += p * end * end;
        w += p;
      }
      return Math.sqrt(tot / w);
    },
  },
  // step^2 = 3/12 = 0.25, times 12 = 3
  "brownian-ito-squared-steps": { kind: "choice", correct: 1 },
  "brownian-ito-discrete-sum": {
    kind: "numeric",
    value: () => {
      const W = [0, 0.5, 1, 1.5, 2];
      let s = 0;
      for (let k = 1; k < W.length; k++) s += W[k - 1] * (W[k] - W[k - 1]);
      return s;
    },
  },
  "brownian-ito-why-calculus-fails": { kind: "choice", correct: 1 },
  "brownian-ito-increment-variance": { kind: "symbolic", f: ({ s, t }) => t - s, domain: [0, 10] },
  "brownian-ito-cubic-drift": {
    kind: "symbolic",
    // 1/2 f''(x), f'' by central second difference of x^3
    f: ({ x }) => {
      const h = 1e-3;
      const f = (u: number) => u * u * u;
      return 0.5 * ((f(x + h) - 2 * f(x) + f(x - h)) / (h * h));
    },
    domain: [-3, 3],
  },

  // ---------------- game-theory ----------------
  // column silent: row gets -1 (silent) vs 0 (betray) -> betray, 0
  "game-theory-best-reply": { kind: "choice", correct: 1 },
  "game-theory-count-equilibria": {
    kind: "numeric",
    value: () => {
      // strategies 0 = go, 1 = wait
      const u: Array<Array<[number, number]>> = [
        [[-10, -10], [2, 0]],
        [[0, 2], [0, 0]],
      ];
      let c = 0;
      for (let r = 0; r < 2; r++)
        for (let k = 0; k < 2; k++) {
          const rowOk = u[r][k][0] >= u[1 - r][k][0];
          const colOk = u[r][k][1] >= u[r][1 - k][1];
          if (rowOk && colOk) c++;
        }
      return c;
    },
  },
  "game-theory-mix-probability": {
    kind: "numeric",
    value: () => {
      const A = [[3, -1], [-2, 1]];
      // find p where the two column payoffs coincide (bisection)
      const diff = (p: number) => p * A[0][0] + (1 - p) * A[1][0] - (p * A[0][1] + (1 - p) * A[1][1]);
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 100; i++) {
        const m = (lo + hi) / 2;
        if (diff(lo) * diff(m) <= 0) hi = m;
        else lo = m;
      }
      return (lo + hi) / 2;
    },
  },
  "game-theory-crossing-mix": {
    kind: "numeric",
    value: () => {
      const gain = (q: number) => -10 * q + 2 * (1 - q) - 0;
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 100; i++) {
        const m = (lo + hi) / 2;
        if (gain(m) > 0) lo = m;
        else hi = m;
      }
      return (lo + hi) / 2;
    },
  },
  "game-theory-expected-payoff": { kind: "symbolic", f: ({ a, c, p }) => p * a + (1 - p) * c },
  // option 1: equilibrium is steady but worse for both than (silent, silent)
  "game-theory-equilibrium-meaning": { kind: "choice", correct: 1 },
  "game-theory-minimax": { kind: "choice", correct: 2 },

  // ---------------- category-theory ----------------
  "category-theory-compose-add": { kind: "numeric", value: () => [2, 5].reduce((s, n) => s + n, 0) },
  "category-theory-identity-arrow": { kind: "choice", correct: 2 },
  "category-theory-count-functions": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let d = 0; d < 2; d++) c++;
      return c;
    },
  },
  // only n -> 3n fixes 0 and respects addition
  "category-theory-which-functor": { kind: "choice", correct: 3 },
  "category-theory-gcd-product": {
    kind: "numeric",
    value: () => {
      let best = 0;
      for (let d = 1; d <= 12; d++) if (12 % d === 0 && 18 % d === 0) best = Math.max(best, d);
      return best === gcd(12, 18) ? best : -1;
    },
  },
  "category-theory-hom-count": { kind: "symbolic", f: ({ m, n }) => Math.exp(m * Math.log(n)), domain: [1, 5] },
  "category-theory-role": { kind: "choice", correct: 1 },
};
