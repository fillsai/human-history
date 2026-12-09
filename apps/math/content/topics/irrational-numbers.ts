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
> **In simple words.** Some lengths cannot be written as a fraction of two whole numbers, no matter how hard you try. The diagonal of a square with side 1 is one of them. The Greeks proved this by showing that the opposite idea leads to nonsense.

## A crisis for the Pythagoreans

The Pythagoreans believed that every length could be measured with whole numbers and fractions. Then they looked at the simplest square, with side 1. Its diagonal $d$ follows the Pythagorean theorem (the rule that $a^2 + b^2 = c^2$ in a right triangle). That gives $d^2 = 1^2 + 1^2 = 2$.

So $d$ is the number that, multiplied by itself, makes 2. We write it $\sqrt 2$. Is there a fraction $\tfrac pq$ with $\left(\tfrac pq\right)^2 = 2$?

A number that can be written as a fraction $\tfrac pq$ (with whole numbers $p$ and $q$, and $q$ not zero) is called **rational**. A number that cannot be written that way is called **irrational**. The Greeks said the side and the diagonal were *incommensurable*: no tiny ruler fits a whole number of times into both.

## Proof that $\sqrt 2$ is not a fraction

This is a **proof by contradiction**. You assume the opposite of what you want, then show it leads to something impossible.

Suppose $\sqrt 2 = \tfrac pq$, and suppose the fraction is already in lowest terms. That means $p$ and $q$ share no common factor.

1. Square both sides: $2 = \tfrac{p^2}{q^2}$, so $p^2 = 2q^2$.
2. So $p^2$ is even. An odd number squared is odd, so $p$ must be even. Write $p = 2k$.
3. Put that in: $(2k)^2 = 2q^2$, so $4k^2 = 2q^2$, which gives $q^2 = 2k^2$.
4. So $q^2$ is even, and by the same reasoning $q$ is even.
5. Now $p$ and $q$ are both even. They share the factor 2. But we said they share no factor.

That is impossible, so the first assumption was wrong. The number $\sqrt 2$ is irrational. $\blacksquare$

> **Try it.** Check the first step with a guess. Try $\tfrac{7}{5}$. Then $\tfrac{49}{25} = 1.96$, which is close to 2 but not equal. The proof says no fraction ever hits 2 exactly.

## Mixing rational and irrational numbers

Add a rational number to an irrational one and the answer is always irrational. Say $r$ is rational and $x$ is irrational. Suppose $r + x$ were a rational number $s$. Then $x = s - r$ would be a difference of two rationals, so rational. That contradicts $x$ being irrational.

The same trick shows that $r \cdot x$ is irrational when $r$ is not zero. Be careful with two irrational numbers, though. Their sum can be rational: $\sqrt2 + (-\sqrt2) = 0$.

## You can still get close

Irrational does not mean out of reach. The Babylonians used a method of repeated averaging. Start with a guess $x_0 = 1$. Then improve it again and again with

$$x_{k+1} = \tfrac12\left(x_k + \tfrac{2}{x_k}\right).$$

| Step | $x_k$ |
|---|---|
| 0 | 1 |
| 1 | $\tfrac32 = 1.5$ |
| 2 | $\tfrac{17}{12} \approx 1.416667$ |
| 3 | $\tfrac{577}{408} \approx 1.4142157$ |

The true value is $1.41421356\ldots$ The digits never end and never repeat in a pattern. A decimal such as 1.41421356 is only a close fraction, not $\sqrt2$ itself.

## Simplifying square roots

You can pull square factors out of a root. For example,

$$\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt2.$$

The root $\sqrt n$ is a fraction only when $n$ is a perfect square, like 16 or 49. So $\sqrt{16} = 4$ is rational, but $\sqrt{18}$ and $\sqrt{50}$ are not.

:::detailed
### A closer look

**Why lowest terms is allowed.** Any fraction can be reduced by dividing the top and bottom by their common factors. So if $\sqrt2$ were a fraction at all, it could be written in lowest terms. That is what makes the contradiction work.

**Why odd squares are odd.** If $p$ is odd, write $p = 2m + 1$. Then $p^2 = 4m^2 + 4m + 1$, which is one more than an even number, so it is odd. Therefore, if $p^2$ is even, $p$ cannot be odd.

**The legend.** Tradition credits the discovery of incommensurable lengths to Hippasus of Metapontum in the fifth century BCE. Stories say the Pythagoreans were upset by it. Those stories are legend, and historians do not agree on the details. The mathematics itself is solid.

**What came after.** Eudoxus later built a careful theory of proportion that let the Greeks compare such lengths without fractions. In the nineteenth century, Dedekind and Cantor gave exact constructions of the real numbers, which include irrational ones.

**Another example.** The golden ratio $\varphi = \tfrac{1+\sqrt5}{2}$ is irrational. It is $\tfrac12$ plus a nonzero rational multiple of $\sqrt5$, and $\sqrt5$ is irrational by the same kind of argument as for $\sqrt2$.
:::

## Quick check

1. Is $\sqrt{49}$ rational or irrational? ||| Rational. $\sqrt{49} = 7 = \tfrac71$, which is a fraction of whole numbers.
2. Simplify $\sqrt{18}$. ||| $\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt2$.
3. Is $\tfrac12 + \sqrt2$ rational or irrational? ||| Irrational. A rational number plus an irrational number is always irrational.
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
    { term: "rational", plain: "A number that can be written as one whole number divided by another.", definition: "Expressible as a ratio of integers.", etymology: "Latin ratio, 'reckoning, ratio'.", origin: "Greek logos meant both 'ratio' and 'word'." },
    { term: "irrational", plain: "A number that cannot be written as one whole number divided by another.", definition: "Not expressible as a ratio of integers.", etymology: "Latin irrationalis, 'without ratio'; the Greek was alogos, 'without ratio' or 'unspeakable'.", origin: "Latin translators of Euclid chose 'irrationalis'; Arabic mathematicians rendered alogos as asamm, 'deaf' or 'mute'; Latin translators wrote surdus, which gives the word 'surd'." },
    { term: "contradiction", plain: "A result that cannot be true because it clashes with something already known.", definition: "A statement and its negation both holding.", etymology: "Latin contra, 'against' + dicere, 'to say'." },
  ],
});
