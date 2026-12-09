import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "pythagorean-theorem",
  title: "The Pythagorean Theorem",
  strand: "geometry",
  era: "greece",
  year: -530,
  yearNote: "Attributed to the Pythagorean school; Babylonian and Indian texts show the relation was known earlier. Credit is traditional.",
  origin: "Pythagorean school (Greece); known earlier in Babylon, India and China",
  prerequisites: ["geometry-basics"],
  difficulty: 2,
  summary: "In a right triangle, the square on the hypotenuse equals the sum of the squares on the legs, with a proof you can see.",
  minutes: 25,
  objectives: [
    "State the theorem and its converse.",
    "Prove it by rearranging four triangles in a square.",
    "Generate Pythagorean triples and use the theorem to find distances.",
  ],
  lesson: md`
> **In simple words.** In any triangle with a square corner, you can find the longest side from the two shorter sides. Square the two short sides, add them up, and you get the square of the long side. You can see why it is true by moving four triangles around inside a square.

## The statement

A right triangle is a triangle with one square corner (a right angle). The two sides that touch the square corner are the **legs**. Call their lengths $a$ and $b$. The longest side sits opposite the square corner. It is called the **hypotenuse** (the longest side of a right triangle), and we write its length as $c$.

The Pythagorean theorem (a statement that has been proved) says

$$a^2 + b^2 = c^2.$$

Try the legs 3 and 4. Then $3^2 + 4^2 = 9 + 16 = 25$, and $5^2 = 25$. So the hypotenuse is 5.

Squaring a number means multiplying it by itself. That is why the rule talks about squares: you can picture $a^2$ as the area of a square with side $a$. The square on the long side has exactly the same area as the two other squares put together.

## A proof you can see

Take four copies of a right triangle with legs $a$ and $b$ and hypotenuse $c$. Place them inside a big square whose side is $a + b$. There are two ways to arrange them, shown here.

<svg viewBox="0 0 440 230" role="img" aria-label="Two arrangements of four right triangles in a square of side a plus b. The first leaves a tilted square of side c; the second leaves a square of side b and a square of side a." class="fig">
  <g class="fig-stroke" fill="none" stroke-width="1.5">
    <rect x="10" y="10" width="200" height="200" />
    <polygon points="80,10 210,80 140,210 10,140" class="fig-fill" />
    <rect x="230" y="10" width="200" height="200" />
    <rect x="230" y="10" width="130" height="130" class="fig-fill" />
    <rect x="360" y="140" width="70" height="70" class="fig-fill" />
    <line x1="360" y1="10" x2="430" y2="140" />
    <line x1="230" y1="140" x2="360" y2="210" />
  </g>
  <g class="fig-label" font-size="15">
    <text x="110" y="116" text-anchor="middle">c²</text>
    <text x="295" y="82" text-anchor="middle">b²</text>
    <text x="395" y="180" text-anchor="middle">a²</text>
    <text x="42" y="40">a</text><text x="148" y="38">b</text>
  </g>
</svg>

In both pictures the big square is the same size, and it holds the same four triangles. So the empty space left over must also be the same size in both pictures.

In the first picture, the empty space is one tilted square with side $c$. Its area is $c^2$. In the second picture, the empty space is two squares, one with side $a$ and one with side $b$. Their total area is $a^2 + b^2$.

Same big square, same four triangles, so the leftovers match:

$$c^2 = a^2 + b^2. \qquad \blacksquare$$

> **Try it.** Draw a right triangle on paper with legs 3 cm and 4 cm. Measure the long side. It should be 5 cm.

## The rule works backwards too

The reverse is also true. If three side lengths satisfy $a^2 + b^2 = c^2$, then the triangle has a square corner.

Builders have long used this to make square corners. Tie a rope into 12 equal steps, then bend it into a triangle with sides 3, 4 and 5. The corner between the 3 side and the 4 side is a right angle. Some writers say Egyptian rope-stretchers did this. The evidence for that is thin, though the 3-4-5 triangle itself shows up in many cultures.

## Pythagorean triples

Three whole numbers that fit the rule are called a **Pythagorean triple**. The best known are

$$(3,4,5),\quad (5,12,13),\quad (8,15,17),\quad (7,24,25).$$

You can make more by scaling. Doubling 3, 4, 5 gives 6, 8, 10, which also works: $36 + 64 = 100$.

There is a recipe that makes triples. Pick whole numbers $m > n > 0$. Then

$$a = m^2 - n^2,\quad b = 2mn,\quad c = m^2 + n^2.$$

With $m = 2$ and $n = 1$ you get 3, 4, 5. With $m = 5$ and $n = 2$ you get 21, 20, 29. Check: $441 + 400 = 841 = 29^2$.

## Distances on a grid

Put a right triangle on graph paper and you can measure the straight-line distance between two points. If the points are $(x_1, y_1)$ and $(x_2, y_2)$, the horizontal gap and the vertical gap are the legs. The distance is the hypotenuse:

$$d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}.$$

For example, from $(0,0)$ to $(6,8)$ the legs are 6 and 8, so the distance is $\sqrt{36 + 64} = 10$. Maps, video games and GPS all use this idea.

:::detailed
### Who found it first?

The rule is named after Pythagoras (about 570 to 495 BCE), but people knew it much earlier. Babylonian clay tablets such as Plimpton 322 list right triangles. The Chinese book *Zhoubi Suanjing* shows a diagram of the 3-4-5 triangle. Indian texts called the Sulba Sutras give the rule for building altars.

Greek tradition says Pythagoras or his followers gave the first *proof*. Historians cannot confirm who did it, so the credit is traditional. The lasting lesson is that a rule that works and a proof of why it works are different things.

### The same proof in algebra

The big square has side $a + b$, so its area is $(a+b)^2$. In the first arrangement it is made of the four triangles, with total area $4 \cdot \tfrac12 ab = 2ab$, plus the tilted square. So

$$(a+b)^2 = c^2 + 2ab.$$

Expanding the left side gives $a^2 + 2ab + b^2 = c^2 + 2ab$. Subtract $2ab$ from both sides and you get $a^2 + b^2 = c^2$.

### Why the recipe for triples works

Put the recipe into the rule:

$$(m^2 - n^2)^2 + (2mn)^2 = m^4 - 2m^2n^2 + n^4 + 4m^2n^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2.$$

So every choice of $m$ and $n$ gives a true triple. Euclid's recipe also produces every triple, once you allow scaling. The formula for distance is later work that grew out of the same rule, and it leads to the modern idea of a metric (a way to measure distance in any space).
:::

## Quick check

1. The legs of a right triangle are 5 and 12. How long is the hypotenuse? ||| $5^2 + 12^2 = 25 + 144 = 169$, and $13^2 = 169$, so it is 13.
2. Is a triangle with sides 6, 8 and 10 a right triangle? ||| Yes. $6^2 + 8^2 = 36 + 64 = 100 = 10^2$, so the reverse rule says it has a square corner.
3. How far is the point $(6, 8)$ from $(0, 0)$? ||| The legs are 6 and 8, so the distance is $\sqrt{36 + 64} = 10$.
`,
  problems: [
    {
      id: "pyth-hyp",
      kind: "numeric",
      level: 1,
      prompt: md`The legs of a right triangle are 6 and 8. Find the hypotenuse.`,
      answer: 10,
      hints: ["Compute $6^2 + 8^2$."],
      solution: md`$c^2 = 36 + 64 = 100$, so $c = 10$.`,
    },
    {
      id: "pyth-leg",
      kind: "numeric",
      level: 1,
      prompt: md`A right triangle has hypotenuse 13 and one leg 5. Find the other leg.`,
      answer: 12,
      hints: ["$b^2 = c^2 - a^2$."],
      solution: md`$b^2 = 169 - 25 = 144$, so $b = 12$.`,
    },
    {
      id: "pyth-ladder",
      kind: "numeric",
      level: 2,
      prompt: md`A 17-foot ladder leans against a wall with its foot 8 feet from the wall. How high up the wall does it reach (in feet)?`,
      answer: 15,
      unit: "ft",
      hints: ["The ladder is the hypotenuse."],
      solution: md`$h^2 = 17^2 - 8^2 = 289 - 64 = 225$, so $h = 15$.`,
    },
    {
      id: "pyth-triple",
      kind: "choice",
      level: 2,
      prompt: md`Which of these lists the side lengths of a right triangle?`,
      options: ["$5, 6, 7$", "$7, 24, 25$", "$6, 7, 10$", "$8, 9, 12$"],
      correct: 1,
      hints: ["Check whether the two smaller squares add to the largest."],
      solution: md`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. The others fail: e.g. $5^2 + 6^2 = 61 \ne 49$.`,
    },
    {
      id: "pyth-euclid",
      kind: "numeric",
      level: 3,
      prompt: md`Euclid's formula with $m = 5$, $n = 2$ gives a triple $(m^2-n^2,\ 2mn,\ m^2+n^2)$. What is the hypotenuse?`,
      answer: 29,
      hints: ["Compute $m^2 + n^2$."],
      solution: md`$m^2+n^2 = 25 + 4 = 29$. The triple is $(21, 20, 29)$.`,
    },
    {
      id: "pyth-symbolic",
      kind: "symbolic",
      level: 1,
      prompt: md`For a right triangle with legs $a$ and $b$, write $c^2$ in terms of $a$ and $b$.`,
      answer: "a^2+b^2",
      variables: ["a", "b"],
      hints: ["It is the theorem itself."],
      solution: md`By the Pythagorean theorem, $c^2 = a^2 + b^2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Pythagorean theorem", tex: "a^2 + b^2 = c^2" },
      { name: "Euclid's triple formula", tex: "(m^2-n^2,\\ 2mn,\\ m^2+n^2),\\ m>n>0" },
      { name: "Distance formula", tex: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}" },
      { name: "Common triples", tex: "(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29)" },
    ],
    keyIdeas: [
      "Only for right triangles; c is always the longest side.",
      "The converse: if a²+b²=c² then the triangle is right-angled.",
      "Proof by rearrangement: same big square, same four triangles, equal leftovers.",
    ],
    pitfalls: ["Do not add the sides: $a + b \\ne c$.", "Take the square root at the end, not before adding squares."],
  },
  glossary: [
    { term: "hypotenuse", plain: "The longest side of a right triangle, the one across from the square corner.", definition: "The side opposite the right angle in a right triangle.", etymology: "Greek hypoteinousa, 'stretching under'." },
    { term: "theorem", plain: "A statement that has been proved to be true.", definition: "A statement proved from axioms and earlier theorems.", etymology: "Greek theōrēma, 'a sight, a thing contemplated', from theōrein, 'to look at'." },
    { term: "triple", plain: "A group of three whole numbers that fit a rule, like 3, 4 and 5.", definition: "An ordered group of three; a Pythagorean triple is a whole-number solution to a²+b²=c².", etymology: "Latin triplus, 'threefold'." },
  ],
});
