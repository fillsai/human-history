import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "apollonius-conics",
  title: "Apollonius' Conics",
  strand: "geometry",
  era: "greece",
  year: -200,
  yearNote: "Apollonius of Perga, c. 200 BCE.",
  origin: "Apollonius of Perga",
  prerequisites: ["conic-sections-menaechmus"],
  difficulty: 4,
  summary: "Names and theory for ellipse, parabola and hyperbola.",
  minutes: 30,
  objectives: [
    "Explain how one cone gives the ellipse, parabola and hyperbola.",
    "Compute with the focus property of the ellipse and the parabola equation y squared equals a constant times x.",
    "Use Apollonius' area-comparison idea to explain the three curve names.",
  ],
  lesson: md`
> **In simple words.** Apollonius wrote eight books on the curves you get by slicing a cone. He gave the ellipse (a stretched circle), the parabola (a ball's curved path) and the hyperbola (a curve with two branches) their names. He also studied their tangent lines and their special points.

## One cone, three curves

Take a cone that goes on in both directions, like two ice-cream cones joined tip to tip. Slice it with a flat plane. The shape of the cut depends only on how you tilt the plane.

- A level cut, square to the cone's axis, gives a circle.
- Tilt the plane a little, so it still cuts through one cone all the way round. You get an **ellipse**, an oval like a stretched circle.
- Tilt it until it is parallel to a line running down the side of the cone. The cut never closes. You get a **parabola**, a curve that opens out forever, like the path of a thrown ball.
- Tilt it more, so that it cuts both cones. You get a **hyperbola**, which has two separate branches.

Before Apollonius, earlier Greek mathematicians (the tradition names Menaechmus) cut three different kinds of cones, one for each curve. Apollonius showed that a single cone is enough. He also was the one who used two joined cones, which is why he saw both branches of the hyperbola.

## Where the names come from

Apollonius described each curve with a rule about areas. Put a point on the curve and drop a straight line from it to the main axis. Call the distance along the axis from the curve's tip $x$, and the length of that line $y$. The Greeks compared the square on $y$ with a rectangle built on $x$.

For a fixed length $\ell$ (the "upright side"):

- **Parabola:** $y^2 = \ell x$. The square equals the rectangle. The Greek word means a comparison, or putting side by side.
- **Ellipse:** $y^2$ is a bit less than $\ell x$. The square falls short of the rectangle. The Greek word means falling short.
- **Hyperbola:** $y^2$ is a bit more than $\ell x$. The square goes beyond the rectangle. The Greek word means throwing beyond.

Historians accept that these are the senses behind the names, and that Apollonius chose them for his curves. The words were already used in earlier Greek geometry for comparing areas.

## A worked parabola

Take $\ell = 4$, so $y^2 = 4x$. When $x = 9$ we get $y^2 = 36$, so $y = 6$. The point $(9, 6)$ lies on the curve.

A parabola has a special point called the **focal point**. For $y^2 = 4x$ it sits at $(1, 0)$. A mirror shaped like a parabola sends parallel rays to this point. Apollonius did not state the focus rule for a parabola in the form we use now. His Book III has properties of focal points for the ellipse and the hyperbola.

## A worked ellipse

Here is an ellipse with half-width 5 and half-height 3:

$$\frac{x^2}{25} + \frac{y^2}{9} = 1.$$

Its two focal points sit on the long axis at $(\pm 4, 0)$, because $\sqrt{25 - 9} = 4$. The ellipse has this property: for every point on the curve, the two distances to the focal points add up to the same number, which is the full width, $2 \cdot 5 = 10$.

Check with the top point $(0, 3)$. Each distance to a focal point is $\sqrt{4^2 + 3^2} = 5$, and $5 + 5 = 10$. Check with the right end $(5, 0)$. The distances are 1 and 9, and $1 + 9 = 10$.

This is how gardeners draw an ellipse. They push two pegs into the ground, tie a loop of string around them, and pull the string tight with a stick.

## Tangents and the field guide

Apollonius also studied tangents, which are lines that touch a curve at one spot without cutting across it. He showed how to draw them, and he studied lines called asymptotes that a hyperbola gets closer and closer to without touching.

His eight books were a complete guide to these curves. Books I to IV survive in Greek. Books V to VII survive only in Arabic translation. Book VIII is lost.

> **Try it.** Shine a torch at a wall from a slant. The lit patch on the wall is a slice of a cone of light. Tilt the torch and watch the patch turn from a circle into an oval, and then into an open curve.

:::detailed
### The area-comparison equations

Let a conic have a vertex $V$, a diameter along which $x$ is measured from $V$, and let $y$ be the length of an ordinate (a line drawn from the curve at the correct angle to the diameter). Apollonius' basic property can be written, for an ellipse and a hyperbola, as

$$y^2 = \ell x \mp \frac{\ell}{d}\,x^2,$$

where $d$ is the length of the diameter (the transverse side) and $\ell$ is the upright side, now called the *latus rectum*. The minus sign gives the ellipse: $y^2$ falls short of $\ell x$ by a rectangle similar to the one with sides $\ell$ and $d$. The plus sign gives the hyperbola: $y^2$ exceeds $\ell x$ by a similar rectangle. For the parabola the correction term is absent. These equations are the modern algebraic form of his area statements; Apollonius used no algebra, no coordinates in our sense and no negative numbers.

For the ellipse $\frac{x^2}{25}+\frac{y^2}{9}=1$ with vertex at $(-5, 0)$ the translation is $d = 10$ and $\ell = 2b^2/a = 2 \cdot 9/5 = 18/5$.

### The focus property

For the ellipse $x^2/a^2 + y^2/b^2 = 1$ with $a > b$, put $c = \sqrt{a^2 - b^2}$ and $F_{1,2} = (\pm c, 0)$. For a point $P$ on the curve, $|PF_1| + |PF_2| = 2a$. To see this at $P = (x, y)$, compute $|PF_1|^2 = (x + c)^2 + y^2$. Using $y^2 = b^2(1 - x^2/a^2)$ and $b^2 = a^2 - c^2$ one gets $|PF_1| = a + \frac{c}{a}x$ and $|PF_2| = a - \frac{c}{a}x$, whose sum is $2a$. A version of this sum property for the ellipse, and the corresponding difference property for the hyperbola, appears in Book III of the *Conics*.

### The word "focus"

The Greek text does not use our word. The Latin word *focus* means "hearth", and it is usually credited to Johannes Kepler, who used it for these points in the early 1600s. Apollonius' term for them is closer to "points arising from the application" of areas.

### Survival and later influence

Books I to IV are in Greek manuscripts. Books V to VII were translated into Arabic in the ninth century in the circle of the Banu Musa, with Thabit ibn Qurra often named as a translator. Book VIII is lost, and Edmond Halley published a conjectural restoration of it, along with the other books, in 1710. Kepler's elliptical orbits (1609) and Newton's derivation of conic orbits from gravity (1687) used the conic theory in this tradition.
:::

## Quick check

1. For the ellipse $x^2/25 + y^2/9 = 1$, what do the two distances from any curve point to the focal points add up to? ||| They always add up to $2a = 10$.
2. On $y^2 = 4x$, what is $y$ when $x = 9$ and $y > 0$? ||| $y^2 = 36$, so $y = 6$.
3. Which of the three curves has a name meaning "falling short"? ||| The ellipse.
`,
  problems: [
    {
      id: "apollonius-conics-sum",
      kind: "numeric",
      level: 1,
      prompt: md`An ellipse is $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$. A point on it is joined to both focal points. What do the two distances add up to?`,
      answer: 10,
      hints: ["The sum is the full width of the ellipse along its long axis."],
      solution: md`The half-width is $a = 5$, and the sum of the two distances is $2a = 10$. For example, at $(5, 0)$ the distances are $1 + 9 = 10$.`,
    },
    {
      id: "apollonius-conics-name",
      kind: "choice",
      level: 1,
      prompt: md`Which curve's name comes from a Greek word meaning "falling short" (the square on $y$ falls short of the rectangle)?`,
      options: ["Hyperbola", "Parabola", "Ellipse", "Circle"],
      correct: 2,
      hints: ["The curve whose $y^2$ is slightly smaller than $\\ell x$."],
      solution: md`The word *elleipsis* means falling short, and the ellipse has $y^2 < \ell x$.`,
    },
    {
      id: "apollonius-conics-focal",
      kind: "numeric",
      level: 2,
      prompt: md`For the ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, the focal points are at $(\pm c, 0)$. Find $c$.`,
      answer: 4,
      hints: ["$c^2 = a^2 - b^2$ with $a = 5$ and $b = 3$."],
      solution: md`$c = \sqrt{25 - 9} = \sqrt{16} = 4$.`,
    },
    {
      id: "apollonius-conics-parabola",
      kind: "numeric",
      level: 2,
      prompt: md`A parabola has $y^2 = 4x$. Find the positive value of $y$ at $x = 9$.`,
      answer: 6,
      hints: ["Put $x = 9$ into $y^2 = 4x$."],
      solution: md`$y^2 = 36$, so $y = 6$.`,
    },
    {
      id: "apollonius-conics-slice",
      kind: "choice",
      level: 2,
      prompt: md`A plane cuts a double cone parallel to one of the lines running down its side. Which curve results?`,
      options: ["A circle", "A hyperbola", "An ellipse", "A parabola"],
      correct: 3,
      hints: ["The cut never closes up, and it touches only one cone."],
      solution: md`A cut parallel to a side line gives a parabola. Steeper cuts through both cones give hyperbolas, and flatter cuts give ellipses.`,
    },
    {
      id: "apollonius-conics-ysq",
      kind: "symbolic",
      level: 3,
      prompt: md`On the ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, write $y^2$ as an expression in $x$.`,
      answer: "9*(1-x^2/25)",
      variables: ["x"],
      hints: ["Solve the equation for $y^2$.", "Subtract $x^2/25$ from both sides and then multiply by 9."],
      solution: md`$\dfrac{y^2}{9} = 1 - \dfrac{x^2}{25}$, so $y^2 = 9\left(1 - \dfrac{x^2}{25}\right)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Ellipse", tex: "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1" },
      { name: "Focal distance", tex: "c=\\sqrt{a^2-b^2},\\quad |PF_1|+|PF_2|=2a" },
      { name: "Parabola in Apollonius' form", tex: "y^2=\\ell x" },
      { name: "Area-comparison form", tex: "y^2=\\ell x\\mp\\frac{\\ell}{d}x^2" },
    ],
    keyIdeas: [
      "One double cone, cut at different tilts, gives the ellipse, the parabola and the hyperbola.",
      "The names mean falling short, comparing and throwing beyond, from comparing y squared with a rectangle.",
      "Apollonius used geometry only; the equations here are modern translations.",
    ],
    pitfalls: [
      "The two distances to the focal points add to 2a, not to a.",
      "Apollonius had no coordinates or algebra in our sense; do not credit him with the equations as written.",
    ],
  },
  glossary: [
    { term: "latus rectum", plain: "The 'upright side' of a conic, a fixed length that fixes how wide the curve opens.", definition: "The chord through a focal point perpendicular to the main axis; in Apollonius' area comparison it is the side of the rectangle that the square on y is compared with.", etymology: "Latin latus rectum, 'upright side'; a later Latin name for the Greek orthia." },
    { term: "focal point", plain: "One of the special points inside an ellipse or hyperbola that fix its shape.", definition: "A point such that distances from it to points of the curve satisfy a fixed rule, for the ellipse a constant sum.", etymology: "Latin focus, 'hearth'.", origin: "Usually credited to Johannes Kepler in the early 1600s." },
    { term: "application of areas", plain: "A Greek method of laying a rectangle on a given line and comparing it with another area.", definition: "In Greek geometry, fitting a rectangle of given area on a given line, with the result falling short of, matching or exceeding a given figure. It gave the three conic names.", origin: "Traditionally linked to the Pythagoreans; used by Euclid and Apollonius." },
    { term: "asymptote", plain: "A straight line that a curve gets closer and closer to without ever touching.", definition: "A line that a branch of a curve approaches without meeting; the hyperbola has two.", etymology: "Greek asymptōtos, 'not falling together'.", origin: "Apollonius studied these lines for the hyperbola in his Conics." },
  ],
});
