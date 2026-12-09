import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "eudoxus-proportion",
  title: "Theory of Proportion",
  strand: "numbers",
  era: "greece",
  year: -370,
  yearNote: "Eudoxus of Cnidus, c. 370 BCE; known through Elements Book V.",
  origin: "Eudoxus of Cnidus",
  prerequisites: ["irrational-numbers"],
  difficulty: 3,
  summary: "Comparing magnitudes without numbers: the root of the real number line.",
  minutes: 30,
  objectives: [
    "Explain how Eudoxus defined two ratios as equal without using fractions.",
    "Compute the multiple test to show that two ratios are different, including a ratio with the square root of 2.",
    "Use the idea of sorting every fraction below or above a ratio to compare lengths that are not fractions.",
  ],
  lesson: md`
> **In simple words.** Eudoxus found a way to say that two ratios are equal without using fractions at all. You test the two ratios against every pair of whole-number multiples. If they always come out in the same order, the ratios are equal. This works even for lengths like $\sqrt2$, which are not fractions.

## The problem to be solved

Early Pythagoreans trusted whole numbers. They said any two lengths have a ratio like 3 to 5, so one length is a whole number of tiny equal pieces and so is the other. Then they found that the side and the diagonal of a square share no such tiny piece. These lengths are called incommensurable (having no common measure).

That broke many proofs about similar shapes, which had used ratios as whole-number pairs. Someone had to say what "$a$ is to $b$ as $c$ is to $d$" means when the ratio is not a fraction.

The answer came from Eudoxus of Cnidus, a Greek mathematician and astronomer who worked about 370 BCE. His work survives in Book V of Euclid's Elements, written decades later.

## Magnitudes, not numbers

Greek geometers talked about **magnitudes**: lengths, areas, volumes, angles. A magnitude is a size, and you can compare two of the same kind, such as two lengths. You cannot compare a length with an area.

Two magnitudes $a$ and $b$ of the same kind have a ratio when some multiple of the smaller one is bigger than the other. A very short line, repeated enough times, will pass any long line. That rules out lengths that are infinitely small or infinitely large next to each other.

## When are two ratios equal?

Take four magnitudes: $a$ and $b$ of one kind, $c$ and $d$ of another kind (they may be the same). We say that $a : b$ equals $c : d$ when this test passes.

Pick any whole numbers $m$ and $n$. Look at $ma$ against $nb$, and at $mc$ against $nd$. The two comparisons must always agree. If $ma$ is bigger than $nb$, then $mc$ is bigger than $nd$. If they are equal, they are equal. If smaller, smaller.

This must hold for every pair $m, n$, not just a few.

That is the analogy of two recipes. Scale both up by many amounts. If one recipe never overtakes the other at any scale, they are the same ratio.

## A worked example with fractions

Is $5 : 8$ the same ratio as $3 : 5$? Try $m = 5$ and $n = 3$.

- First ratio: $ma = 5 \cdot 5 = 25$ and $nb = 3 \cdot 8 = 24$. So $ma > nb$.
- Second ratio: $mc = 5 \cdot 3 = 15$ and $nd = 3 \cdot 5 = 15$. So $mc = nd$.

The comparisons disagree. So the ratios are not equal. Since $25 > 24$, the first ratio is the bigger one: $5 : 8$ is bigger than $3 : 5$.

> **Try it.** Which ratio is bigger, $5 : 8$ or $3 : 5$? Cross-multiply: $5 \times 5 = 25$ and $3 \times 8 = 24$. So $5 : 8$ is bigger. That cross-multiplying is the test with $m = 5$ and $n = 3$.

## A worked example with $\sqrt2$

Let $d$ be the diagonal of a square and $s$ its side. Is $d : s$ equal to $7 : 5$?

The fraction $\tfrac75 = 1.4$ looks close, since $\sqrt2 \approx 1.41421$. Try $m = 5$ and $n = 7$. Compare $5d$ with $7s$. With $s = 1$, $5d = 5\sqrt2 \approx 7.071$, which is bigger than $7$.

For the ratio $7 : 5$, use two lengths 7 and 5. Then $5 \cdot 7 = 35$ and $7 \cdot 5 = 35$. They are equal.

The tests disagree: one says bigger, one says equal. So $d : s$ is not $7 : 5$. In fact $d : s$ is larger than $7 : 5$.

The same trick works for any fraction. No fraction ever passes the test for $d : s$, which is exactly what it means to be incommensurable. Yet the ratio $d : s$ is still perfectly well defined. It is just a position among the fractions: bigger than $7 : 5$, smaller than $17 : 12$, and so on.

## Why this was a big idea

A ratio is now sorted by which fractions lie below it and which lie above it. That is enough to pin it down. This idea comes back about 2,000 years later in Dedekind's definition of the real numbers.

It also let geometers keep every proven result about similar triangles and areas. The next topic uses it to prove facts about curved shapes.

:::detailed
### Euclid, Book V, in modern words

Euclid's Definition V.4 says two magnitudes have a ratio when a multiple of either exceeds the other. This is now called the Archimedean property, although it appears before Archimedes.

Definition V.5 says: $a : b = c : d$ when, for all positive whole numbers $m, n$:

- $ma > nb \implies mc > nd$,
- $ma = nb \implies mc = nd$,
- $ma < nb \implies mc < nd$.

Definition V.7 defines "greater ratio": $a : b$ is greater than $c : d$ when some $m, n$ give $ma > nb$ but $mc \le nd$.

In modern terms, set $q = n/m$. The test says: for every fraction $q$, $a/b$ and $c/d$ lie on the same side of $q$. Two real numbers that are on the same side of every fraction must be equal. So the definition picks out real numbers by their position among the fractions, which is the same idea as a Dedekind cut. Richard Dedekind published his cuts in 1872, and the link to Euclid's definition has often been noted.

### Who did it?

The attribution to Eudoxus is traditional. It rests on later commentators, who say Eudoxus found the theory of proportion for general magnitudes and the method used for areas and volumes. We have no text of Eudoxus himself. His dates are approximate, about 408 to 355 BCE. Historians also debate how much of Book V Euclid reworked.

### What it does not say

The theory does not give a number for $\sqrt2$. The Greeks had no real number line. They kept magnitudes and numbers apart: numbers meant whole numbers, and ratios of magnitudes were not numbers. The step to treat a ratio as a number came much later.

### A check on the $\sqrt2$ example

If $d : s = p : q$ for whole numbers $p, q$, take $m = q$ and $n = p$. Then $qd$ and $ps$ would have to be in the same order as $qp$ and $pq$, which are equal. So $qd = ps$, giving $\sqrt2 = p/q$. This is impossible, since $\sqrt2$ is irrational. So no fraction ratio equals $d : s$.
:::

## Quick check

1. In Eudoxus's test for $a : b = c : d$, how many pairs $m, n$ must pass? ||| All of them. Every pair of whole numbers must give the same order for both ratios.
2. Which is bigger, $5 : 8$ or $3 : 5$? ||| $5 : 8$. Cross-multiplying gives $5 \cdot 5 = 25$ against $3 \cdot 8 = 24$, so the first is bigger.
3. Can a ratio of two lengths fail to equal any fraction? ||| Yes. The diagonal of a square to its side is the example. The theory of Eudoxus still compares such ratios with fractions.
`,
  problems: [
    {
      id: "eudoxus-proportion-find-fourth",
      kind: "numeric",
      level: 1,
      prompt: md`The ratios $3 : 4$ and $x : 20$ are equal. Find $x$.`,
      answer: 15,
      hints: ["Equal ratios satisfy $3 \\cdot 20 = 4x$."],
      solution: md`$3 \cdot 20 = 4x$, so $4x = 60$ and $x = 15$. Check with the test: $m=20$, $n=4$ gives $20 \cdot 3 = 60 = 4 \cdot 15$.`,
    },
    {
      id: "eudoxus-proportion-bigger",
      kind: "choice",
      level: 2,
      prompt: md`Which ratio is bigger, $7 : 9$ or $4 : 5$?`,
      options: ["$7 : 9$", "$4 : 5$", "They are equal", "They cannot be compared"],
      correct: 1,
      hints: ["Cross-multiply: compare $7 \\cdot 5$ with $4 \\cdot 9$."],
      solution: md`$7 \cdot 5 = 35$ and $4 \cdot 9 = 36$. Since $35 < 36$, the ratio $7 : 9$ is smaller, so $4 : 5$ is bigger. (In decimals, $0.777\ldots < 0.8$.)`,
    },
    {
      id: "eudoxus-proportion-sqrt2-test",
      kind: "numeric",
      level: 2,
      prompt: md`Take a square with side 1 and diagonal $\sqrt2$. In Eudoxus's test for $\sqrt2 : 1$ against $7 : 5$, use $m = 5$ and $n = 7$. Compute $5\sqrt2 - 7$ to two decimal places. A positive answer shows $\sqrt2 : 1$ is bigger than $7 : 5$.`,
      answer: 0.07,
      tolerance: 0.01,
      hints: ["$\\sqrt2 \\approx 1.41421$.", "Compute $5 \\cdot 1.41421$ and subtract 7."],
      solution: md`$5\sqrt2 \approx 7.07107$, so $5\sqrt2 - 7 \approx 0.07$. It is positive, so $5d > 7s$, while $5 \cdot 7 = 7 \cdot 5$. The comparisons disagree, so $\sqrt2 : 1$ is bigger than $7 : 5$.`,
    },
    {
      id: "eudoxus-proportion-sqrt2-17-12",
      kind: "numeric",
      level: 3,
      prompt: md`Now test $\sqrt2 : 1$ against $17 : 12$ with $m = 12$ and $n = 17$. Compute $12\sqrt2 - 17$ and round to two decimal places. What does its sign tell you?`,
      answer: -0.03,
      tolerance: 0.01,
      hints: ["$12\\sqrt2 \\approx 16.97$.", "A negative result means $12 d < 17 s$."],
      solution: md`$12\sqrt2 \approx 16.9706$, so $12\sqrt2 - 17 \approx -0.03$. It is negative, so $12d < 17s$, while $12 \cdot 17 = 17 \cdot 12$. So $\sqrt2 : 1$ is smaller than $17 : 12$. Together with the earlier result, $7:5 < \sqrt2:1 < 17:12$.`,
    },
    {
      id: "eudoxus-proportion-solve-d",
      kind: "symbolic",
      level: 2,
      prompt: md`If the four numbers satisfy $a : b = c : d$, write $d$ in terms of $a$, $b$ and $c$.`,
      answer: "b*c/a",
      variables: ["a", "b", "c"],
      hints: ["Equal ratios mean $\\dfrac{a}{b} = \\dfrac{c}{d}$.", "Cross-multiply, then isolate $d$."],
      solution: md`$\dfrac{a}{b} = \dfrac{c}{d}$ gives $ad = bc$, so $d = \dfrac{bc}{a}$.`,
    },
    {
      id: "eudoxus-proportion-why-def",
      kind: "choice",
      level: 1,
      prompt: md`Why did Eudoxus define equal ratios using multiples instead of fractions?`,
      options: [
        "He disliked fractions.",
        "Multiples are easier to compute than fractions.",
        "Some ratios of lengths, like the diagonal of a square to its side, are not fractions.",
        "Fractions had not been invented.",
      ],
      correct: 2,
      hints: ["Think of the crisis about the square's diagonal."],
      solution: md`The diagonal and side of a square are incommensurable, so their ratio is no fraction. A definition built only on fractions could not cover it. The multiple test works for every pair of magnitudes.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Equal ratios (Euclid V, def. 5)", tex: "a:b=c:d \\iff \\forall m,n:\\; ma\\gtreqless nb \\Rightarrow mc\\gtreqless nd", note: "Same order for every pair m, n of whole numbers." },
      { name: "Cross-multiplying for fractions", tex: "\\frac{a}{b}=\\frac{c}{d} \\iff ad=bc" },
      { name: "Greater ratio", tex: "a:b>c:d \\iff \\exists\\, m,n:\\; ma>nb \\text{ and } mc\\le nd" },
    ],
    keyIdeas: [
      "Equal ratios are defined by the order of whole-number multiples, not by fractions.",
      "It works for lengths with no common measure, like the diagonal and side of a square.",
      "A ratio is pinned down by which fractions lie below it and which above, the idea behind Dedekind cuts.",
    ],
    pitfalls: [
      "The test needs every pair of whole numbers, not a few examples.",
      "Greeks did not call a ratio a number; this theory compares magnitudes.",
    ],
  },
  glossary: [
    { term: "magnitude", plain: "A size such as a length, an area or a volume that can be compared with another of the same kind.", definition: "In Greek geometry, a quantity of a kind (length, area, volume, angle) that can be added and compared with others of that kind.", etymology: "Latin magnitudo, 'greatness', from magnus, 'great'." },
    { term: "incommensurable", plain: "Two lengths are incommensurable when no small ruler fits a whole number of times into both.", definition: "Two magnitudes with no common measure, so their ratio is not a ratio of whole numbers.", etymology: "Latin in-, 'not', com-, 'together', and mensurare, 'to measure'." },
    { term: "Archimedean property", plain: "However small a length is, enough copies of it will pass any given length.", definition: "For magnitudes a < b of the same kind, some whole multiple of a exceeds b.", origin: "Named for Archimedes, who used it as an assumption, but it appears earlier in Euclid, Book V, Definition 4." },
    { term: "Dedekind cut", plain: "A way to define a real number by splitting all fractions into those below it and those above it.", definition: "A division of the rational numbers into a lower set and an upper set, used to define a real number.", origin: "Richard Dedekind, 1872. The idea is often linked to Eudoxus's definition of equal ratios." },
  ],
});
