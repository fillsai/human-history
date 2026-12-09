import type { VerifierMap } from "../types";

const digitSum = (n: number): number => String(n).split("").reduce((s, c) => s + Number(c), 0);

export const VERIFY: VerifierMap = {
  // body-counting-number-words
  "body-counting-number-words-score": { kind: "numeric", value: () => 3 * 20 + 8 },
  "body-counting-number-words-segments": {
    kind: "numeric",
    value: () => {
      let spots = 0;
      for (let finger = 0; finger < 4; finger++) for (let seg = 0; seg < 3; seg++) spots++;
      return spots;
    },
  },
  "body-counting-number-words-quatre-vingt": { kind: "numeric", value: () => 4 * 20 + 13 },
  "body-counting-number-words-remainder": { kind: "numeric", value: () => 100 % 12 },
  "body-counting-number-words-choice": { kind: "choice", correct: 1 },
  "body-counting-number-words-symbolic": { kind: "symbolic", f: ({ d, r }) => 12 * d + r },
  "body-counting-number-words-eleven": { kind: "choice", correct: 0 },

  // lunar-calendars
  "lunar-calendars-six-months": { kind: "numeric", value: () => 6 * 29.5 },
  "lunar-calendars-gap": { kind: "numeric", value: () => 365.25 - 12 * 29.53 },
  "lunar-calendars-metonic": { kind: "numeric", value: () => 235 * 29.53 },
  "lunar-calendars-extra-months": { kind: "numeric", value: () => 235 - 19 * 12 },
  "lunar-calendars-choice": { kind: "choice", correct: 1 },
  "lunar-calendars-symbolic": { kind: "symbolic", f: ({ n }) => 29.5 * n },

  // egyptian-numerals
  "egyptian-numerals-read": {
    kind: "numeric",
    value: () => {
      const signs: [number, number][] = [[1000, 3], [100, 2], [10, 5], [1, 6]];
      return signs.reduce((s, [v, c]) => s + v * c, 0);
    },
  },
  "egyptian-numerals-sign-count": { kind: "numeric", value: () => digitSum(3478) },
  "egyptian-numerals-add": { kind: "numeric", value: () => 276 + 158 },
  "egyptian-numerals-choice-order": { kind: "choice", correct: 1 },
  "egyptian-numerals-choice-sign": { kind: "choice", correct: 2 },
  "egyptian-numerals-symbolic": { kind: "symbolic", f: ({ a, b, c, d }) => 1000 * a + 100 * b + 10 * c + d },
  "egyptian-numerals-max-signs": {
    kind: "numeric",
    value: () => {
      let best = 0;
      for (let n = 1; n < 1000; n++) best = Math.max(best, digitSum(n));
      return best;
    },
  },

  // clay-tokens
  "clay-tokens-jar": { kind: "numeric", value: () => 8 - 3 },
  "clay-tokens-spheres": { kind: "numeric", value: () => 3 * 6 + 4 },
  "clay-tokens-claim": { kind: "choice", correct: 2 },
  "clay-tokens-symbolic": { kind: "symbolic", f: ({ s, c }) => 6 * s + c },
  "clay-tokens-bulla": { kind: "choice", correct: 1 },

  // sumerian-numerals
  "sumerian-numerals-total": { kind: "numeric", value: () => 3 * 60 + 2 * 10 + 5 * 1 },
  "sumerian-numerals-factor": { kind: "numeric", value: () => 60 / 10 },
  "sumerian-numerals-big": { kind: "choice", correct: 2 },
  "sumerian-numerals-symbolic": {
    kind: "symbolic",
    f: ({ p, q, r, s, t }) => 3600 * p + 600 * q + 60 * r + 10 * s + t,
  },
  "sumerian-numerals-place": { kind: "choice", correct: 0 },
};
