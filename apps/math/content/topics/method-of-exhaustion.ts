import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "method-of-exhaustion",
  title: "Method of Exhaustion",
  strand: "analysis",
  era: "greece",
  year: -370,
  yearNote: "Eudoxus c. 370 BCE; later used systematically by Euclid (Book XII) and Archimedes.",
  origin: "Eudoxus of Cnidus",
  prerequisites: ["irrational-numbers","eudoxus-proportion"],
  difficulty: 3,
  summary: "Squeezing curved areas between polygons: the seed of integration.",
  minutes: 30,
  objectives: [
    "Explain how a curved area is trapped between inner and outer shapes.",
    "Compute inscribed and circumscribed polygon areas for a unit circle and use them to bound its area.",
    "Use a double contradiction argument to see why the squeezed value is exact.",
  ],
  lesson: md`
> **In simple words.** To find the area of a curved shape, squeeze it between simple shapes you can measure. Put a polygon inside the curve and another outside. Add more sides, and the gap between them gets smaller and smaller. The true area is trapped in that gap, and you can prove it cannot be anything else.

## The problem

The Greeks knew how to find the area of a rectangle, a triangle, or any shape with straight sides. A curved shape is harder. What is the area of a circle? Of a slice of a curve?

They also feared the endless. Adding up infinitely many tiny pieces led to paradoxes, such as those of Zeno. So they looked for a method that never uses "infinitely many" directly. Eudoxus of Cnidus, about 370 BCE, is traditionally credited with such a method. Euclid and Archimedes used it later.

## The idea: squeeze it

Draw a circle. Put a polygon (a shape with straight sides) **inside** it, with all its corners on the circle. It is a little too small. Put another polygon **outside**, with every side touching the circle. It is a little too big.

The circle's area is between the two. If you can make the polygons as close as you like, the area is trapped.

> **Try it.** A circle has radius 1. A square inside it has area 2 and a square around it has area 4. What do you know about the circle's area? It is between 2 and 4.

## Worked example: a circle of radius 1

Use regular polygons with $n$ equal sides and a circle of radius 1. The inside polygon is made of $n$ thin triangles, each with two sides of length 1. Its area is $\tfrac n2 \sin\tfrac{2\pi}{n}$. The outside polygon has area $n\tan\tfrac{\pi}{n}$. (The Greeks used chords rather than sine and tangent, but the numbers are the same.)

| Sides $n$ | Inside area | Outside area |
|---|---|---|
| 4 | 2 | 4 |
| 6 | 2.598 | 3.464 |
| 12 | 3 | 3.215 |
| 24 | 3.106 | 3.160 |

With 12 sides we already know the circle's area lies between 3 and 3.215. With 24 sides it lies between 3.106 and 3.160. Each time you double the sides, the gap shrinks.

The true area is $\pi \approx 3.14159$, which sits inside every row. Archimedes pushed this to 96 sides to bound the number now called $\pi$.

## Why the gap really shrinks

Take any inside polygon and double its number of sides. Each old side now sits under a little cap of the circle. The new triangle on that side takes up more than half of the cap.

So each doubling removes more than half of what is still missing. Do it again and again, and the missing piece falls below any size you name, however tiny. This is the key fact. It is Euclid's Book X, Proposition 1, which says that if you keep removing more than half, you eventually leave less than any given amount.

## Why the answer is exact

The squeeze alone would give a range. To get an exact answer the Greeks used **double contradiction**.

Suppose you claim a certain value $A$ for an area. You first assume the true area is bigger than $A$. Then a polygon can be found that beats $A$ and still fits inside, and that leads to a contradiction. Next you assume the true area is smaller than $A$, and that fails too. Only $A$ remains.

So the result is not an estimate. It is a proof that every other answer fails. Euclid used this to prove that circles are to each other as the squares of their diameters (Book XII, Proposition 2). The proof gives a ratio, not a value. It does not find $\pi$.

## A modern look at the same squeeze

You can squeeze the area under the curve $y = x^2$ from $x = 0$ to $x = 1$ between rectangles. Cut the interval into $n$ equal strips of width $\tfrac1n$.

For $n = 4$, the rectangles standing under the curve have area $\tfrac{0 + 1 + 4 + 9}{64} = \tfrac{14}{64} \approx 0.219$. The rectangles reaching over the curve have area $\tfrac{1 + 4 + 9 + 16}{64} = \tfrac{30}{64} \approx 0.469$.

For $n = 10$ the numbers are $0.285$ and $0.385$. The gap equals $\tfrac1n$, so it shrinks to nothing. The area is $\tfrac13$, and no other value fits. This is the seed of the integral (the area under a curve, found as a limit of such sums).

:::detailed
### The proof for circles, in outline

Claim: circles $C_1$ and $C_2$ with diameters $d_1, d_2$ have areas in the ratio $d_1^2 : d_2^2$. That is, area $= k\,d^2$ for one constant $k$.

Suppose instead $C_1 : C_2 \neq d_1^2 : d_2^2$. Then there is an area $S$ with $d_1^2 : d_2^2 = C_1 : S$, and $S < C_2$ or $S > C_2$.

*Case $S < C_2$.* Inscribe regular polygons in $C_2$, doubling sides, until the gap $C_2 - P_2$ is smaller than $C_2 - S$ (this is possible by the halving lemma). Then $P_2 > S$. Inscribe the similar polygon $P_1$ in $C_1$. Polygons inscribed in circles have areas in the ratio of the squares of the diameters, so $P_1 : P_2 = d_1^2 : d_2^2 = C_1 : S$. Since $P_1 < C_1$, we get $P_2 < S$, contradicting $P_2 > S$.

*Case $S > C_2$.* Reverse the roles of the two circles and use the first case.

Both cases fail, so the ratio holds exactly. This uses the Eudoxus definition of equal ratios (see the previous topic) and the halving lemma. The proof never says "infinitely many"; it always works with a finite polygon.

### What was and was not Eudoxus

Archimedes says, in prefaces to some of his works, that Eudoxus proved that a cone is one third of a cylinder and a pyramid one third of a prism with the same base and height. That is our main evidence. Euclid's Book XII has these proofs. How much belongs to Eudoxus, and how much to Euclid or others, is not certain. Earlier thinkers, such as Antiphon and Bryson, used polygons with the circle, and Hippocrates's ideas also fed in. The name "exhaustion" is not Greek; it was introduced in the 17th century.

### Differences from modern limits

The Greek method needs you to know the answer first. It proves a claimed value is right; it does not find it. Archimedes, in his *Method*, wrote that he found results by a mechanical idea and then proved them by exhaustion. The modern limit (with epsilon and delta, due to Cauchy and Weierstrass in the 1800s) finds and proves in one step.

### The rectangle sums

For $y = x^2$ on $[0,1]$ with $n$ strips, the lower sum is $\sum_{k=0}^{n-1} \tfrac{k^2}{n^3} = \tfrac{(n-1)(2n-1)}{6n^2}$, and the upper sum is $\sum_{k=1}^{n} \tfrac{k^2}{n^3} = \tfrac{(n+1)(2n+1)}{6n^2}$. For $n = 4$: $\tfrac{3 \cdot 7}{96} = 0.21875$ and $\tfrac{5 \cdot 9}{96} = 0.46875$. The difference is $\tfrac1n$. Both sums tend to $\tfrac13$.
:::

## Quick check

1. A regular hexagon inside a circle of radius 1 has area about 2.598. What does that tell you about the circle? ||| The circle has area bigger than 2.598, because the hexagon fits inside it.
2. Why does the gap between inside and outside polygons shrink when you double the sides? ||| Each doubling removes more than half of the missing piece, so the gap falls below any chosen size.
3. Is the method of exhaustion an estimate? ||| No. A double contradiction shows the area cannot be bigger or smaller than the claimed value, so the result is exact.
`,
  problems: [
    {
      id: "method-of-exhaustion-hexagon-in",
      kind: "numeric",
      level: 1,
      prompt: md`A regular hexagon is inscribed in a circle of radius 1. It is made of 6 equilateral triangles of side 1. Find its area to two decimal places.`,
      answer: 2.6,
      tolerance: 0.01,
      hints: ["An equilateral triangle of side 1 has area $\\tfrac{\\sqrt3}{4}$.", "Multiply by 6."],
      solution: md`$6 \cdot \dfrac{\sqrt3}{4} = \dfrac{3\sqrt3}{2} \approx 2.598$, which rounds to $2.60$.`,
    },
    {
      id: "method-of-exhaustion-hexagon-out",
      kind: "numeric",
      level: 2,
      prompt: md`A regular hexagon is circumscribed around a circle of radius 1, so each side touches the circle. Its area is $2\sqrt3$. Give that number to two decimal places.`,
      answer: 3.46,
      tolerance: 0.01,
      hints: ["$\\sqrt3 \\approx 1.732$."],
      solution: md`The outer hexagon has area $n\tan\tfrac{\pi}{n}$ with $n=6$, which is $6\tan 30^\circ = 6 \cdot \tfrac{1}{\sqrt3} = 2\sqrt3 \approx 3.464$, so $3.46$. Together with the inner hexagon, $2.60 < \text{circle} < 3.46$.`,
    },
    {
      id: "method-of-exhaustion-12gon",
      kind: "numeric",
      level: 2,
      prompt: md`The area of a regular $n$-gon inscribed in a circle of radius 1 is $\tfrac n2 \sin\tfrac{2\pi}{n}$. Find the area for $n = 12$.`,
      answer: 3,
      hints: ["For $n = 12$ the angle is $2\\pi/12 = 30^\\circ$.", "$\\sin 30^\\circ = \\tfrac12$."],
      solution: md`$\dfrac{12}{2}\sin 30^\circ = 6 \cdot \tfrac12 = 3$.`,
    },
    {
      id: "method-of-exhaustion-lower-sum",
      kind: "numeric",
      level: 3,
      prompt: md`Cut $0 \le x \le 1$ into 5 equal strips. Under the curve $y = x^2$ place rectangles whose heights are the curve's value at the left end of each strip. What is the total area of the five rectangles?`,
      answer: 0.24,
      hints: ["Each strip has width $\\tfrac15$.", "The left ends are $0, \\tfrac15, \\tfrac25, \\tfrac35, \\tfrac45$.", "Sum $x^2$ at those points, then multiply by $\\tfrac15$."],
      solution: md`The heights are $0, \tfrac1{25}, \tfrac4{25}, \tfrac9{25}, \tfrac{16}{25}$, which sum to $\tfrac{30}{25}$. Multiplying by the width $\tfrac15$ gives $\tfrac{30}{125} = 0.24$. This is below the true area $\tfrac13$.`,
    },
    {
      id: "method-of-exhaustion-gap",
      kind: "symbolic",
      level: 3,
      prompt: md`For $y = x^2$ on $[0,1]$ with $n$ equal strips, the upper sum minus the lower sum equals what, in terms of $n$?`,
      answer: "1/n",
      variables: ["n"],
      hints: ["Upper sum is $\\tfrac{(n+1)(2n+1)}{6n^2}$ and lower sum is $\\tfrac{(n-1)(2n-1)}{6n^2}$.", "Subtract: the top becomes $(2n^2+3n+1) - (2n^2-3n+1) = 6n$."],
      solution: md`The difference is $\dfrac{(2n^2+3n+1) - (2n^2-3n+1)}{6n^2} = \dfrac{6n}{6n^2} = \dfrac1n$. It also equals the width of one strip times the height of the curve at $x=1$, which is $\tfrac1n \cdot 1$.`,
    },
    {
      id: "method-of-exhaustion-why-exact",
      kind: "choice",
      level: 2,
      prompt: md`Why is the result of the method of exhaustion exact and not just a good estimate?`,
      options: [
        "The polygons eventually become the circle.",
        "Any claimed area bigger or smaller than the answer leads to a contradiction.",
        "Archimedes measured it with a very accurate ruler.",
        "It uses infinitely many sides all at once.",
      ],
      correct: 1,
      hints: ["The Greeks avoided using infinity directly."],
      solution: md`The method assumes the area is bigger than the claimed value and finds a contradiction, then assumes it is smaller and finds another. Only the claimed value remains. It never uses an infinite process directly.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Inscribed regular n-gon in unit circle", tex: "A_{\\text{in}}=\\frac{n}{2}\\sin\\frac{2\\pi}{n}" },
      { name: "Circumscribed regular n-gon around unit circle", tex: "A_{\\text{out}}=n\\tan\\frac{\\pi}{n}" },
      { name: "Squeeze", tex: "A_{\\text{in}} < \\text{area of circle} < A_{\\text{out}}" },
      { name: "Circles and diameters (Euclid XII.2)", tex: "C_1 : C_2 = d_1^2 : d_2^2" },
    ],
    keyIdeas: [
      "Trap a curved area between inside and outside shapes with straight sides.",
      "Doubling sides removes more than half of the gap, so the gap shrinks below any size.",
      "A double contradiction (not bigger, not smaller) makes the answer exact.",
    ],
    pitfalls: [
      "It proves a value you already claim; it does not discover it.",
      "It is not an estimate: the argument excludes every other value.",
    ],
  },
  glossary: [
    { term: "inscribed polygon", plain: "A polygon drawn inside a curve with every corner on the curve.", definition: "A polygon whose vertices all lie on a given curve, such as a circle, and which lies inside it.", etymology: "Latin inscribere, 'to write in'." },
    { term: "circumscribed polygon", plain: "A polygon drawn around a curve so that each side touches the curve.", definition: "A polygon that surrounds a circle and has every side touching the circle.", etymology: "Latin circumscribere, 'to draw a line around'." },
    { term: "exhaustion", plain: "Squeezing a shape between bigger and smaller ones until the gap is used up.", definition: "Using inscribed and circumscribed shapes to trap an area, together with a proof by double contradiction.", etymology: "Latin exhaurire, 'to draw out, use up'.", origin: "The Greeks did not use this name. It comes from the 17th century." },
    { term: "double contradiction", plain: "Showing that a number is neither too big nor too small, so it must be right.", definition: "A proof that a claimed value is correct because assuming it is greater and assuming it is smaller both lead to contradictions.", etymology: "Latin contradicere, 'to speak against'." },
  ],
});
