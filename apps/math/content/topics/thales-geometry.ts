import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "thales-geometry",
  title: "Thales and the First Theorems",
  strand: "geometry",
  era: "greece",
  year: -585,
  yearNote: "Thales is dated by the solar eclipse of 585 BCE; which theorems are his is tradition reported centuries later (Proclus).",
  origin: "Thales of Miletus",
  prerequisites: ["geometry-basics"],
  difficulty: 2,
  summary: "Angles in a semicircle and similar triangles: geometry starts to be argued, not just used.",
  minutes: 25,
  objectives: [
    "Explain why Thales is remembered as an early maker of geometric arguments, and why that credit is traditional.",
    "Compute unknown angles and lengths using the angle in a semicircle and similar triangles.",
    "Use shadows and proportions to find a height you cannot measure directly.",
  ],
  lesson: md`
> **In simple words.** Thales of Miletus is said to be the first person to ask *why* a geometry fact is true, not just that it works. One fact credited to him: draw lines from the ends of a circle's diameter to any point on the circle, and the angle at that point is a right angle. Another: triangles with the same shape have sides in the same proportions.

## Who was Thales?

Thales lived in Miletus, a Greek city on the coast of what is now Turkey. He lived around 600 BCE. Ancient writers say he was a merchant, an engineer and a thinker about nature.

The one date we can tie to him is a solar eclipse. Herodotus, a Greek historian, says Thales foretold an eclipse that stopped a battle. Modern astronomers usually match it to the eclipse of 585 BCE. Even this story comes from writers who lived long after him.

Thales wrote no book that survives. What we know about his geometry comes from later writers. The main source is Proclus, who lived about a thousand years later and summed up the early history of geometry. So the credit for each fact below is **traditional**. We cannot be sure Thales found it himself.

## Geometry before Thales

People in Egypt and Babylon already knew many useful geometry rules. They measured fields, built pyramids and computed areas. Their rules were recipes: do these steps and you get the right answer.

The new Greek habit was to ask for a reason. Why must the two base angles of an isosceles triangle (a triangle with two equal sides) be equal? Why does a diameter cut a circle into two equal halves? Giving reasons that convince anyone is the start of proof.

Proclus credits Thales with several such facts:

- A circle is cut into two equal halves by any diameter.
- The two base angles of an isosceles triangle are equal.
- When two straight lines cross, the opposite angles are equal.
- A triangle is fixed by one side and the two angles next to it.

Historians treat these as likely early results, but they disagree about how much Thales proved and how much he only observed.

## The angle in a semicircle

Here is the fact most often named after him. Take a circle with centre $O$. Draw a diameter $AB$, a straight line through the centre. Pick any other point $C$ on the circle and join it to $A$ and to $B$.

<svg viewBox="0 0 240 160" role="img" aria-label="A circle with diameter AB and a point C on the circle. Lines AC and BC meet at a right angle at C." class="fig">
  <g class="fig-stroke" fill="none" stroke-width="1.5">
    <circle cx="120" cy="90" r="70" />
    <line x1="50" y1="90" x2="190" y2="90" />
    <line x1="50" y1="90" x2="150" y2="29" />
    <line x1="190" y1="90" x2="150" y2="29" />
    <line x1="120" y1="90" x2="150" y2="29" stroke-dasharray="4 3" />
  </g>
  <g class="fig-label" font-size="15">
    <text x="30" y="96">A</text><text x="195" y="96">B</text>
    <text x="150" y="22">C</text><text x="114" y="108">O</text>
  </g>
</svg>

The claim: the angle at $C$ is always $90^\circ$, a right angle (a square corner). It does not matter where $C$ sits on the circle.

Why? Draw the dashed line from $O$ to $C$. The lines $OA$, $OB$ and $OC$ are all radii (lines from the centre to the circle), so they all have the same length. That gives two isosceles triangles, $OAC$ and $OBC$.

In an isosceles triangle the base angles are equal. Call the angle at $A$ by the name $x$. Then the angle $OCA$ is also $x$. Call the angle at $B$ by the name $y$. Then the angle $OCB$ is also $y$.

The three angles of triangle $ABC$ add up to $180^\circ$. Those angles are $x$ at $A$, $y$ at $B$, and $x + y$ at $C$. So

$$x + y + (x + y) = 180^\circ \quad\Longrightarrow\quad 2(x+y) = 180^\circ \quad\Longrightarrow\quad x + y = 90^\circ.$$

The angle at $C$ is $x + y$, so it is $90^\circ$. That is a complete argument, with no measuring.

**Worked example.** Let $AB$ be a diameter and $C$ a point on the circle. Suppose the angle at $A$ is $35^\circ$. The angle at $C$ is $90^\circ$. The angles add to $180^\circ$, so the angle at $B$ is $180 - 90 - 35 = 55^\circ$.

> **Try it.** Draw a circle with a compass. Mark a diameter. Pick three different points on the circle and join each to both ends of the diameter. Check each corner with a square corner of paper.

## Similar triangles and the pyramid

Two triangles are **similar** if they have the same shape but maybe different sizes. Their matching angles are equal, and their matching sides are in the same ratio.

A story told by later writers says Thales measured the height of a pyramid in Egypt. He waited for the time of day when his own shadow was as long as he was tall. At that moment the pyramid's shadow is as long as the pyramid is high. So he only had to measure a shadow on the ground. The details differ between ancient accounts, and the story may be legend.

The same idea works at any time of day. The sun makes the same angle with the ground for a stick and for a tree. So the stick, its shadow and the line of the sun form a triangle the same shape as the one made by the tree.

**Worked example.** A stick 1.5 m tall casts a shadow 2 m long. At the same moment a tree casts a shadow 12 m long. Let $H$ be the tree's height. The ratios match:

$$\frac{H}{12} = \frac{1.5}{2} \quad\Longrightarrow\quad H = 12 \times \frac{1.5}{2} = 9 \text{ m}.$$

So the tree is 9 m tall. Notice that we never had to climb it.

## Measuring what you cannot reach

Later writers also say Thales found how far a ship was from the shore. The method used the rule that a triangle is fixed by one side and the two angles next to it. A person on shore can measure a side along the beach and two angles, and then draw or compute the rest. The exact method he used is not known.

Both tricks show the point of the new geometry. One argument about shapes gives you a way to measure many different things.

:::detailed
### What exactly is claimed, and by whom

The fact that an angle in a semicircle is a right angle is called Thales' theorem today. Ancient writers do not agree on who found it first. Some later sources link a sacrifice to Thales for a geometry discovery, while others say it was Pythagoras. The name is a modern convention, so treat the attribution as tradition, not established history.

Proclus, in his commentary on Book I of Euclid, quotes an earlier history by Eudemus. That history is lost. Proclus says Thales brought geometry from Egypt to Greece and proved some results in a general way and others by observation. The wording is hedged in the original, and historians still discuss it.

### The converse

The converse is also true. If $\angle ACB = 90^\circ$ then $C$ lies on the circle with diameter $AB$. This is why a carpenter's square can find the centre of a round table. Put the corner on the edge and mark where the arms cross the edge. The marks are the ends of a diameter. Two such diameters meet at the centre.

### The general inscribed-angle fact

Thales' result is the special case of a more general rule that Euclid proved in Book III of the *Elements*. The angle at the centre of a circle is twice the angle at the circumference on the same arc. For a diameter, the central angle is a straight angle of $180^\circ$. So the angle at the circumference is half of that, $90^\circ$. The isosceles-triangle proof above is a direct way to see this special case.

### The intercept theorem

The similar-triangle fact is often stated as the intercept theorem. Suppose two lines cross at a point $P$. Two parallel lines cut them at points $A, A'$ on one line and $B, B'$ on the other, with $A, B$ on the near parallel and $A', B'$ on the far one. Then

$$\frac{PA'}{PA} = \frac{PB'}{PB} = \frac{A'B'}{AB}.$$

Euclid proves this in Book VI using areas. The result is called Thales' theorem in some countries, especially in France and Germany, and the semicircle result gets the name in others. Be careful when you read, because the same name means different facts.

### Shadows, assumptions and error

The shadow method assumes the sun's rays are effectively parallel, which is a good approximation because the sun is far away. It also assumes flat ground and a vertical object. Tilted ground changes the shadow lengths and breaks the equal-ratio rule.
:::

## Quick check

1. In a circle, $AB$ is a diameter and $C$ is on the circle. What is the angle at $C$ in triangle $ABC$? ||| It is $90^\circ$, whichever point $C$ you choose on the circle.
2. A 2 m pole casts a 3 m shadow. A building casts a 45 m shadow at the same time. How tall is the building? ||| The ratio is $\frac{2}{3}$, so the height is $45 \times \frac{2}{3} = 30$ m.
3. Why do we say Thales' credit is "traditional"? ||| He left no surviving writing. Our knowledge of his results comes from writers who lived centuries later, so we cannot be sure what he proved.
`,
  problems: [
    {
      id: "thales-geometry-angle-b",
      kind: "numeric",
      level: 1,
      prompt: md`$AB$ is a diameter of a circle and $C$ lies on the circle. The angle at $A$ in triangle $ABC$ is $35^\circ$. Find the angle at $B$, in degrees.`,
      answer: 55,
      unit: "degrees",
      hints: ["What is the angle at $C$?", "The three angles of a triangle add up to $180^\circ$."],
      solution: md`The angle at $C$ is $90^\circ$ (angle in a semicircle). So the angle at $B$ is $180 - 90 - 35 = 55^\circ$.`,
    },
    {
      id: "thales-geometry-tree",
      kind: "numeric",
      level: 1,
      prompt: md`A person 1.8 m tall casts a shadow 2.4 m long. At the same moment a tree casts a shadow 14.4 m long. How tall is the tree, in metres?`,
      answer: 10.8,
      unit: "m",
      hints: ["Triangles with the same shape have equal ratios.", "Height over shadow is the same for both."],
      solution: md`$\dfrac{H}{14.4} = \dfrac{1.8}{2.4}$, so $H = 14.4 \times 0.75 = 10.8$ m.`,
    },
    {
      id: "thales-geometry-chord",
      kind: "numeric",
      level: 2,
      prompt: md`A circle has radius 5. $AB$ is a diameter and $C$ is a point on the circle with $AC = 6$. Find the length $BC$.`,
      answer: 8,
      hints: ["How long is the diameter $AB$?", "Triangle $ABC$ has a right angle at $C$. Which side is the longest?"],
      solution: md`The diameter is $AB = 10$. The angle at $C$ is $90^\circ$, so $AB$ is the hypotenuse and $BC^2 = 10^2 - 6^2 = 100 - 36 = 64$. Hence $BC = 8$.`,
    },
    {
      id: "thales-geometry-isosceles",
      kind: "numeric",
      level: 2,
      prompt: md`$O$ is the centre of a circle, $AB$ is a diameter and $C$ is on the circle. The angle $OCA$ is $25^\circ$. Find the angle $ABC$ in degrees.`,
      answer: 65,
      unit: "degrees",
      hints: ["Triangle $OAC$ is isosceles because $OA = OC$.", "Then the angle at $A$ equals the angle $OCA$."],
      solution: md`Since $OA = OC$, the base angles are equal, so $\angle CAB = 25^\circ$. The angle at $C$ is $90^\circ$. So $\angle ABC = 180 - 90 - 25 = 65^\circ$.`,
    },
    {
      id: "thales-geometry-height-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`A stick of height $h$ casts a shadow of length $s$. A tree casts a shadow of length $t$ at the same moment. Write the tree's height in terms of $h$, $s$ and $t$.`,
      answer: "h*t/s",
      variables: ["h", "s", "t"],
      hints: ["Set up equal ratios: tree height over $t$ equals $h$ over $s$."],
      solution: md`Similar triangles give $\dfrac{H}{t} = \dfrac{h}{s}$, so $H = \dfrac{h\,t}{s}$.`,
    },
    {
      id: "thales-geometry-tradition",
      kind: "choice",
      level: 1,
      prompt: md`Why is it best to say Thales is "traditionally credited" with these theorems?`,
      options: [
        "He wrote nothing that survives, and our reports of his work come from much later writers.",
        "Modern mathematicians have proved that someone else found all of them first.",
        "His results turned out to be false and were later corrected.",
        "The theorems were only discovered in the Middle Ages.",
      ],
      correct: 0,
      hints: ["Think about what evidence we actually have."],
      solution: md`We have no text by Thales. Proclus, writing about a thousand years later, passes on older reports. So the attribution is tradition, not certain history. The other options are not true.`,
    },
    {
      id: "thales-geometry-converse",
      kind: "choice",
      level: 3,
      prompt: md`In triangle $ABC$ the angle at $C$ is $90^\circ$. Where must $C$ lie?`,
      options: [
        "Inside the circle with diameter $AB$.",
        "Outside the circle with diameter $AB$.",
        "On the circle with diameter $AB$.",
        "On the perpendicular bisector of $AB$ only.",
      ],
      correct: 2,
      hints: ["Use the converse of Thales' theorem.", "Test the right isosceles triangle on $AB$."],
      solution: md`The converse says a right angle at $C$ puts $C$ on the circle with diameter $AB$. Points inside see $AB$ at an angle greater than $90^\circ$ and points outside at less than $90^\circ$. The perpendicular bisector only gives one of the possible positions (when $AC = BC$).`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Angle in a semicircle", tex: "\\angle ACB = 90^\\circ \\ \\text{when } AB \\text{ is a diameter}" },
      { name: "Similar triangles", tex: "\\frac{a}{a'} = \\frac{b}{b'} = \\frac{c}{c'}" },
      { name: "Shadow method", tex: "\\frac{H}{t} = \\frac{h}{s}" },
    ],
    keyIdeas: [
      "Thales is remembered for asking why, not only how; the credit for his results is traditional.",
      "A diameter always sees the circle at a right angle: the angle in a semicircle is $90^\\circ$.",
      "Triangles with equal angles have sides in equal ratios, which lets you measure heights from shadows.",
    ],
    pitfalls: [
      "The point $C$ must be on the circle, not inside or outside it.",
      "The shadow ratio only works if both shadows are measured at the same moment.",
      "The name Thales' theorem is used for different facts in different countries.",
    ],
  },
  glossary: [
    {
      term: "Thales' theorem",
      plain: "Any angle drawn from the two ends of a circle's diameter to a point on the circle is a right angle.",
      definition: "If $AB$ is a diameter of a circle and $C$ is any other point on the circle, then $\\angle ACB = 90^\\circ$. Some countries use the same name for the intercept theorem.",
      origin: "Named after Thales of Miletus; the attribution is traditional and the name is a modern convention.",
    },
    {
      term: "Similar triangles",
      plain: "Triangles that have the same shape, so their matching angles are equal and matching sides are in the same ratio.",
      definition: "Two triangles are similar if their corresponding angles are equal, which forces corresponding sides to be proportional.",
      etymology: "Similar comes from Latin similis, meaning like or alike.",
    },
    {
      term: "Isosceles triangle",
      plain: "A triangle with two sides of equal length, which also has two equal angles opposite those sides.",
      definition: "A triangle with at least two equal sides. The angles opposite the equal sides, called base angles, are equal.",
      etymology: "From Greek isos, equal, and skelos, leg.",
    },
    {
      term: "Inscribed angle",
      plain: "An angle whose corner is on a circle and whose two sides are chords of that circle.",
      definition: "An angle with its vertex on a circle and both sides meeting the circle again. It equals half the central angle on the same arc.",
      etymology: "Inscribed comes from Latin inscribere, to write in.",
    },
  ],
});
