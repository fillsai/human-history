import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "irrational-numbers",
  title: "Irrational Numbers and the Square Root of Two",
  strand: "numbers",
  era: "greece",
  year: -450,
  yearNote: "Discovery of incommensurability, traditionally credited to the Pythagorean Hippasus of Metapontum (c. 5th century BCE); the story is legend, the mathematics is real.",
  origin: "Pythagorean school (Greece)",
  prerequisites: ["pythagorean-theorem", "egyptian-fractions"],
  difficulty: 2,
  summary: "Some lengths cannot be written as a ratio of whole numbers. The proof for √2 is the first great proof by contradiction.",
  minutes: 25,
  objectives: [
    "Define rational and irrational numbers.",
    "Prove that √2 is irrational by contradiction.",
    "Approximate √2 by repeated averaging and simplify square roots.",
  ],
  lesson: md`
## A crisis in the theory of number

The Pythagoreans believed that everything could be measured by whole numbers and their ratios. Then they looked at the simplest square. A square with side 1 has diagonal $d$ with $d^2 = 1^2 + 1^2 = 2$ by the Pythagorean theorem. Is there a fraction $\tfrac pq$ with $\left(\tfrac pq\right)^2 = 2$?

A **rational number** is one that can be written $\tfrac pq$ with integers $p, q$ and $q \ne 0$. A real number that is not rational is **irrational**. The Greeks said the side and the diagonal were **incommensurable**: no common unit measures both exactly.

## Proof that $\sqrt 2$ is irrational

Assume, for contradiction, that $\sqrt 2 = \tfrac pq$ with $p,q$ integers having no common factor (we can always reduce a fraction to lowest terms).

1. Square both sides: $2 = \tfrac{p^2}{q^2}$, so $p^2 = 2q^2$.
2. So $p^2$ is even. An odd number squared is odd, so $p$ itself is even. Write $p = 2k$.
3. Substitute: $(2k)^2 = 2q^2$, so $4k^2 = 2q^2$, which gives $q^2 = 2k^2$.
4. So $q^2$ is even, hence $q$ is even.
5. Now both $p$ and $q$ are even, contradicting "no common factor".

The assumption fails, so $\sqrt2$ is not rational. $\blacksquare$

This is a **proof by contradiction** (*reductio ad absurdum*): assume the opposite, derive an impossibility, conclude the original claim. Euclid, Aristotle and Archimedes all use it constantly.

## Rational plus irrational

If $r$ is rational and $x$ irrational, then $r + x$ is irrational. Suppose instead $r + x = s$ were rational. Then $x = s - r$ would be a difference of rationals, hence rational. Contradiction. In the same way $r x$ is irrational when $r \ne 0$.

## Approximating $\sqrt2$

Irrational does not mean unreachable. Repeated averaging, the Babylonian method, converges fast: start with $x_0 = 1$ and use $x_{k+1} = \tfrac12\left(x_k + \tfrac{2}{x_k}\right)$.

| Step | $x_k$ |
|---|---|
| 0 | 1 |
| 1 | $\tfrac32 = 1.5$ |
| 2 | $\tfrac{17}{12} \approx 1.416667$ |
| 3 | $\tfrac{577}{408} \approx 1.4142157$ |

The true value is $1.41421356\ldots$ and the decimals never end or repeat.

## Simplifying roots

Pull out square factors: $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt2$. A number like $\sqrt n$ is rational only when $n$ is a perfect square. Later, Eudoxus's theory of proportion gave the Greeks a rigorous way to compare such lengths, and in the nineteenth century Dedekind and Cantor constructed the real numbers.

> **Try it.** The golden ratio $\varphi = \tfrac{1+\sqrt5}{2}$ is irrational because $\sqrt 5$ is, and $\tfrac12 + \tfrac12\sqrt5$ is a rational plus a nonzero rational multiple of an irrational.
`,
  problems: [
    {
      id: "irr-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which of these numbers is irrational?`,
      options: ["$\\sqrt{16}$", "$0.333\\ldots$", "$\\tfrac{22}{7}$", "$\\sqrt2$"],
      correct: 3,
      hints: ["Which ones are fractions of integers?"],
      solution: md`$\sqrt{16}=4$, $0.333\ldots = \tfrac13$ and $\tfrac{22}{7}$ are rational. Only $\sqrt2$ is irrational.`,
    },
    {
      id: "irr-step",
      kind: "numeric",
      level: 2,
      prompt: md`In the proof, after writing $p = 2k$ we get $4k^2 = 2q^2$. Then $q^2 = c\,k^2$. Find $c$.`,
      answer: 2,
      hints: ["Divide both sides by 2."],
      solution: md`$4k^2 = 2q^2 \Rightarrow q^2 = 2k^2$, so $c = 2$. This shows $q$ is also even.`,
    },
    {
      id: "irr-newton",
      kind: "numeric",
      level: 2,
      prompt: md`Starting at $x_0 = 1$, apply $x_{k+1} = \tfrac12(x_k + 2/x_k)$ twice. Find $x_2$ (to 4 decimals).`,
      answer: 1.416667,
      tolerance: 0.0001,
      hints: ["$x_1 = \\tfrac12(1 + 2) = 1.5$."],
      solution: md`$x_1 = 1.5$. Then $x_2 = \tfrac12\left(1.5 + \tfrac{2}{1.5}\right) = \tfrac12(1.5 + 1.3333) = 1.41667 = \tfrac{17}{12}$.`,
    },
    {
      id: "irr-simplify",
      kind: "numeric",
      level: 1,
      prompt: md`Simplify $\sqrt{50} = a\sqrt2$. Find $a$.`,
      answer: 5,
      hints: ["$50 = 25 \\times 2$."],
      solution: md`$\sqrt{50} = \sqrt{25}\sqrt2 = 5\sqrt2$.`,
    },
    {
      id: "irr-sum",
      kind: "choice",
      level: 2,
      prompt: md`The sum of a rational number and an irrational number is always:`,
      options: ["rational", "irrational", "an integer", "zero"],
      correct: 1,
      hints: ["Suppose the sum were rational and subtract."],
      solution: md`If $r + x = s$ with $s$ rational, then $x = s - r$ would be rational. That contradicts $x$ being irrational, so the sum is irrational.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Rational number", tex: "\\mathbb{Q} = \\{\\tfrac pq : p,q\\in\\mathbb Z,\\ q\\ne0\\}" },
      { name: "Babylonian / Newton step for √N", tex: "x_{k+1} = \\tfrac12\\left(x_k + \\tfrac{N}{x_k}\\right)" },
      { name: "√2", tex: "\\sqrt2 = 1.41421356\\ldots" },
    ],
    keyIdeas: [
      "A number is rational iff it is a ratio of integers; √n is rational iff n is a perfect square.",
      "Proof by contradiction: assume lowest-terms p/q, show both p and q are even.",
      "Rational ± irrational = irrational.",
    ],
    pitfalls: ["Decimals like 1.41421356 are rational approximations, not √2 itself.", "Sums of two irrationals can be rational: $\\sqrt2 + (-\\sqrt2) = 0$."],
  },
  glossary: [
    { term: "rational", definition: "Expressible as a ratio of integers.", etymology: "Latin ratio, 'reckoning, ratio'.", origin: "Greek logos meant both 'ratio' and 'word'." },
    { term: "irrational", definition: "Not expressible as a ratio of integers.", etymology: "Latin irrationalis, 'without ratio'; the Greek was alogos, 'without ratio' or 'unspeakable'.", origin: "Latin translators of Euclid chose 'irrationalis'; Arabic mathematicians rendered alogos as asamm, 'deaf' or 'mute'; Latin translators wrote surdus, which gives the word 'surd'." },
    { term: "contradiction", definition: "A statement and its negation both holding.", etymology: "Latin contra, 'against' + dicere, 'to say'." },
  ],
});
