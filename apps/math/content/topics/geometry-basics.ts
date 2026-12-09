import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "geometry-basics",
  title: "Practical Geometry: Length, Angle and Area",
  strand: "geometry",
  era: "rivers",
  year: -2000,
  yearNote: "Egyptian and Babylonian land and building problems, c. 2000-1600 BCE.",
  origin: "Egypt and Mesopotamia",
  prerequisites: ["arithmetic-basics"],
  difficulty: 1,
  summary: "Lines, angles, perimeter and area for rectangles, triangles and trapezoids, and the Egyptian circle rule.",
  minutes: 22,
  objectives: [
    "Compute perimeter and area of rectangles, triangles and trapezoids.",
    "Use the fact that angles in a triangle add to 180 degrees.",
    "Apply and evaluate the Egyptian rule for the area of a circle.",
  ],
  lesson: md`
## Geometry means "earth measure"

The Nile floods each year and erases field boundaries, so Egyptian surveyors had to re-measure plots. The Greek word *geometria* means exactly that: *geo* (earth) + *metron* (measure). Egyptian and Babylonian scribes solved areas and volumes by recipe, with rules that worked.

## Basic objects

A **point** has position but no size. A **line segment** has length. An **angle** measures a turn between two rays; a full turn is $360^\circ$ (a Babylonian legacy) and a right angle is $90^\circ$. **Perimeter** is the distance around a shape; **area** is the amount of flat space inside, measured in square units.

## Areas to know

| Shape | Area | Perimeter |
|---|---|---|
| Rectangle, sides $w$, $h$ | $wh$ | $2(w+h)$ |
| Triangle, base $b$, height $h$ | $\tfrac12 bh$ | sum of sides |
| Trapezoid, parallel sides $a$, $b$, height $h$ | $\tfrac12(a+b)h$ | sum of sides |

Why is a triangle half a rectangle? Place two copies of a triangle together to form a parallelogram of base $b$ and height $h$. Cut a triangle off one end and move it to the other, and the parallelogram becomes a rectangle of area $bh$. So each triangle is $\tfrac12 bh$. The **height** is the perpendicular distance to the base, not the length of a slanted side.

## Angles in a triangle

The three angles of any triangle add up to $180^\circ$. A way to see it: draw a line through one vertex parallel to the opposite side. The two angles formed on either side equal the other two angles of the triangle (alternate angles), and together with the vertex angle they make a straight line, $180^\circ$. (Euclid gives the proof as Proposition I.32.)

## The Egyptian circle

Problem 50 of the Rhind Papyrus says: *the area of a round field of diameter 9 is the area of a square of side 8*. In symbols,

$$A \approx \left(\tfrac89 d\right)^2 = \tfrac{64}{81}d^2.$$

For $d=9$ this gives exactly $64$. Comparing with $A = \tfrac{\pi}{4}d^2$ shows the scribes were using $\pi \approx \tfrac{256}{81} \approx 3.1605$, within 0.6% of the true value. The rule was found by experiment, not proof; the next big step is Archimedes, who bounds $\pi$ by proof.

> **Try it.** A field is a trapezoid with parallel sides 20 and 30 and distance 10 between them. Its area is $\tfrac12(20+30)(10) = 250$ square units.
`,
  problems: [
    {
      id: "geo-triangle",
      kind: "numeric",
      level: 1,
      prompt: md`Find the area of a triangle with base 12 and height 7.`,
      answer: 42,
      hints: ["Half of base times height."],
      solution: md`$\tfrac12 \cdot 12 \cdot 7 = 42$.`,
    },
    {
      id: "geo-perimeter",
      kind: "numeric",
      level: 1,
      prompt: md`A rectangular field is 9 units long and 4 units wide. What is its perimeter?`,
      answer: 26,
      hints: ["Two lengths and two widths."],
      solution: md`$2(9+4) = 26$.`,
    },
    {
      id: "geo-circle",
      kind: "numeric",
      level: 2,
      prompt: md`Using the Egyptian rule $A \approx (\tfrac89 d)^2$, find the area of a circular field of diameter 9.`,
      answer: 64,
      hints: ["Compute $\\tfrac89 \\cdot 9$ first."],
      solution: md`$\tfrac89\cdot 9 = 8$ and $8^2 = 64$.`,
    },
    {
      id: "geo-angle",
      kind: "numeric",
      level: 1,
      prompt: md`Two angles of a triangle measure $47^\circ$ and $68^\circ$. How many degrees is the third angle?`,
      answer: 65,
      unit: "°",
      hints: ["The three angles add to 180."],
      solution: md`$180 - 47 - 68 = 65$, so the third angle is $65^\circ$.`,
    },
    {
      id: "geo-trapezoid",
      kind: "symbolic",
      level: 2,
      prompt: md`A trapezoid has parallel sides $a$ and $b$ and height $h$. Write its area.`,
      answer: "(a+b)*h/2",
      variables: ["a", "b", "h"],
      hints: ["Average of the parallel sides times the height."],
      solution: md`Two copies of the trapezoid, one flipped, form a parallelogram of base $a+b$ and height $h$. One copy is half: $\tfrac{(a+b)h}{2}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Rectangle area / perimeter", tex: "A = wh,\\quad P = 2(w+h)" },
      { name: "Triangle area", tex: "A = \\tfrac12 bh" },
      { name: "Trapezoid area", tex: "A = \\tfrac12 (a+b)h" },
      { name: "Triangle angle sum", tex: "\\alpha+\\beta+\\gamma = 180^\\circ" },
      { name: "Egyptian circle rule", tex: "A \\approx \\left(\\tfrac89 d\\right)^2 \\;(\\pi\\approx 256/81)" },
    ],
    keyIdeas: [
      "Area is measured in square units, perimeter in linear units.",
      "A triangle is half of a parallelogram with the same base and height.",
      "Angles in a triangle sum to 180°.",
    ],
    pitfalls: ["Use the perpendicular height, not a slanted side.", "Do not mix units: 3 m by 50 cm needs one unit before multiplying."],
  },
  glossary: [
    { term: "geometry", definition: "The mathematics of shape, size and position.", etymology: "Greek geo, 'earth' + metron, 'measure'." },
    { term: "angle", definition: "The amount of turn between two lines meeting at a point.", etymology: "Latin angulus, 'corner'." },
    { term: "perimeter", definition: "The distance around a closed shape.", etymology: "Greek peri, 'around' + metron, 'measure'." },
    { term: "degree", definition: "A 360th part of a full turn.", etymology: "Latin de gradus, 'step down'; 360 reflects Babylonian base-60 astronomy and the length of the year.", origin: "Greek astronomers (Hipparchus) adopted the Babylonian division of the circle." },
  ],
});
