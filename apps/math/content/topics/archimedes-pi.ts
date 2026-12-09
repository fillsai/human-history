import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "archimedes-pi",
  title: "Circles and Archimedes' Bounds on Pi",
  strand: "geometry",
  era: "greece",
  year: -250,
  yearNote: "Archimedes, Measurement of a Circle, c. 250 BCE.",
  origin: "Archimedes of Syracuse",
  prerequisites: ["pythagorean-theorem", "irrational-numbers", "euclid-elements"],
  difficulty: 3,
  summary: "Squeezing a circle between polygons: the first rigorous calculation of pi, with error bars.",
  minutes: 28,
  objectives: [
    "Use the circumference and area formulas with pi.",
    "Explain Archimedes' polygon-squeezing method and its bounds 223/71 < π < 22/7.",
    "Compute the half-perimeter of an inscribed regular polygon by side doubling.",
  ],
  lesson: md`
> **In simple words.** Pi is the number you get when you divide a circle's distance around by its width. Archimedes trapped it between two numbers by squeezing the circle between shapes with straight sides. His method could be pushed as far as you like, and it came with a guarantee of how close he was.

## What pi is

For every circle, the distance around (the **circumference**, $C$) divided by the distance across (the **diameter**, $d$) is the same number. We call it $\pi$. The **radius** $r$ is half the diameter. This gives two famous formulas:

$$C = \pi d = 2\pi r, \qquad A = \pi r^2.$$

Here $A$ is the area inside the circle.

People knew $\pi$ was a bit more than 3. The Babylonians used 3 or $3\tfrac18$. The Egyptians used $\tfrac{256}{81}$, about 3.16. But nobody knew how close those were. Archimedes gave the first method that could reach any accuracy you wanted, with a guaranteed bound on the error.

## The squeeze

Draw a circle with radius 1. Its circumference is $2\pi$. Now draw a regular polygon (a shape with equal straight sides) with $n$ sides.

- A polygon drawn *inside* the circle has a shorter perimeter than the circle.
- A polygon drawn *outside*, touching the circle, has a longer perimeter.

So the circle is squeezed:

$$\text{inside perimeter} < 2\pi < \text{outside perimeter}.$$

Start with a hexagon (six sides). Inside a circle of radius 1, each side of the hexagon is exactly 1 long. Its perimeter is 6, and half of that is 3. So $\pi > 3$. The hexagon outside has half-perimeter $2\sqrt3 \approx 3.464$, so $\pi < 3.464$.

> **Try it.** A hexagon inside a circle of radius 5 has perimeter $6 \cdot 5 = 30$. The circle's circumference is $10\pi \approx 31.4$, a little more, just as the squeeze says.

## Doubling the sides

More sides means the polygon hugs the circle more closely. Archimedes doubled the number of sides again and again: 6, 12, 24, 48, 96.

If the polygon inside a circle of radius 1 has side length $s$, the polygon with twice as many sides has side

$$s' = \sqrt{2 - \sqrt{4 - s^2}}.$$

This comes from the Pythagorean rule for right triangles. The half-perimeter of an $n$-sided polygon is $\tfrac{ns}{2}$.

| Sides $n$ | Side $s$ | Half-perimeter $ns/2$ |
|---|---|---|
| 6 | 1 | 3.0000 |
| 12 | $\sqrt{2-\sqrt3} \approx 0.5176$ | 3.1058 |
| 24 | 0.2611 | 3.1326 |
| 48 | 0.1308 | 3.1394 |
| 96 | 0.0654 | 3.1410 |

With 96 sides inside and 96 sides outside, Archimedes proved

$$3\tfrac{10}{71} < \pi < 3\tfrac17, \quad\text{that is,}\quad \frac{223}{71} < \pi < \frac{22}{7}.$$

So $\pi$ lies between about $3.1408$ and $3.1429$. The fraction $\tfrac{22}{7}$ is still a handy quick estimate.

## Why this matters

Archimedes had no decimals, so he did all of this with fractions. His idea of closing in from both sides is an early form of a limit (a value that a sequence of steps gets closer and closer to). It points toward calculus.

Later, Liu Hui in China (263 CE) and Madhava in India (about 1400) pushed similar ideas further.

:::detailed
### A closer look

**Where the doubling formula comes from.** Take a chord (a straight line joining two points of the circle) of length $s$ in a circle of radius 1. Cut off its arc in half. The new, shorter chord is the hypotenuse of a right triangle. Use the Pythagorean theorem twice, once for the half chord and once for the small leftover piece, and you get $s' = \sqrt{2 - \sqrt{4 - s^2}}$.

**Check the first row.** Start with $s = 1$. Then $s' = \sqrt{2 - \sqrt3} \approx \sqrt{0.26795} \approx 0.5176$. The half-perimeter of the 12-gon is $6 \cdot 0.5176 \approx 3.1058$.

**Notation and later facts.** The Greek letter $\pi$ was first used for this ratio by William Jones in 1706, and Euler made it popular. Lambert proved in 1761 that $\pi$ is irrational, meaning it is not a ratio of whole numbers. Lindemann proved in 1882 that it is transcendental, meaning it is not a solution of any polynomial equation with whole-number coefficients. That finished the old puzzle of squaring the circle, which is therefore impossible with only a ruler and compass.

**Not just a table.** What made Archimedes special was the guarantee. His method gives a lower bound and an upper bound that are both proved, so you always know the error.
:::

## Quick check

1. A circle has diameter 10. Using $\pi \approx 3.14$, what is its circumference? ||| $C = \pi d \approx 3.14 \cdot 10 = 31.4$.
2. A hexagon with equal sides is drawn inside a circle of radius 3. What is its perimeter? ||| Each side equals the radius, 3, so the perimeter is $6 \cdot 3 = 18$.
3. Why is the perimeter of an inside polygon smaller than the circle's circumference? ||| The polygon lies inside the circle. Its straight sides are shorter than the curve.
`,
  problems: [
    {
      id: "pi-circumference",
      kind: "numeric",
      level: 1,
      prompt: md`Using $\pi \approx \tfrac{22}{7}$, find the circumference of a circle of radius 7.`,
      answer: 44,
      hints: ["$C = 2\\pi r$."],
      solution: md`$C = 2 \cdot \tfrac{22}{7} \cdot 7 = 44$.`,
    },
    {
      id: "pi-area",
      kind: "numeric",
      level: 1,
      prompt: md`Using $\pi \approx 3.14$, find the area of a circle of radius 10.`,
      answer: 314,
      hints: ["$A = \\pi r^2$."],
      solution: md`$A = 3.14 \cdot 100 = 314$.`,
    },
    {
      id: "pi-hexagon",
      kind: "numeric",
      level: 2,
      prompt: md`A regular hexagon is inscribed in a circle of radius 5. What is its perimeter?`,
      answer: 30,
      hints: ["A regular hexagon's side equals the circle's radius."],
      solution: md`Each side equals the radius 5, so the perimeter is $6\cdot 5 = 30$.`,
    },
    {
      id: "pi-twelve",
      kind: "numeric",
      level: 3,
      prompt: md`For an inscribed regular 12-gon in the unit circle, the side is $\sqrt{2-\sqrt3}$. Find its half-perimeter (to 3 decimals).`,
      answer: 3.1058,
      tolerance: 0.001,
      hints: ["Half-perimeter $= \\tfrac{12 s}{2} = 6s$.", "$\\sqrt3 \\approx 1.73205$."],
      solution: md`$s = \sqrt{2 - 1.73205} = \sqrt{0.26795} = 0.51764$. Half-perimeter $= 6 \cdot 0.51764 = 3.1058$, a lower bound for $\pi$.`,
    },
    {
      id: "pi-bounds",
      kind: "choice",
      level: 2,
      prompt: md`Which are Archimedes' bounds from his 96-gons?`,
      options: [
        "$\\tfrac{223}{71} < \\pi < \\tfrac{22}{7}$",
        "$3 < \\pi < 4$",
        "$\\tfrac{22}{7} < \\pi < \\tfrac{25}{8}$",
        "$3.14 < \\pi < 3.15$",
      ],
      correct: 0,
      hints: ["Both bounds are fractions with denominators 71 and 7."],
      solution: md`Archimedes proved $3\tfrac{10}{71} = \tfrac{223}{71} < \pi < 3\tfrac17 = \tfrac{22}{7}$.`,
    },
    {
      id: "pi-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the area of a circle of diameter $d$ in terms of $d$ (write pi for $\pi$).`,
      answer: "pi*d^2/4",
      variables: ["d"],
      hints: ["The radius is $d/2$."],
      solution: md`$A = \pi r^2 = \pi (d/2)^2 = \tfrac{\pi d^2}{4}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Circumference", tex: "C = 2\\pi r = \\pi d" },
      { name: "Area", tex: "A = \\pi r^2" },
      { name: "Archimedes' bounds", tex: "\\tfrac{223}{71} < \\pi < \\tfrac{22}{7}" },
      { name: "Side doubling (unit circle)", tex: "s' = \\sqrt{2 - \\sqrt{4 - s^2}}" },
    ],
    keyIdeas: [
      "Inscribed polygons give lower bounds, circumscribed give upper bounds.",
      "Doubling the number of sides tightens the bounds.",
      "π is irrational (Lambert 1761) and transcendental (Lindemann 1882).",
    ],
    pitfalls: ["22/7 is an approximation, not π.", "Do not confuse the radius and diameter in the formulas."],
  },
  glossary: [
    { term: "pi (π)", plain: "The number you get when you divide a circle's distance around by its width.", definition: "The ratio of a circle's circumference to its diameter.", etymology: "Greek letter π, from periphereia, 'circumference' (perimeter).", origin: "Used for the ratio by William Jones (1706); popularised by Leonhard Euler (1737)." },
    { term: "circumference", plain: "The distance all the way around a circle.", definition: "The distance around a circle.", etymology: "Latin circum, 'around' + ferre, 'to carry'." },
    { term: "polygon", plain: "A flat shape with straight sides, like a triangle or a hexagon.", definition: "A closed figure with straight sides.", etymology: "Greek poly, 'many' + gōnia, 'angle'." },
  ],
});
