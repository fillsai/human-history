import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "archimedes-sphere-parabola",
  title: "Archimedes: Sphere, Cylinder and Parabola",
  strand: "analysis",
  era: "greece",
  year: -250,
  yearNote: "Archimedes died in 212 BCE; his works are undated, so c. 250 BCE is an approximation.",
  origin: "Archimedes of Syracuse",
  prerequisites: ["archimedes-pi", "method-of-exhaustion", "geometric-series"],
  difficulty: 4,
  summary: "Exact areas and volumes by exhaustion and a mechanical method.",
  minutes: 30,
  objectives: [
    "Explain Archimedes' results on the sphere, the cylinder and the parabola slice.",
    "Compute volumes and areas using the ratios 2 to 3 and 4 to 3.",
    "Use the lever idea behind his Method and say why he did not count it as a proof.",
  ],
  lesson: md`
> **In simple words.** Archimedes found exact answers for round shapes. A sphere has exactly two thirds of the volume of the tightest cylinder around it. A slice of a parabola (the curve a thrown ball follows) has four thirds of the area of the biggest triangle that fits in it.

## A sphere in a can

Picture a ball that just fits inside a can. The ball touches the top, the bottom and the sides. If the ball has radius $r$, the can has radius $r$ and height $2r$.

The volume of a can is the area of its round base times its height:

$$V_{\text{can}} = \pi r^2 \cdot 2r = 2\pi r^3.$$

Archimedes showed that the ball has exactly two thirds of that:

$$V_{\text{ball}} = \tfrac23 \cdot 2\pi r^3 = \tfrac43 \pi r^3.$$

Example with $r = 3$: the can holds $2\pi \cdot 27 = 54\pi$, and the ball holds $\tfrac23 \cdot 54\pi = 36\pi \approx 113.1$.

The skin also obeys a clean rule. The surface of the ball is $4\pi r^2$. That equals the area of the side wall of the can alone, which is $2\pi r \cdot 2r = 4\pi r^2$. If you count the can's top and bottom as well, the can's whole surface is $6\pi r^2$, and the ball's skin is again two thirds of it.

## Cone, ball and can: 1, 2, 3

Now add a cone with the same radius $r$ and height $2r$. Its volume is $\tfrac13 \pi r^2 \cdot 2r = \tfrac23 \pi r^3$. Put the three volumes side by side:

$$\text{cone} : \text{ball} : \text{can} = \tfrac23 \pi r^3 : \tfrac43 \pi r^3 : 2\pi r^3 = 1 : 2 : 3.$$

This neat pattern is the one most often linked with Archimedes. According to tradition, he asked for a sphere inside a cylinder to be carved on his tomb. The Roman writer Cicero tells of finding such a tomb in Sicily in 75 BCE.

## A slice of a parabola

Cut a parabola with a straight line. The piece between the line and the curve is called a **parabolic segment**. Draw the biggest triangle that fits in it. Its base is the cutting line, and its top corner is the point of the curve where the curve's slope matches the line's slope.

Archimedes proved that the segment has exactly $\tfrac43$ of the area of this triangle.

Example: take the curve $y = x^2$ and cut it with the line $y = 1$. The segment runs from $x = -1$ to $x = 1$. The triangle has base 2 and height 1, so its area is $\tfrac12 \cdot 2 \cdot 1 = 1$. The segment's area is therefore $\tfrac43$.

The reason is a geometric sum. After the big triangle, two smaller triangles fill in the gaps. Together they have one quarter of the big triangle's area. The next round adds one quarter again, and so on. The total is

$$1 + \tfrac14 + \tfrac1{16} + \dots = \tfrac43.$$

## The Method: weighing slices

How did Archimedes guess such answers? He wrote a letter called *The Method*, addressed to Eratosthenes. In it he explains an idea based on the lever. A lever balances when weight times distance is the same on both sides.

He imagined cutting a shape into thin slices. He hung the slices of the new shape on one arm of a lever and the slices of a shape he already understood on the other arm. When the lever balanced, he could read off the unknown volume or area.

Archimedes did not accept this as a proof. He called it a way to find results, and he proved each result afterwards by the method of exhaustion (trapping the answer between shapes you can measure).

> **Try it.** A ball has radius 5. Find the volume of the tightest can around it. Then take two thirds of it and compare with $\tfrac43 \pi \cdot 125$.

:::detailed
### The lever argument for the sphere

Let the sphere have radius $r$ and let $A$ be its top point, with the axis running down from $A$. At depth $x$ below $A$, with $0 \le x \le 2r$, three slices are cut by a horizontal plane:

- the sphere gives a disc of area $\pi x(2r - x)$,
- a cone with apex $A$ and base radius $2r$ at depth $2r$ gives a disc of area $\pi x^2$,
- a cylinder of radius $2r$ and height $2r$ gives a disc of area $\pi (2r)^2 = 4\pi r^2$.

The first two together have area $\pi(2rx - x^2 + x^2) = 2\pi r x$. Hang these two discs from a point $H$ at distance $2r$ from $A$ on the other side of the pivot $A$. Their weight times their arm is $2\pi r x \cdot 2r = 4\pi r^2 x$. The cylinder disc stays at distance $x$, and its weight times arm is $4\pi r^2 \cdot x$. They balance for every $x$.

So the whole sphere plus the whole cone, hung at $H$, balance the whole cylinder left where it is. The cylinder's centre of balance is at distance $r$. Therefore

$$2r\,(V_{\text{sphere}} + V_{\text{cone}}) = r \cdot V_{\text{cyl}}.$$

The cone has volume $\tfrac13 \pi (2r)^2 (2r) = \tfrac83 \pi r^3$, and the cylinder has volume $\pi (2r)^2 (2r) = 8\pi r^3$. This gives $V_{\text{sphere}} + \tfrac83\pi r^3 = 4\pi r^3$, so $V_{\text{sphere}} = \tfrac43 \pi r^3$.

The argument treats a solid as made of its slices and weighs them. That step is not rigorous by Greek standards, which is why Archimedes wrote a separate proof by exhaustion in *On the Sphere and Cylinder*.

### Surface area

From the volume, Archimedes derived the surface $4\pi r^2$ in *On the Sphere and Cylinder*, Book I. Roughly: a small cone from the centre to a patch of surface has volume one third of base times radius, so the volume of the ball equals one third of the surface times $r$. Then $\tfrac43 \pi r^3 = \tfrac13 S r$ gives $S = 4\pi r^2$. This is a modern sketch of the idea, not his exact argument.

### The parabola, two ways

Archimedes proved the $\tfrac43$ result twice: once by a mechanical argument in *The Method*, and once by exhaustion in *Quadrature of the Parabola*. The exhaustion proof uses the finite identity $1 + \tfrac14 + \dots + \tfrac1{4^n} + \tfrac13 \cdot \tfrac1{4^n} = \tfrac43$ and then excludes a larger and a smaller area by contradiction. The fact that each new pair of triangles has total area $\tfrac14$ of the previous stage rests on properties of the parabola proved earlier in that work.

### The lost letter

*The Method* was long thought lost. In 1906 the Danish scholar Johan Ludvig Heiberg found it written under a later prayer book, in a manuscript now called the Archimedes Palimpsest. It was scraped and reused in the thirteenth century. Modern imaging has recovered more of the text. Archimedes' use of slices has been compared with later ideas such as Cavalieri's indivisibles, but historians note that Archimedes' text was unknown in medieval and early modern Europe, so it did not directly influence them.
:::

## Quick check

1. A ball has radius 1. What is the volume of the tightest can around it? ||| The can has radius 1 and height 2, so $V = \pi \cdot 1^2 \cdot 2 = 2\pi$.
2. A parabola slice has a biggest triangle of area 9. What is the area of the slice? ||| $\tfrac43 \cdot 9 = 12$.
3. Did Archimedes count the lever method as a proof? ||| No. He used it to find results, then proved them by exhaustion.
`,
  problems: [
    {
      id: "archimedes-sphere-parabola-ball",
      kind: "numeric",
      level: 1,
      prompt: md`Find the volume of a ball of radius 3. Round to 2 decimal places.`,
      answer: 113.1,
      tolerance: 0.01,
      hints: ["Use $V = \\tfrac43 \\pi r^3$."],
      solution: md`$V = \tfrac43 \pi \cdot 27 = 36\pi \approx 113.10$.`,
    },
    {
      id: "archimedes-sphere-parabola-ratio",
      kind: "choice",
      level: 1,
      prompt: md`A ball fits exactly inside a can (it touches top, bottom and sides). What fraction of the can's volume does the ball fill?`,
      options: ["$\\tfrac12$", "$\\tfrac23$", "$\\tfrac34$", "$\\tfrac{\\pi}{4}$"],
      correct: 1,
      hints: ["Compare $\\tfrac43 \\pi r^3$ with $2\\pi r^3$."],
      solution: md`$\dfrac{\tfrac43 \pi r^3}{2\pi r^3} = \tfrac23$.`,
    },
    {
      id: "archimedes-sphere-parabola-segment",
      kind: "numeric",
      level: 2,
      prompt: md`The largest triangle inside a parabola slice has area 15. What is the area of the slice?`,
      answer: 20,
      hints: ["Archimedes: segment $= \\tfrac43 \\times$ triangle."],
      solution: md`$\tfrac43 \cdot 15 = 20$.`,
    },
    {
      id: "archimedes-sphere-parabola-cone",
      kind: "numeric",
      level: 2,
      prompt: md`A cone, a ball and a can all have the same radius $r$, and the cone and can both have height $2r$. The cone has volume 10. What is the volume of the can?`,
      answer: 30,
      hints: ["The volumes are in the ratio $1 : 2 : 3$ (cone : ball : can)."],
      solution: md`The cone is 1 part and the can is 3 parts, so the can has volume $3 \cdot 10 = 30$.`,
    },
    {
      id: "archimedes-sphere-parabola-surface",
      kind: "symbolic",
      level: 2,
      prompt: md`The side wall of the tightest can around a ball of radius $r$ has the same area as the ball's surface. Give that area in terms of $r$.`,
      answer: "4*pi*r^2",
      variables: ["r"],
      hints: ["The side wall unrolls into a rectangle of width $2\\pi r$ and height $2r$."],
      solution: md`The wall is a rectangle $2\pi r$ by $2r$, so its area is $4\pi r^2$, the surface area of the ball.`,
    },
    {
      id: "archimedes-sphere-parabola-attitude",
      kind: "choice",
      level: 3,
      prompt: md`How did Archimedes regard the lever (mechanical) method in *The Method*?`,
      options: [
        "As a complete proof that replaced exhaustion",
        "As a method that he never used on volumes",
        "As a way to find results, which he then proved by exhaustion",
        "As a method that he learned from Euclid",
      ],
      correct: 2,
      hints: ["Think about what counted as a proof for Greek mathematicians."],
      solution: md`Archimedes said the lever argument shows a result is probably true and helps to discover it, but a proper proof needs exhaustion.`,
    },
    {
      id: "archimedes-sphere-parabola-cut",
      kind: "numeric",
      level: 3,
      prompt: md`The curve $y = x^2$ is cut by the line $y = 4$. The biggest triangle in the slice has its base on the line and its top corner at the origin. Find the area of the slice, rounded to 2 decimal places.`,
      answer: 10.67,
      tolerance: 0.01,
      hints: ["The line meets the curve at $x = \\pm 2$.", "Find the triangle's base and height first."],
      solution: md`The base runs from $(-2, 4)$ to $(2, 4)$, so it is 4 long, and the height is 4. The triangle has area $\tfrac12 \cdot 4 \cdot 4 = 8$. The slice has $\tfrac43 \cdot 8 = \tfrac{32}{3} \approx 10.67$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Ball volume", tex: "V=\\tfrac43\\pi r^3" },
      { name: "Ball surface", tex: "S=4\\pi r^2" },
      { name: "Can around a ball", tex: "V_{\\text{can}}=2\\pi r^3,\\quad V_{\\text{ball}}=\\tfrac23V_{\\text{can}}" },
      { name: "Cone : ball : can", tex: "1:2:3" },
      { name: "Parabolic segment", tex: "\\text{Area}=\\tfrac43\\,\\text{Area of the inscribed triangle}" },
    ],
    keyIdeas: [
      "The ball is two thirds of the tightest can, in both volume and total surface.",
      "A parabola slice is four thirds of its biggest triangle, found with a geometric sum.",
      "The lever method found answers; exhaustion proved them.",
    ],
    pitfalls: [
      "The triangle for the parabola must have its top corner where the curve's slope matches the base line.",
      "The cylinder in the ball result has height 2r, not r.",
    ],
  },
  glossary: [
    { term: "parabolic segment", plain: "The piece of a parabola between the curve and a straight line that cuts across it.", definition: "The region bounded by a parabola and a chord of it.", etymology: "Latin segmentum, 'a piece cut off', from secare, 'to cut'." },
    { term: "circumscribed cylinder", plain: "The tightest can that a ball fits inside, touching it all around.", definition: "A cylinder whose bases and side touch a sphere; its radius is the sphere's and its height is the sphere's diameter.", etymology: "Latin circum, 'around', plus scribere, 'to write or draw'." },
    { term: "Archimedes Palimpsest", plain: "A prayer book made from scraped pages that hide copies of Archimedes' writings.", definition: "A thirteenth-century prayer book written over a tenth-century copy of works by Archimedes, including The Method.", origin: "Johan Ludvig Heiberg recognised the hidden text in Constantinople in 1906.", etymology: "Greek palin, 'again', plus psēstos, 'scraped'." },
    { term: "The Method of Mechanical Theorems", plain: "A letter in which Archimedes explains how he found results by balancing slices on a lever.", definition: "Archimedes' treatise addressed to Eratosthenes, using a lever principle to find areas and volumes; he did not regard it as a proof.", origin: "Lost for centuries; rediscovered in the Palimpsest in 1906." },
  ],
});
