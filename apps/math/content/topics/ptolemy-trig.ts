import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "ptolemy-trig",
  title: "Ptolemy's Theorem and the Almagest",
  strand: "geometry",
  era: "greece",
  year: 150,
  yearNote: "Almagest, c. 150 CE.",
  origin: "Claudius Ptolemy",
  prerequisites: ["hipparchus-trig"],
  difficulty: 3,
  summary: "Cyclic quadrilaterals and angle-sum formulas for chords.",
  minutes: 30,
  objectives: [
    "Explain Ptolemy's theorem for four-sided shapes with corners on a circle.",
    "Compute a missing length of a four-sided shape in a circle using the theorem.",
    "Use chord lengths to see how Ptolemy built his table from a few known values.",
  ],
  lesson: md`
> **In simple words.** Ptolemy found a rule for any four-sided shape whose corners all sit on one circle. Multiply the two diagonals together. You get the same number as the product of one pair of opposite sides plus the product of the other pair. He used the rule to build a table of chord lengths for his astronomy book, the Almagest.

## Four corners on a circle

Draw a circle and put four points on it. Join them in order to make a four-sided shape. Such a shape is called a **cyclic quadrilateral** (a four-sided shape whose corners all lie on one circle).

Every rectangle is of this kind. A square is one too, and so is any trapezoid whose two slanted sides are equal.

Label the corners $A$, $B$, $C$, $D$ in order around the circle. The sides are $AB$, $BC$, $CD$ and $DA$. The two **diagonals** (the lines joining opposite corners) are $AC$ and $BD$.

## The rule

Ptolemy's theorem (a proved statement) says

$$AC \cdot BD = AB \cdot CD + BC \cdot DA.$$

In words: diagonal times diagonal equals the product of one pair of opposite sides, plus the product of the other pair.

## A rectangle as a first test

Take a rectangle that is 6 long and 8 wide. Its corners lie on a circle, so the rule applies. Both diagonals have the same length $d$. The opposite sides are 6 and 6, and 8 and 8. So

$$d \cdot d = 6 \cdot 6 + 8 \cdot 8 = 36 + 64 = 100.$$

That gives $d = 10$. You may notice that this is the Pythagorean theorem. Indeed, for a rectangle Ptolemy's rule is the Pythagorean rule. So his theorem is a wider version of the one you already know.

> **Try it.** Use the rule on a square with side 1. Both diagonals are the same length $d$, so $d^2 = 1 + 1 = 2$. The diagonal is about 1.414.

## A trapezoid that is not a rectangle

Take a flat-topped shape with a bottom side of 10 and a top side of 4. The two slanted sides each have length 5. It sits inside a circle, because its slanted sides are equal. Both diagonals have the same length $d$. The rule gives

$$d^2 = 10 \cdot 4 + 5 \cdot 5 = 65.$$

So $d = \sqrt{65}$, about 8.06. You can check it another way. Put the bottom-left corner at $(0,0)$. The top-right corner is then at $(7, 4)$, because each slanted side moves 3 across and 4 up. The distance is $\sqrt{7^2 + 4^2} = \sqrt{65}$. It matches.

## Why it mattered: the chord table

A **chord** is a straight line joining two points on a circle. A long arc has a long chord. Ancient astronomers used chord lengths in the way we use sines (a measure from trigonometry (the study of triangles and angles)).

Ptolemy wrote the *Almagest* in about 150 CE in Alexandria. It was a great book on astronomy, and it stayed the main text for more than a thousand years. To predict where the Sun, Moon and planets would be, he needed chord lengths for many arcs. He built a table for arcs from half a degree up to 180 degrees, in steps of half a degree.

He used a circle with a diameter of 120 parts, so its radius is 60 parts. A few chords are easy to find. The chord for an arc of 60 degrees is just the radius, 60. For 90 degrees it is the side of a square inside the circle, which is $60\sqrt2 \approx 84.85$. Ptolemy's value, written in the sixty-based system of the astronomers, was $84;51,10$, which agrees.

From a few such chords, his theorem gives new ones. We will see how in the deeper part below.

:::detailed
### Chord and sine

For a circle of radius $R$ and a central angle $\theta$, the chord is $\operatorname{crd}\theta = 2R\sin(\theta/2)$. With $R = 60$ this is $120\sin(\theta/2)$. So Ptolemy's table is a table of sines in disguise, and it is the earliest extensive trigonometric table that survives. Hipparchus is said to have made an earlier chord table, but it is lost.

Some chords come from regular shapes. The hexagon gives $\operatorname{crd}60^\circ = 60$. The square gives $\operatorname{crd}90^\circ = 60\sqrt2$. The equilateral triangle gives $\operatorname{crd}120^\circ = 60\sqrt3 \approx 103.92$ (Ptolemy has $103;55,23$). The pentagon and decagon give $36^\circ$ and $72^\circ$.

### Proof of Ptolemy's theorem

Let $ABCD$ be a cyclic quadrilateral. Choose a point $E$ on the diagonal $AC$ so that $\angle ABE = \angle DBC$. Angles standing on the same arc are equal, so $\angle BAE = \angle BAC = \angle BDC$. Hence triangles $ABE$ and $DBC$ are similar, and

$$\frac{AB}{DB} = \frac{AE}{DC}, \qquad\text{so}\qquad AE \cdot DB = AB \cdot DC.$$

Also $\angle ABD = \angle ABE + \angle EBD = \angle CBD + \angle EBD = \angle EBC$, and $\angle BDA = \angle BCA$ (same arc $AB$). So triangles $ABD$ and $EBC$ are similar, and

$$\frac{AD}{EC} = \frac{BD}{BC}, \qquad\text{so}\qquad EC \cdot BD = AD \cdot BC.$$

Add the two results: $(AE + EC)\cdot BD = AB\cdot DC + AD \cdot BC$. Since $AE + EC = AC$, this is Ptolemy's theorem. This argument is the classical one; Ptolemy's own presentation in the *Almagest* is close to it.

### The difference formula for chords

Let $AD$ be a diameter of the circle, of length $2R$. Place $B$ and $C$ on one side so that the points run $A, C, B, D$, with arc $AB = \alpha$ and arc $AC = \beta$, where $\beta < \alpha$. Apply the theorem to the quadrilateral $ACBD$, whose diagonals are $AB$ and $CD$:

$$AB \cdot CD = AC \cdot BD + CB \cdot AD.$$

Here $AB = \operatorname{crd}\alpha$, $CD = \operatorname{crd}(180^\circ - \beta)$, $AC = \operatorname{crd}\beta$, $BD = \operatorname{crd}(180^\circ - \alpha)$, $CB = \operatorname{crd}(\alpha - \beta)$ and $AD = 2R$. So

$$2R\,\operatorname{crd}(\alpha-\beta) = \operatorname{crd}\alpha\,\operatorname{crd}(180^\circ-\beta) - \operatorname{crd}\beta\,\operatorname{crd}(180^\circ-\alpha).$$

Example with $R = 60$: take $\alpha = 90^\circ$ and $\beta = 60^\circ$. Then $120\,\operatorname{crd}30^\circ = 84.853 \cdot 103.923 - 60 \cdot 84.853 \approx 8818.2 - 5091.2 = 3727.0$. So $\operatorname{crd}30^\circ \approx 31.06$, and $120\sin 15^\circ \approx 31.06$ agrees. Ptolemy also proved a sum formula and a half-angle formula. From these he got the chord of $1.5^\circ$ and $0.75^\circ$, and then bounded the chord of $1^\circ$ by an inequality argument.

### What the theorem does not say

The equality holds if and only if the four points lie on a circle in that order. For any quadrilateral, only the inequality $AC\cdot BD \le AB\cdot CD + BC\cdot DA$ is true. This is called Ptolemy's inequality. A rhombus that is not a square is a good example where the equality fails, since its corners do not lie on one circle.
:::

## Quick check

1. A rectangle has sides 5 and 12. What is the length of its diagonal by Ptolemy's rule? ||| $d^2 = 5\cdot5 + 12\cdot12 = 169$, so $d = 13$.
2. Does Ptolemy's rule work for every four-sided shape? ||| No. It needs all four corners on one circle. Otherwise the two sides of the rule do not match.
3. In a circle of diameter 120, what is the chord of a 60 degree arc? ||| It is the radius, 60.
`,
  problems: [
    {
      id: "ptolemy-trig-square",
      kind: "numeric",
      level: 1,
      prompt: md`A square with side 1 has its corners on a circle. Use Ptolemy's theorem to find the diagonal, rounded to 2 decimal places.`,
      answer: 1.41,
      tolerance: 0.01,
      hints: ["Both diagonals have the same length $d$.", "$d \\cdot d = 1\\cdot1 + 1\\cdot1$."],
      solution: md`$d^2 = 1 + 1 = 2$, so $d = \sqrt2 \approx 1.41$.`,
    },
    {
      id: "ptolemy-trig-trapezoid",
      kind: "numeric",
      level: 2,
      prompt: md`A trapezoid with corners on a circle has parallel sides 10 and 4, and two equal slanted sides of 5. Find the length of a diagonal, rounded to 2 decimal places.`,
      answer: 8.06,
      tolerance: 0.01,
      hints: ["The two diagonals are equal.", "Use $d^2 = 10\\cdot4 + 5\\cdot5$."],
      solution: md`$d^2 = 40 + 25 = 65$, so $d = \sqrt{65} \approx 8.06$.`,
    },
    {
      id: "ptolemy-trig-which",
      kind: "choice",
      level: 2,
      prompt: md`Which four-sided shape is always guaranteed to have all four corners on one circle?`,
      options: ["A rhombus that is not a square", "A general parallelogram", "A rectangle", "A kite with unequal diagonals"],
      correct: 2,
      hints: ["Think of the point where the diagonals cross and the distances from it to the corners."],
      solution: md`A rectangle's diagonals are equal and cross at their midpoints, so all four corners are the same distance from that point. The other shapes can fail to have a circle through all four corners.`,
    },
    {
      id: "ptolemy-trig-chord60",
      kind: "numeric",
      level: 1,
      prompt: md`In Ptolemy's circle of diameter 120 parts, what is the chord of a $60^\circ$ arc, in parts?`,
      answer: 60,
      hints: ["The triangle formed by the two radii and the chord has a $60^\circ$ angle at the centre.", "The two radii are equal, so the other two angles are equal as well."],
      solution: md`The triangle has angles $60^\circ$, $60^\circ$, $60^\circ$, so it is equilateral. The chord equals the radius, 60.`,
    },
    {
      id: "ptolemy-trig-chord90",
      kind: "numeric",
      level: 3,
      prompt: md`In a circle of diameter 120 parts, find the chord of a $90^\circ$ arc, rounded to 2 decimal places.`,
      answer: 84.85,
      tolerance: 0.01,
      hints: ["The chord is the side of a square drawn inside the circle.", "The square's diagonal is the diameter, 120."],
      solution: md`Side $s$ of the square satisfies $s^2 + s^2 = 120^2$, so $s = 120/\sqrt2 = 60\sqrt2 \approx 84.85$.`,
    },
    {
      id: "ptolemy-trig-chord",
      kind: "symbolic",
      level: 3,
      prompt: md`A circle has radius $r$. Write the length of the chord that cuts off a central angle $t$ (in radians).`,
      answer: "2*r*sin(t/2)",
      variables: ["r", "t"],
      hints: ["Split the chord's triangle into two right triangles.", "Each half-chord is $r\\sin(t/2)$."],
      solution: md`Drop a line from the centre to the chord's midpoint. Each half-chord is $r\sin(t/2)$, so the chord is $2r\sin(t/2)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Ptolemy's theorem", tex: "AC\\cdot BD = AB\\cdot CD + BC\\cdot DA" },
      { name: "Chord length", tex: "\\operatorname{crd}\\theta = 2R\\sin\\frac{\\theta}{2}" },
      { name: "Chord difference", tex: "2R\\operatorname{crd}(\\alpha-\\beta)=\\operatorname{crd}\\alpha\\operatorname{crd}(180^\\circ-\\beta)-\\operatorname{crd}\\beta\\operatorname{crd}(180^\\circ-\\alpha)" },
      { name: "Ptolemy's inequality", tex: "AC\\cdot BD \\le AB\\cdot CD + BC\\cdot DA" },
    ],
    keyIdeas: [
      "Diagonals multiplied equal the sum of the products of opposite sides, when the corners lie on a circle.",
      "For a rectangle the theorem becomes the Pythagorean theorem.",
      "Chord tables are sine tables in another form, and the theorem builds new chords from old ones.",
    ],
    pitfalls: [
      "The equality needs all four corners on one circle, in order.",
      "Multiply opposite sides, not neighbouring sides.",
    ],
  },
  glossary: [
    { term: "cyclic quadrilateral", plain: "A four-sided shape whose four corners all lie on one circle.", definition: "A quadrilateral that can be inscribed in a circle; its opposite angles add up to 180 degrees.", etymology: "Greek kyklos, 'circle', and Latin quadri-, 'four', plus latus, 'side'." },
    { term: "Almagest", plain: "Ptolemy's great book of astronomy, written in Alexandria about 150 CE.", definition: "Ptolemy's thirteen-book work on mathematical astronomy, including the chord table and the model of planetary motion that dominated astronomy for over a thousand years.", etymology: "From Arabic al-majisti, from the Greek megiste, 'greatest'; the Greek title is Mathematike Syntaxis." },
    { term: "Ptolemy's theorem", plain: "In a four-sided shape on a circle, the product of the diagonals equals the sum of the products of opposite sides.", definition: "For a cyclic quadrilateral ABCD, AC·BD = AB·CD + BC·DA.", origin: "Used and proved by Ptolemy in the Almagest, c. 150 CE." },
  ],
});
