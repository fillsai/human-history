import { choose, type VerifierMap } from "../types";

const powSum = (p: number, n: number) => {
  let s = 0;
  for (let i = 1; i <= n; i++) s += i ** p;
  return s;
};

// Cube root by bisection (independent of Math.cbrt / **).
const cbrt = (c: number) => {
  let lo = 0;
  let hi = Math.max(1, c);
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (mid * mid * mid < c) lo = mid;
    else hi = mid;
  }
  return lo;
};

// Positive root of x^3 + p x = q by bisection.
const cubicRoot = (p: number, q: number) => {
  let lo = 0;
  let hi = q + 1;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (mid * mid * mid + p * mid < q) lo = mid;
    else hi = mid;
  }
  return lo;
};

// Row r of Pascal's triangle built by the adding rule.
const pascalRow = (r: number) => {
  let row = [1];
  for (let i = 0; i < r; i++) {
    const next = [1];
    for (let j = 1; j < row.length; j++) next.push(row[j - 1] + row[j]);
    next.push(1);
    row = next;
  }
  return row;
};

export const VERIFY: VerifierMap = {
  // Ibn al-Haytham
  "ibn-al-haytham-sums-squares-5": { kind: "numeric", value: () => powSum(2, 5) },
  // 1+4+9 = 14 (option 1); 36 is (1+2+3)^2, 12 and 9 are wrong.
  "ibn-al-haytham-sums-misconception": { kind: "choice", correct: 1 },
  "ibn-al-haytham-sums-cubes-4": { kind: "numeric", value: () => powSum(3, 4) },
  "ibn-al-haytham-sums-fourth-5": { kind: "numeric", value: () => powSum(4, 5) },
  "ibn-al-haytham-sums-cube-formula": { kind: "symbolic", f: ({ n }) => (n * (n + 1) * n * (n + 1)) / 4 },
  "ibn-al-haytham-sums-stacking": {
    kind: "numeric",
    value: () => {
      let t = 0;
      for (let k = 1; k <= 4; k++) t += powSum(2, k);
      return t;
    },
  },

  // Pascal's triangle
  "pascals-triangle-middle-row6": { kind: "numeric", value: () => pascalRow(6)[3] },
  "pascals-triangle-row-sum": { kind: "numeric", value: () => pascalRow(7).reduce((a, b) => a + b, 0) },
  // C(6,2) = 15 is option 2.
  "pascals-triangle-choose-pairs": { kind: "choice", correct: 2 },
  "pascals-triangle-expand-cube": { kind: "symbolic", f: ({ x }) => (x + 1) * (x + 1) * (x + 1) },
  "pascals-triangle-coefficient": {
    kind: "numeric",
    value: () => {
      // coefficient of x^2 in (x+3)^4 by polynomial multiplication
      let poly = [1];
      for (let i = 0; i < 4; i++) {
        const next = new Array(poly.length + 1).fill(0);
        poly.forEach((c, d) => {
          next[d + 1] += c;
          next[d] += 3 * c;
        });
        poly = next;
      }
      return poly[2];
    },
  },
  "pascals-triangle-choose-10-4": { kind: "numeric", value: () => choose(10, 4) },

  // Omar Khayyam
  "omar-khayyam-cubics-double-cube": { kind: "numeric", value: () => cbrt(2) },
  "omar-khayyam-cubics-check-root": { kind: "numeric", value: () => cubicRoot(6, 20) },
  // Conic intersection (option 2); formula came later, tables/Newton are not his method.
  "omar-khayyam-cubics-method": { kind: "choice", correct: 2 },
  "omar-khayyam-cubics-y-coordinate": { kind: "numeric", value: () => cbrt(5) * cbrt(5) },
  // Located the root as a length in a geometric drawing (option 1).
  "omar-khayyam-cubics-confusion": { kind: "choice", correct: 1 },
  "omar-khayyam-cubics-symbolic": { kind: "symbolic", f: ({ c }) => cbrt(c) * cbrt(c), domain: [0.5, 20] },

  // Pell equation
  "pell-equation-find-x": {
    kind: "numeric",
    value: () => {
      for (let x = 1; x < 1000; x++) if (x * x - 10 * 36 === 1) return x;
      return NaN;
    },
  },
  "pell-equation-which-pair": {
    kind: "choice",
    correct: [
      [3, 1],
      [5, 2],
      [6, 2],
      [8, 3],
    ].findIndex(([x, y]) => x * x - 7 * y * y === 1),
  },
  "pell-equation-compose-x": { kind: "numeric", value: () => 3 * 3 + 2 * 2 * 2 },
  // Indian methods predate Pell (option 1).
  "pell-equation-name": { kind: "choice", correct: 1 },
  "pell-equation-compose-formula": { kind: "symbolic", f: ({ x, y, n }) => x * x + n * y * y },
  "pell-equation-third-solution": {
    kind: "numeric",
    value: () => {
      const [a, b, c, d] = [3, 2, 17, 12];
      return a * d + b * c;
    },
  },
};
