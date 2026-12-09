import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "abel-ruffini",
  title: "Abel–Ruffini: The Quintic",
  strand: "algebra",
  era: "enlightenment",
  year: 1824,
  yearNote: "Ruffini's incomplete proof, 1799; Abel's proof, 1824.",
  origin: "Ruffini, Abel",
  prerequisites: ["lagrange-permutations","fundamental-theorem-algebra"],
  difficulty: 5,
  summary: "No general formula for degree five.",
  minutes: 30,
  objectives: [
    "Explain what a solution by radicals is and why degree five is different from degrees two to four.",
    "Compute with the quadratic formula and Cardano's cubic formula on a concrete equation.",
    "Use root counting to show that a specific quintic has three real roots and no neat formula.",
  ],
  lesson: md`
> **In simple words.** For equations of degree two, three and four there are formulas that use only adding, subtracting, multiplying, dividing and roots. For degree five no such formula exists. Ruffini gave an incomplete proof in 1799 and Abel a full one in 1824. Some single quintics can still be solved.

## Formulas that exist

An equation of degree $n$ has $x^n$ as its highest power of $x$. The **quadratic** (degree two) $ax^2 + bx + c = 0$ has the familiar formula

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

Example: $x^2 - 5x + 6 = 0$. Here $b^2 - 4ac = 25 - 24 = 1$, so $x = \tfrac{5 \pm 1}{2}$, which gives $x = 3$ or $x = 2$.

For the **cubic** (degree three), a formula was published by Cardano in 1545. The credit is shared: historians say Scipione del Ferro found a solution first, and Tartaglia found one too. For a cubic in the form $x^3 + px + q = 0$ one root is

$$x = \sqrt[3]{-\tfrac q2 + \sqrt{D}} + \sqrt[3]{-\tfrac q2 - \sqrt{D}}, \qquad D = \tfrac{q^2}{4} + \tfrac{p^3}{27}.$$

Worked example: $x^3 + 6x - 20 = 0$. Here $p = 6$ and $q = -20$, so $D = 100 + 8 = 108$ and $\sqrt D \approx 10.392$. Then

$$x \approx \sqrt[3]{10 + 10.392} + \sqrt[3]{10 - 10.392} = 2.732 + (-0.732) = 2.$$

Check: $2^3 + 12 - 20 = 0$. It works. Lodovico Ferrari, Cardano's student, then found a formula for the **quartic** (degree four) in the same century.

## Five is different

Every solution so far is built from the coefficients (the numbers in front of the powers of $x$) using $+$, $-$, $\times$, $\div$ and roots such as $\sqrt{\ }$ and $\sqrt[3]{\ }$. Such an answer is called a **solution in radicals**.

For nearly 300 years mathematicians tried to do the same for the **quintic** (degree five), $ax^5 + bx^4 + cx^3 + dx^2 + ex + f = 0$. They failed. The reason is not lack of effort. It is a real barrier.

## The idea behind the barrier

An equation of degree five has five roots. A **permutation** is a way to shuffle them. There are $2$ ways to shuffle two roots, $6$ for three, $24$ for four and $120$ for five (that is $5\times4\times3\times2\times1$).

Around 1770 Joseph-Louis Lagrange studied why the old formulas worked. He found that each one reduces the problem by looking at how shuffling the roots changes certain expressions in them. For degrees two, three and four the reduction always makes the problem smaller. For degree five it does not.

Paolo Ruffini announced in 1799 that no formula exists for degree five. Historians generally say his argument had a gap, though some of his ideas were important. In 1824 Niels Henrik Abel, a young Norwegian, published a complete proof. His paper was printed privately at his own expense and was very short.

## What the result says, and does not say

It does **not** say every quintic is unsolvable. For example, $x^5 = 32$ has the root $x = 2$ and four more roots that come from it. And $(x-1)(x-2)(x-3)(x-4)(x-5) = 0$, once multiplied out, is a quintic with the roots $1, 2, 3, 4, 5$.

It does **not** say roots do not exist. Every quintic has five roots among the complex numbers. It does not even say the roots cannot be found to many decimal places; computers do this easily.

It says: there is no single formula, using only the operations above, that gives the roots of *every* quintic from its coefficients. Some individual quintics, such as $x^5 - 6x + 3 = 0$, have roots that cannot be written with radicals at all.

> **Try it.** For $x^5 - 6x + 3$, check the value at $x = 0$ and at $x = 1$: they are $3$ and $-2$. The graph crosses zero between them, so there is a real root there. In total there are exactly three real roots.

:::detailed
### Precise statements and the modern view

**Theorem (Abel 1824, Ruffini 1799 incomplete).** There is no expression, built from the coefficients of a general polynomial of degree 5 by field operations and extraction of $k$-th roots, that equals a root of every such polynomial.

**Galois's criterion.** Around 1830 to 1832 Évariste Galois gave the exact test: a polynomial equation over the rationals is solvable by radicals if and only if its Galois group is a solvable group. Galois's work was published only in 1846 by Liouville.

**Why degree 5 fails.** The Galois group of a general degree-$n$ equation is the symmetric group $S_n$ of all $n!$ shuffles of the roots. $S_2$, $S_3$ and $S_4$ (orders 2, 6, 24) are solvable. $S_5$ (order 120) is not: its subgroup $A_5$ of even shuffles (order 60) is simple, so it cannot be broken into abelian pieces. Hence the general quintic is not solvable by radicals. This was not Abel's original method but is the standard modern explanation.

**A concrete unsolvable quintic.** Let $f(x) = x^5 - 6x + 3$.

1. It is irreducible over the rationals by Eisenstein's criterion with the prime 3: 3 divides $-6$ and $3$, 3 does not divide the leading coefficient 1, and 9 does not divide 3.
2. $f'(x) = 5x^4 - 6$ vanishes at $x = \pm(6/5)^{1/4} \approx \pm1.0466$. We get $f(-1.0466) \approx 8.02 > 0$ and $f(1.0466) \approx -2.02 < 0$, with $f \to -\infty$ at the left and $+\infty$ at the right. So there are exactly three real roots and two non-real ones.
3. For an irreducible polynomial of prime degree $p$ with exactly two non-real roots, the Galois group is $S_p$. Complex conjugation gives a swap of two roots, and irreducibility gives a $p$-cycle. Together they generate $S_p$.
4. $S_5$ is not solvable, so $x^5 - 6x + 3 = 0$ has no solution in radicals.

**Solving in other ways.** Quintics can be solved with extra tools: elliptic functions (Hermite and Kronecker, 1858), or by numerical methods such as Newton's method.

**Historical hedges.** Ruffini's proof is usually described as having a gap (it assumed without full proof that the radicals involved could be expressed rationally in the roots), but historians still discuss how serious the gap was. Abel's 1824 pamphlet was a very condensed version; a fuller version appeared in Crelle's journal in 1826.
:::

## Quick check

1. How many ways are there to shuffle the five roots of a quintic? ||| $5! = 120$.
2. Does the Abel–Ruffini result say that the quintic $x^5 = 32$ has no solution formula? ||| No. That quintic is solved by $x = \sqrt[5]{32} = 2$. The result is only that no single formula works for all quintics.
3. In $x^3 + px + q = 0$, what is $D$ for $x^3 + 6x - 20 = 0$? ||| $D = \tfrac{q^2}{4} + \tfrac{p^3}{27} = 100 + 8 = 108$.
`,
  problems: [
    {
      id: "abel-ruffini-quadratic",
      kind: "numeric",
      level: 1,
      prompt: md`Use the quadratic formula to find the larger root of $x^2 - 5x + 6 = 0$.`,
      answer: 3,
      hints: ["Here $a=1$, $b=-5$, $c=6$.", "$b^2-4ac=1$."],
      solution: md`$x=\dfrac{5\pm\sqrt{25-24}}{2}=\dfrac{5\pm1}{2}$, so the roots are $3$ and $2$. The larger is $3$.`,
    },
    {
      id: "abel-ruffini-meaning",
      kind: "choice",
      level: 1,
      prompt: md`What does the Abel–Ruffini theorem say?`,
      options: [
        "A quintic equation has no roots.",
        "No quintic can ever be solved.",
        "No single formula in radicals gives the roots of every quintic.",
        "Roots of a quintic cannot be found numerically.",
      ],
      correct: 2,
      hints: ["Think about $x^5=32$.", "The claim is about one formula for all quintics."],
      solution: md`Every quintic has five roots among the complex numbers, some quintics (like $x^5=32$) are solved by radicals, and all can be approximated numerically. The theorem says only that no single radical formula works for all quintics.`,
    },
    {
      id: "abel-ruffini-shuffles",
      kind: "numeric",
      level: 1,
      prompt: md`How many ways are there to shuffle (permute) the four roots of a quartic?`,
      answer: 24,
      hints: ["Multiply $4\\times3\\times2\\times1$."],
      solution: md`$4!=4\cdot3\cdot2\cdot1=24$. For a quintic the number is $5!=120$.`,
    },
    {
      id: "abel-ruffini-cardano-d",
      kind: "symbolic",
      level: 2,
      prompt: md`For the depressed cubic $x^3+px+q=0$, Cardano's formula involves $D=\tfrac{q^2}{4}+\tfrac{p^3}{27}$. Check this by entering $D$ in terms of $p$ and $q$ (any equivalent form is accepted).`,
      answer: "q^2/4+p^3/27",
      variables: ["p", "q"],
      hints: ["The formula is the sum of two terms.", "Squares go with $q$ and cubes with $p$."],
      solution: md`$D=\dfrac{q^2}{4}+\dfrac{p^3}{27}$. For $x^3+6x-20=0$ it gives $100+8=108$.`,
    },
    {
      id: "abel-ruffini-cardano-value",
      kind: "numeric",
      level: 2,
      prompt: md`For $x^3+6x-20=0$, compute $\sqrt[3]{10+\sqrt{108}}+\sqrt[3]{10-\sqrt{108}}$ (to 2 decimals). Note $\sqrt[3]{-a}=-\sqrt[3]{a}$.`,
      answer: 2,
      tolerance: 0.01,
      hints: ["$\\sqrt{108}\\approx10.392$.", "The second cube root is negative."],
      solution: md`$\sqrt[3]{20.392}\approx2.732$ and $\sqrt[3]{-0.392}\approx-0.732$. Their sum is $2.000$. This matches the root $x=2$ since $8+12-20=0$.`,
    },
    {
      id: "abel-ruffini-real-roots",
      kind: "choice",
      level: 3,
      prompt: md`How many real roots does $x^5-6x+3=0$ have? (Note $f(0)=3$, $f(1)=-2$, $f(-1.05)>0$, $f(1.05)<0$, and $f$ goes to $-\infty$ as $x\to-\infty$ and to $+\infty$ as $x\to+\infty$.)`,
      options: ["1", "3", "5", "0"],
      correct: 1,
      hints: ["Count sign changes along the graph.", "Use $f'(x)=5x^4-6$: only two turning points."],
      solution: md`$f'(x)=5x^4-6$ has exactly two zeros, so the graph has one local maximum (positive) and one local minimum (negative). With $f\to-\infty$ on the left and $+\infty$ on the right, the graph crosses zero once to the left of the maximum, once between the two turning points, and once to the right of the minimum. That is exactly 3 real roots.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Quadratic formula", tex: "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}" },
      { name: "Cardano (depressed cubic)", tex: "x=\\sqrt[3]{-\\tfrac q2+\\sqrt D}+\\sqrt[3]{-\\tfrac q2-\\sqrt D},\\quad D=\\tfrac{q^2}{4}+\\tfrac{p^3}{27}" },
      { name: "Shuffles of n roots", tex: "n!=n(n-1)\\cdots2\\cdot1" },
    ],
    keyIdeas: [
      "Degrees two, three and four have formulas in radicals; degree five does not.",
      "The theorem is about one formula for all quintics, not about every single quintic.",
      "Ruffini (1799) gave an incomplete proof; Abel (1824) gave a complete one.",
      "Modern view: the group of root shuffles of the general quintic, $S_5$, is not solvable.",
    ],
    pitfalls: [
      "It does not say quintic roots do not exist or cannot be computed numerically.",
      "Some quintics, like $x^5=32$, are easily solved with radicals.",
      "Cardano's formula can need complex numbers even when all three roots are real.",
    ],
  },
  glossary: [
    { term: "quintic", plain: "An equation whose highest power of the unknown is the fifth power.", definition: "A polynomial equation of degree 5, a_5 x^5 + ... + a_0 = 0 with a_5 not zero.", etymology: "Latin quintus, 'fifth'." },
    { term: "solution in radicals", plain: "An answer built from the coefficients using only plus, minus, times, divide and roots.", definition: "A formula for the roots of a polynomial that uses field operations and k-th roots of the coefficients (and of earlier results).", etymology: "A 'radical' is a root sign, from Latin radix, 'root'." },
    { term: "Cardano's formula", plain: "The formula that gives a root of a cubic using square roots and cube roots.", definition: "For x^3 + px + q = 0, a root is the sum of the cube roots of -q/2 plus or minus the square root of D, with D = q^2/4 + p^3/27.", origin: "Published by Gerolamo Cardano in Ars Magna (1545); historians credit del Ferro and Tartaglia with earlier solutions." },
  ],
});
