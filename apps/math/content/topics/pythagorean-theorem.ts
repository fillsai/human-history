import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "pythagorean-theorem",
  title: "The Pythagorean Theorem",
  strand: "geometry",
  era: "greece",
  year: -530,
  yearNote: "Attributed to the Pythagorean school; Babylonian and Indian texts show the relation was known earlier. Credit is traditional.",
  origin: "Pythagorean school (Greece); known earlier in Babylon, India and China",
  prerequisites: ["geometry-basics", "plimpton-322"],
  difficulty: 2,
  summary: "In a right triangle, the square on the hypotenuse equals the sum of the squares on the legs, with a proof you can see.",
  minutes: 25,
  objectives: [
    "State the theorem and its converse.",
    "Prove it by rearranging four triangles in a square.",
    "Generate Pythagorean triples and use the theorem to find distances.",
  ],
  lesson: md`
## The statement

In a triangle with a right angle, call the two sides next to the right angle the **legs**, $a$ and $b$, and the longest side, opposite the right angle, the **hypotenuse**, $c$. Then

$$a^2 + b^2 = c^2.$$

The relation was used long before Pythagoras (c. 570-495 BCE): Babylonian tablets such as Plimpton 322 list right triangles, the Chinese *Zhoubi Suanjing* shows a diagram of the 3-4-5 triangle, and Indian Sulba Sutras state the rule for constructing altars. Greek tradition credits Pythagoras or his school with the first *proof*. The modern lesson is that a calculation rule and a proof are different things.

## A proof you can see

Take four copies of a right triangle with legs $a$, $b$ and hypotenuse $c$. Arrange them inside a big square of side $a+b$ in two different ways.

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

In both arrangements the big square has area $(a+b)^2$ and contains four identical triangles of total area $4 \cdot \tfrac12 ab = 2ab$. In the first, what remains is a tilted square of side $c$, area $c^2$. In the second, the remainder is a square of side $a$ and a square of side $b$, area $a^2 + b^2$. Equal areas minus equal triangles gives

$$c^2 = a^2 + b^2. \qquad \blacksquare$$

An algebraic version: $(a+b)^2 = c^2 + 2ab$ gives $a^2 + 2ab + b^2 = c^2 + 2ab$, so $a^2 + b^2 = c^2$.

## The converse

If three side lengths satisfy $a^2 + b^2 = c^2$, the triangle is right-angled. Egyptian rope-stretchers reportedly used a knotted rope with 3, 4, 5 spacings to make square corners. (The evidence for this specific practice is thin; the 3-4-5 triangle itself is attested widely.)

## Pythagorean triples

Whole-number solutions are **Pythagorean triples**: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$. Euclid's formula produces them all (up to scaling): for integers $m > n > 0$,

$$a = m^2 - n^2,\quad b = 2mn,\quad c = m^2 + n^2.$$

With $m=2, n=1$: $(3,4,5)$. With $m=5,n=2$: $(21,20,29)$. Check: $21^2 + 20^2 = 441 + 400 = 841 = 29^2$. ✔

## Distance

Placing a right triangle on a coordinate grid gives the distance between $(x_1,y_1)$ and $(x_2,y_2)$:

$$d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}.$$

This one formula underlies almost all geometry and later, the notion of a *metric*.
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
    { term: "hypotenuse", definition: "The side opposite the right angle in a right triangle.", etymology: "Greek hypoteinousa, 'stretching under'." },
    { term: "theorem", definition: "A statement proved from axioms and earlier theorems.", etymology: "Greek theōrēma, 'a sight, a thing contemplated', from theōrein, 'to look at'." },
    { term: "triple", definition: "An ordered group of three; a Pythagorean triple is a whole-number solution to a²+b²=c².", etymology: "Latin triplus, 'threefold'." },
  ],
});
