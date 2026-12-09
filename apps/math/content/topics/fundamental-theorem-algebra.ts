import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fundamental-theorem-algebra",
  title: "The Fundamental Theorem of Algebra",
  strand: "algebra",
  era: "enlightenment",
  year: 1799,
  yearNote: "Gauss's doctoral thesis, 1799; d'Alembert's earlier attempt (1746) had gaps.",
  origin: "Gauss",
  prerequisites: ["complex-numbers"],
  difficulty: 4,
  summary: "Every polynomial has a complex root.",
  minutes: 30,
  objectives: [
    "Explain what the theorem says and what it does not say.",
    "Compute the roots of a quadratic with complex roots and check them.",
    "Use conjugate pairs and counting with repeats to reason about roots of real polynomials.",
  ],
  lesson: md`
> **In simple words.** Take any equation made of powers of $x$, such as $x^5 - 3x + 1 = 0$. It always has a solution if you allow complex numbers. An equation of degree $n$ has exactly $n$ solutions when repeats are counted. So you never need a new kind of number beyond these.

## The question

Early on, people met equations with no solution among the numbers they knew. The equation $x + 5 = 2$ needed negative numbers. The equation $2x = 1$ needed fractions. The equation $x^2 = 2$ needed numbers that are irrational, meaning they are not fractions. The equation $x^2 = -1$ needed something stranger.

That last one led to the number $i$, defined by $i^2 = -1$. A **complex number** is a number of the form $a + bi$ where $a$ and $b$ are ordinary real numbers. These numbers fill a flat plane, not just a line.

A natural worry follows. Will harder equations force us to invent new kinds of numbers again and again? The Fundamental Theorem of Algebra says no. A theorem (a statement that has been proved) can settle such a worry for good.

## What the theorem says

A **polynomial** is a sum of powers of $x$ with number multipliers, such as $3x^4 - 2x + 7$. Its **degree** is the highest power of $x$ that appears, so that one has degree 4. A **root** of a polynomial is a number that makes it equal to zero.

**Fundamental Theorem of Algebra.** Every polynomial of degree 1 or more, with complex numbers as multipliers, has at least one complex root.

This has a stronger form. A polynomial of degree $n$ can be split into $n$ simple factors:

$$a_n x^n + \cdots + a_0 = a_n (x - r_1)(x - r_2)\cdots(x - r_n).$$

So it has exactly $n$ roots when repeats are counted. A root that appears twice is counted twice.

## Worked example: a quadratic

A quadratic (a polynomial of degree 2) such as $z^2 + 2z + 5 = 0$ has no real root, because its graph never touches the horizontal axis. Use the quadratic formula:

$$z = \frac{-2 \pm \sqrt{4 - 20}}{2} = \frac{-2 \pm \sqrt{-16}}{2} = \frac{-2 \pm 4i}{2} = -1 \pm 2i.$$

Check the root $-1 + 2i$. Its square is $(-1 + 2i)^2 = 1 - 4i + 4i^2 = 1 - 4i - 4 = -3 - 4i$. Then

$$(-3 - 4i) + 2(-1 + 2i) + 5 = -3 - 4i - 2 + 4i + 5 = 0.$$

It works. Notice that the two roots $-1 + 2i$ and $-1 - 2i$ are mirror images of each other across the real axis.

## Worked example: counting repeats

Look at $(x - 2)^2 (x + 1)$. Multiplying out gives a polynomial of degree 3. Its roots are 2, 2 and $-1$. The root 2 counts twice, so we get 3 roots in all, as the theorem promises.

Now look at $x^3 - 1$. Since $x^3 - 1 = (x - 1)(x^2 + x + 1)$, one root is 1. The quadratic part has roots $\dfrac{-1 \pm i\sqrt3}{2}$. So $x^3 - 1$ has three roots, one real and two complex.

## Mirror pairs for real polynomials

Suppose all the multipliers in a polynomial are real numbers. If $a + bi$ is a root, then its mirror image $a - bi$ is also a root. Roots come in mirror pairs.

This has a neat consequence. A polynomial of odd degree, like 3 or 5, has an odd number of roots. Mirror pairs use up roots two at a time. So at least one root must be real. The graph of such a polynomial must cross the horizontal axis.

> **Try it.** A polynomial with real multipliers has degree 5 and the root $2 + 3i$. Which other number must also be a root? It is $2 - 3i$. That leaves 3 more roots to find.

## What the theorem does not say

The theorem says roots exist. It does not give a formula for them. For degree 2, 3 and 4 there are formulas using plus, minus, times, divide and roots. For degree 5 and up, there is no such formula in general. That is a different and later result.

It also does not say the roots are real. A polynomial like $x^2 + 1$ has no real roots at all.

## A little history

Mathematicians such as d'Alembert (1746) tried to prove the theorem, but their arguments had gaps. Gauss gave a proof in his doctoral thesis in 1799. By modern standards that proof also leaves a gap in its geometry, and Gauss gave several more proofs later in his life. Other mathematicians, such as Argand, gave proofs in the early 1800s. Historians credit different people with the first fully complete proof, so be careful with any simple claim.

:::detailed
### Precise statement

Let $p(z) = a_n z^n + \dots + a_0$ with $a_i \in \mathbb{C}$, $a_n \ne 0$ and $n \ge 1$. Then there is $z_0 \in \mathbb{C}$ with $p(z_0) = 0$. By repeated division (the factor theorem: $p(r) = 0$ if and only if $(z - r)$ divides $p$), $p$ factors completely as $a_n \prod_{k=1}^{n}(z - r_k)$. Equivalently, $\mathbb{C}$ is algebraically closed.

### Why the name is odd

The name dates from the time when algebra meant solving equations. Every known proof uses some property of the real numbers, such as the intermediate value theorem, so some analysis (ideas about continuity or limits) always enters. The statement is false over the rational numbers, where $x^2 - 2$ has no root, so extra properties of the reals are genuinely needed.

### A proof idea (d'Alembert–Argand style)

This is a sketch, not a full proof.

1. As $|z| \to \infty$, $|p(z)| \to \infty$ because the highest term dominates. So $|p|$ attains a minimum value at some point $z_0$ (this uses compactness, a closed bounded region has a minimum for a continuous function).
2. Suppose $p(z_0) \ne 0$. Shift so that $z_0 = 0$ and divide so that $p(0) = 1$. Then $p(z) = 1 + c z^k + \cdots$ with $c \ne 0$, where $k \ge 1$ is the first nonzero power after the constant.
3. Choose a direction $u$ with $c u^k = -1$ (possible since every complex number has a $k$-th root). For small real $t > 0$, $p(tu) = 1 - t^k + (\text{terms of higher order})$. This has absolute value less than 1, contradicting that $|p|$ was minimal at 0.

So $p(z_0) = 0$. The two ingredients that need care are the existence of the minimum and the existence of $k$-th roots of complex numbers. Each is true but is only cited here.

### Another proof

Liouville's theorem from complex analysis gives a short proof: if $p$ had no root, then $1/p$ would be bounded and never zero on the whole plane, so constant by Liouville's theorem, which is absurd for $n \ge 1$.

### History caveats

D'Alembert's 1746 attempt used an argument about series that assumed facts that were not proved. Gauss's 1799 proof is a geometric argument about curves; modern readers note that it assumes facts about the crossing of curves that would need topology to justify. Gauss's later proofs (1816 and 1849) are generally regarded as more complete. Argand's 1806 minimum-modulus argument is the ancestor of the sketch above. Exactly which proof deserves the label "first complete" is a matter on which historians differ.

### What is not covered

The Abel–Ruffini result that quintics cannot be solved by radicals in general, and Galois theory, are not proved here.
:::

## Quick check

1. How many roots, counted with repeats, does $x^7 - 3x + 1$ have? ||| Seven, since the degree is 7.
2. A polynomial with real multipliers has the root $1 - 4i$. Name another root. ||| $1 + 4i$, the mirror image.
3. Does the theorem give a formula for the roots of $x^5 - 3x + 1 = 0$? ||| No. It only says the roots exist. For degree 5 there is no general formula using roots.
`,
  problems: [
    {
      id: "fundamental-theorem-algebra-count",
      kind: "numeric",
      level: 1,
      prompt: md`How many complex roots, counted with repeats, does $x^7 - 3x + 1$ have?`,
      answer: 7,
      hints: ["Use the degree."],
      solution: md`The degree is 7, so there are exactly 7 roots counted with repeats.`,
    },
    {
      id: "fundamental-theorem-algebra-conjugate",
      kind: "choice",
      level: 2,
      prompt: md`A degree-5 polynomial with real multipliers has the root $2 + 3i$. Which number must also be a root?`,
      options: ["$-2 + 3i$", "$2 - 3i$", "$3 + 2i$", "$-2 - 3i$"],
      correct: 1,
      hints: ["Roots of real polynomials come in mirror pairs across the real axis."],
      solution: md`For real multipliers, non-real roots come in conjugate pairs. The mirror image of $2 + 3i$ across the real axis is $2 - 3i$.`,
    },
    {
      id: "fundamental-theorem-algebra-real-part",
      kind: "numeric",
      level: 2,
      prompt: md`The roots of $z^2 - 6z + 13 = 0$ are $a \pm bi$. Find $a$.`,
      answer: 3,
      hints: ["Use the quadratic formula.", "The discriminant is $36 - 52 = -16$."],
      solution: md`$z = \dfrac{6 \pm \sqrt{-16}}{2} = \dfrac{6 \pm 4i}{2} = 3 \pm 2i$. So $a = 3$ (and $b = 2$).`,
    },
    {
      id: "fundamental-theorem-algebra-real-factor",
      kind: "symbolic",
      level: 2,
      prompt: md`A real polynomial has the roots $1 + i$ and $1 - i$. Write the quadratic $(x - (1+i))(x - (1-i))$ in expanded form with real multipliers.`,
      answer: "x^2-2*x+2",
      variables: ["x"],
      hints: ["Multiply out $(x - 1 - i)(x - 1 + i)$ as $(x-1)^2 - i^2$."],
      solution: md`$(x-1-i)(x-1+i) = (x-1)^2 - i^2 = x^2 - 2x + 1 + 1 = x^2 - 2x + 2$.`,
    },
    {
      id: "fundamental-theorem-algebra-sumsq",
      kind: "numeric",
      level: 3,
      prompt: md`The polynomial $x^3 - 6x^2 + 11x - 6$ has three roots. Find the sum of their squares.`,
      answer: 14,
      hints: ["Try $x = 1$ and divide out the factor.", "Find all three roots, then square and add."],
      solution: md`$p(1) = 1 - 6 + 11 - 6 = 0$, so $(x-1)$ is a factor: $x^3 - 6x^2 + 11x - 6 = (x-1)(x-2)(x-3)$. The roots are 1, 2, 3 and $1 + 4 + 9 = 14$.`,
    },
    {
      id: "fundamental-theorem-algebra-claim",
      kind: "choice",
      level: 3,
      prompt: md`Which statement is correct?`,
      options: [
        "Every polynomial of degree 5 can be solved with a formula using only roots and arithmetic.",
        "Every polynomial of degree 1 or more with real multipliers has a real root.",
        "A polynomial of degree 4 has exactly 4 real roots.",
        "Every polynomial of degree $n \\ge 1$ with complex multipliers has $n$ complex roots when repeats are counted.",
      ],
      correct: 3,
      hints: ["Test $x^2 + 1$.", "Remember what the theorem does and does not promise."],
      solution: md`The first is false because quintics have no general formula. The second fails for $x^2 + 1$. The third fails for $x^4 + 1$, which has no real roots. The last is the Fundamental Theorem of Algebra.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Factorisation over the complex numbers", tex: "p(z) = a_n (z - r_1)(z - r_2)\\cdots(z - r_n)" },
      { name: "Quadratic formula", tex: "z = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
      { name: "Mirror pair", tex: "a + bi \\text{ root} \\;\\Rightarrow\\; a - bi \\text{ root (real multipliers)}" },
    ],
    keyIdeas: [
      "Every polynomial of degree n ≥ 1 has n complex roots, counted with repeats.",
      "The theorem proves existence of roots, not a method for finding them.",
      "Real polynomials have non-real roots in mirror pairs, so odd degree forces a real root.",
      "Complex numbers are enough: solving polynomials never forces a bigger number system.",
    ],
    pitfalls: [
      "Believing the roots are always real: x² + 1 has none.",
      "Forgetting to count repeated roots: (x − 2)² has the root 2 twice.",
      "Reading the theorem as giving a formula; there is none in general for degree 5 or more.",
    ],
  },
  glossary: [
    { term: "Fundamental Theorem of Algebra", plain: "Every polynomial of degree one or more has as many complex roots as its degree, counting repeats.", definition: "Every non-constant polynomial with complex coefficients has a root in the complex numbers; equivalently it splits into linear factors.", origin: "d'Alembert (1746) attempted a proof with gaps; Gauss gave a proof in his 1799 doctoral thesis and further proofs later." },
    { term: "root of a polynomial", plain: "A number you can put in place of x to make the polynomial equal zero.", definition: "A value $r$ with $p(r) = 0$.", etymology: "The Latin word radix, 'root', is traditionally said to translate the Arabic jadhr, 'root'." },
    { term: "multiplicity", plain: "How many times the same root is counted in the full list of roots.", definition: "The number of times a factor $(x - r)$ appears in the factorisation of the polynomial.", etymology: "Latin multiplex, 'many-fold'." },
    { term: "conjugate pair of roots", plain: "Two roots of the form a + bi and a − bi, mirror images across the real axis.", definition: "For a polynomial with real coefficients, non-real roots occur in pairs $a \\pm bi$.", etymology: "Latin conjugare, 'to yoke together'." },
  ],
});
