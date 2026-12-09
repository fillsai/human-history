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
> **In simple words.** Zero began as a mark that means "nothing here" and later became a real number you can calculate with. Negative numbers began as debts. Both follow a few clear rules, and dividing by zero is the one thing that never works.

## From empty place to number

For thousands of years, zero was only a **placeholder**. It is a mark that says "nothing in this place," like the 0 in 205. The Babylonians had such a mark by about 300 BCE. The Maya also used a zero sign, which they invented on their own.

The Bakhshali manuscript from India uses a dot for zero. It is written on birch bark, and its layers carbon-date to somewhere between the third and tenth centuries CE.

The big step came when zero became a number you can calculate with. In 628 CE, the Indian mathematician **Brahmagupta** wrote rules such as: a number plus zero is that same number, and a number times zero is zero.

The Sanskrit word *śūnya* means "empty." It became *ṣifr* in Arabic. That word gave English both **cipher** and **zero**, the second one by way of Italian.

## Negative numbers: fortunes and debts

Chinese mathematicians already used positive and negative counting rods in the *Nine Chapters* (about 100 CE). They used red rods and black rods for the two kinds. Brahmagupta described them as **fortunes** (what you have) and **debts** (what you owe).

On a number line, negative numbers sit to the left of zero. The opposite of $a$ is written $-a$, and a number plus its opposite is zero:

$$a + (-a) = 0.$$

> **Try it.** The temperature is $-3^\circ$ and it rises by $11^\circ$. Then $-3 + 11 = 8$. If you owe 7 and you pay 12, you end up with $-7 + 12 = 5$ left over.

To subtract, add the opposite:

$$a - b = a + (-b), \qquad 0 - (-9) = 9.$$

So $3 - (-8)$ means $3 + 8 = 11$.

## Sign rules for multiplying

Here is what happens to the sign when you multiply:

| $\times$ | $+$ | $-$ |
|---|---|---|
| $+$ | $+$ | $-$ |
| $-$ | $-$ | $+$ |

Two numbers with the same sign give a positive answer. Two numbers with different signs give a negative answer. For example, $(-4)(-6) = 24$, and $(-2)(3)(-5) = 30$.

Why is a negative times a negative positive? Think of it as "taking away a debt." If someone removes a debt of 5 from you three times, you are richer by 15. In symbols, $(-3)(-5) = 15$.

## Why you cannot divide by zero

Dividing $a$ by $b$ asks: what number $q$ makes $b \cdot q = a$? Now try $b = 0$.

- If $a$ is not 0, nothing works, because $0 \cdot q$ is always 0.
- If $a$ is 0, every number works, so there is no single answer.

Either way, $\tfrac a0$ has no meaning, so we say it is **undefined**. Brahmagupta tried to say $\tfrac00 = 0$, and later Bhaskara II thought of $\tfrac a0$ as an infinite quantity. Neither idea holds up, so modern maths leaves it undefined.

:::detailed
### A closer look

**Why negative times negative is positive.** We want the usual laws of arithmetic to keep working. One of them is the distributive law, which says $x(y + z) = xy + xz$. Start with $0 = (-1)\bigl(1 + (-1)\bigr)$, since the bracket is 0. Spread it out:

$$0 = (-1)(1) + (-1)(-1) = -1 + (-1)(-1).$$

So $(-1)(-1)$ must be the number that you add to $-1$ to get 0. That number is $+1$. There is no other choice if the laws are to survive.

**Pitfalls with signs.** Be careful with order. $-3^2 = -9$, but $(-3)^2 = 9$. Also $a - (b - c) = a - b + c$, not $a - b - c$.

**Zero in history.** Whether the Babylonian mark was ever a number or only a gap marker is still discussed. The Indian texts are the first that treat zero with rules of its own.
:::

## Quick check

1. What is $-9 + 4$? ||| Start at $-9$ and move 4 to the right: $-5$.
2. What is $(-3)(-4)$? ||| Two negatives give a positive, so $12$.
3. What is $7 \div 0$? ||| Undefined. No number multiplied by 0 gives 7.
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
    { term: "zero", plain: "The number that means nothing is there.", definition: "The number of items in an empty collection; the additive identity.", etymology: "Italian zero, a contraction of zefiro from Arabic ṣifr, which translated Sanskrit śūnya, 'empty'.", origin: "Brahmagupta, 628 CE." },
    { term: "cipher", plain: "An old word for zero, and now also a secret code.", definition: "Originally zero; now a secret code.", etymology: "Arabic ṣifr, 'empty'; the sense of 'secret code' came from the mystery of the new numerals." },
    { term: "negative", plain: "A number that is less than zero, like a debt.", definition: "Less than zero.", etymology: "Latin negare, 'to deny'." },
  ],
});
