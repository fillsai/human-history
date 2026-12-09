import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "hilbert-spaces",
  title: "Hilbert Spaces",
  strand: "analysis",
  era: "rigor",
  year: 1907,
  yearNote: "Hilbert's integral-equation work 1904-10 and the Riesz-Fischer theorem, 1907; the term is von Neumann's (1929).",
  origin: "Hilbert, Riesz",
  prerequisites: ["inner-product-spaces", "metric-spaces"],
  difficulty: 5,
  summary: "Infinite-dimensional geometry.",
  minutes: 35,
  objectives: [
    "Explain what a Hilbert space is and why it has no holes.",
    "Compute lengths, inner products and angles for infinite lists in the space of square-summable lists.",
    "Use orthogonality and the Pythagorean rule to find the length of a sum.",
  ],
  lesson: md`
> **In simple words.** A Hilbert space is a place where infinitely long lists of numbers, or whole functions, behave like points with lengths and angles. It also has no holes, so points that keep getting closer always land on a point inside. This lets the geometry of ordinary space work in endless dimensions.

## Geometry with endless directions

In the flat plane, a point is a list of two numbers, like $(3, 4)$. In ordinary space it is a list of three. What if the list never ends?

Take $x = (x_1, x_2, x_3, \ldots)$ with infinitely many entries. We still want a **length** and an **angle**. Both come from one tool, the **inner product** (also called the dot product): multiply matching entries and add them up.

$$\langle x, y\rangle = x_1y_1 + x_2y_2 + x_3y_3 + \cdots$$

The length of $x$ is $\|x\| = \sqrt{\langle x, x\rangle}$. The angle $\theta$ between two lists follows from $\langle x, y\rangle = \|x\|\,\|y\|\cos\theta$. These are exactly the formulas you know from two and three dimensions.

## A catch: the sum must be finite

An infinite sum can run off to infinity. The list $(1,1,1,\ldots)$ has $\langle x,x\rangle = 1+1+1+\cdots$, which never ends, so it has no length.

So we keep only lists whose squares add up to a finite number. This collection is called $\ell^2$ (say "little ell two"). It is the first and most important Hilbert space.

- $(1, \tfrac12, \tfrac13, \tfrac14, \ldots)$ is in $\ell^2$. Its squares are $1 + \tfrac14 + \tfrac19 + \cdots$, and Euler showed this adds up to $\tfrac{\pi^2}{6} \approx 1.645$. Its length is $\tfrac{\pi}{\sqrt6} \approx 1.283$.
- $(1, \tfrac1{\sqrt2}, \tfrac1{\sqrt3}, \ldots)$ is not in $\ell^2$. Its squares are $1 + \tfrac12 + \tfrac13 + \cdots$, and that sum grows without bound.

## A worked example with real numbers

Let $x = (1, \tfrac12, \tfrac14, \tfrac18, \ldots)$ and $y = (1, -\tfrac12, \tfrac14, -\tfrac18, \ldots)$. Each entry of $x$ is $2^{-k}$ for $k = 0, 1, 2, \ldots$

**Length of $x$.** The squares are $1, \tfrac14, \tfrac1{16}, \ldots$ This is a geometric series (each term is the one before times $\tfrac14$), so $\langle x,x\rangle = \dfrac{1}{1-\frac14} = \tfrac43$. Hence $\|x\| = \sqrt{4/3} \approx 1.155$. The list $y$ has the same squares, so $\|y\|^2 = \tfrac43$ too.

**Inner product.** Multiply matching entries: $1,\ -\tfrac14,\ \tfrac1{16},\ -\tfrac1{64},\ \ldots$ These form a geometric series with ratio $-\tfrac14$, so $\langle x,y\rangle = \dfrac{1}{1+\frac14} = \tfrac45$.

**Angle.** $\cos\theta = \dfrac{4/5}{\sqrt{4/3}\sqrt{4/3}} = \dfrac{4/5}{4/3} = \tfrac35$. So $\theta \approx 53.1^\circ$. Two infinite lists have an ordinary angle, just as two arrows in the plane do.

> **Try it.** Let $e_1 = (1,0,0,\ldots)$ and $e_2 = (0,1,0,\ldots)$. Check that $\langle e_1, e_2\rangle = 0$, so they are at right angles. Then check that $\|e_1 + e_2\|^2 = 2 = \|e_1\|^2 + \|e_2\|^2$. This is Pythagoras in infinite dimensions.

## Right angles and the Pythagorean rule

Two lists are **orthogonal** (at right angles) when $\langle x, y\rangle = 0$. For orthogonal $x$ and $y$,

$$\|x + y\|^2 = \|x\|^2 + \|y\|^2.$$

If $\|x\| = 3$ and $\|y\| = 4$, then $\|x+y\| = 5$. The list $e_1, e_2, e_3, \ldots$ gives infinitely many perpendicular directions, one for each position in the list. Every list in $\ell^2$ is built from them: $x = x_1e_1 + x_2e_2 + \cdots$

## No holes: completeness

The second ingredient is **completeness**. Think of the rational numbers. The sequence $3,\ 3.1,\ 3.14,\ 3.141,\ \ldots$ gets closer and closer together, yet its target $\pi$ is not a fraction. The rationals have a hole there.

A space is complete when this never happens. Any sequence of points that keeps bunching together has a limit (a point it approaches) that is inside the space. The real numbers are complete, and so is $\ell^2$.

A **Hilbert space** is a space with an inner product (so lengths and angles exist) that is also complete (so there are no holes). Completeness is what lets us solve equations by taking limits of better and better approximations.

## A little history

From about 1904 to 1910, David Hilbert studied equations with an integral (an area under a curve) in which the unknown is a function. He turned them into problems about infinite lists of numbers. In 1907 Frigyes Riesz and Ernst Fischer, working separately, showed that square-summable lists and square-integrable functions are two views of the same space. Historians also credit others, such as Erhard Schmidt, with building the geometric language around 1907-08. The name "Hilbert space" is von Neumann's, from about 1929, when he gave the abstract definition used today.

:::detailed
### A closer look

**Precise definition.** A Hilbert space is a vector space $H$ over $\mathbb R$ or $\mathbb C$ with an inner product $\langle\cdot,\cdot\rangle$ such that the induced metric $d(x,y) = \|x-y\|$ is complete: every Cauchy sequence converges in $H$. Here $\ell^2$ is the set of sequences with $\sum |x_k|^2 < \infty$.

**Cauchy-Schwarz.** $|\langle x,y\rangle| \le \|x\|\,\|y\|$. This is why the angle formula makes sense, because the cosine lies in $[-1,1]$. It also shows the sum defining $\langle x,y\rangle$ converges for any two lists in $\ell^2$.

**Orthonormal bases and Parseval.** If $(e_k)$ is a countable orthonormal basis (unit-length, mutually orthogonal, and spanning a dense subspace), every $x$ satisfies $x = \sum \langle x, e_k\rangle e_k$ and
$$\|x\|^2 = \sum_k |\langle x, e_k\rangle|^2.$$
For example, if a vector has coefficients $2, 3, 6$ and zero afterward, its squared length is $4 + 9 + 36 = 49$, so its length is $7$.

**Function spaces and Riesz-Fischer.** $L^2[a,b]$ is the space of (equivalence classes of) functions with $\int_a^b |f|^2 < \infty$, using the Lebesgue integral. Completeness of $L^2$ is the Riesz-Fischer theorem. Together with the Fourier coefficients map, it gives a bijective isometry from $L^2[0,2\pi]$ onto $\ell^2$ (indexed by the integers), when the Fourier coefficients are scaled suitably. Riesz and Fischer published their results independently in 1907; the division of credit between them is usually described loosely, so it is not spelled out here.

**What is not claimed here.** Not every complete normed space is a Hilbert space; the norm must come from an inner product (the parallelogram law characterises this). All separable infinite-dimensional Hilbert spaces are isometrically isomorphic to $\ell^2$, but this is not proved above.

**Dates and attribution.** Hilbert's work used sequences with $\sum x_k^2 < \infty$ but not the abstract axioms. The axiomatic definition is usually credited to von Neumann (late 1920s), motivated by quantum mechanics. Exact priority among Hilbert, Schmidt, Riesz, Fischer and Fréchet is discussed by historians, so treat single-name credit with care.
:::

## Quick check

1. Is $(1,1,1,\ldots)$ in $\ell^2$? ||| No. Its squares add $1+1+1+\cdots$, which grows without bound, so it has no finite length.
2. If $x$ and $y$ are orthogonal with $\|x\|=6$ and $\|y\|=8$, what is $\|x+y\|$? ||| $\sqrt{36+64} = 10$.
3. What two properties make a space a Hilbert space? ||| It has an inner product (lengths and angles), and it is complete (every sequence that bunches together has a limit inside the space).
`,
  problems: [
    {
      id: "hilbert-spaces-norm-sq",
      kind: "numeric",
      level: 1,
      prompt: md`Let $x = (1, \tfrac13, \tfrac19, \tfrac1{27}, \ldots)$, with entries $3^{-k}$. Find $\|x\|^2 = \langle x,x\rangle$. Give a decimal.`,
      answer: 1.125,
      tolerance: 0.01,
      hints: ["Square each entry to get $1, \\tfrac19, \\tfrac1{81}, \\ldots$.", "This is a geometric series with first term 1 and ratio $\\tfrac19$. Its sum is $\\tfrac{1}{1-r}$."],
      solution: md`The squares are $9^{-k}$, a geometric series with ratio $\tfrac19$. So $\|x\|^2 = \dfrac{1}{1-\frac19} = \dfrac98 = 1.125$.`,
    },
    {
      id: "hilbert-spaces-pythagoras",
      kind: "numeric",
      level: 1,
      prompt: md`Vectors $u$ and $v$ in a Hilbert space are orthogonal, with $\|u\| = 3$ and $\|v\| = 4$. Find $\|u+v\|$.`,
      answer: 5,
      hints: ["Orthogonal vectors obey the Pythagorean rule."],
      solution: md`$\|u+v\|^2 = \|u\|^2 + \|v\|^2 = 9 + 16 = 25$, so $\|u+v\| = 5$.`,
    },
    {
      id: "hilbert-spaces-which-list",
      kind: "choice",
      level: 2,
      prompt: md`Which of these infinite lists belongs to $\ell^2$ (the sum of squares of the entries is finite)?`,
      options: [
        "$(1, 1, 1, 1, \\ldots)$",
        "$(1, \\tfrac1{\\sqrt2}, \\tfrac1{\\sqrt3}, \\tfrac1{\\sqrt4}, \\ldots)$",
        "$(1, \\tfrac12, \\tfrac13, \\tfrac14, \\ldots)$",
        "$(1, -1, 1, -1, \\ldots)$",
      ],
      correct: 2,
      hints: ["Square each entry and ask whether the resulting series adds to a finite number.", "The series $1 + \\tfrac12 + \\tfrac13 + \\cdots$ does not have a finite sum."],
      solution: md`The squares of the entries of the third list are $1, \tfrac14, \tfrac19, \ldots$, which sum to $\tfrac{\pi^2}{6}$. The first and fourth lists have squares all equal to 1. The second list has squares $1, \tfrac12, \tfrac13, \ldots$, whose sum diverges.`,
    },
    {
      id: "hilbert-spaces-cosine",
      kind: "numeric",
      level: 3,
      prompt: md`Let $x = (1, \tfrac12, \tfrac14, \tfrac18, \ldots)$ and $z = (1, 0, 0, 0, \ldots)$. Find $\cos\theta$, where $\theta$ is the angle between them. Round to 2 decimals.`,
      answer: 0.866,
      tolerance: 0.01,
      hints: ["Compute $\\langle x,z\\rangle$, $\\|x\\|$ and $\\|z\\|$.", "$\\|x\\|^2 = \\tfrac43$ by the geometric series with ratio $\\tfrac14$."],
      solution: md`$\langle x,z\rangle = 1$, $\|z\| = 1$, and $\|x\| = \sqrt{4/3}$. So $\cos\theta = \dfrac{1}{\sqrt{4/3}} = \dfrac{\sqrt3}{2} \approx 0.866$, which is an angle of $30^\circ$.`,
    },
    {
      id: "hilbert-spaces-complete",
      kind: "choice",
      level: 2,
      prompt: md`What does it mean for a Hilbert space to be complete?`,
      options: [
        "Every sequence of points that keeps bunching together has a limit that lies inside the space.",
        "The space has exactly one dimension for every real number.",
        "Every pair of vectors in it is orthogonal.",
        "Every vector in it has length exactly 1.",
      ],
      correct: 0,
      hints: ["Think of the rational numbers, which have a hole where $\\pi$ should be."],
      solution: md`Completeness means there are no holes: sequences that get closer and closer together (Cauchy sequences) always converge to a point of the space.`,
    },
    {
      id: "hilbert-spaces-pyth-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Orthogonal vectors $u$ and $v$ have $\|u\| = a$ and $\|v\| = b$. Write $\|u+v\|$ in terms of $a$ and $b$.`,
      answer: "sqrt(a^2+b^2)",
      variables: ["a", "b"],
      hints: ["Use $\\|u+v\\|^2 = \\|u\\|^2 + \\|v\\|^2$ for orthogonal vectors.", "Take the square root at the end."],
      solution: md`$\|u+v\|^2 = a^2 + b^2$, so $\|u+v\| = \sqrt{a^2+b^2}$.`,
    },
    {
      id: "hilbert-spaces-parseval",
      kind: "numeric",
      level: 3,
      prompt: md`In a Hilbert space with orthonormal basis $e_1, e_2, e_3, \ldots$, a vector $v$ has coefficients $\langle v, e_1\rangle = 2$, $\langle v, e_2\rangle = 3$, $\langle v, e_3\rangle = 6$, and all other coefficients zero. Find $\|v\|$.`,
      answer: 7,
      hints: ["Use Parseval's identity: $\\|v\\|^2$ is the sum of squares of the coefficients."],
      solution: md`$\|v\|^2 = 2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49$, so $\|v\| = 7$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Inner product in ℓ²", tex: "\\langle x,y\\rangle = \\sum_{k=1}^{\\infty} x_k y_k" },
      { name: "Norm and angle", tex: "\\|x\\| = \\sqrt{\\langle x,x\\rangle},\\quad \\cos\\theta = \\frac{\\langle x,y\\rangle}{\\|x\\|\\,\\|y\\|}" },
      { name: "Pythagoras (orthogonal x, y)", tex: "\\|x+y\\|^2 = \\|x\\|^2 + \\|y\\|^2" },
      { name: "Parseval", tex: "\\|x\\|^2 = \\sum_k |\\langle x,e_k\\rangle|^2", note: "For an orthonormal basis (e_k)." },
    ],
    keyIdeas: [
      "A Hilbert space is a complete inner product space: lengths and angles exist, and there are no holes.",
      "The model example is ℓ², the lists whose squares add to a finite number.",
      "Orthogonality and the Pythagorean rule survive in infinitely many dimensions.",
    ],
    pitfalls: [
      "Not every infinite list has a length: (1, 1, 1, ...) and (1, 1/√2, 1/√3, ...) are not in ℓ².",
      "Entries going to zero is not enough; the squares must have a finite sum.",
    ],
  },
  glossary: [
    { term: "Hilbert space", plain: "A space of infinite lists or functions with lengths, angles and no holes.", definition: "A complete inner product space.", etymology: "Named for the mathematician David Hilbert.", origin: "The abstract definition and the name are von Neumann's, around 1929." },
    { term: "orthogonal", plain: "At right angles, meaning the inner product is zero.", definition: "Two vectors are orthogonal if their inner product is 0.", etymology: "Greek orthos, 'straight, right' + gonia, 'angle'." },
    { term: "completeness", plain: "The property that a sequence that bunches together always lands on a point inside the space.", definition: "Every Cauchy sequence converges to a point of the space.", etymology: "Latin completus, 'filled up'." },
  ],
});
