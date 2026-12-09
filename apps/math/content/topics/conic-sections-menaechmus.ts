import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "conic-sections-menaechmus",
  title: "Conic Sections",
  strand: "geometry",
  era: "greece",
  year: -350,
  yearNote: "Menaechmus used conics to double the cube c. 350 BCE, before Euclid; Apollonius gave the full theory c. 200 BCE.",
  origin: "Menaechmus (c. 350 BCE); systematised by Euclid and Apollonius",
  prerequisites: ["three-classical-problems"],
  difficulty: 3,
  summary: "Ellipses, parabolas and hyperbolas as slices of a cone.",
  minutes: 30,
  objectives: [
    "Explain how a flat cut through a cone gives a circle, an ellipse, a parabola or a hyperbola.",
    "Compute the point where two curves cross to find the cube root of 2, as Menaechmus did.",
    "Use the standard equations of the curves to find a focus distance or a point on the curve.",
  ],
  lesson: md`
> **In simple words.** Slice a cone with a flat cut, and the edge of the cut is a curve. Cut straight across and you get a circle. Tilt the cut and you get an oval. Tilt it more and you get two other curves, each different from the first. All of them are the same cone cut at different angles.

## One cone, four curves

Picture an ice-cream cone that goes on forever, with a second cone joined tip to tip above it. The shape is called a **double cone**. Slice it with a flat sheet of paper. The edge where the paper meets the cone is a curve.

- Cut straight across, level with the base: a **circle**.
- Tilt the cut a little, but less steep than the side of the cone: an **ellipse**, which is an oval.
- Tilt it until it is parallel to the slanted side: a **parabola**, the curve of a thrown ball.
- Tilt it more steeply, so it cuts both cones: a **hyperbola**, a curve with two separate branches.

The analogy is a torch on a wall. Pointed straight at the wall, it makes a circle of light. Tilt the torch and the circle stretches into an oval. At one special tilt the oval opens out and never closes. Beyond that it makes the two-branch curve.

Together the four curves are called **conic sections**, meaning "cuts of a cone".

## How the Greeks found them

Menaechmus, a Greek geometer who worked about 350 BCE, is said to have found these curves while trying to double a cube. That is the first of the three classical problems: find the edge of a cube with twice the volume of a given one. So we want a length $x$ with $x^3 = 2a^3$.

Hippocrates had shown that this needs two lengths $x$ and $y$ in a chain of equal ratios:

$$\frac{a}{x} = \frac{x}{y} = \frac{y}{2a}.$$

Cross-multiply the first two ratios: $x^2 = ay$. Cross-multiply the last two: $y^2 = 2ax$. Each equation describes a parabola. Two curves, two equations, and where they cross is the answer.

## A worked example

Let $a = 1$. We need the point where $y = x^2$ and $y^2 = 2x$ meet.

Put the first equation in the second: $(x^2)^2 = 2x$, so $x^4 = 2x$. Divide by $x$ (the point $x = 0$ is a trivial meeting point): $x^3 = 2$. So $x = \sqrt[3]{2} \approx 1.26$.

Then $y = x^2 = \sqrt[3]{4} \approx 1.5874$. Check the second equation: $y^2 \approx 2.5198$ and $2x \approx 2.5198$. They match.

So the crossing point has $x$ equal to the edge of the doubled cube. No ruler and compass could find it, but the crossing of two curves can.

> **Try it.** Shine a torch straight at a wall, then tilt it a bit. First the light is a circle, then an oval. Try tilting more until the oval opens up.

Menaechmus may also have used a parabola together with a hyperbola. The hyperbola $xy = 2a^2$ and the parabola $x^2 = ay$ cross where $x^3 = 2a^3$ too. Later writers describe both methods, and historians are cautious about the exact details of what he did.

## Equations of the curves

Today we write the curves with equations. Place the center at the origin.

- Circle of radius $r$: $x^2 + y^2 = r^2$.
- Ellipse: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$, with $a > b > 0$.
- Parabola: $y^2 = 4px$, which opens to the right.
- Hyperbola: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$.

An ellipse has two special points called **foci** (one is a focus). Add the distances from any point of the ellipse to the two foci, and the total never changes. For $\tfrac{x^2}{25} + \tfrac{y^2}{9} = 1$, we have $a = 5$ and $b = 3$. The foci sit at $(\pm c, 0)$ where $c^2 = a^2 - b^2 = 25 - 9 = 16$, so $c = 4$.

Check with the point $(0, 3)$. Its distance to $(4, 0)$ is $\sqrt{16 + 9} = 5$, and to $(-4, 0)$ is also 5. The total is $10 = 2a$.

:::detailed
### The three kinds of cone in Menaechmus's day

The early curves were made differently from the modern picture. Greek writers before Apollonius cut a cone with a plane perpendicular to a line on its surface. The cone itself was either right-angled, acute-angled or obtuse-angled at its tip, meaning the full angle at the apex was 90, less than 90, or more than 90 degrees. The cut then gave a parabola, an ellipse or a hyperbola in that order.

Later sources call these curves the sections of the right-angled, acute-angled and obtuse-angled cones. The names parabola, ellipse and hyperbola were given by Apollonius, about 200 BCE, in his *Conics*. They come from Greek words meaning "throwing beside", "falling short" and "throwing beyond", describing how a certain area compares with another in his equations. Apollonius showed that one double cone cut at different angles gives all three.

Menaechmus's own work is lost. We know it through Eutocius of Ascalon (about 500 CE), who quotes two solutions of the cube problem, and he attributes them to Menaechmus. Which solution is earliest, and how Menaechmus defined the curves, is not known for certain.
### Cone cutting and angle

Let a cone have half-angle $\alpha$ at its apex (the angle between the axis and a side). A plane whose normal makes angle $\beta$ with the axis gives:

- a circle if $\beta = 0$ (the cut is perpendicular to the axis),
- an ellipse if the plane is less steep than the side of the cone (it meets only one cone, in a closed curve),
- a parabola if it is parallel to a side,
- a hyperbola if it is steeper and so meets both cones.

All are curves of degree 2: the equation $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$ gives a conic, with the type decided by the discriminant $B^2 - 4AC$ (negative for an ellipse, zero for a parabola, positive for a hyperbola, ignoring degenerate cases).

### Why the cube root works and why it still breaks the rules

The solution uses curves that a straightedge and compass cannot draw point by point. This does not contradict the impossibility result. Intersecting a parabola and a hyperbola can produce numbers like $\sqrt[3]{2}$, which have degree 3 over the rationals, and a compass and straightedge only reach degree a power of 2. Crossing conics can reach beyond powers of 2.

### Focus and directrix

The focus property for the ellipse is in Apollonius. The focus-and-directrix definition (a point whose distance to a fixed point is a constant multiple of its distance to a fixed line) is described by Pappus, about 300 CE. The word "focus" (Latin for hearth) was introduced by Kepler in 1604. For the parabola $y^2 = 4px$, the focus is $(p, 0)$ and the directrix is the line $x = -p$.
:::

## Quick check

1. What curve do you get by cutting a cone straight across? ||| A circle. Tilting the cut gives an ellipse, then a parabola, then a hyperbola.
2. Which curves did Menaechmus use to find the cube root of 2? ||| Two conic sections that cross: for example the parabolas $y = x^2$ and $y^2 = 2x$. They cross where $x^3 = 2$.
3. In the ellipse $\tfrac{x^2}{25} + \tfrac{y^2}{9} = 1$, how far is each focus from the center? ||| $c = \sqrt{25 - 9} = 4$.
`,
  problems: [
    {
      id: "conic-sections-menaechmus-cut-parallel",
      kind: "choice",
      level: 1,
      prompt: md`A flat cut through a cone is parallel to the slanted side of the cone. What curve is the edge of the cut?`,
      options: ["A circle", "An ellipse", "A parabola", "A hyperbola"],
      correct: 2,
      hints: ["It is the curve of a thrown ball."],
      solution: md`A cut parallel to a side of the cone gives a parabola. Less steep gives an ellipse (a circle if level), and steeper gives a hyperbola.`,
    },
    {
      id: "conic-sections-menaechmus-cube-x",
      kind: "numeric",
      level: 2,
      prompt: md`Take $a = 1$. The curves $y = x^2$ and $y^2 = 2x$ cross at a point with $x > 0$. Find $x$ to two decimal places.`,
      answer: 1.26,
      tolerance: 0.01,
      hints: ["Substitute $y = x^2$ into $y^2 = 2x$.", "You get $x^4 = 2x$, so $x^3 = 2$."],
      solution: md`$(x^2)^2 = 2x$ gives $x^4 = 2x$. Divide by $x \neq 0$ to get $x^3 = 2$, so $x = \sqrt[3]{2} \approx 1.2599$, which rounds to $1.26$.`,
    },
    {
      id: "conic-sections-menaechmus-cube-y",
      kind: "symbolic",
      level: 3,
      prompt: md`For general $a$, Menaechmus's curves are $x^2 = ay$ and $y^2 = 2ax$. At their crossing with $x>0$, write $y$ in terms of $a$.`,
      answer: "a*4^(1/3)",
      variables: ["a"],
      hints: ["First find $x = a\\sqrt[3]{2}$.", "Then $y = x^2 / a$."],
      solution: md`From $x^3 = 2a^3$ we get $x = a\sqrt[3]{2}$. Then $y = \dfrac{x^2}{a} = \dfrac{a^2 \cdot 2^{2/3}}{a} = a\sqrt[3]{4}$.`,
    },
    {
      id: "conic-sections-menaechmus-focus",
      kind: "numeric",
      level: 2,
      prompt: md`The ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ has foci at $(\pm c, 0)$ with $c^2 = a^2 - b^2$. Find $c$.`,
      answer: 4,
      hints: ["Here $a^2 = 25$ and $b^2 = 9$."],
      solution: md`$c^2 = 25 - 9 = 16$, so $c = 4$.`,
    },
    {
      id: "conic-sections-menaechmus-parabola-point",
      kind: "numeric",
      level: 1,
      prompt: md`A point $(8, y)$ with $y > 0$ lies on the parabola $y^2 = 8x$. Find $y$.`,
      answer: 8,
      hints: ["Put $x = 8$ into the equation."],
      solution: md`$y^2 = 8 \cdot 8 = 64$, so $y = 8$ (taking the positive value).`,
    },
    {
      id: "conic-sections-menaechmus-hyperbola-eq",
      kind: "choice",
      level: 3,
      prompt: md`Which equation describes a hyperbola?`,
      options: ["$\\dfrac{x^2}{4} + \\dfrac{y^2}{9} = 1$", "$\\dfrac{x^2}{4} - \\dfrac{y^2}{9} = 1$", "$y = x^2$", "$x^2 + y^2 = 4$"],
      correct: 1,
      hints: ["A hyperbola has a minus sign between the squared terms."],
      solution: md`$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$ is a hyperbola. The first is an ellipse, the third is a parabola, and the last is a circle of radius 2.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Circle", tex: "x^2+y^2=r^2" },
      { name: "Ellipse", tex: "\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\quad c^2=a^2-b^2", note: "Foci at (±c, 0); the two distances from any point add to 2a." },
      { name: "Parabola", tex: "y^2=4px", note: "Focus (p, 0); directrix x = -p." },
      { name: "Hyperbola", tex: "\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1" },
      { name: "Menaechmus' cube-doubling curves", tex: "x^2=ay,\\quad y^2=2ax \\;\\Rightarrow\\; x^3=2a^3" },
    ],
    keyIdeas: [
      "All four curves are slices of one double cone, cut at different angles.",
      "Menaechmus used crossing conics to find the cube root of 2, which a ruler and compass cannot.",
      "Apollonius, about 200 BCE, gave the names ellipse, parabola and hyperbola and the full theory.",
    ],
    pitfalls: [
      "A parabola is not half an ellipse; it is a separate curve with only one arm.",
      "A hyperbola has two branches, one on each cone.",
      "Menaechmus's own writings are lost, so details of his methods are known only from later reports.",
    ],
  },
  glossary: [
    { term: "conic section", plain: "A curve made by cutting a cone with a flat plane.", definition: "A circle, ellipse, parabola or hyperbola, obtained as the intersection of a plane and a cone.", etymology: "Greek konos, 'cone', and Latin sectio, 'a cutting'.", origin: "Studied by Menaechmus about 350 BCE; the full theory is in Apollonius, about 200 BCE." },
    { term: "double cone", plain: "Two cones joined at their tips and pointing in opposite directions, each going on without end.", definition: "The surface swept out by a line through a fixed point turning around an axis; it has two nappes (halves) meeting at the apex.", etymology: "Greek konos, 'a pine cone, a peg'." },
    { term: "focus of a conic", plain: "A special point inside a conic such that distances to it have a fixed pattern.", definition: "For an ellipse, one of two points whose distances to any point of the curve add to a constant.", etymology: "Latin focus, 'hearth'.", origin: "The name was introduced by Johannes Kepler in 1604." },
  ],
});
