import type { VerifierMap } from "../types";

export const VERIFY: VerifierMap = {
  // kolmogorov-probability
  "kolmogorov-probability-die-union": {
    kind: "numeric",
    value: () => {
      let count = 0;
      for (let d = 1; d <= 6; d++) {
        let prime = d > 1;
        for (let k = 2; k * k <= d; k++) if (d % k === 0) prime = false;
        if (prime || d % 2 === 0) count++;
      }
      return count / 6;
    },
  },
  // sums: 1, 1, 1.1, 1 -> third option breaks P(Omega)=1
  "kolmogorov-probability-bad-assignment": { kind: "choice", correct: 2 },
  "kolmogorov-probability-union-formula": { kind: "symbolic", f: ({ x, y, z }) => x + y - z },
  "kolmogorov-probability-interval": { kind: "numeric", value: () => (2.5 - 1) / (4 - 0) },
  // rationals are countable and null; option 3 ("0")
  "kolmogorov-probability-rationals": { kind: "choice", correct: 3 },
  "kolmogorov-probability-even-flip": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let n = 2; n <= 200; n += 2) s += Math.pow(2, -n);
      return s;
    },
  },

  // smooth-manifolds
  // circle only; figure-eight and X have a crossing, filled square is 2-d
  "smooth-manifolds-which-shape": { kind: "choice", correct: 2 },
  "smooth-manifolds-stereo-sum": {
    kind: "numeric",
    value: () => {
      const x = 2 / 3;
      const y = 1 / 3;
      const z = 2 / 3;
      const u = x / (1 - z);
      const v = y / (1 - z);
      return u * u + v * v;
    },
  },
  "smooth-manifolds-product-dim": { kind: "numeric", value: () => [2, 1, 1].reduce((a, b) => a + b, 0) },
  "smooth-manifolds-transition": {
    kind: "symbolic",
    f: ({ u, v }) => {
      // go from north chart back to the sphere via stereographic inverse, then take the south chart
      const r2 = u * u + v * v;
      const x = (2 * u) / (r2 + 1);
      const z = (r2 - 1) / (r2 + 1);
      return x / (1 + z);
    },
  },
  // 2n+1 (Whitney 1936); n and n+1 fail, 3 fixed fails
  "smooth-manifolds-whitney": { kind: "choice", correct: 3 },
  "smooth-manifolds-inverse-chart": {
    kind: "numeric",
    value: () => {
      const r2 = 0 * 0 + 3 * 3;
      return (r2 - 1) / (r2 + 1);
    },
  },

  // turing-machines
  "turing-machines-increment-steps": {
    kind: "numeric",
    value: () => {
      const tape = "0111".split("");
      let head = tape.length - 1;
      let steps = 0;
      for (;;) {
        steps++;
        const s = head >= 0 ? tape[head] : " ";
        if (s === "1") {
          tape[head] = "0";
          head--;
        } else {
          break; // 0 or blank: write 1 and halt
        }
      }
      return steps;
    },
  },
  "turing-machines-steps-formula": {
    kind: "symbolic",
    f: ({ m }) => {
      // simulate for the integer part, then extend linearly (one step per extra unit of m)
      const k = Math.floor(m);
      const tape: string[] = new Array(k).fill("1");
      let head = tape.length - 1;
      let steps = 0;
      for (;;) {
        steps++;
        if (head >= 0 && tape[head] === "1") {
          tape[head] = "0";
          head--;
        } else break;
      }
      return steps + (m - k);
    },
  },
  // only unbounded halting is undecidable; bounded-step version is decidable
  "turing-machines-halting": { kind: "choice", correct: 1 },
  // informal notion -> thesis, not theorem
  "turing-machines-thesis": { kind: "choice", correct: 1 },
  "turing-machines-count-rules": {
    kind: "numeric",
    value: () => {
      let perPair = 0;
      for (let w = 0; w < 2; w++) for (let m = 0; m < 2; m++) for (let q = 0; q < 3; q++) perPair++;
      let total = 1;
      for (let pair = 0; pair < 4; pair++) total *= perPair;
      return total;
    },
  },
  "turing-machines-universal": { kind: "choice", correct: 2 },

  // lambda-calculus
  "lambda-calculus-numeral-add2": {
    kind: "numeric",
    value: () => {
      const f = (n: number) => n + 2;
      const three = (g: (n: number) => number) => (x: number) => g(g(g(x)));
      return three(f)(1);
    },
  },
  "lambda-calculus-numeral-double": {
    kind: "numeric",
    value: () => {
      const f = (n: number) => 2 * n;
      const two = (g: (n: number) => number) => (x: number) => g(g(x));
      return two(f)(5);
    },
  },
  // K a b = a
  "lambda-calculus-k": { kind: "choice", correct: 1 },
  "lambda-calculus-substitution": { kind: "symbolic", f: ({ y }) => (y + 1) * (y + 1) + 2 * (y + 1) },
  // omega omega
  "lambda-calculus-omega": { kind: "choice", correct: 3 },
  "lambda-calculus-mult": {
    kind: "numeric",
    value: () => {
      type N = (f: (n: number) => number) => (x: number) => number;
      const num = (k: number): N => (f) => (x) => {
        let r = x;
        for (let i = 0; i < k; i++) r = f(r);
        return r;
      };
      const mult = (m: N) => (n: N) => (f: (n: number) => number) => m(n(f));
      return mult(num(2))(num(3))((n) => n + 1)(0);
    },
  },
};
