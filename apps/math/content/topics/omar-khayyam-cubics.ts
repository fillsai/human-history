import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "omar-khayyam-cubics",
  title: "Omar Khayyam and Geometric Cubics",
  strand: "algebra",
  era: "transmission",
  year: 1070,
  yearNote: "Treatise on Demonstration of Problems of Algebra, c. 1070 CE.",
  origin: "Omar Khayyam",
  prerequisites: ["conic-sections-menaechmus", "al-khwarizmi-algebra"],
  difficulty: 4,
  summary: "Solving cubics by intersecting conic sections.",
  minutes: 30,
  objectives: [
    "Explain why Khayyam solved cubic equations with curves instead of a formula.",
    "Compute the positive root of a simple cubic by finding where two curves cross.",
    "Use a parabola and a hyperbola to turn a cubic equation into a pair of curves.",
  ],
  lesson: md`
> **In simple words.** A cubic (an equation where the unknown is multiplied by itself three times) had no known formula in Khayyam's time. He solved such equations with drawings. He drew two curves cut from a cone and read the answer from the place where they cross.

## The problem: cubes and volumes

Suppose a cube has volume $8$. What is its edge $x$? We need $x \cdot x \cdot x = 8$, so $x = 2$.

An equation like $x^3 = 8$ is easy. But many problems about solids lead to harder ones, such as $x^3 + 4x = 16$. A **cubic equation** has $x^3$ as its highest power of the unknown. Medieval mathematicians had good rules for squares, but none for cubes.

Omar Khayyam (1048 to 1131) was a Persian mathematician, astronomer and poet. In an algebra treatise written around 1070, he set out to solve cubics completely.

## A road map for equations

His idea was simple. Think of an equation as a meeting of two roads on a map. Each road is a curve. The place where they meet gives the answer.

The curves he used were **conic sections**. These are the curves you get by slicing a cone: circles, parabolas (U-shaped curves), hyperbolas (two-armed curves) and ellipses (stretched circles). Greek mathematicians such as Menaechmus had already used them to double a cube.

Here is the Greek example in modern symbols. To solve $x^3 = 2$, draw the parabola $y = x^2$ and the hyperbola $xy = 2$. At a crossing point, $y = x^2$ and $y = 2/x$. So $x^2 = 2/x$, which gives $x^3 = 2$.

The crossing point has $x \approx 1.26$. That is the edge of a cube with twice the volume of a unit cube.

## A worked example

Let us solve $x^3 + 4x = 16$ the Khayyam way. We want two curves whose crossing point has this $x$.

Use the parabola $y = \frac{x^2}{2}$. Then $x^3 = 2xy$. Put this into the equation:

$$2xy + 4x = 16, \quad\text{so}\quad x(y + 2) = 8.$$

This is a hyperbola. So the crossing points of the parabola $y = \frac{x^2}{2}$ and the hyperbola $x(y+2) = 8$ solve our cubic.

Try the point $(2, 2)$. On the parabola, $y = \frac{4}{2} = 2$. On the hyperbola, $2\cdot(2+2) = 8$. Both curves pass through it, so $x = 2$. Check: $2^3 + 4\cdot 2 = 8 + 8 = 16$.

For $x > 0$, the left side $x^3 + 4x$ keeps growing as $x$ grows. So it hits $16$ only once. Khayyam, who had no negative numbers, looked only at positive answers.

> **Try it.** Show that $x = 2$ solves $x^3 + 6x = 20$. Compute $8 + 12 = 20$. The same trick with $y = \frac{x^2}{2}$ gives the hyperbola $x(y+3) = 10$.

## What he did and did not do

Khayyam did not find a formula. He located the answer by geometry, as a length in a drawing. A formula only came later, in sixteenth-century Italy.

He also sorted cubics into types. He did this because he wrote all his equations with positive numbers only, so $x^3 + ax = b$ and $x^3 = ax + b$ were different problems for him. For each type he gave a construction with conic sections.

This was a big step. It showed that cubics were not hopeless, and it linked algebra tightly to geometry.

:::detailed
### Details and caveats

**The construction in general.** Take $x^3 + px = q$ with $p, q > 0$. Choose $m > 0$ and set $y = x^2/m$. Then $x^3 = mxy$, so the equation becomes $mxy + px = q$, i.e. $x\left(y + \frac pm\right) = \frac qm$. The positive root $x$ is the $x$-coordinate of the crossing of the parabola $x^2 = my$ and the hyperbola $x\left(y + \tfrac pm\right) = \tfrac qm$. With $m = 2$, $p = 4$, $q = 16$ we get the example above.

**Why the root is unique here.** The function $x^3 + px$ is strictly increasing for $x > 0$, so the equation $x^3 + px = q$ has exactly one positive root. Other cubic types, such as $x^3 + q = px$, can have two positive roots. Khayyam noticed that some types can have more than one solution, and his constructions can show this by finding two crossing points.

**What the geometry assumes.** Intersecting conics is not a ruler-and-compass construction. It is exact in the sense of Greek geometry, since the point exists and can be drawn by a method, but the construction cannot in general be carried out with a straightedge and compass alone. This is related to the classical problem of doubling the cube, which is impossible with those tools.

**Khayyam's own set-up.** He worked with line segments and solids, not with coordinates. His curves were described by properties of cone sections in the style of Apollonius, and he treated $x^3$ as a volume. The coordinate form above is a modern translation. It keeps the same crossing point, but it is not how he wrote it.

**Classification.** The treatise lists the types of equations of degree up to three that can be written with positive coefficients, and gives a construction for each cubic type that cannot be reduced to a quadratic. The exact count of types differs by how one counts, so we do not state a number here.

**Later history.** A general algebraic formula for cubic roots was found by Italian mathematicians in the early sixteenth century (credited to del Ferro and Tartaglia, and published by Cardano in 1545). Khayyam is reported to have remarked that a method with numbers might be found by others. Historians also note that Sharaf al-Din al-Tusi, a century later, studied the numeric side of cubics.

**What is not shown here.** We have not proved that the two curves always cross for every type. We only worked one example in full.
:::

## Quick check

1. What curves cross to solve $x^3 = 2$? ||| The parabola $y = x^2$ and the hyperbola $xy = 2$. At a crossing, $x^2 = 2/x$, so $x^3 = 2$.
2. Is $x = 2$ a solution of $x^3 + 4x = 16$? ||| Yes: $8 + 8 = 16$.
3. Did Khayyam find a formula for cubic roots? ||| No. He found the answer as a length in a geometric drawing.
`,
  problems: [
    {
      id: "omar-khayyam-cubics-double-cube",
      kind: "numeric",
      level: 1,
      prompt: md`The parabola $y = x^2$ and the hyperbola $xy = 2$ cross where $x^3 = 2$. Find $x$ to two decimal places.`,
      answer: 1.26,
      tolerance: 0.01,
      hints: ["Solve $x^3 = 2$ for $x$.", "Try $1.2^3 = 1.728$ and $1.3^3 = 2.197$."],
      solution: md`Replace $y$ by $x^2$ in $xy = 2$ to get $x^3 = 2$. So $x = \sqrt[3]{2} \approx 1.26$.`,
    },
    {
      id: "omar-khayyam-cubics-check-root",
      kind: "numeric",
      level: 1,
      prompt: md`Find the positive solution of $x^3 + 6x = 20$.`,
      answer: 2,
      hints: ["Try small whole numbers.", "For $x > 0$ the left side only grows, so there is one positive answer."],
      solution: md`At $x = 2$ we get $8 + 12 = 20$. The left side is increasing for $x>0$, so $x = 2$ is the only positive solution.`,
    },
    {
      id: "omar-khayyam-cubics-method",
      kind: "choice",
      level: 2,
      prompt: md`How did Omar Khayyam solve cubic equations?`,
      options: ["With a formula using square and cube roots", "With tables of values", "By intersecting two conic sections", "With Newton's method"],
      correct: 2,
      hints: ["Think about the road-map idea in the lesson."],
      solution: md`He found the unknown as a length by intersecting conic sections, such as a parabola and a hyperbola. The root formula came centuries later, and Newton's method came much later still.`,
    },
    {
      id: "omar-khayyam-cubics-y-coordinate",
      kind: "numeric",
      level: 2,
      prompt: md`The parabola $y = x^2$ and the hyperbola $xy = 5$ cross where $x^3 = 5$. Find the $y$-coordinate of the crossing point, to two decimal places.`,
      answer: 2.92,
      tolerance: 0.01,
      hints: ["First find $x = \\sqrt[3]{5} \\approx 1.71$.", "Then $y = x^2$."],
      solution: md`$x = 5^{1/3} \approx 1.70998$, so $y = x^2 = 5^{2/3} \approx 2.924$. Rounded, $y \approx 2.92$.`,
    },
    {
      id: "omar-khayyam-cubics-confusion",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about Khayyam's cubic solutions is correct?`,
      options: ["He found a general formula for the roots", "He located the root as a length in a geometric drawing", "He solved only equations with negative roots", "He did not use any curves"],
      correct: 1,
      hints: ["Recall the line about a formula coming centuries later."],
      solution: md`He drew conic sections and read the root from their crossing. A formula only appeared in sixteenth-century Italy, and he used no negative numbers.`,
    },
    {
      id: "omar-khayyam-cubics-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`The parabola $y = x^2$ and the hyperbola $xy = c$ cross where $x^3 = c$. Write the $y$-coordinate of the crossing in terms of $c$.`,
      answer: "c^(2/3)",
      variables: ["c"],
      hints: ["The $x$-coordinate is $c^{1/3}$.", "Then square it: $y = x^2$."],
      solution: md`At the crossing, $x^3 = c$, so $x = c^{1/3}$. Then $y = x^2 = c^{2/3}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Doubling the cube", tex: "y = x^2,\\quad xy = 2 \\;\\Longrightarrow\\; x^3 = 2" },
      { name: "Cubic to two curves", tex: "x^3 + px = q \\;\\Longleftrightarrow\\; \\begin{cases} x^2 = my \\\\ x\\left(y + \\tfrac pm\\right) = \\tfrac qm \\end{cases}" },
    ],
    keyIdeas: [
      "Khayyam solved cubics by finding where two conic sections cross.",
      "The root is a length in a drawing, not a number from a formula.",
      "He sorted equations into types because he allowed only positive numbers.",
    ],
    pitfalls: [
      "Khayyam did not discover the cubic formula; that came in sixteenth-century Italy.",
      "Intersecting conics is not the same as using only a ruler and compass.",
    ],
  },
  glossary: [
    { term: "Khayyam's construction", plain: "A way to solve a cubic by drawing two conic sections and finding where they cross.", definition: "A geometric method, due to Omar Khayyam, that gives a positive root of a cubic equation as a length from the intersection of conic sections.", origin: "Omar Khayyam, c. 1070 CE." },
    { term: "cubic equation", plain: "An equation where the unknown is multiplied by itself three times.", definition: "An equation $ax^3 + bx^2 + cx + d = 0$ with $a \\ne 0$.", etymology: "Cubic is from Greek kubos, 'a die or cube'." },
    { term: "positive root", plain: "An answer to an equation that is a number greater than zero.", definition: "A solution $x > 0$ of an equation. Khayyam looked only for these, since he did not use negative numbers." },
  ],
});
