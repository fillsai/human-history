import type { VerifierMap } from "../types";

export const VERIFY: VerifierMap = {
  // Diophantus: parts p, 10-p with p^2+(10-p)^2 = 52; larger part (brute force over quarter steps).
  "diophantus-equations-sum-squares": {
    kind: "numeric",
    value: () => {
      let best = NaN;
      for (let k = 0; k <= 400; k++) {
        const p = k / 40;
        if (Math.abs(p * p + (10 - p) * (10 - p) - 52) < 1e-9) best = Math.max(isNaN(best) ? -Infinity : best, p, 10 - p);
      }
      return best;
    },
  },
  "diophantus-equations-coin-count": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 0; x <= 47; x++) for (let y = 0; y <= 47; y++) if (3 * x + 5 * y === 47) c++;
      return c;
    },
  },
  // 3x+5y=47 yes; 4x+6y=10 has (1,1); 2x+4y=7 parity; x+y=1 has (1,0)
  "diophantus-equations-allowed": { kind: "choice", correct: 1 },
  "diophantus-equations-square-split": { kind: "symbolic", f: ({ x }) => x * x + (2 * x - 4) ** 2 - 16 },
  "diophantus-equations-other-square": { kind: "numeric", value: () => 2 * (16 / 5) - 4 },
  "diophantus-equations-parity": { kind: "choice", correct: 2 },

  // Liu Hui
  "liu-hui-pi-area-12": { kind: "numeric", value: () => (6 * 2 * Math.sin(Math.PI / 6)) / 2 },
  "liu-hui-pi-area-24": {
    kind: "numeric",
    value: () => (12 * Math.sqrt(2 - Math.sqrt(3))) / 2,
  },
  "liu-hui-pi-doublings": {
    kind: "numeric",
    value: () => {
      let n = 6,
        k = 0;
      while (n < 3072) {
        n *= 2;
        k++;
      }
      return k;
    },
  },
  "liu-hui-pi-formula": { kind: "symbolic", f: ({ n, s, r }) => 0.5 * n * s * r },
  "liu-hui-pi-archimedes": { kind: "choice", correct: 1 },
  "liu-hui-pi-pyramid": { kind: "numeric", value: () => (6 * 4 * 3) / 3 },
  "liu-hui-pi-hexagon": { kind: "choice", correct: 1 },
};
