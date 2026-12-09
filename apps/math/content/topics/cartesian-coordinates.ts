import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "cartesian-coordinates",
  title: "Coordinate Geometry",
  strand: "geometry",
  era: "calculus",
  year: 1637,
  yearNote: "Descartes' La Geometrie, 1637; Fermat's coordinate work circulated c. 1636.",
  origin: "Descartes and Fermat",
  prerequisites: ["symbolic-algebra","euclid-elements"],
  difficulty: 2,
  summary: "Curves as equations.",
  minutes: 30,
  objectives: [
    "Explain how two numbers locate a point and how an equation describes a curve.",
    "Compute distances and find where a line meets a circle using algebra.",
    "Use the equation of a circle and of a line to answer questions about shapes.",
  ],
  lesson: md`
> **In simple words.** Coordinates give every point on a flat sheet two numbers: how far across and how far up. Then a curve becomes an equation, and an equation becomes a picture. Algebra can now answer questions about shapes. Descartes and Fermat both developed this idea in the 1630s.

## Two numbers for every point

Picture a street map with grid references such as C4. The letter and number tell you exactly which square to look in. Coordinates work the same way, but with numbers and with no limit on how fine the grid is.

Draw two number lines that cross at a point. One runs left to right and is called the **x-axis**. The other runs bottom to top and is called the **y-axis**. They cross at the **origin**, which has the label $(0,0)$.

Any point is described by a pair $(x, y)$. The first number says how far to go across, to the right if positive and to the left if negative. The second says how far to go up, or down if negative. So $(3, 4)$ means "3 across, 4 up", and $(-2, 1)$ means "2 left, 1 up".

## From a curve to an equation

The next step is the big idea. A shape is a collection of points, so we can describe it with a rule that the pair $(x, y)$ must obey.

Take the rule $y = 2x + 1$. Try some values: if $x = 0$ then $y = 1$; if $x = 1$ then $y = 3$; if $x = 2$ then $y = 5$. The points $(0,1)$, $(1,3)$ and $(2,5)$ all lie on one straight line. The number 2 is the slope: each step across goes 2 steps up.

Now take a circle. Its points are all at the same distance, say 5, from the origin. Use the Pythagorean theorem (in a right triangle, the squares on the two short sides add up to the square on the long side) with legs $x$ and $y$. The distance from $(0,0)$ to $(x,y)$ is $\sqrt{x^2+y^2}$. So the circle of radius 5 is

$$x^2 + y^2 = 25.$$

Check the point $(3, 4)$: $9 + 16 = 25$. It is on the circle. The point $(4, 4)$ gives $32$, so it is outside.

A circle centred at $(h, k)$ with radius $r$ has the equation

$$(x-h)^2 + (y-k)^2 = r^2.$$

## Solving a geometry problem with algebra

Where does the line $y = x + 1$ meet the circle $x^2 + y^2 = 25$? A ruler and compass would need careful drawing. With coordinates we just solve.

Put $y = x+1$ into the circle equation:

$$x^2 + (x+1)^2 = 25 \;\Rightarrow\; 2x^2 + 2x + 1 = 25 \;\Rightarrow\; x^2 + x - 12 = 0.$$

This is a quadratic (an equation whose highest power of $x$ is 2). It factors as $(x-3)(x+4) = 0$. So $x = 3$ or $x = -4$.

Then $y = x + 1$ gives the points $(3, 4)$ and $(-4, -3)$. Check the second: $16 + 9 = 25$. Both are correct.

> **Try it.** Find the distance between $(1, 2)$ and $(4, 6)$. Draw the right triangle between them and use the Pythagorean theorem. Then check that $(0,5)$ lies on the circle $x^2+y^2=25$.

## Why this was a big deal

Before the 1630s, geometry and algebra were mostly separate subjects. The Greeks solved shape problems with diagrams and proofs. Algebra solved number problems with symbols. Each could do things the other could not.

Joining them meant that every curve could be studied by calculation. Later this made it possible to describe the paths of cannonballs and planets, and to build calculus.

## Who did it?

René Descartes published *La Géométrie* in 1637, as an appendix to his *Discourse on Method*. Pierre de Fermat worked out very similar ideas at about the same time. His manuscript circulated among friends from about 1636. It was printed only after his death.

The word "Cartesian" comes from the Latin form of Descartes' name, Cartesius.

:::detailed
### What Descartes' book actually did

Many people think Descartes drew the pair of axes we draw today. He did not. In *La Géométrie* he picks a single reference line and measures lengths along it, and then measures other lengths at a fixed angle to it. He uses letters near the end of the alphabet ($x$, $y$, $z$) for unknown lengths and letters near the start ($a$, $b$, $c$) for known ones, a habit we still follow.

His main aim was to solve construction problems by turning them into equations. A major result was that curves could be classified by the degree of their equations. He did not stress negative coordinates, and the full modern picture with four quadrants developed over the following decades, with help from John Wallis and Isaac Newton among others.

Fermat's short work, *Ad locorum planorum et solidorum isagoge* ("introduction to plane and solid loci"), states a principle: when an equation has two unknowns, the point sits on a curve. He shows that a first-degree equation gives a line and that second-degree equations give the conic sections (parabolas, hyperbolas, ellipses and circles). It was not published until 1679.

There were forerunners. Apollonius used lengths measured from a diameter and a tangent to describe conics. Nicole Oresme drew graphs of qualities in the 1300s. So the 1630s work is better seen as a decisive synthesis than a sudden invention. The word "coordinates" in this sense is credited to Leibniz in the 1690s.

### Why the circle equation holds

For a point $P=(x,y)$ and centre $C=(h,k)$, the horizontal gap is $x-h$ and the vertical gap is $y-k$. They are the legs of a right triangle with hypotenuse $|PC|$. So $|PC|^2 = (x-h)^2+(y-k)^2$, and $P$ lies on the circle if and only if this equals $r^2$.

### What a line looks like

Any equation $Ax + By = C$ with $A$ and $B$ not both zero describes a line. Its slope is $-A/B$ when $B \ne 0$. Two lines are parallel when their slopes agree. These facts need only algebra and the distance formula, and the lesson here does not prove them in full.
:::

## Quick check

1. Which point lies on $y = 2x + 1$: $(3, 7)$ or $(3, 6)$? ||| $(3,7)$, because $2 \cdot 3 + 1 = 7$.
2. Write the equation of the circle with centre the origin and radius 10. ||| $x^2 + y^2 = 100$.
3. Did Descartes alone invent the modern grid of axes? ||| No. Fermat worked on the same idea independently, and Descartes' own book did not draw the modern pair of axes.
`,
  problems: [
    {
      id: "cartesian-coordinates-distance",
      kind: "numeric",
      level: 1,
      prompt: md`Find the distance between the points $(1, 2)$ and $(4, 6)$.`,
      answer: 5,
      hints: ["Find the horizontal and vertical gaps.", "Use $d=\\sqrt{\\Delta x^2+\\Delta y^2}$."],
      solution: md`The gaps are $3$ and $4$, so $d = \sqrt{9+16} = 5$.`,
    },
    {
      id: "cartesian-coordinates-line-circle",
      kind: "numeric",
      level: 2,
      prompt: md`The line $y = x + 1$ meets the circle $x^2 + y^2 = 25$ at two points. What is the larger $x$-coordinate?`,
      answer: 3,
      hints: ["Substitute $y = x+1$ into the circle equation.", "Solve $x^2 + x - 12 = 0$."],
      solution: md`$x^2+(x+1)^2=25$ gives $2x^2+2x-24=0$, so $x^2+x-12=(x-3)(x+4)=0$. The roots are $3$ and $-4$. The larger is $3$.`,
    },
    {
      id: "cartesian-coordinates-circle-eq",
      kind: "choice",
      level: 2,
      prompt: md`Which equation describes the circle with centre $(2, 3)$ and radius 4?`,
      options: [
        "$(x+2)^2 + (y+3)^2 = 16$",
        "$(x-2)^2 + (y-3)^2 = 4$",
        "$(x-2)^2 + (y-3)^2 = 16$",
        "$(x-2)^2 + (y-3)^2 = 8$",
      ],
      correct: 2,
      hints: ["Use $(x-h)^2+(y-k)^2=r^2$.", "Remember to square the radius."],
      solution: md`With $h=2$, $k=3$, $r=4$ we get $(x-2)^2+(y-3)^2=16$. The first has the wrong signs, and the others use $r$ or $2r$ instead of $r^2$.`,
    },
    {
      id: "cartesian-coordinates-on-curve",
      kind: "choice",
      level: 1,
      prompt: md`Which point lies on the circle $x^2 + y^2 = 25$?`,
      options: ["$(4, 4)$", "$(5, 5)$", "$(0, -5)$", "$(2, 3)$"],
      correct: 2,
      hints: ["Square both coordinates and add."],
      solution: md`$0^2+(-5)^2=25$. The others give $32$, $50$ and $13$.`,
    },
    {
      id: "cartesian-coordinates-symbolic-dist",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the distance from the origin to the point $(x, y)$ as an expression in $x$ and $y$.`,
      answer: "sqrt(x^2+y^2)",
      variables: ["x", "y"],
      hints: ["Draw the right triangle with legs $x$ and $y$."],
      solution: md`By the Pythagorean theorem, $d=\sqrt{x^2+y^2}$.`,
    },
    {
      id: "cartesian-coordinates-symbolic-line",
      kind: "symbolic",
      level: 1,
      prompt: md`A line has slope 2 and passes through $(0, 1)$. Write $y$ in terms of $x$.`,
      answer: "2*x+1",
      variables: ["x"],
      hints: ["The line is $y = mx + c$, where $c$ is the height where it crosses the $y$-axis."],
      solution: md`The slope is $2$ and the line crosses the $y$-axis at $1$, so $y = 2x+1$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Distance formula", tex: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}" },
      { name: "Circle, centre (h,k)", tex: "(x-h)^2+(y-k)^2=r^2" },
      { name: "Line, slope m", tex: "y=mx+c" },
      { name: "Midpoint", tex: "\\left(\\tfrac{x_1+x_2}{2},\\ \\tfrac{y_1+y_2}{2}\\right)" },
    ],
    keyIdeas: [
      "A point is a pair of numbers (x, y); a curve is all the points obeying an equation.",
      "Intersections of curves are found by solving equations together.",
      "Descartes (1637) and Fermat (c. 1636) developed the idea at about the same time.",
    ],
    pitfalls: [
      "In $(x-h)^2$ the sign flips: centre at $x=2$ gives $(x-2)$.",
      "The radius is squared on the right-hand side of the circle equation.",
      "Descartes did not draw the modern pair of axes.",
    ],
  },
  glossary: [
    {
      term: "Cartesian coordinates",
      plain: "A pair of numbers that tells you how far across and how far up a point is.",
      definition: "The ordered pair $(x,y)$ of signed distances of a point from two perpendicular axes meeting at the origin.",
      etymology: "Cartesian comes from Cartesius, the Latin form of the name Descartes.",
      origin: "Named for Descartes, whose La Geometrie appeared in 1637; Fermat developed the idea in parallel.",
    },
    {
      term: "Abscissa",
      plain: "The first number of a coordinate pair, telling how far across a point is.",
      definition: "The horizontal coordinate $x$ of a point in the plane.",
      etymology: "From Latin abscissa, meaning cut off, since it is the length cut off along the axis.",
    },
    {
      term: "Ordinate",
      plain: "The second number of a coordinate pair, telling how far up a point is.",
      definition: "The vertical coordinate $y$ of a point in the plane.",
      etymology: "From Latin ordinatus, meaning set in order.",
    },
    {
      term: "Locus",
      plain: "The set of all points that obey one given rule.",
      definition: "The collection of all points satisfying a stated condition, such as being a fixed distance from a given point, which gives a circle.",
      etymology: "Latin for place; the plural is loci.",
      origin: "Greek geometers studied loci; Fermat's Isagoge (c. 1636) described them by equations.",
    },
  ],
});
