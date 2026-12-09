import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "ibn-al-haytham-sums",
  title: "Sums of Powers",
  strand: "analysis",
  era: "transmission",
  year: 1020,
  yearNote: "Ibn al-Haytham, c. 1020 CE.",
  origin: "Ibn al-Haytham",
  prerequisites: ["al-karaji-induction", "archimedes-sphere-parabola"],
  difficulty: 4,
  summary: "Summing fourth powers to find the volume of a paraboloid.",
  minutes: 30,
  objectives: [
    "Explain what a sum of powers is and why adding squares is not squaring the sum.",
    "Compute sums of squares, cubes and fourth powers with the closed formulas.",
    "Use Ibn al-Haytham's stacking identity to get one power sum from the one before it.",
  ],
  lesson: md`
> **In simple words.** Ibn al-Haytham found short rules for adding lists such as $1^4 + 2^4 + 3^4 + \dots$. He needed them to find the volume of a curved solid. His idea of slicing a shape and adding up the slices points towards later ways of measuring curved things.

## What is a sum of powers?

A **power** of a number means that number multiplied by itself a few times. So $3^2 = 9$, $3^3 = 27$ and $3^4 = 81$.

A **sum of powers** adds the same power of many whole numbers. For example, the sum of the first four squares is

$$1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30.$$

Be careful here. Adding squares is not the same as squaring the sum. The sum $1 + 4 + 9$ is $14$, but $(1+2+3)^2$ is $36$.

Adding by hand is fine for four numbers. For a hundred numbers you want a rule that jumps straight to the answer.

## Rules that jump to the answer

Write $n$ for how many numbers you add. Here are three rules, each worth checking with small cases:

$$1^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$$

$$1^3 + \dots + n^3 = \left(\frac{n(n+1)}{2}\right)^2$$

$$1^4 + \dots + n^4 = \frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}$$

Check the first with $n = 4$. We get $\frac{4\cdot 5\cdot 9}{6} = 30$, which matches the sum above.

Now check the last one with $n = 4$. The fourth powers are $1 + 16 + 81 + 256 = 354$. The rule gives $\frac{4\cdot 5\cdot 9\cdot 59}{30} = 354$. It works.

The cube rule has a neat surprise. Adding $1 + 2 + 3 + 4$ gives $10$, and $1 + 8 + 27 + 64 = 100 = 10^2$. The sum of the cubes is the square of the plain sum.

## Why Ibn al-Haytham cared

**Ibn al-Haytham** (known in Latin as Alhazen) was a scholar who worked in Cairo around the year 1000. He is best known for his book on optics, but he also wrote on geometry.

Archimedes had found volumes of some curved solids using sums of squares. Ibn al-Haytham wanted the volume of a solid made by spinning a slice of a parabola (a U-shaped curve) around a straight line. The slices of that solid have areas that grow like fourth powers. So he needed a rule for fourth powers.

His plan was to cut the solid into thin discs, add up the discs, and show that the total gets as close as you like to one exact value. This is close in spirit to what we now call an integral (a way to add infinitely many thin slices).

## The stacking trick

Here is the main idea, in plain words. Suppose you already know the sum of the first few powers $p$. Stack the running totals. The first total is $1^p$. The second is $1^p + 2^p$. The third is $1^p + 2^p + 3^p$, and so on.

Add all those running totals. The number $1^p$ appears $n$ times, the number $2^p$ appears $n-1$ times, and so on. Now compare with $(n+1)$ copies of the full sum. The difference is exactly the sum of the next powers. That gives the identity

$$(n+1)\,(1^p + \dots + n^p) = (1^{p+1} + \dots + n^{p+1}) + \text{(sum of the running totals)}.$$

The picture is a stack of coins: each layer is one running total, and the whole pile is the sum.

> **Try it.** Add the first four squares: $1, 4, 9, 16$. The answer is $30$. Now check that $(n+1)\cdot 30 = 150$ equals the sum of the first four cubes ($100$) plus the running totals $1 + 5 + 14 + 30 = 50$.

:::detailed
### The identity, with a proof

Let $S_p(k) = 1^p + 2^p + \dots + k^p$. Then

$$\sum_{k=1}^{n} S_p(k) = \sum_{k=1}^{n}\sum_{i=1}^{k} i^p = \sum_{i=1}^{n} (n - i + 1)\, i^p = (n+1)S_p(n) - S_{p+1}(n).$$

Rearranging gives $(n+1)S_p(n) = S_{p+1}(n) + \sum_{k=1}^{n} S_p(k)$. This is the form usually attributed to Ibn al-Haytham, though he argued it with line segments and words, not symbols.

**Getting squares from sums.** Take $p = 1$, where $S_1(k) = \frac{k(k+1)}{2}$. Then $\sum_k S_1(k) = \tfrac12 S_2(n) + \tfrac12 S_1(n)$. The identity says

$$(n+1)\frac{n(n+1)}{2} = S_2(n) + \tfrac12 S_2(n) + \tfrac12\cdot\frac{n(n+1)}{2}.$$

So $\tfrac32 S_2(n) = \frac{n(n+1)^2}{2} - \frac{n(n+1)}{4} = \frac{n(n+1)(2n+1)}{4}$, which gives $S_2(n) = \frac{n(n+1)(2n+1)}{6}$.

The same pattern, applied twice more, gives cubes and then fourth powers. That is the step Ibn al-Haytham carried out. Historians report that he did not write a rule for every power. He treated fourth powers and indicated that the method would continue.

**The size of the fourth-power sum.** Expanding the formula shows $S_4(n) = \frac{n^5}{5} + \frac{n^4}{2} + \frac{n^3}{3} - \frac{n}{30}$. So $S_4(n)/n^5 \to \tfrac15$ as $n$ grows. In modern terms this is the integral $\int_0^1 x^4\,dx = \tfrac15$.

**The paraboloid volume (modern check).** Take the region between a parabola $y = h(1 - x^2/a^2)$ and the line $y = 0$, for $-a \le x \le a$. Spin it about the line $y = 0$. Each disc at position $x$ has area $\pi h^2(1 - x^2/a^2)^2$, which contains an $x^4$ term. Adding up gives

$$V = \pi h^2 \int_{-a}^{a}\Bigl(1 - \tfrac{2x^2}{a^2} + \tfrac{x^4}{a^4}\Bigr)dx = \pi h^2\cdot 2a\Bigl(1 - \tfrac23 + \tfrac15\Bigr) = \frac{16}{15}\pi a h^2.$$

Ibn al-Haytham reached this kind of result by exhaustion with finite sums, not by a modern integral. Descriptions of exactly which solid he spun differ a little between sources, so treat the set-up above as an illustration of why fourth powers appear.

**What is not shown here.** We have not proved the closed formulas for $S_3$ and $S_4$ from scratch. We have only checked them on examples and derived $S_2$. A full proof can use induction (the method from al-Karaji, your prerequisite) on $n$.
:::

## Quick check

1. What is $1^2 + 2^2 + 3^2$? ||| $1 + 4 + 9 = 14$. It is not $36$.
2. What is $1^3 + 2^3 + 3^3$? ||| $1 + 8 + 27 = 36$, which equals $(1+2+3)^2$.
3. What is $1^2 + 2^2 + \dots + 6^2$ using the rule? ||| $\frac{6\cdot 7\cdot 13}{6} = 91$.
`,
  problems: [
    {
      id: "ibn-al-haytham-sums-squares-5",
      kind: "numeric",
      level: 1,
      prompt: md`Find $1^2 + 2^2 + 3^2 + 4^2 + 5^2$.`,
      answer: 55,
      hints: ["You can add the five squares one by one.", "Or use $\\frac{n(n+1)(2n+1)}{6}$ with $n = 5$."],
      solution: md`$1 + 4 + 9 + 16 + 25 = 55$. The rule gives $\frac{5\cdot 6\cdot 11}{6} = 55$.`,
    },
    {
      id: "ibn-al-haytham-sums-misconception",
      kind: "choice",
      level: 1,
      prompt: md`What is the value of $1^2 + 2^2 + 3^2$?`,
      options: ["36", "14", "12", "9"],
      correct: 1,
      hints: ["Square each number first, then add."],
      solution: md`$1 + 4 + 9 = 14$. The value $36$ is $(1+2+3)^2$, which is a different thing.`,
    },
    {
      id: "ibn-al-haytham-sums-cubes-4",
      kind: "numeric",
      level: 2,
      prompt: md`Find $1^3 + 2^3 + 3^3 + 4^3$.`,
      answer: 100,
      hints: ["The sum of the first $n$ cubes is the square of $1 + 2 + \\dots + n$."],
      solution: md`$1 + 2 + 3 + 4 = 10$, so the cubes add to $10^2 = 100$. Check: $1 + 8 + 27 + 64 = 100$.`,
    },
    {
      id: "ibn-al-haytham-sums-fourth-5",
      kind: "numeric",
      level: 2,
      prompt: md`Find $1^4 + 2^4 + 3^4 + 4^4 + 5^4$.`,
      answer: 979,
      hints: ["Compute each fourth power: $5^4 = 625$.", "Or use $\\frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}$ with $n = 5$."],
      solution: md`$1 + 16 + 81 + 256 + 625 = 979$. The rule gives $\frac{5\cdot 6\cdot 11\cdot 89}{30} = 979$.`,
    },
    {
      id: "ibn-al-haytham-sums-cube-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write a closed formula in $n$ for $1^3 + 2^3 + \dots + n^3$.`,
      answer: "(n*(n+1)/2)^2",
      variables: ["n"],
      hints: ["Remember how the cubes relate to $1 + 2 + \\dots + n$.", "The sum $1 + 2 + \\dots + n$ equals $\\frac{n(n+1)}{2}$."],
      solution: md`The sum of the first $n$ cubes is the square of the sum of the first $n$ whole numbers: $\left(\frac{n(n+1)}{2}\right)^2$.`,
    },
    {
      id: "ibn-al-haytham-sums-stacking",
      kind: "numeric",
      level: 3,
      prompt: md`Let $S(k) = 1^2 + 2^2 + \dots + k^2$. Use the identity $(n+1)S_p(n) = S_{p+1}(n) + \sum_{k=1}^{n} S_p(k)$ with $p = 2$ and $n = 4$ to find $S(1) + S(2) + S(3) + S(4)$.`,
      answer: 50,
      hints: ["You need $S(4) = 30$ and the sum of the first four cubes, $100$.", "Rearrange: the running totals equal $(n+1)S_2(4)$ minus the cubes."],
      solution: md`$(4+1)\cdot 30 = 150$ and the first four cubes add to $100$. So the running totals add to $150 - 100 = 50$. Check: $1 + 5 + 14 + 30 = 50$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Sum of squares", tex: "\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}" },
      { name: "Sum of cubes", tex: "\\sum_{k=1}^{n} k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2" },
      { name: "Sum of fourth powers", tex: "\\sum_{k=1}^{n} k^4 = \\frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}" },
      { name: "Stacking identity", tex: "(n+1)S_p(n) = S_{p+1}(n) + \\sum_{k=1}^{n} S_p(k)", note: "Here $S_p(k) = 1^p + \\dots + k^p$." },
    ],
    keyIdeas: [
      "A sum of powers adds the same power of many whole numbers.",
      "Stacking running totals links the sum for power p to the sum for power p + 1.",
      "Fourth-power sums let Ibn al-Haytham find a curved solid's volume by adding thin discs.",
    ],
    pitfalls: [
      "The sum of squares is not the square of the sum: $1+4+9 = 14$, not $36$.",
      "The sum of the first $n$ cubes is the square of $1 + \\dots + n$, but that trick does not work for squares or fourth powers.",
    ],
  },
  glossary: [
    { term: "power sum", plain: "A total made by adding the same power of many numbers, such as the first ten squares.", definition: "An expression $1^p + 2^p + \\dots + n^p$ for a fixed power $p$.", etymology: "Power comes from Old French poeir, from Latin potere, 'to be able'." },
    { term: "paraboloid", plain: "A bowl-shaped solid made by spinning a parabola.", definition: "A surface or solid generated by rotating a parabola, or a region bounded by one, about a line.", etymology: "From Greek parabole, 'a throwing alongside', plus the ending -oid, from eidos, 'shape'." },
    { term: "Alhazen", plain: "The Latin form of the name of Ibn al-Haytham, used in medieval Europe.", definition: "The Latinised name of Abu Ali al-Hasan ibn al-Hasan ibn al-Haytham, who lived in Basra and Cairo, c. 965 to c. 1040.", etymology: "From Arabic al-Hasan, through medieval Latin." },
  ],
});
