import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "geometric-series",
  title: "Geometric Series",
  strand: "analysis",
  era: "greece",
  year: -300,
  yearNote: "Euclid Elements IX.35 (c. 300 BCE) sums a finite geometric progression; Archimedes (c. 250 BCE) sums an infinite one.",
  origin: "Euclid (Elements IX.35) and Archimedes",
  prerequisites: ["zeno-paradoxes"],
  difficulty: 2,
  summary: "Summing infinitely many terms that shrink by a constant factor.",
  minutes: 25,
  objectives: [
    "Explain why a never-ending list of shrinking terms can add up to a fixed number.",
    "Compute finite and infinite geometric sums with a fixed ratio.",
    "Use the sum to evaluate repeating decimals and Archimedes' parabola area.",
  ],
  lesson: md`
> **In simple words.** Start with a number and keep multiplying by the same factor, such as one half. Add up the terms. If each term is smaller than the one before, even a never-ending list can add up to a fixed total, such as 2.

## Growing (or shrinking) by a fixed factor

Take a list of numbers in which each one is the one before it times the same number $r$. The list is called a **geometric progression**, and $r$ is its **common ratio**.

Here are two examples:

- $3, 6, 12, 24, 48$ has ratio $r = 2$. Each term doubles.
- $1, \tfrac12, \tfrac14, \tfrac18, \dots$ has ratio $r = \tfrac12$. Each term halves.

Adding up the terms of such a list gives a **geometric series**. The ancient Greeks met these sums in geometry, long before anyone wrote them with letters.

## Adding a finite list with one trick

Let us add $1 + 2 + 4 + 8 + 16$. Call the total $S$. Now double everything:

$$S = 1 + 2 + 4 + 8 + 16, \qquad 2S = 2 + 4 + 8 + 16 + 32.$$

Subtract the first line from the second. Almost everything cancels, and only $32 - 1$ is left. So $S = 31$.

The same trick works for any first term $a$, ratio $r$ and number of terms $n$. Multiply the sum by $r$, subtract, and you get

$$S_n = a + ar + ar^2 + \dots + ar^{n-1} = \frac{a\,(1 - r^n)}{1 - r}, \qquad r \ne 1.$$

Check with $a = 3$, $r = 2$, $n = 5$: the formula gives $3 \cdot (1 - 32)/(1 - 2) = 3 \cdot 31 = 93$. Adding $3 + 6 + 12 + 24 + 48$ by hand also gives 93.

## A never-ending list that stops growing

Imagine a glass that is empty. Pour in half a glass. Then pour in half of what is still missing, then half of what is still missing, and so on forever. The amounts poured are

$$\tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16} + \dots$$

After each pour, here is the total so far:

| Pours | Total so far | Still missing |
| --- | --- | --- |
| 1 | $\tfrac12$ | $\tfrac12$ |
| 2 | $\tfrac34$ | $\tfrac14$ |
| 3 | $\tfrac78$ | $\tfrac18$ |
| 4 | $\tfrac{15}{16}$ | $\tfrac1{16}$ |

The missing part is cut in half every time, so it gets smaller than any size you name. The glass never overflows, and the total gets as close to 1 as you like. We say the never-ending sum is exactly 1.

This is the heart of Zeno's puzzle about endless halving. Infinitely many steps can still cover a fixed distance, because the steps shrink fast enough.

There is a short rule. If the ratio $r$ is between $-1$ and $1$, then

$$a + ar + ar^2 + \dots = \frac{a}{1 - r}.$$

Example: $3 + 1 + \tfrac13 + \tfrac19 + \dots$ has $a = 3$ and $r = \tfrac13$. The total is $3 / (1 - \tfrac13) = 3 / \tfrac23 = 4.5$.

If $r$ is 1 or bigger, the terms do not shrink, and the sum just keeps growing. The rule only works when the terms get smaller.

## Archimedes and the parabola

Around 250 BCE, Archimedes used the sum

$$1 + \tfrac14 + \tfrac1{16} + \tfrac1{64} + \dots = \tfrac43$$

to find the area of a slice of a parabola (the curve a thrown ball follows). He cut the slice into a big triangle, then two smaller triangles, then four even smaller ones, and so on. Each round added one quarter of the area of the round before.

Archimedes proved a neat finite fact. For any number of rounds $n$,

$$1 + \tfrac14 + \dots + \tfrac1{4^n} + \tfrac13 \cdot \tfrac1{4^n} = \tfrac43.$$

Try $n = 1$: $1 + \tfrac14 + \tfrac1{12} = \tfrac{12 + 3 + 1}{12} = \tfrac{16}{12} = \tfrac43$. The leftover piece $\tfrac13 \cdot \tfrac1{4^n}$ shrinks as $n$ grows, which is why the total is $\tfrac43$.

> **Try it.** Fold a sheet of paper in half, then fold the folded part in half again. Add up the pieces $\tfrac12 + \tfrac14 + \tfrac18 + \dots$ you get by cutting off half of what remains each time. How close to the whole sheet are you after five cuts?

## Repeating decimals

A repeating decimal is a geometric series in disguise. Look at $0.3333\ldots = 0.3 + 0.03 + 0.003 + \dots$. Here $a = 0.3$ and $r = 0.1$, so the total is $0.3 / 0.9 = \tfrac13$.

:::detailed
### Euclid's finite version

Euclid's *Elements*, Book IX, Proposition 35, is usually read as the finite sum. In modern words it says: if numbers $a_1, a_2, \dots, a_{n+1}$ are in continued proportion, then

$$\frac{a_2 - a_1}{a_1} = \frac{a_{n+1} - a_1}{a_1 + a_2 + \dots + a_n}.$$

With $a_k = ar^{k-1}$ the left side is $r - 1$, and solving for the sum gives $a(r^n - 1)/(r - 1)$, the same as the formula above. Euclid states it with line segments and ratios, not with algebra, and has no notion of an infinite sum.

### Why the infinite sum is $a/(1-r)$

The formula for $S_n$ can be rewritten as

$$S_n = \frac{a}{1-r} - \frac{a\,r^n}{1-r}.$$

If $|r| < 1$, then $r^n$ gets as small as we like when $n$ is large, so $S_n$ gets as close to $a/(1-r)$ as we like. In modern terms the sum of the infinite series is defined as the limit of the partial sums $S_n$, and this limit exists exactly when $|r| < 1$ (for $a \ne 0$). For $r = -1$ the partial sums jump between $a$ and $0$, and for $|r| \ge 1$ they do not settle.

A negative ratio works too: $1 - \tfrac12 + \tfrac14 - \tfrac18 + \dots = 1/(1 + \tfrac12) = \tfrac23$.

### What Archimedes did and did not do

Archimedes did not write "an infinite sum equals $\tfrac43$". His *Quadrature of the Parabola* proves the finite identity above and then shows by a double contradiction that the area can be neither bigger nor smaller than $\tfrac43$ of the big triangle. This is the method of exhaustion. Historians treat it as a rigorous Greek way to handle what we now call limits, without the modern definition.

For the parabola, the extra triangles added at each stage have total area one quarter of the stage before. That fact comes from properties of the parabola proved earlier in the same work, and it is not proved here.

### Repeating decimals, precisely

Since $0.999\ldots = 0.9/(1 - 0.1) = 1$, the decimal $0.999\ldots$ and the number 1 are the same number. The infinite sum is defined to be the value the partial sums approach, and these approach 1.
:::

## Quick check

1. What is $1 + 2 + 4 + 8 + 16 + 32$? ||| Use $a = 1$, $r = 2$, $n = 6$: $(1 - 64)/(1 - 2) = 63$.
2. What does $9 + 3 + 1 + \tfrac13 + \dots$ add up to? ||| The ratio is $\tfrac13$, so the total is $9 / (1 - \tfrac13) = 13.5$.
3. Why can $1 + 2 + 4 + 8 + \dots$ not settle on a fixed total? ||| The ratio is 2, so the terms keep growing. The sum rule needs the ratio to be between $-1$ and $1$.
`,
  problems: [
    {
      id: "geometric-series-finite",
      kind: "numeric",
      level: 1,
      prompt: md`Find $3 + 6 + 12 + 24 + 48$.`,
      answer: 93,
      hints: ["Each term is double the one before, so $r = 2$.", "Use $a(1 - r^n)/(1 - r)$ with $a = 3$ and $n = 5$."],
      solution: md`$S = 3(1 - 2^5)/(1 - 2) = 3 \cdot 31 = 93$. Adding the five numbers directly gives the same.`,
    },
    {
      id: "geometric-series-infinite",
      kind: "numeric",
      level: 1,
      prompt: md`Find the total of the never-ending sum $8 + 4 + 2 + 1 + \tfrac12 + \dots$`,
      answer: 16,
      hints: ["The ratio is $\\tfrac12$ and the first term is 8."],
      solution: md`$S = a/(1 - r) = 8/(1 - \tfrac12) = 8/\tfrac12 = 16$.`,
    },
    {
      id: "geometric-series-diverge",
      kind: "choice",
      level: 2,
      prompt: md`Which of these never-ending sums does **not** settle on a fixed total?`,
      options: [
        "$1 + \\tfrac12 + \\tfrac14 + \\tfrac18 + \\dots$",
        "$5 + 1 + \\tfrac15 + \\tfrac1{25} + \\dots$",
        "$1 + \\tfrac32 + \\tfrac94 + \\tfrac{27}8 + \\dots$",
        "$2 - 1 + \\tfrac12 - \\tfrac14 + \\dots$",
      ],
      correct: 2,
      hints: ["Find the ratio of each list.", "The total only settles if the ratio is between $-1$ and $1$."],
      solution: md`The third list has ratio $\tfrac32 > 1$, so the terms keep growing and the sum does not settle. The others have ratios $\tfrac12$, $\tfrac15$ and $-\tfrac12$.`,
    },
    {
      id: "geometric-series-decimal",
      kind: "numeric",
      level: 2,
      prompt: md`Write $0.6 + 0.06 + 0.006 + \dots$ (the decimal $0.666\ldots$) as a number. Round to 3 decimal places.`,
      answer: 0.667,
      tolerance: 0.001,
      hints: ["Here $a = 0.6$ and $r = 0.1$."],
      solution: md`$S = 0.6/(1 - 0.1) = 0.6/0.9 = \tfrac23 \approx 0.667$.`,
    },
    {
      id: "geometric-series-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`Write the sum of the first $n$ terms $a + ar + ar^2 + \dots + ar^{n-1}$ as one expression in $a$, $r$ and $n$ (assume $r \ne 1$).`,
      answer: "a*(1-r^n)/(1-r)",
      variables: ["a", "r", "n"],
      hints: ["Multiply the sum by $r$ and subtract it from the original sum.", "Almost all terms cancel."],
      solution: md`If $S = a + ar + \dots + ar^{n-1}$ then $rS = ar + \dots + ar^n$. Subtracting, $S - rS = a - ar^n$, so $S = a(1 - r^n)/(1 - r)$.`,
    },
    {
      id: "geometric-series-parabola",
      kind: "numeric",
      level: 3,
      prompt: md`In Archimedes' method, the first triangle in a parabola slice has area 12. Each round adds triangles with total area one quarter of the round before. What is the area of the whole slice?`,
      answer: 16,
      hints: ["The areas are $12 + 3 + \\tfrac34 + \\dots$", "The ratio is $\\tfrac14$."],
      solution: md`$S = 12/(1 - \tfrac14) = 12 \cdot \tfrac43 = 16$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Finite geometric sum", tex: "a+ar+\\dots+ar^{n-1}=\\frac{a(1-r^n)}{1-r},\\ r\\ne1" },
      { name: "Infinite geometric sum", tex: "a+ar+ar^2+\\dots=\\frac{a}{1-r},\\ |r|<1" },
      { name: "Archimedes' parabola sum", tex: "1+\\tfrac14+\\tfrac1{16}+\\dots=\\tfrac43" },
    ],
    keyIdeas: [
      "A geometric progression multiplies by the same ratio every step.",
      "Multiply by r and subtract: almost everything cancels, which gives the finite sum.",
      "A never-ending sum can have a fixed total, but only when the ratio is between -1 and 1.",
    ],
    pitfalls: [
      "Do not use a/(1-r) when |r| is 1 or more: the sum does not settle.",
      "The number of terms in the finite formula is n; the last term is ar^(n-1), not ar^n.",
    ],
  },
  glossary: [
    { term: "geometric progression", plain: "A list of numbers where each one is the one before it times the same number.", definition: "A sequence a, ar, ar², ... with a fixed ratio r between consecutive terms.", etymology: "Greek geōmetria, from gē 'earth' and metron 'measure', here used for proportion; 'progression' is from Latin progressio, 'an advance'." },
    { term: "common ratio", plain: "The fixed number you multiply by to get from one term to the next.", definition: "The constant r with each term equal to r times the previous one.", etymology: "Latin ratio, 'reckoning' or 'proportion'." },
    { term: "partial sum", plain: "The total you get by adding only the first few terms of a list.", definition: "The sum S_n of the first n terms of a series; an infinite series is defined as the value its partial sums approach.", etymology: "Latin partialis, 'of a part'." },
    { term: "Quadrature of the Parabola", plain: "A book by Archimedes that finds the area of a slice of a parabola.", definition: "A work of Archimedes proving that a parabolic segment has 4/3 the area of the triangle with the same base and height, by exhaustion and a geometric sum.", origin: "Archimedes, third century BCE; the exact date is unknown.", etymology: "'Quadrature' is Latin quadratura, 'making square', meaning finding an area." },
  ],
});
