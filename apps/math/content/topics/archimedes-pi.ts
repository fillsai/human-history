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
## What pi is

For every circle, the ratio of circumference $C$ to diameter $d$ is the same number, called $\pi$:

$$C = \pi d = 2\pi r, \qquad A = \pi r^2.$$

The ancients knew $\pi$ was a bit more than 3: Babylonians used 3 or $3\tfrac18$, the Egyptians $\tfrac{256}{81} \approx 3.16$. But how accurate? Archimedes gave the first method that can be pushed to *any* desired accuracy and that comes with a guaranteed bound.

## The squeeze

Draw a circle of radius 1 (circumference $2\pi$). A regular polygon with $n$ sides *inside* the circle has perimeter *less* than the circle's; one with $n$ sides *outside* has perimeter *greater*. So

$$\text{perimeter of inscribed } n\text{-gon} < 2\pi < \text{perimeter of circumscribed } n\text{-gon}.$$

Start with the hexagon. Each side of a regular hexagon inscribed in the unit circle equals the radius, 1, so its perimeter is 6 and half-perimeter is 3. Therefore $\pi > 3$. The circumscribed hexagon has half-perimeter $2\sqrt3 \approx 3.464$, so $\pi < 3.464$.

## Doubling the sides

If an inscribed polygon in the unit circle has side $s$, the inscribed polygon with twice as many sides has side

$$s' = \sqrt{2 - \sqrt{4 - s^2}}.$$

(This comes from the Pythagorean theorem applied to a bisected chord.) The half-perimeter of an $n$-gon is $\tfrac{n s}{2}$.

| Sides $n$ | Side $s$ | Half-perimeter $ns/2$ |
|---|---|---|
| 6 | 1 | 3.0000 |
| 12 | $\sqrt{2-\sqrt3} \approx 0.5176$ | 3.1058 |
| 24 | 0.2611 | 3.1326 |
| 48 | 0.1308 | 3.1394 |
| 96 | 0.0654 | 3.1410 |

Archimedes went up to 96 sides (inscribed and circumscribed) without decimals or trigonometry, using rational bounds for square roots, and concluded

$$3\tfrac{10}{71} < \pi < 3\tfrac17, \quad\text{that is,}\quad \frac{223}{71} < \pi < \frac{22}{7}.$$

So $\pi$ lies between $3.1408\ldots$ and $3.1428\ldots$. The fraction $\tfrac{22}{7}$ is still the standard quick approximation.

## Why this matters

Archimedes' squeeze is a proto-limit: bounds from above and below that converge. It prefigures the integral, and Liu Hui in China (263 CE) and Madhava in India (c. 1400) pushed these ideas further. The name $\pi$ for the ratio was introduced by William Jones in 1706 and popularised by Euler. In 1761 Lambert proved $\pi$ irrational, and in 1882 Lindemann proved it transcendental, showing that squaring the circle is impossible.

> **Try it.** An inscribed regular hexagon in a circle of radius 5 has perimeter $6 \cdot 5 = 30$, a lower bound for the circumference $10\pi \approx 31.4$.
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
    { term: "pi (π)", definition: "The ratio of a circle's circumference to its diameter.", etymology: "Greek letter π, from periphereia, 'circumference' (perimeter).", origin: "Used for the ratio by William Jones (1706); popularised by Leonhard Euler (1737)." },
    { term: "circumference", definition: "The distance around a circle.", etymology: "Latin circum, 'around' + ferre, 'to carry'." },
    { term: "polygon", definition: "A closed figure with straight sides.", etymology: "Greek poly, 'many' + gōnia, 'angle'." },
  ],
});
