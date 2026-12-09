import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "law-of-cosines",
  title: "Law of Sines and Cosines",
  strand: "geometry",
  era: "renaissance",
  year: 1427,
  yearNote: "Euclid II.12-13 (c. 300 BCE) give a geometric form; al-Kashi (1427) states it computationally; the law of sines is due to Islamic astronomers c. 1000 CE.",
  origin: "Al-Kashi and earlier Islamic astronomers",
  prerequisites: ["ptolemy-trig"],
  difficulty: 3,
  summary: "Solving any triangle.",
  minutes: 30,
  objectives: [
    "Explain how the law of cosines extends the Pythagorean rule to any triangle.",
    "Compute a missing side or angle with the law of cosines and the law of sines.",
    "Use the right law for each kind of given information (two sides and the angle between, three sides, or two angles and a side).",
  ],
  lesson: md`
> **In simple words.** These two laws let you find the unknown sides and angles of any triangle from a few known ones. The law of cosines extends the Pythagorean rule to triangles with no right angle. The law of sines compares each side with the angle opposite it.

## Why we need more than Pythagoras

The Pythagorean rule says $c^2 = a^2 + b^2$, but only for a right triangle (one with a square corner). Astronomers, surveyors and navigators meet triangles of every shape. They can measure angles with instruments, but they cannot walk to the distant ends of a side.

They needed rules that turn angle readings into lengths. Two such rules do the job. Both use the **sine** and **cosine** of an angle. In a right triangle, the sine of an angle is the opposite side divided by the longest side, and the cosine is the adjacent side divided by the longest side. A calculator gives these numbers for any angle. Work in degrees below.

## Labels

Call the corners $A$, $B$, $C$. Call the side opposite each corner $a$, $b$, $c$. So side $a$ faces corner $A$, and so on.

## The law of cosines

$$c^2 = a^2 + b^2 - 2ab\cos C.$$

Here $C$ is the angle between sides $a$ and $b$. Picture two sticks of lengths $a$ and $b$ joined by a hinge. The angle $C$ is how wide the hinge is open. Then $c$ is the gap between the free ends.

- If $C = 90^\circ$, then $\cos C = 0$, and the rule is the Pythagorean rule.
- If $C$ is smaller than $90^\circ$, then $\cos C$ is positive, so $c$ is shorter than the right-angle value.
- If $C$ is larger than $90^\circ$, then $\cos C$ is negative, so $c$ is longer.

**Worked example: two sides and the angle between.** Let $a = 5$, $b = 8$ and $C = 60^\circ$. Since $\cos 60^\circ = 0.5$,

$$c^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot 0.5 = 89 - 40 = 49,$$

so $c = 7$.

**Worked example: an open hinge.** Let $a = 3$, $b = 5$ and $C = 120^\circ$. Now $\cos 120^\circ = -0.5$, so

$$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot (-0.5) = 34 + 15 = 49,$$

and again $c = 7$.

**Worked example: three sides, find an angle.** The rule can be turned around: $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$. For a triangle with sides 5, 8 and 7, the angle opposite the side 7 has

$$\cos C = \frac{25 + 64 - 49}{80} = \frac{40}{80} = 0.5,$$

so $C = 60^\circ$.

> **Try it.** A triangle has sides 5, 8 and 7. Use the turned-around rule to find the angle opposite side 5. You should get about $38.2^\circ$.

## The law of sines

$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}.$$

Each side divided by the sine of its opposite angle gives the same number. Use it when you know two angles and one side, or when you know a side and its opposite angle.

**Worked example.** In a triangle, $A = 30^\circ$, $B = 45^\circ$ and $a = 10$. Then

$$b = \frac{a \sin B}{\sin A} = \frac{10 \times 0.7071}{0.5} \approx 14.14.$$

The third angle is $C = 180^\circ - 30^\circ - 45^\circ = 105^\circ$.

## Which law to use

| You know | Use |
|---|---|
| Two sides and the angle between them | Cosines |
| Three sides | Cosines (to find an angle) |
| Two angles and any side | Sines (the third angle is 180° minus the other two) |
| Two sides and an angle not between them | Sines, with care (see below) |

## A short history

Euclid's *Elements* (II.12 and II.13, around 300 BCE) states the idea in geometric form, with squares and rectangles, one case for obtuse (wide) angles and one for acute (narrow) ones. Islamic astronomers developed the law of sines around the year 1000, and historians disagree about which of several scholars deserves the main credit. In 1427 Jamshid al-Kashi stated the law of cosines in a form ready for numerical calculation. In France it is still called the theorem of al-Kashi. A theorem (a rule that has been proved) can carry a person's name.

:::detailed
### Proofs and cautions

**Proof of the law of cosines.** Put corner $C$ at the origin, side $a$ along the horizontal axis, so $B = (a, 0)$. Then $A = (b\cos C,\ b\sin C)$. The squared distance from $A$ to $B$ is

$$c^2 = (b\cos C - a)^2 + (b \sin C)^2 = b^2(\cos^2 C + \sin^2 C) - 2ab\cos C + a^2.$$

Since $\cos^2 C + \sin^2 C = 1$, this gives $c^2 = a^2 + b^2 - 2ab\cos C$. The same formula holds for obtuse angles, where $\cos C < 0$. Euclid's two propositions are the two sign cases.

**Proof idea of the law of sines.** Drop a perpendicular of length $h$ from $A$ to side $a$. Then $h = b \sin C = c\sin B$, so $b/\sin B = c/\sin C$. The same argument with another corner gives the rest. Each common ratio equals $2R$, where $R$ is the radius of the circle through all three corners.

**The ambiguous case.** If you know sides $a$, $b$ and angle $A$ (not between them), there can be zero, one or two triangles. The law of sines gives $\sin B$, and both $B$ and $180^\circ - B$ may be possible. Check whether the angle sum stays below $180^\circ$.

**Numerical care.** For very small or very large angles the turned-around cosine rule loses accuracy. This matters in surveying and astronomy. Al-Kashi's concern with calculation was one reason his statement was so useful.

**Attribution.** The history of the law of sines involves several scholars, among them Abu al-Wafa, al-Khujandi, Ibn Iraq and al-Biruni. Historians do not agree on a single discoverer. Both laws are used with the table of chords and sines from the previous topic.
:::

## Quick check

1. Sides $a = 6$, $b = 8$ and angle $C = 90^\circ$. Find $c$. ||| $\cos 90^\circ = 0$, so $c^2 = 36 + 64 = 100$ and $c = 10$.
2. A triangle has angles $40^\circ$ and $75^\circ$. What is the third angle? ||| $180^\circ - 40^\circ - 75^\circ = 65^\circ$.
3. Which law do you use when you know three sides and want an angle? ||| The law of cosines, turned around: $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$.
`,
  problems: [
    {
      id: "law-of-cosines-side",
      kind: "numeric",
      level: 2,
      prompt: md`In a triangle, $a = 6$, $b = 10$ and the angle between them is $C = 60^\circ$. Find $c$, rounded to 2 decimals.`,
      answer: 8.72,
      tolerance: 0.01,
      hints: ["$\\cos 60^\\circ = 0.5$.", "$c^2 = 36 + 100 - 2\\cdot 6\\cdot 10\\cdot 0.5$."],
      solution: md`$c^2 = 36 + 100 - 60 = 76$, so $c = \sqrt{76} \approx 8.72$.`,
    },
    {
      id: "law-of-cosines-obtuse",
      kind: "numeric",
      level: 2,
      prompt: md`In a triangle, $a = 3$, $b = 5$ and the angle between them is $C = 120^\circ$. Find $c$.`,
      answer: 7,
      hints: ["$\\cos 120^\\circ = -0.5$.", "The minus signs make the last term positive."],
      solution: md`$c^2 = 9 + 25 - 2\cdot3\cdot5\cdot(-0.5) = 34 + 15 = 49$, so $c = 7$.`,
    },
    {
      id: "law-of-cosines-angle",
      kind: "numeric",
      level: 3,
      prompt: md`A triangle has sides 5, 8 and 7. Find the angle opposite the side of length 7, in degrees.`,
      answer: 60,
      unit: "degrees",
      hints: ["Use $\\cos C = \\dfrac{a^2+b^2-c^2}{2ab}$ with $c = 7$.", "Compute $\\dfrac{25 + 64 - 49}{80}$."],
      solution: md`$\cos C = \dfrac{25+64-49}{80} = 0.5$, so $C = 60^\circ$.`,
    },
    {
      id: "law-of-cosines-sines",
      kind: "numeric",
      level: 2,
      prompt: md`In a triangle, $A = 30^\circ$, $B = 45^\circ$ and $a = 10$. Find side $b$, rounded to 2 decimals.`,
      answer: 14.14,
      tolerance: 0.01,
      hints: ["Use $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.", "$\\sin 30^\\circ = 0.5$ and $\\sin 45^\\circ \\approx 0.7071$."],
      solution: md`$b = \dfrac{10 \sin 45^\circ}{\sin 30^\circ} = \dfrac{7.071}{0.5} \approx 14.14$. This equals $10\sqrt2$.`,
    },
    {
      id: "law-of-cosines-right",
      kind: "choice",
      level: 1,
      prompt: md`What does the law of cosines become when $C = 90^\circ$?`,
      options: ["$c^2 = a^2 + b^2 + 2ab$", "$c = a + b$", "$c^2 = a^2 + b^2$", "$c^2 = 2ab$"],
      correct: 2,
      hints: ["What is $\\cos 90^\\circ$?"],
      solution: md`$\cos 90^\circ = 0$, so the last term vanishes and $c^2 = a^2 + b^2$, the Pythagorean rule.`,
    },
    {
      id: "law-of-cosines-choose",
      kind: "choice",
      level: 2,
      prompt: md`You know two sides of a triangle and the angle between them. Which law lets you find the third side directly?`,
      options: ["The law of sines", "The law of cosines", "Neither: you need a third angle", "Only the Pythagorean rule"],
      correct: 1,
      hints: ["The law of sines needs a side together with its opposite angle."],
      solution: md`The law of cosines uses exactly that information: $c^2 = a^2 + b^2 - 2ab\cos C$. The law of sines would need an opposite side-angle pair.`,
    },
    {
      id: "law-of-cosines-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write $c^2$ in terms of $a$, $b$ and the angle $x$ between them (in radians, so use cos(x)).`,
      answer: "a^2+b^2-2*a*b*cos(x)",
      variables: ["a", "b", "x"],
      hints: ["Start from the Pythagorean rule and add a correction term."],
      solution: md`The law of cosines gives $c^2 = a^2 + b^2 - 2ab\cos x$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Law of cosines", tex: "c^2 = a^2 + b^2 - 2ab\\cos C" },
      { name: "Angle from three sides", tex: "\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}" },
      { name: "Law of sines", tex: "\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}" },
      { name: "Angle sum", tex: "A + B + C = 180^\\circ" },
    ],
    keyIdeas: [
      "The law of cosines is Pythagoras plus a correction term that depends on the angle between the two sides.",
      "Use cosines for two sides and the included angle, or for three sides; use sines when you have an opposite side-angle pair.",
      "Euclid had geometric versions of the cosine law; al-Kashi (1427) made it computational; the law of sines is from Islamic astronomy around 1000 CE.",
    ],
    pitfalls: [
      "Pythagoras works only for right angles.",
      "The angle in the law of cosines must be the one between the two known sides, opposite the third.",
      "Two sides and a non-included angle can give two different triangles.",
    ],
  },
  glossary: [
    { term: "law of cosines", plain: "A rule linking all three sides of a triangle to one of its angles.", definition: "$c^2 = a^2 + b^2 - 2ab\\cos C$, where $C$ is the angle opposite side $c$.", origin: "Geometric forms in Euclid II.12-13; stated in calculable form by al-Kashi in 1427." },
    { term: "sinus", plain: "The Latin word that gave us 'sine'.", definition: "Latin sinus, 'fold' or 'bay', used to translate the Arabic jayb, itself derived from Sanskrit jya, 'bowstring'.", etymology: "Sanskrit jya (chord), Arabic jiba or jayb, Latin sinus.", origin: "Traditionally credited to twelfth-century Latin translators of Arabic works." },
    { term: "triangulation", plain: "Finding distances by measuring angles in a net of triangles.", definition: "Locating points and finding lengths by measuring angles and one known baseline in a chain of triangles.", etymology: "From Latin triangulum, 'triangle'." },
  ],
});
