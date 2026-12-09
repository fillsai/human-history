import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "zero-negatives",
  title: "Zero and Negative Numbers",
  strand: "numbers",
  era: "transmission",
  year: 628,
  yearNote: "Brahmagupta's Brahmasphutasiddhanta (628 CE) gives the first surviving rules for zero and negatives as numbers.",
  origin: "India (Brahmagupta); Chinese counting rods and the Bakhshali manuscript earlier",
  prerequisites: ["place-value"],
  difficulty: 2,
  summary: "Zero becomes a number with rules, and debts become negative numbers with a consistent arithmetic.",
  minutes: 22,
  objectives: [
    "Distinguish zero as a placeholder from zero as a number.",
    "Apply the sign rules for addition, subtraction and multiplication.",
    "Explain why division by zero is undefined.",
  ],
  lesson: md`
## From empty place to number

For millennia, zero was only a **placeholder**: a mark that says "nothing in this place", as in 205. Babylonians had one by about 300 BCE, and the Maya independently used shell-shaped zeros. The Bakhshali manuscript from India, a birch-bark text whose layers carbon-date between the third and tenth centuries CE, uses a dot for zero.

The leap came when zero became an object you can calculate with. In 628 CE, the Indian mathematician **Brahmagupta** wrote rules such as: *a number added to zero is that number; a number multiplied by zero is zero.* The Sanskrit word *śūnya*, "empty", was translated into Arabic as *ṣifr*, which became both the English **cipher** and **zero** (via Italian).

## Negative numbers: fortunes and debts

Chinese mathematicians in the *Nine Chapters* (c. 100 CE) already computed with positive and negative counting rods in red and black. Brahmagupta described them as **fortunes** and **debts**. On the number line, negative numbers lie to the left of zero. The opposite of $a$ is $-a$, and $a + (-a) = 0$.

Subtracting is adding the opposite:

$$a - b = a + (-b), \qquad 0 - (-9) = 9.$$

## Sign rules

| $\times$ | $+$ | $-$ |
|---|---|---|
| $+$ | $+$ | $-$ |
| $-$ | $-$ | $+$ |

Why is a negative times a negative positive? Use the distributive law. We know $(-1)\cdot 0 = 0$ and $0 = (-1)\bigl(1 + (-1)\bigr) = -1 + (-1)(-1)$. For this to hold, $(-1)(-1)$ must be the number that adds to $-1$ to give 0, which is $+1$. If we want arithmetic laws to keep working, there is no other choice. Examples: $(-4)(-6) = 24$ and $(-2)(3)(-5) = 30$.

## Division by zero

Dividing by $b$ asks for the number $q$ with $bq = a$. For $b=0$: if $a \ne 0$ no $q$ satisfies $0 \cdot q = a$; if $a = 0$ every $q$ works. Neither case gives a single answer, so $\tfrac a0$ is **undefined**. Brahmagupta tried to define $\tfrac00 = 0$, and Bhaskara II later reasoned about $\tfrac a0$ as an infinite quantity; both are unreliable. Modern arithmetic simply leaves it undefined.

> **Try it.** The temperature is $-3^\circ$ and rises $11^\circ$: $-3 + 11 = 8$. If a debt of 7 is partly paid with 12, you hold $-7 + 12 = 5$.
`,
  problems: [
    {
      id: "zero-add",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $-7 + 12$.`,
      answer: 5,
      hints: ["Start at $-7$ on the number line and move 12 to the right."],
      solution: md`$-7 + 12 = 5$: a debt of 7 paid with 12 leaves a fortune of 5.`,
    },
    {
      id: "zero-sub",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $3 - (-8)$.`,
      answer: 11,
      hints: ["Subtracting a negative is adding the opposite."],
      solution: md`$3 - (-8) = 3 + 8 = 11$.`,
    },
    {
      id: "zero-mult",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $(-2)\times 3\times(-5)$.`,
      answer: 30,
      hints: ["Multiply two at a time and track the sign."],
      solution: md`$(-2)\cdot 3 = -6$, then $-6 \cdot (-5) = 30$. Two negatives give a positive.`,
    },
    {
      id: "zero-div",
      kind: "choice",
      level: 2,
      prompt: md`What is $\dfrac50$?`,
      options: ["0", "5", "Undefined", "1"],
      correct: 2,
      hints: ["Is there a number $q$ with $0\\cdot q = 5$?"],
      solution: md`No number multiplied by 0 gives 5, so $\tfrac50$ is undefined.`,
    },
    {
      id: "zero-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Simplify $-(a - b)$.`,
      answer: "b-a",
      variables: ["a", "b"],
      hints: ["Distribute the minus sign."],
      solution: md`$-(a-b) = -a + b = b - a$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Opposite", tex: "a + (-a) = 0" },
      { name: "Subtraction", tex: "a - b = a + (-b)" },
      { name: "Sign rules", tex: "(+)(+)=+,\\ (+)(-)=-,\\ (-)(-)=+" },
      { name: "Zero", tex: "a+0=a,\\ a\\cdot0=0,\\ \\tfrac a0\\ \\text{undefined}" },
    ],
    keyIdeas: [
      "Zero is both a placeholder and a number.",
      "Negative numbers: the opposites of positive numbers (debts versus fortunes).",
      "Dividing by zero has no consistent meaning.",
    ],
    pitfalls: ["$-3^2 = -9$ but $(-3)^2 = 9$.", "$a - (b - c) = a - b + c$, not $a - b - c$."],
  },
  glossary: [
    { term: "zero", definition: "The number of items in an empty collection; the additive identity.", etymology: "Italian zero, a contraction of zefiro from Arabic ṣifr, which translated Sanskrit śūnya, 'empty'.", origin: "Brahmagupta, 628 CE." },
    { term: "cipher", definition: "Originally zero; now a secret code.", etymology: "Arabic ṣifr, 'empty'; the sense of 'secret code' came from the mystery of the new numerals." },
    { term: "negative", definition: "Less than zero.", etymology: "Latin negare, 'to deny'." },
  ],
});
