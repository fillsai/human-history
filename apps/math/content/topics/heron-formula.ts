import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "heron-formula",
  title: "Heron's Formula",
  strand: "geometry",
  era: "greece",
  year: 60,
  yearNote: "Heron of Alexandria, c. 60 CE (Metrica); the formula is often credited to Archimedes.",
  origin: "Heron of Alexandria",
  prerequisites: ["pythagorean-theorem"],
  difficulty: 2,
  summary: "Area of a triangle from its three sides alone.",
  minutes: 25,
  objectives: [
    "Explain how Heron's formula finds an area from three side lengths.",
    "Compute the area of a triangle using the semi-perimeter.",
    "Use the formula to test whether three lengths can form a triangle.",
  ],
  lesson: md`
> **In simple words.** Heron's formula gives the area of a triangle when you know only its three side lengths. First find half the distance around the triangle, called $s$. Then the area is the square root of $s$ times $(s-a)$ times $(s-b)$ times $(s-c)$. You never measure a height.

## The problem with height

You may know that the area of a triangle is half the base times the height. The height is the straight-up distance from the base to the top corner. It meets the base at a square corner.

In a real field, that height is awkward to measure. You would have to find the right spot on the base and stretch a rope across the field. The three sides are easy to measure, because you can just walk along the edges.

Heron's formula solves this. It turns the three side lengths into an area, with no height at all.

## The formula

Call the three sides $a$, $b$ and $c$. The **semi-perimeter** is half of the distance all the way around:

$$s = \frac{a + b + c}{2}.$$

Then the area $A$ is

$$A = \sqrt{s(s-a)(s-b)(s-c)}.$$

The square root of a number is the number that gives it back when you multiply it by itself. For example, the square root of 49 is 7, because $7 \times 7 = 49$.

## A first example: 3, 4, 5

Take the triangle with sides 3, 4 and 5. Its distance around is $3 + 4 + 5 = 12$, so $s = 6$. Then

$$A = \sqrt{6 \cdot (6-3)\cdot(6-4)\cdot(6-5)} = \sqrt{6 \cdot 3 \cdot 2 \cdot 1} = \sqrt{36} = 6.$$

We can check this the old way. The 3-4-5 triangle has a square corner, so the two short sides are a base and a height. The area is $\tfrac12 \cdot 3 \cdot 4 = 6$. The two methods agree.

## A harder example: 13, 14, 15

Now take sides 13, 14 and 15. Here the height is not obvious. The semi-perimeter is $s = \tfrac{13+14+15}{2} = 21$. The three differences are $21-13 = 8$, $21-14 = 7$ and $21-15 = 6$. So

$$A = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84.$$

The product $21 \cdot 8 \cdot 7 \cdot 6$ is 7056, and $84 \times 84 = 7056$. The area is exactly 84 square units, a whole number. You can check that the height on the side of length 14 is 12, since $\tfrac12 \cdot 14 \cdot 12 = 84$.

> **Try it.** Find the area of the triangle with sides 7, 15 and 20. First find $s$, then the three differences. You should get 42.

## When the formula fails

Can any three lengths make a triangle? No. Try 1, 2 and 4. Then $s = 3.5$, and $s - 4 = -0.5$ is below zero. The product under the root would be negative, and a negative number has no ordinary square root.

That is the formula telling you that no triangle exists. The short sides $1 + 2 = 3$ cannot reach across the long side 4. A triangle needs the sum of any two sides to be bigger than the third. In the formula, that rule says each of $s-a$, $s-b$ and $s-c$ is positive.

## Who found it?

The formula appears in the *Metrica* of Heron of Alexandria, a Greek writer on practical mathematics. The book was lost for many centuries, and a copy was found in Constantinople in 1896. Heron probably wrote in the 1st century CE, but the exact dates of his life are uncertain.

Some later writers, such as the Arabic scholar al-Biruni, credit the formula to Archimedes, who lived about 300 years earlier. Historians treat that as plausible but not proved. So the name of the formula is a matter of tradition.

:::detailed
### Why the formula is true

Let a triangle have sides $a$, $b$, $c$. Draw the height $h$ onto side $c$, and let the foot of the height cut off a piece of length $d$ next to the side $b$. By the Pythagorean theorem,

$$b^2 = h^2 + d^2, \qquad a^2 = h^2 + (c-d)^2.$$

Subtract the second equation from the first: $b^2 - a^2 = d^2 - (c-d)^2 = 2cd - c^2$. So

$$d = \frac{b^2 + c^2 - a^2}{2c}.$$

(This also works when the foot lies outside the base, in which case $d$ or $c-d$ is negative.) Then $h^2 = b^2 - d^2$, and the area is $A = \tfrac12 ch$, so

$$16A^2 = 4c^2h^2 = 4b^2c^2 - (b^2 + c^2 - a^2)^2.$$

Factor this as a difference of squares:

$$16A^2 = \bigl(2bc - b^2 - c^2 + a^2\bigr)\bigl(2bc + b^2 + c^2 - a^2\bigr) = \bigl(a^2 - (b-c)^2\bigr)\bigl((b+c)^2 - a^2\bigr).$$

Each bracket factors again, giving

$$16A^2 = (a-b+c)(a+b-c)(b+c-a)(a+b+c).$$

Now $a+b+c = 2s$, $b+c-a = 2(s-a)$, $a+c-b = 2(s-b)$ and $a+b-c = 2(s-c)$. So $16A^2 = 16\,s(s-a)(s-b)(s-c)$, which is Heron's formula.

### Heronian triangles

A triangle with whole-number sides and whole-number area is called a Heronian triangle. Examples are $(3,4,5)$ with area 6, $(13,14,15)$ with area 84, and $(5,5,6)$ with area 12. Not every Heronian triangle has a square corner.

### Related results

Heron's formula is the special case, with one side shrunk to zero, of Brahmagupta's formula for a cyclic quadrilateral (a four-sided shape with its corners on a circle), $\sqrt{(s-a)(s-b)(s-c)(s-d)}$. An equivalent form that uses only the squares of the sides is the one some writers credit to Archimedes. Heron's own proof in the *Metrica* is geometric and does not use algebra in this way.

### Numerical caution

For a very thin triangle, the quantities $s-a$ and so on can lose accuracy on a computer. Kahan gave a safer version that sorts the sides first. This matters in practice but not for the examples here.
:::

## Quick check

1. A triangle has sides 5, 5 and 6. What is $s$, and what is the area? ||| $s = 8$. The area is $\sqrt{8 \cdot 3 \cdot 3 \cdot 2} = \sqrt{144} = 12$.
2. Why does the formula not work for sides 2, 3 and 7? ||| Here $s = 6$ and $s - 7 = -1$ is negative, so the product is negative. No triangle has sides 2, 3 and 7, because $2 + 3 < 7$.
3. What does the semi-perimeter mean? ||| It is half of the total of the three sides, $s = (a+b+c)/2$.
`,
  problems: [
    {
      id: "heron-formula-345",
      kind: "numeric",
      level: 1,
      prompt: md`A triangle has sides 3, 4 and 5. Use Heron's formula to find its area.`,
      answer: 6,
      hints: ["Find $s$ first.", "$s = 6$, so the differences are 3, 2, 1."],
      solution: md`$s = 6$, and $A = \sqrt{6\cdot3\cdot2\cdot1} = \sqrt{36} = 6$.`,
    },
    {
      id: "heron-formula-13-14-15",
      kind: "numeric",
      level: 2,
      prompt: md`A triangular field has sides 13, 14 and 15 metres. Find its area in square metres.`,
      answer: 84,
      unit: "m²",
      hints: ["The semi-perimeter is 21.", "Multiply $21\\cdot 8\\cdot 7\\cdot 6$ and take the square root."],
      solution: md`$s = 21$. $A = \sqrt{21\cdot8\cdot7\cdot6} = \sqrt{7056} = 84$.`,
    },
    {
      id: "heron-formula-7-15-20",
      kind: "numeric",
      level: 2,
      prompt: md`Find the area of the triangle with sides 7, 15 and 20.`,
      answer: 42,
      hints: ["$s = 21$.", "The differences are 14, 6 and 1."],
      solution: md`$s = \tfrac{7+15+20}{2} = 21$. $A = \sqrt{21\cdot14\cdot6\cdot1} = \sqrt{1764} = 42$.`,
    },
    {
      id: "heron-formula-equilateral",
      kind: "numeric",
      level: 3,
      prompt: md`An equilateral triangle has all sides equal to 2. Find its area, rounded to 2 decimal places.`,
      answer: 1.73,
      tolerance: 0.01,
      hints: ["$s = 3$.", "The area is $\\sqrt{3\\cdot1\\cdot1\\cdot1}$."],
      solution: md`$s = 3$ and $A = \sqrt{3} \approx 1.73$.`,
    },
    {
      id: "heron-formula-impossible",
      kind: "choice",
      level: 2,
      prompt: md`For which set of lengths does Heron's formula give a negative number under the square root, showing that no triangle exists?`,
      options: ["$5, 6, 7$", "$3, 4, 5$", "$2, 3, 6$", "$6, 6, 6$"],
      correct: 2,
      hints: ["A triangle needs the two shorter sides to add up to more than the longest side."],
      solution: md`For $2, 3, 6$ we have $s = 5.5$ and $s - 6 = -0.5 < 0$, so the product is negative. Indeed $2 + 3 < 6$. The other sets all form triangles.`,
    },
    {
      id: "heron-formula-s",
      kind: "symbolic",
      level: 1,
      prompt: md`Write the semi-perimeter $s$ of a triangle with sides $a$, $b$ and $c$.`,
      answer: "(a+b+c)/2",
      variables: ["a", "b", "c"],
      hints: ["It is half the distance around."],
      solution: md`The distance around is $a + b + c$, so $s = \dfrac{a+b+c}{2}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Semi-perimeter", tex: "s = \\frac{a+b+c}{2}" },
      { name: "Heron's formula", tex: "A = \\sqrt{s(s-a)(s-b)(s-c)}" },
      { name: "Equivalent form", tex: "16A^2 = (a+b+c)(-a+b+c)(a-b+c)(a+b-c)" },
    ],
    keyIdeas: [
      "Three side lengths determine a triangle, so they determine its area.",
      "Use s, the half perimeter, not the whole perimeter.",
      "A negative value under the root means no such triangle exists.",
    ],
    pitfalls: [
      "Do not forget to take the square root at the end.",
      "Use s - a, s - b and s - c, not a - b or similar.",
    ],
  },
  glossary: [
    { term: "semi-perimeter", plain: "Half of the total length around a shape.", definition: "Half the perimeter of a polygon; for a triangle, s = (a+b+c)/2.", etymology: "Latin semi-, 'half', plus Greek perimetros, 'measure around'." },
    { term: "Metrica", plain: "A practical book on measuring areas and volumes by Heron of Alexandria.", definition: "Heron's treatise on mensuration, which contains his formula for the area of a triangle; it was lost for centuries and a manuscript was found in 1896.", etymology: "Greek metrika, 'things of measurement'." },
    { term: "Heronian triangle", plain: "A triangle whose sides and area are all whole numbers.", definition: "A triangle with integer side lengths and integer area, such as the 13, 14, 15 triangle with area 84." },
  ],
});
