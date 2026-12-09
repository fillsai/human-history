import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "cavalieri-indivisibles",
  title: "Cavalieri's Indivisibles",
  strand: "analysis",
  era: "calculus",
  year: 1635,
  yearNote: "Geometria indivisibilibus, 1635.",
  origin: "Bonaventura Cavalieri",
  prerequisites: ["archimedes-sphere-parabola"],
  difficulty: 3,
  summary: "Areas and volumes by stacking infinitely thin slices.",
  minutes: 30,
  objectives: [
    "Explain Cavalieri's principle and why a leaning stack of coins keeps its volume.",
    "Compute the volume of a hemisphere and the area of an ellipse by comparing slices.",
    "Use slice areas to decide when two solids have equal volume, and say what the method leaves unproved.",
  ],
  lesson: md`
> **In simple words.** Cavalieri thought of a shape as a pile of extremely thin slices, like a deck of cards. If two shapes have slices of the same size at every height, they have the same area or volume. This let him find areas and volumes without long arguments. His book on the idea appeared in 1635.

## A leaning stack of coins

Make a neat tall stack of coins. Now push it sideways so it leans, like a crooked tower. The stack looks different. But it still holds exactly the same amount of metal, because no coin was added or taken away.

Each coin is a slice at one height, and every slice has the same size as before. Sliding slices sideways does not change their sizes. So the total volume does not change either.

This is the heart of the idea. Slices of equal size at every height give equal totals.

## Cavalieri's principle

Bonaventura Cavalieri was an Italian mathematician and a pupil of Galileo. In 1635 he published *Geometria indivisibilibus* ("geometry by indivisibles"). Here is the principle in modern words.

- **For areas:** Take two flat shapes lying between the same two parallel lines. Cut both by a line parallel to those two. If every such cut has the same length in both shapes, the areas are equal.
- **For volumes:** Take two solids between the same two parallel planes. Cut both by a plane parallel to those. If every cut has the same area in both solids, the volumes are equal.

A slice made by such a cut is called a **cross-section** (the flat shape you see when you cut straight through a solid).

## Example: the area of an ellipse

An **ellipse** is a squashed circle, like a circle seen from a slant. Give it half-width $a$ and half-height $b$. You can make it by squashing a circle of radius $a$ up and down by the factor $b/a$.

Every vertical slice of the circle is cut to $b/a$ of its length. So every slice of the ellipse is $b/a$ times the matching slice of the circle. By Cavalieri, the area is $b/a$ times the circle's area:

$$\text{Area} = \frac{b}{a}\cdot \pi a^2 = \pi a b.$$

For $a = 5$ and $b = 3$ the area is $15\pi$, about 47.12.

## Example: the volume of a half ball

Take a half ball (hemisphere) of radius $R$ with its flat face down. Next to it put a solid cylinder of the same radius $R$ and height $R$, with a cone-shaped hole carved out of it. The cone points down, its tip is at the centre of the bottom, and its top matches the top of the cylinder.

Cut both solids at height $h$ above the bottom, where $0 \le h \le R$.

- The half ball's slice is a disc. The Pythagorean theorem (squares on the two short sides add up to the square on the long side) gives its radius squared as $R^2 - h^2$. So its area is $\pi(R^2 - h^2)$.
- The cylinder's slice is a ring. The big circle has area $\pi R^2$. The cone's circle at height $h$ has radius $h$, so area $\pi h^2$. The ring has area $\pi R^2 - \pi h^2$.

The two areas match at every height. Take $R = 3$ and $h = 2$: both are $\pi(9-4) = 5\pi$. So the volumes are equal.

The cylinder has volume $\pi R^3$ and the cone has volume $\tfrac13\pi R^3$, a fact Archimedes knew. So

$$V_{\text{half ball}} = \pi R^3 - \tfrac13 \pi R^3 = \tfrac23 \pi R^3.$$

For $R=3$ this is $18\pi$, about 56.55. A whole ball is twice that, $\tfrac43\pi R^3$.

> **Try it.** Stack 10 sheets of paper, each with area 3 square units. Slide them into a lean. Is the total area of paper the same? Now say what Cavalieri's principle needs for two solids to have equal volume.

## A word of caution

Cavalieri spoke of "all the lines" of a figure and "all the planes" of a solid, and he compared them. Some critics, including the Jesuit Paul Guldin, asked how lines with no thickness could add up to an area. It is a fair worry. A line of width zero has zero area, and adding zeros gives zero.

Cavalieri's answer was practical: he compared the collections of slices and did not claim that the area was literally made of lines. The method gave right answers, but a proper explanation had to wait for the calculus of later centuries.

:::detailed
### Cavalieri's principle in modern terms

If a solid lies between heights $0$ and $H$ and has cross-sectional area $A(h)$ at height $h$, then the volume is

$$V = \int_0^H A(h)\,dh,$$

provided the cross-sections are nice enough to have areas and $A$ is integrable. Two solids with the same $A(h)$ for all $h$ therefore have the same volume. This is exactly the content of Cavalieri's principle, now proved from the definition of the integral. The area version is the same statement with lengths of cuts in place of areas.

### Powers of a line

Cavalieri found more than equal-area comparisons. He compared "all the squares of the lines" of a triangle with those of a parallelogram. In modern terms this means the area under $y = x^n$ from $0$ to $a$ is

$$\int_0^a x^n\,dx = \frac{a^{n+1}}{n+1}.$$

He obtained this for the first several whole-number powers by clever arguments. The sources say his method worked up to about the ninth power, and the general case was soon given by others, including Fermat, Pascal and Roberval, by different methods.

### Earlier uses, and the fierce debate

The same idea was used long before. Archimedes' *Method* found volumes by balancing slices, though that work was lost to western Europe until 1906. In China, Zu Gengzhi (about 500 CE, following his father Zu Chongzhi, in the traditional account) used the principle to find the volume of a sphere, so it is sometimes called the Zu Gengzhi principle in China. Cavalieri worked independently of these sources.

The debate with Guldin was real and unresolved in their lifetimes. Torricelli, another pupil of Galileo, defended and extended the method. Leibniz and Newton later built calculus on firmer ideas, and rigorous foundations (limits, then measure theory) came in the 1800s and 1900s. The lesson here shows the principle at work but does not prove it.
:::

## Quick check

1. Two solids lie between the same two planes. Every cut at the same height has area 12 in both. The height between the planes is 6. What is the volume of each? ||| The volumes are equal by Cavalieri's principle. Each matches a straight prism with base area 12 and height 6, so each is $12 \times 6 = 72$.
2. A circle of radius 4 is squashed vertically to half its height. What is the area of the resulting ellipse? ||| Every slice is halved, so the area is half of $16\pi$, which is $8\pi$.
3. Why did critics worry about slices? ||| A slice has no thickness, so its area is zero, and it was unclear how infinitely many zeros could add up to a real area.
`,
  problems: [
    {
      id: "cavalieri-indivisibles-prism",
      kind: "numeric",
      level: 1,
      prompt: md`A leaning stack of 10 identical square cards has cross-section area 3 at every height and height 5. What is its volume (area times height)?`,
      answer: 15,
      hints: ["Slice areas are the same at every height as in a straight stack."],
      solution: md`By Cavalieri's principle the volume equals that of a straight prism: $3 \times 5 = 15$.`,
    },
    {
      id: "cavalieri-indivisibles-ellipse",
      kind: "numeric",
      level: 2,
      prompt: md`Find the area of an ellipse with half-width $5$ and half-height $2$. Round to 2 decimals.`,
      answer: 31.42,
      tolerance: 0.01,
      hints: ["Squash a circle of radius 5 by the factor $2/5$.", "Area $=\\pi a b$."],
      solution: md`Area $=\pi \cdot 5 \cdot 2 = 10\pi \approx 31.42$.`,
    },
    {
      id: "cavalieri-indivisibles-hemisphere",
      kind: "numeric",
      level: 3,
      prompt: md`Find the volume of a hemisphere of radius $3$. Round to 2 decimals.`,
      answer: 56.55,
      tolerance: 0.01,
      hints: ["Compare with a cylinder minus a cone.", "The volume is $\\tfrac23\\pi R^3$."],
      solution: md`$V = \tfrac23 \pi \cdot 27 = 18\pi \approx 56.55$.`,
    },
    {
      id: "cavalieri-indivisibles-condition",
      kind: "choice",
      level: 2,
      prompt: md`Two solids sit between the same pair of parallel planes. What must be true for Cavalieri's principle to say their volumes are equal?`,
      options: [
        "They have the same height and the same surface shape.",
        "Every parallel cut at the same height has equal area in both solids.",
        "They have the same number of slices.",
        "They have the same weight when made of different materials.",
      ],
      correct: 1,
      hints: ["The principle compares slices at matching heights."],
      solution: md`The condition is equal cross-section areas at every matching height. The other options do not guarantee equal volume.`,
    },
    {
      id: "cavalieri-indivisibles-worry",
      kind: "choice",
      level: 1,
      prompt: md`What was the main worry that critics such as Guldin raised?`,
      options: [
        "Slices cannot be cut parallel to a plane.",
        "Cones and cylinders have different heights.",
        "The method gave wrong answers for every shape.",
        "Slices of zero thickness seem unable to add up to a positive area.",
      ],
      correct: 3,
      hints: ["Think about adding up lots of nothing."],
      solution: md`The worry was about what it means to add up slices with no thickness. The method gave correct results, but it lacked a precise foundation until later.`,
    },
    {
      id: "cavalieri-indivisibles-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A hemisphere of radius $r$ is cut at height $h$ above its flat face. Write the area of the circular slice in terms of $r$ and $h$.`,
      answer: "pi*(r^2-h^2)",
      variables: ["r", "h"],
      hints: ["The slice is a disc.", "Its radius squared is $r^2-h^2$ by the Pythagorean theorem."],
      solution: md`The slice has radius squared $r^2-h^2$, so its area is $\pi(r^2-h^2)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Volume from slices", tex: "V=\\int_0^H A(h)\\,dh" },
      { name: "Ellipse area", tex: "\\pi a b" },
      { name: "Hemisphere volume", tex: "\\tfrac23\\pi R^3" },
      { name: "Area under a power", tex: "\\int_0^a x^n\\,dx=\\frac{a^{n+1}}{n+1}" },
    ],
    keyIdeas: [
      "Equal slice sizes at every height means equal area or volume.",
      "Sliding slices sideways does not change a total, like a leaning stack of coins.",
      "Cavalieri published in 1635; a rigorous explanation came much later.",
    ],
    pitfalls: [
      "The slices must be compared at the same height between the same parallel planes.",
      "Do not claim the slices have zero total: the method compares collections of slices.",
      "Equal height alone does not give equal volume.",
    ],
  },
  glossary: [
    {
      term: "Indivisible",
      plain: "In Cavalieri's work, a slice so thin that it cannot be cut any thinner.",
      definition: "A line in a flat shape, or a plane section of a solid, treated as one of the parts that make up the figure.",
      etymology: "From Latin indivisibilis, meaning that cannot be divided.",
      origin: "Used by Cavalieri in Geometria indivisibilibus, 1635.",
    },
    {
      term: "Cavalieri's principle",
      plain: "Shapes whose slices have equal size at every height have equal area or volume.",
      definition: "If two solids between parallel planes have equal cross-sectional areas at every parallel level, then they have equal volumes.",
      origin: "Named for Bonaventura Cavalieri, 1635; related ideas appear earlier in China and Greece.",
    },
    {
      term: "Cross-section",
      plain: "The flat shape you see when you cut straight through a solid.",
      definition: "The intersection of a solid with a plane.",
      etymology: "Cross, here meaning across, plus Latin sectio, a cutting.",
    },
    {
      term: "Hemisphere",
      plain: "Half of a ball, cut by a flat plane through its centre.",
      definition: "The solid half of a sphere on one side of a plane through the centre; its volume is $\\tfrac23\\pi R^3$.",
      etymology: "From Greek hemi (half) and sphaira (ball).",
    },
  ],
});
