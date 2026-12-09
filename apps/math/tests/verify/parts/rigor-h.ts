import type { VerifierMap } from "../types";

/** Number of topologies on a labelled n-point set, by brute force over families of subsets. */
const countTopologies = (n: number): number => {
  const full = (1 << n) - 1;
  const subsets = 1 << n;
  let count = 0;
  for (let fam = 0; fam < 1 << subsets; fam++) {
    const has = (s: number) => ((fam >> s) & 1) === 1;
    if (!has(0) || !has(full)) continue;
    let ok = true;
    for (let a = 0; a < subsets && ok; a++) {
      if (!has(a)) continue;
      for (let b = 0; b < subsets; b++) {
        if (has(b) && (!has(a | b) || !has(a & b))) {
          ok = false;
          break;
        }
      }
    }
    if (ok) count++;
  }
  return count;
};

/** Is a family (array of bitmasks) a topology on n points? */
const isTopology = (fam: number[], n: number): boolean => {
  const full = (1 << n) - 1;
  const has = (s: number) => fam.indexOf(s) >= 0;
  if (!has(0) || !has(full)) return false;
  return fam.every((a) => fam.every((b) => has(a | b) && has(a & b)));
};

/** Length of longest strict divisor chain from n down to 1 (by search). */
const longestChain = (n: number): number => {
  let best = 0;
  for (let d = 1; d < n; d++) if (n % d === 0) best = Math.max(best, 1 + longestChain(d));
  return best;
};

/** Number of strictly positive-length chains: size of power set iterated. */
const powerSize = (m: number): number => Math.pow(2, m);

export const VERIFY: VerifierMap = {
  // ---- hilbert-spaces ----
  "hilbert-spaces-norm-sq": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let k = 0; k < 200; k++) s += Math.pow(3, -k) * Math.pow(3, -k);
      return s;
    },
  },
  "hilbert-spaces-pythagoras": { kind: "numeric", value: () => Math.hypot(3, 4) },
  "hilbert-spaces-which-list": {
    kind: "choice",
    // Partial sums of squares: only 1/k^2 converges (the others grow without bound).
    correct: (() => {
      const lists = [() => 1, (k: number) => 1 / k, (k: number) => 1 / (k * k), () => 1];
      // lists[i](k) is the squared entry for option i: 1, 1/k, 1/k^2, 1.
      const growth = lists.map((f) => {
        let a = 0;
        let b = 0;
        for (let k = 1; k <= 200000; k++) {
          const v = f(k);
          if (k <= 2000) a += v;
          b += v;
        }
        return b - a;
      });
      return growth.findIndex((g) => g < 0.01);
    })(),
  },
  "hilbert-spaces-cosine": {
    kind: "numeric",
    value: () => {
      let xx = 0;
      let xz = 0;
      for (let k = 0; k < 200; k++) {
        const v = Math.pow(2, -k);
        xx += v * v;
        if (k === 0) xz += v;
      }
      return xz / (Math.sqrt(xx) * 1);
    },
  },
  "hilbert-spaces-complete": { kind: "choice", correct: 0 },
  "hilbert-spaces-pyth-symbolic": { kind: "symbolic", f: ({ a, b }) => Math.sqrt(a * a + b * b) },
  "hilbert-spaces-parseval": {
    kind: "numeric",
    value: () => Math.sqrt([2, 3, 6].reduce((s, c) => s + c * c, 0)),
  },

  // ---- zfc-set-theory ----
  "zfc-set-theory-subsets-five": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let mask = 0; mask < 1 << 5; mask++) c++;
      return c;
    },
  },
  "zfc-set-theory-russell-block": { kind: "choice", correct: 0 },
  "zfc-set-theory-power-power": { kind: "numeric", value: () => powerSize(powerSize(1)) },
  "zfc-set-theory-von-neumann-two": {
    kind: "choice",
    // 0 = {}, 1 = {0}, 2 = {0,1} = {{}, {{}}}: third option.
    correct: 2,
  },
  "zfc-set-theory-power-symbolic": { kind: "symbolic", f: ({ n }) => Math.pow(2, n), domain: [0, 6] },
  "zfc-set-theory-double-power-symbolic": {
    kind: "symbolic",
    f: ({ n }) => Math.pow(2, Math.pow(2, n)),
    domain: [0, 4],
  },
  "zfc-set-theory-status": { kind: "choice", correct: 0 },

  // ---- point-set-topology ----
  "point-set-topology-open-choice": { kind: "choice", correct: 3 },
  "point-set-topology-discrete-count": { kind: "numeric", value: () => 1 << 4 },
  "point-set-topology-two-point": { kind: "numeric", value: () => countTopologies(2) },
  "point-set-topology-preimage-symbolic": { kind: "symbolic", f: ({ b }) => (b - 1) / 2 },
  "point-set-topology-infinite-intersection": {
    kind: "choice",
    // Intersection is {0}; a single point is not open in R. Option 0.
    correct: 0,
  },
  "point-set-topology-check-topology": {
    kind: "choice",
    // a=1, b=2, c=4. Brute-force each option.
    correct: [
      [0, 1, 2, 7],
      [0, 1, 3, 7],
      [0, 3, 6, 7],
      [1, 3, 7],
    ].findIndex((fam) => isTopology(fam, 3)),
  },
  "point-set-topology-preimage-number": {
    kind: "numeric",
    value: () => {
      // Solve 5 < 2x+1 < 9 on a fine grid and measure the interval.
      let lo = Infinity;
      let hi = -Infinity;
      for (let x = -10; x <= 10; x += 0.0005) {
        const y = 2 * x + 1;
        if (y > 5 && y < 9) {
          lo = Math.min(lo, x);
          hi = Math.max(hi, x);
        }
      }
      return Math.round((hi - lo) * 100) / 100;
    },
  },

  // ---- modules-noether ----
  "modules-noether-mod-scale": { kind: "numeric", value: () => (3 * 5) % 7 },
  "modules-noether-gcd-ideal": {
    kind: "numeric",
    value: () => {
      let smallest = Infinity;
      for (let a = -50; a <= 50; a++)
        for (let b = -50; b <= 50; b++) {
          const v = 12 * a + 18 * b;
          if (v > 0 && v < smallest) smallest = v;
        }
      return smallest;
    },
  },
  "modules-noether-chain-steps": { kind: "numeric", value: () => longestChain(60) },
  "modules-noether-not-noetherian": { kind: "choice", correct: 2 },
  "modules-noether-zero-divisor": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 1; x < 10; x++) if ((5 * x) % 10 === 0) c++;
      return c;
    },
  },
  "modules-noether-vs-vector-space": { kind: "choice", correct: 0 },
  "modules-noether-scalar-symbolic": { kind: "symbolic", f: ({ a, b }) => a * 2 + b * -1 },
};
