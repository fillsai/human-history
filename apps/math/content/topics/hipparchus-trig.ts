import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "hipparchus-trig",
  title: "Chord Tables and Early Trigonometry",
  strand: "geometry",
  era: "greece",
  year: -150,
  yearNote: "Hipparchus' chord table, c. 150 BCE; his works are lost and known through Ptolemy.",
  origin: "Hipparchus of Nicaea",
  prerequisites: ["pythagorean-theorem", "babylonian-sexagesimal"],
  difficulty: 3,
  summary: "Relating arcs and chords: trigonometry for astronomy.",
  minutes: 25,
  objectives: [
    "Explain what a chord is and how a chord table links angles to lengths.",
    "Compute chords for 60, 90, 120 and 180 degrees in a circle of radius 60.",
    "Use a chord to find a side of a right triangle and relate chords to sines.",
  ],
  lesson: md`
> **In simple words.** Hipparchus made a table that tells you how long a straight line is when it joins two points on a circle a given angle apart. That line is called a chord. With such a table, questions about angles in the sky become questions about lengths in triangles.

## Arcs and chords

Draw a circle with centre $O$. Pick two points $A$ and $B$ on it. The curved piece of the circle between them is an **arc**. The straight line from $A$ to $B$ is a **chord**.

The angle $\theta$ at the centre between $OA$ and $OB$ decides both. The larger the angle, the longer the arc and the longer the chord. We write the chord as $\operatorname{crd}\theta$.

The Greek astronomers measured circles in degrees: 360 of them for the full turn. They split each degree into 60 minutes, as the Babylonians did with their base-60 numbers. They also set the radius to 60 units, so that the lengths could use the same base-60 system.

## Chords you can find by hand

With radius $R = 60$, a few chords follow from facts you already know.

**60 degrees.** The triangle $OAB$ has two sides of length 60 and a 60 degree angle between them. Such a triangle has all three sides equal. So $\operatorname{crd} 60^\circ = 60$.

**180 degrees.** The two points are opposite ends of a diameter. The chord is the diameter, so $\operatorname{crd} 180^\circ = 120$.

**90 degrees.** Triangle $OAB$ has a square corner at $O$ and two sides of 60. Use the Pythagorean theorem (the rule for the long side of a right triangle):

$$\operatorname{crd} 90^\circ = \sqrt{60^2 + 60^2} = 60\sqrt2 \approx 84.85.$$

**120 degrees.** A neat fact: if you join a point on the circle to both ends of a diameter, you get a right angle. Take $A$ and $B$ at 120 degrees, and call $D$ the point opposite $A$. The chord $AB$ and the chord $BD$ (which spans the other $60^\circ$) form a right triangle with the diameter. So

$$\operatorname{crd}^2 120^\circ = 120^2 - \operatorname{crd}^2 60^\circ = 14400 - 3600 = 10800,$$

and $\operatorname{crd} 120^\circ = 60\sqrt3 \approx 103.92$.

This gives a general rule for two arcs that add up to 180 degrees:

$$\operatorname{crd}^2\theta + \operatorname{crd}^2(180^\circ - \theta) = 120^2.$$

## Filling the whole table

Extra rules let you build more of the table. One rule says how to get the chord of half an angle from the chord of the angle that completes it to 180 degrees. Another adds and subtracts angles. Starting from the few chords above, these rules produce chords for every half degree.

Hipparchus is said to have compiled such a table in twelve books on chords, but those books are lost. We know of his work mostly from later writers. The oldest full table that survives is in Ptolemy's *Almagest* (about 150 CE), with radius 60 and steps of half a degree.

## Using the table

Say a right triangle has a hypotenuse (its longest side) of 100 and a 30 degree angle. How long is the side opposite that angle?

The side opposite is the hypotenuse times the chord of twice the angle, divided by the diameter. The chord for $2 \cdot 30^\circ = 60^\circ$ is 60. Because the table has radius 60, the diameter is 120. So

$$\text{opposite} = 100 \cdot \frac{60}{120} = 50.$$

This matches what we know: the side opposite 30 degrees is half the hypotenuse.

For 45 degrees, the chord of $90^\circ$ is $84.85$, so the opposite side is $100 \cdot 84.85/120 \approx 70.71$.

> **Try it.** Use the chord for $60^\circ$ to find the side opposite a 30 degree angle in a right triangle with hypotenuse 80. Then use the chord for $90^\circ$ to find the side opposite a 45 degree angle.

:::detailed
### Chords and the sine

In a circle of radius $R$, the chord of a central angle $\theta$ is

$$\operatorname{crd}\theta = 2R\sin\frac{\theta}{2}.$$

So a chord is twice the modern sine of the half angle, scaled by $R$. Conversely $\sin\alpha = \operatorname{crd}(2\alpha)/(2R)$. A right triangle with hypotenuse $h$ and angle $\alpha$ has opposite side $h\sin\alpha = h\,\operatorname{crd}(2\alpha)/(2R)$, which is the rule used above.

The word *sine* has a long path. The Sanskrit *jya* ("bowstring", a half-chord) was used in Indian astronomy. Arabic writers borrowed it as *jiba*, which was later read as the Arabic word *jayb*, "fold". Latin translators then wrote *sinus*, "fold" or "bay". This story is the one usually told. Details of who made which step are partly uncertain.

### The identity and the halving rule

If $\theta$ is an angle at the centre and $D$ is the point opposite $A$, then the angle at $B$ in triangle $ABD$ is a right angle. This gives

$$\operatorname{crd}^2\theta + \operatorname{crd}^2(180^\circ-\theta) = (2R)^2.$$

Combined with a rule for the chord of the half angle,

$$\operatorname{crd}^2\frac{\theta}{2} = R\,\bigl(2R - \operatorname{crd}(180^\circ-\theta)\bigr),$$

the chord of $30^\circ$ follows from $120^\circ$. With $R = 60$: $\operatorname{crd}^2 30^\circ = 60(120 - 103.923) \approx 964.6$, and $\operatorname{crd} 30^\circ \approx 31.06$. Ptolemy's table gives $31;3$ in base 60 (that is $31 + 3/60$).

Ptolemy's theorem on the sides and diagonals of a cyclic quadrilateral gives the addition and subtraction rules.

### What we know about Hipparchus

Hipparchus of Nicaea worked in the second century BCE, with observations dated between about 147 and 127 BCE, much of it on the island of Rhodes. Most of what we know comes from Ptolemy, who quotes him, and from commentaries. The claim that he wrote twelve books on chords comes from Theon of Alexandria, writing about 500 years later.

Because his own table is lost, historians disagree about exactly how it was laid out or computed. It is also uncertain how much of Ptolemy's table is Hipparchus' own work. Hipparchus is also credited with discovering the slow shift of the equinox points (precession) and with using Babylonian records. The 360 degree circle and base-60 arithmetic reached Greek astronomy from Babylonian sources, and he is often named as the one who made them standard.
:::

## Quick check

1. In a circle of radius 60, how long is the chord that spans $60^\circ$? ||| The triangle formed with the centre has all sides equal, so the chord is 60.
2. In a circle of radius 60, how long is the chord that spans $180^\circ$? ||| It is the diameter: $2 \cdot 60 = 120$.
3. Why does the table for $90^\circ$ use the Pythagorean theorem? ||| The two radii meet at a right angle, so the chord is the long side of a right triangle with legs 60 and 60: $60\sqrt2 \approx 84.85$.
`,
  problems: [
    {
      id: "hipparchus-trig-sixty",
      kind: "numeric",
      level: 1,
      prompt: md`In a circle of radius 60, what is the length of the chord that spans $60^\circ$ at the centre?`,
      answer: 60,
      hints: ["The two radii and the chord form a triangle with a $60^\circ$ angle and two equal sides."],
      solution: md`The other two angles of the triangle are equal, so each is $60^\circ$. The triangle has equal sides and the chord is 60.`,
    },
    {
      id: "hipparchus-trig-diameter",
      kind: "numeric",
      level: 1,
      prompt: md`In a circle of radius 60, what is the length of the chord that spans $180^\circ$?`,
      answer: 120,
      hints: ["Which chord passes through the centre?"],
      solution: md`The chord is a diameter, so it is $2 \cdot 60 = 120$.`,
    },
    {
      id: "hipparchus-trig-ninety",
      kind: "numeric",
      level: 2,
      prompt: md`In a circle of radius 60, find the chord that spans $90^\circ$. Round to 2 decimal places.`,
      answer: 84.85,
      tolerance: 0.01,
      hints: ["The two radii meet at a right angle.", "Use the Pythagorean theorem with legs 60 and 60."],
      solution: md`$\sqrt{60^2 + 60^2} = 60\sqrt2 \approx 84.85$.`,
    },
    {
      id: "hipparchus-trig-onetwenty",
      kind: "numeric",
      level: 2,
      prompt: md`In a circle of radius 60, find the chord that spans $120^\circ$. Round to 2 decimal places.`,
      answer: 103.92,
      tolerance: 0.01,
      hints: ["Use $\\operatorname{crd}^2\\theta + \\operatorname{crd}^2(180^\\circ-\\theta) = 120^2$ with $\\theta = 120^\\circ$.", "You already know the chord for $60^\\circ$."],
      solution: md`$\operatorname{crd}^2 120^\circ = 120^2 - 60^2 = 10800$, so the chord is $60\sqrt3 \approx 103.92$.`,
    },
    {
      id: "hipparchus-trig-identity",
      kind: "choice",
      level: 2,
      prompt: md`In a circle of radius $R$, two angles $\theta$ and $180^\circ - \theta$ are taken at the centre. What is $\operatorname{crd}^2\theta + \operatorname{crd}^2(180^\circ - \theta)$?`,
      options: ["$R^2$", "$2R^2$", "$4R^2$", "$\\pi R^2$"],
      correct: 2,
      hints: ["The two chords and a diameter form a right triangle."],
      solution: md`The two chords are the legs of a right triangle whose hypotenuse is the diameter $2R$, so the sum of squares is $(2R)^2 = 4R^2$.`,
    },
    {
      id: "hipparchus-trig-crd",
      kind: "symbolic",
      level: 3,
      prompt: md`In a circle of radius 1, the angle at the centre is $t$ (in radians). Write the chord length in terms of $t$.`,
      answer: "2*sin(t/2)",
      variables: ["t"],
      hints: ["Split the isosceles triangle in two with a line from the centre to the middle of the chord.", "Each half is a right triangle with hypotenuse 1 and angle $t/2$."],
      solution: md`Half the chord is $\sin(t/2)$ in a unit circle, so the chord is $2\sin(t/2)$.`,
    },
    {
      id: "hipparchus-trig-side",
      kind: "numeric",
      level: 3,
      prompt: md`A right triangle has hypotenuse 100 and a $45^\circ$ angle. Using the chord $\operatorname{crd}90^\circ \approx 84.85$ from the radius-60 table, find the opposite side. Round to 2 decimal places.`,
      answer: 70.71,
      tolerance: 0.01,
      hints: ["Opposite $=$ hypotenuse $\\times \\operatorname{crd}(2\\alpha)/120$."],
      solution: md`$100 \cdot 84.85/120 \approx 70.71$. The exact value is $100/\sqrt2 \approx 70.71$.`,
    },
    {
      id: "hipparchus-trig-source",
      kind: "choice",
      level: 1,
      prompt: md`Why do historians rely on Ptolemy to learn about Hipparchus' chord table?`,
      options: [
        "Hipparchus never made a table",
        "Hipparchus' own writings on chords are lost",
        "Ptolemy lived before Hipparchus",
        "The table was written in a language we cannot read",
      ],
      correct: 1,
      hints: ["Think about which texts survive."],
      solution: md`Hipparchus' work on chords is lost. Ptolemy, who lived about three centuries later, preserved a full table and refers to his predecessor.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Chord and sine", tex: "\\operatorname{crd}\\theta=2R\\sin\\frac{\\theta}{2}" },
      { name: "Supplementary chords", tex: "\\operatorname{crd}^2\\theta+\\operatorname{crd}^2(180^\\circ-\\theta)=(2R)^2" },
      { name: "Chords for R = 60", tex: "\\operatorname{crd}60^\\circ=60,\\ \\operatorname{crd}90^\\circ=60\\sqrt2,\\ \\operatorname{crd}120^\\circ=60\\sqrt3,\\ \\operatorname{crd}180^\\circ=120" },
      { name: "Opposite side from the table", tex: "\\text{opposite}=h\\cdot\\frac{\\operatorname{crd}(2\\alpha)}{2R}" },
    ],
    keyIdeas: [
      "A chord is the straight line across a circle between two points.",
      "A sine is half a chord, for double the angle, divided by the radius.",
      "Tables of chords let astronomers solve triangles by lookup.",
    ],
    pitfalls: [
      "A chord for angle theta corresponds to sine of theta over 2, not sine of theta.",
      "Chord tables here use radius 60; change the radius and every length scales.",
    ],
  },
  glossary: [
    { term: "chord table", plain: "A list that gives the straight-line length across a circle for each angle at the centre.", definition: "A table of crd θ for a fixed circle radius; Ptolemy's, in the Almagest, uses radius 60 and steps of half a degree.", origin: "Hipparchus is traditionally credited with the first such table, c. 150 BCE; his own table is lost." },
    { term: "arc of a circle", plain: "A curved piece of a circle between two points on it.", definition: "A connected part of the circumference of a circle.", etymology: "Latin arcus, 'bow'." },
    { term: "half-chord", plain: "Half of a chord, which is what the modern sine measures.", definition: "Half the chord of a doubled angle; in a circle of radius R it equals R sin α.", etymology: "Sanskrit jyā, 'bowstring' was used for it in India; Latin sinus, 'fold', later gave 'sine'." },
  ],
});
