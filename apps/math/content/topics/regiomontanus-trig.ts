import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "regiomontanus-trig",
  title: "Trigonometry as a Science",
  strand: "geometry",
  era: "renaissance",
  year: 1464,
  yearNote: "De triangulis omnimodis, written 1464, published 1533.",
  origin: "Regiomontanus",
  prerequisites: ["law-of-cosines"],
  difficulty: 3,
  summary: "Plane and spherical trigonometry organised on their own terms.",
  minutes: 28,
  objectives: [
    "Explain how Regiomontanus turned scattered triangle rules into a subject of its own.",
    "Compute missing sides of a flat triangle with the law of sines and the law of cosines.",
    "Use the spherical rule to find a side of a triangle drawn on a sphere, and explain why its angles add to more than 180 degrees.",
  ],
  lesson: md`
> **In simple words.** Regiomontanus gathered the rules about triangles into one organised book of their own, apart from astronomy. It covers flat triangles and triangles drawn on a sphere. This made the subject easier to teach and to use.

## Triangles before and after

**Trigonometry** is the study of how the sides and angles of a triangle are linked. For centuries it lived inside books on astronomy. Ptolemy's *Almagest* (about 150 CE) used it to work with the sky, and scholars in India and the Islamic world took it much further. There the tools were mixed in with star tables and sky problems.

Johannes Müller of Königsberg (1436 to 1476) is known as **Regiomontanus**, a Latin form of the name of his town. In 1464 he wrote *De triangulis omnimodis* ("On triangles of every kind"). The book was printed only in 1533, long after he died.

It has five parts. The first two deal with flat triangles. The last three deal with triangles on a sphere. The point is that the subject stands on its own. You learn the rules first and then apply them to stars, ships or land.

Think of pulling tools out of a messy drawer and laying them out in a labelled toolbox. Regiomontanus did not discover every tool. His achievement was the order and the clear proofs.

## Tool 1: the law of sines

In any flat triangle, call the sides $a$, $b$, $c$. Call the angles opposite them $A$, $B$, $C$. The **law of sines** says that each side divided by the sine of its opposite angle gives the same number:

$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}.$$

Worked example. Let $A = 40^\circ$, $B = 60^\circ$ and $a = 10$. Then

$$b = \frac{a \sin B}{\sin A} = \frac{10 \times 0.8660}{0.6428} \approx 13.47.$$

The bigger angle $B$ faces the bigger side $b$, as it should.

## Tool 2: the law of cosines

The **law of cosines** works when you know two sides and the angle between them. The **cosine** is the sideways partner of the sine. The rule is

$$c^2 = a^2 + b^2 - 2ab\cos C.$$

Worked example. Take $a = 7$, $b = 8$ and $C = 60^\circ$. Since $\cos 60^\circ = 0.5$,

$$c^2 = 49 + 64 - 2\cdot 7\cdot 8 \cdot 0.5 = 57, \qquad c = \sqrt{57} \approx 7.55.$$

If $C$ were $90^\circ$, the cosine would be 0 and this rule would shrink to the Pythagorean rule for right triangles, $c^2 = a^2 + b^2$.

> **Try it.** A flat triangle has angles of $50^\circ$ and $60^\circ$. The third angle is $180^\circ - 50^\circ - 60^\circ = 70^\circ$. Check that the three angles add to $180^\circ$.

## Triangles on a ball

Now draw a triangle on the surface of a globe. Its sides are not straight. They are arcs of **great circles**, the biggest circles you can draw on a sphere, like the equator. We measure such a side as an angle at the centre of the ball.

Here the angles of a triangle do not add to $180^\circ$. They add to more. Take the corner of the globe cut out by the equator and two lines of longitude $90^\circ$ apart that run from the north pole. Its three angles are all $90^\circ$, and they add to $270^\circ$. This is the common confusion: the $180^\circ$ rule is a fact about flat paper only.

Regiomontanus gave rules for these curved triangles. Here is the one for a corner of $90^\circ$. With sides $a$ and $b$ meeting at that corner, the third side $c$ obeys

$$\cos c = \cos a \cdot \cos b.$$

Worked example. Let $a = 60^\circ$ and $b = 45^\circ$. Then $\cos c = 0.5 \times 0.7071 = 0.3536$. So $c \approx 69.3^\circ$.

Notice that $c$ is larger than both $a$ and $b$, but smaller than $a + b = 105^\circ$. Sailors and astronomers needed such calculations for positions on the round Earth and in the sky.

:::detailed
### Details and caveats

**Spherical law of cosines (for sides).** For a spherical triangle with sides $a, b, c$ (as central angles on the unit sphere) and angle $C$ opposite $c$,

$$\cos c = \cos a \cos b + \sin a \sin b \cos C.$$

For $C = 90^\circ$ this gives the rule used above. For very small triangles, $\cos x \approx 1 - x^2/2$ and the formula turns into the flat law of cosines. In the first example, $\cos c = \cos 60^\circ \cos 45^\circ$ gives $c = \arccos(0.35355) \approx 69.295^\circ$.

**Spherical law of sines.** $\dfrac{\sin a}{\sin A} = \dfrac{\sin b}{\sin B} = \dfrac{\sin c}{\sin C}$.

**Angle sum.** The sum $A + B + C$ of a spherical triangle lies strictly between $180^\circ$ and $540^\circ$. The excess $E = A + B + C - 180^\circ$ (in radians) times $R^2$ is the area of the triangle on a sphere of radius $R$. This result is named for Albert Girard (1629), well after Regiomontanus. For the corner of the globe above, $E = 90^\circ = \pi/2$, and the area is $\tfrac{\pi}{2}R^2$, which is one eighth of $4\pi R^2$.

**Law of sines, flat case.** One proof drops a height $h$ from a vertex to the opposite side. Then $h = b\sin A = a \sin B$, and dividing by $\sin A \sin B$ gives $a/\sin A = b/\sin B$.

**Attribution.** The sine rule and several spherical rules were known before Regiomontanus, for example to scholars such as Abu al-Wafa, al-Biruni and Nasir al-Din al-Tusi. Historians stress that his book is a systematic, self-contained treatment in Latin that spread in print and influenced Copernicus-era astronomers. Claims about which exact rule was first stated by whom are debated, so be careful with "first" wording.
:::

## Quick check

1. A flat triangle has angles of $50^\circ$ and $60^\circ$. What is the third angle? ||| $180^\circ - 50^\circ - 60^\circ = 70^\circ$.
2. In a flat triangle, $a = 10$, $A = 40^\circ$, $B = 60^\circ$. Is side $b$ longer or shorter than $a$? ||| Longer, since $B > A$. In fact $b \approx 13.47$.
3. A triangle on a sphere has three right angles. What do its angles add up to? ||| $270^\circ$, more than $180^\circ$.
`,
  problems: [
    {
      id: "regiomontanus-trig-law-of-sines",
      kind: "numeric",
      level: 2,
      prompt: md`In a flat triangle, $A = 40^\circ$, $B = 60^\circ$ and $a = 10$. Find side $b$. Round to 2 decimals.`,
      answer: 13.47,
      tolerance: 0.01,
      hints: ["Use $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.", "$\\sin 60^\\circ \\approx 0.8660$ and $\\sin 40^\\circ \\approx 0.6428$."],
      solution: md`$b = \dfrac{a\sin B}{\sin A} = \dfrac{10 \times 0.8660}{0.6428} \approx 13.47$.`,
    },
    {
      id: "regiomontanus-trig-law-of-cosines",
      kind: "numeric",
      level: 2,
      prompt: md`A flat triangle has sides $a = 7$ and $b = 8$ with angle $C = 60^\circ$ between them. Find $c$. Round to 2 decimals.`,
      answer: 7.55,
      tolerance: 0.01,
      hints: ["Use $c^2 = a^2 + b^2 - 2ab\\cos C$.", "$\\cos 60^\\circ = 0.5$."],
      solution: md`$c^2 = 49 + 64 - 2\cdot7\cdot8\cdot0.5 = 57$, so $c = \sqrt{57} \approx 7.55$.`,
    },
    {
      id: "regiomontanus-trig-spherical-side",
      kind: "numeric",
      level: 3,
      prompt: md`On a sphere, a triangle has a $90^\circ$ corner between sides $a = 60^\circ$ and $b = 45^\circ$ (sides measured as angles at the centre). Using $\cos c = \cos a\cos b$, find $c$ in degrees. Round to 1 decimal.`,
      answer: 69.3,
      tolerance: 0.1,
      unit: "degrees",
      hints: ["Compute $\\cos 60^\\circ \\cdot \\cos 45^\\circ$ first.", "Then take the inverse cosine of the product."],
      solution: md`$\cos c = 0.5 \times 0.70711 = 0.35355$, so $c = \arccos(0.35355) \approx 69.3^\circ$.`,
    },
    {
      id: "regiomontanus-trig-third-angle",
      kind: "numeric",
      level: 1,
      prompt: md`A flat triangle has angles of $50^\circ$ and $60^\circ$. What is the third angle, in degrees?`,
      answer: 70,
      unit: "degrees",
      hints: ["The three angles of a flat triangle add to $180^\circ$."],
      solution: md`$180 - 50 - 60 = 70$.`,
    },
    {
      id: "regiomontanus-trig-sphere-sum",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about the angle sum of a triangle drawn on a sphere (with great-circle sides) is true?`,
      options: [
        "It is always exactly $180^\\circ$.",
        "It is always less than $180^\\circ$.",
        "It is always more than $180^\\circ$.",
        "It can be any number, even negative.",
      ],
      correct: 2,
      hints: ["Think of the triangle with three right angles."],
      solution: md`On a sphere the angle sum is strictly more than $180^\circ$ (and less than $540^\circ$). The corner with three right angles gives $270^\circ$.`,
    },
    {
      id: "regiomontanus-trig-cosine-rule-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`In a flat triangle with sides $a$ and $b$ enclosing an angle $t$ (in radians), write the length of the third side $c$.`,
      answer: "sqrt(a^2+b^2-2*a*b*cos(t))",
      variables: ["a", "b", "t"],
      hints: ["Start from the law of cosines for $c^2$.", "Take the square root."],
      solution: md`$c^2 = a^2 + b^2 - 2ab\cos t$, so $c = \sqrt{a^2 + b^2 - 2ab\cos t}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Law of sines", tex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}" },
      { name: "Law of cosines", tex: "c^2 = a^2 + b^2 - 2ab\\cos C" },
      { name: "Spherical law of cosines (sides)", tex: "\\cos c = \\cos a\\cos b + \\sin a\\sin b\\cos C" },
      { name: "Spherical excess", tex: "E = A + B + C - \\pi,\\quad \\text{area} = R^2 E" },
    ],
    keyIdeas: [
      "Regiomontanus organised plane and spherical triangle rules into one subject.",
      "The law of sines and the law of cosines solve flat triangles.",
      "On a sphere the angles of a triangle add to more than 180 degrees.",
    ],
    pitfalls: [
      "The 180-degree angle sum holds only for flat triangles.",
      "Spherical sides are measured as angles, not as lengths, unless you multiply by the radius.",
      "With two sides and a non-included angle, the law of sines can have two answers.",
    ],
  },
  glossary: [
    { term: "De triangulis omnimodis", plain: "The Latin title of Regiomontanus's book on triangles of every kind.", definition: "A five-part treatise on plane and spherical triangles, written in 1464 and printed in 1533.", etymology: "Latin, 'on triangles of every kind'.", origin: "Regiomontanus, 1464." },
    { term: "spherical triangle", plain: "A triangle drawn on the surface of a ball, with sides that are arcs of great circles.", definition: "A region of a sphere bounded by three arcs of great circles, each less than a half circle.", etymology: "Greek sphaira, 'ball'." },
    { term: "great circle", plain: "The largest circle you can draw on a ball, like the equator.", definition: "The intersection of a sphere with a plane through its centre; the shortest path between two points on a sphere lies along one." },
    { term: "law of sines", plain: "In a triangle, each side divided by the sine of the opposite angle gives the same number.", definition: "The relation a/sin A = b/sin B = c/sin C for the sides and opposite angles of a plane triangle.", origin: "Known to scholars in the Islamic world before Regiomontanus; treated systematically in his book." },
    { term: "spherical excess", plain: "How much the angles of a triangle on a ball add up to beyond 180 degrees.", definition: "The quantity A + B + C - 180 degrees for a spherical triangle; times the square of the radius it is the area (Girard, 1629).", origin: "The area result is named for Albert Girard, 1629." },
  ],
});
