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
> **In simple words.** Geometry began as a way to measure land. This lesson covers the distance around a shape, the space inside it, and the angles of a triangle. It ends with the circle rule that Egyptian scribes used.

## Geometry means "earth measure"

The Nile flooded every year and washed away field boundaries. Egyptian surveyors then had to measure the plots again. The Greek word *geometria* means exactly that: *geo* (earth) plus *metron* (measure).

Egyptian and Babylonian scribes solved problems about land and buildings using recipes that worked.

## Basic objects

- A **point** has a position but no size.
- A **line segment** has a length.
- An **angle** measures the turn between two lines that meet at a point. A full turn is $360^\circ$, which we inherited from the Babylonians. A right angle (a square corner) is $90^\circ$.
- **Perimeter** is the distance around a shape.
- **Area** is the flat space inside a shape, counted in square units.

## Areas to know

| Shape | Area | Perimeter |
|---|---|---|
| Rectangle, sides $w$ and $h$ | $wh$ | $2(w+h)$ |
| Triangle, base $b$, height $h$ | $\tfrac12 bh$ | add the three sides |
| Trapezoid, parallel sides $a$ and $b$, height $h$ | $\tfrac12(a+b)h$ | add the four sides |

A **trapezoid** is a four-sided shape with one pair of parallel sides. Parallel lines never meet, however far you extend them.

The **height** is the straight-across distance from the base to the top, at a right angle to the base. It is not the length of a slanted side.

Why is a triangle half of $bh$? Put two copies of the triangle together to make a slanted rectangle (a parallelogram) with base $b$ and height $h$. Cut a triangle off one end and move it to the other end. You now have a true rectangle with area $bh$. Each triangle is half of that, so $\tfrac12 bh$.

> **Try it.** A field is a trapezoid with parallel sides 20 and 30, and 10 units between them. Its area is $\tfrac12(20+30)(10) = 250$ square units.

## Angles in a triangle

The three angles of any triangle add up to $180^\circ$. So if two angles are $47^\circ$ and $68^\circ$, the third is $180 - 47 - 68 = 65^\circ$.

## The Egyptian circle

Problem 50 of the Rhind Papyrus says that a round field with diameter 9 has the same area as a square with side 8. The **diameter** is the distance straight across a circle through its middle.

In symbols, the rule is

$$A \approx \left(\tfrac89 d\right)^2 = \tfrac{64}{81}d^2.$$

For $d = 9$, this gives $8^2 = 64$ exactly. The scribes found this rule by experiment, not by proof. It is very close to the truth, as the next block shows.

:::detailed
### Why the angles add to 180 degrees

Draw a line through one corner of the triangle, parallel to the opposite side. The two angles it makes with the triangle's other sides equal the triangle's two other angles. These are called alternate angles. Together with the triangle's own angle at that corner, they form a straight line, which is $180^\circ$. Euclid proves this as Proposition I.32 of the *Elements*.

### How good was the Egyptian rule?

The true area of a circle is $A = \tfrac{\pi}{4}d^2$. Setting that equal to $\tfrac{64}{81}d^2$ gives $\pi \approx \tfrac{256}{81} \approx 3.1605$. The true value of $\pi$ is about 3.1416, so the scribes were within about 0.6 percent.

The next big step was Archimedes, who trapped $\pi$ between two bounds by proof rather than by experiment.

### The trapezoid formula

Take two copies of a trapezoid and flip one upside down. Joined side by side, they make a parallelogram with base $a + b$ and height $h$. One copy is half of it, so the area is $\tfrac12(a+b)h$.
:::

## Quick check

1. A triangle has base 10 and height 6. What is its area? ||| $\tfrac12 \cdot 10 \cdot 6 = 30$.
2. A triangle has one right angle and one angle of $35^\circ$. How big is the third angle? ||| $180 - 90 - 35 = 55^\circ$.
3. Use the Egyptian rule to find the area of a round field with diameter 18. ||| $\tfrac89 \cdot 18 = 16$, and $16^2 = 256$.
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
    { term: "geometry", plain: "The part of math about shapes, sizes and where things are.", definition: "The mathematics of shape, size and position.", etymology: "Greek geo, 'earth' + metron, 'measure'." },
    { term: "angle", plain: "The amount of turn between two lines that meet at a point.", definition: "The amount of turn between two lines meeting at a point.", etymology: "Latin angulus, 'corner'." },
    { term: "perimeter", plain: "The total distance around the edge of a shape.", definition: "The distance around a closed shape.", etymology: "Greek peri, 'around' + metron, 'measure'." },
    { term: "degree", plain: "A unit for angles, where a full turn is 360 degrees.", definition: "A 360th part of a full turn.", etymology: "Latin de gradus, 'step down'; 360 reflects Babylonian base-60 astronomy and the length of the year.", origin: "Greek astronomers (Hipparchus) adopted the Babylonian division of the circle." },
  ],
});
