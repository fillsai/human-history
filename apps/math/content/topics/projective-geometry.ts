import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "projective-geometry",
  title: "Projective Geometry",
  strand: "geometry",
  era: "calculus",
  year: 1639,
  yearNote: "Desargues, Brouillon project, 1639; Pascal's hexagon theorem, 1639-40.",
  origin: "Girard Desargues, Pascal",
  prerequisites: ["perspective-geometry","apollonius-conics"],
  difficulty: 4,
  summary: "Points at infinity and duality.",
  minutes: 30,
  objectives: [
    "Explain what a point at infinity is and why parallel lines meet there.",
    "Compute the point at infinity of a pair of parallel lines using homogeneous coordinates.",
    "Use duality to turn a true statement about points and lines into another true statement.",
  ],
  lesson: md`
> **In simple words.** Projective geometry studies what stays true when you look at a drawing from different viewpoints, like a photograph. It adds extra points "at infinity" so that parallel lines meet. Points and lines then play matching roles, and each fact has a twin fact.

## The railway picture

Stand between two long straight railway tracks and look ahead. The tracks seem to meet at one spot on the horizon, even though they never touch.

Painters of the Renaissance learned to draw this. They put a **vanishing point** (the spot where parallel lines seem to meet) on the horizon. The earlier topic on perspective explains how they did it.

In the 1600s some mathematicians asked a new question. What are the exact rules behind perspective? Which facts about a shape survive when it is projected onto a flat picture?

## A shadow changes a shape but not everything

Hold a coin in front of a lamp. Its shadow on the wall may be a long oval. Lengths change, angles change, and a circle becomes an oval.

But some things do not change. A straight line stays straight. A point where two lines cross stays a crossing point. Projective geometry studies exactly those survivors.

Desargues (1591 to 1661) was a French architect and engineer. In 1639 he published a short work called the *Brouillon project* ("rough draft of a project") on conic sections (the curves you get by slicing a cone). Only a few copies were printed, and his ideas were long neglected.

## Points at infinity

In ordinary geometry two lines usually meet at one point, but parallel lines do not. That needs a special case in every rule.

Desargues removed the special case. He said: let every set of parallel lines share one extra point, far away, called a **point at infinity**. Lines in different directions get different extra points.

This is not a place you can walk to. It is a bookkeeping device. All the extra points together lie on one extra line, the **line at infinity**. With them added, any two different lines meet in exactly one point, and any two different points lie on exactly one line.

## A worked example with numbers

How do we find a point at infinity with numbers? Give each point three numbers $[x : y : z]$, called **homogeneous coordinates**. An ordinary point $(x, y)$ is written $[x : y : 1]$. Multiplying all three numbers by the same nonzero number gives the same point.

A line $ax + by + c = 0$ becomes $ax + by + cz = 0$. Take two parallel lines, $2x + 3y = 1$ and $2x + 3y = 7$. In the new form they are

$$2x + 3y - z = 0 \quad\text{and}\quad 2x + 3y - 7z = 0.$$

Subtract the first from the second: $-6z = 0$, so $z = 0$. Put $z = 0$ back: $2x + 3y = 0$, so we can take $x = 3$ and $y = -2$. The lines meet at $[3 : -2 : 0]$.

The last number is 0, so this is a point at infinity. Its direction $(3, -2)$ is the direction of both lines. Any line with the same slope passes through this same point.

> **Try it.** Find the point at infinity of the lines $y = x + 1$ and $y = x + 2$. You should get $[1 : 1 : 0]$.

## Duality

Look at these two sentences.

- Two different points lie on exactly one line.
- Two different lines meet in exactly one point.

They are the same sentence with the words "point" and "line" swapped. This swap is called **duality**. In the projective plane every true statement about points and lines stays true after the swap.

Ordinary geometry cannot do this, because parallel lines break the second sentence. Points at infinity repair it. This balance of points and lines was one of the great gains of the new subject.

## Two famous theorems

Desargues's theorem (a proved statement) says this. Take two triangles. Suppose the lines joining matching corners all pass through one point. Then the three points where matching sides meet lie on one straight line.

Pascal found his theorem in 1639 or 1640, when he was about sixteen. Draw any six points on a conic and join them in order to make a six-sided shape. Extend the three pairs of opposite sides. The three points where they meet lie on one straight line.

Both facts talk only about points, lines and meeting. No lengths or angles appear. That is why they belong to projective geometry.

:::detailed
### Homogeneous coordinates and the cross product

In the plane, a point is a triple $[x:y:z] \ne [0:0:0]$ up to a nonzero scale. A line is also a triple $(a,b,c)$ up to scale, and the point lies on the line when $ax + by + cz = 0$. The line through two points $P$ and $Q$ has coordinates $P \times Q$ (the cross product), and the point where two lines $\ell$ and $m$ meet is $\ell \times m$. These two formulas have the same shape, which is duality at work.

Check with the example above. The lines $(2,3,-1)$ and $(2,3,-7)$ give
$$(3\cdot(-7) - (-1)\cdot 3,\ (-1)\cdot 2 - 2\cdot(-7),\ 2\cdot 3 - 3 \cdot 2) = (-18,\ 12,\ 0).$$
This is $[-18 : 12 : 0] = [-3 : 2 : 0]$, the same point as $[3 : -2 : 0]$ because we may multiply by $-1$.

### Pascal's theorem, more precisely

Let $A, B, C, D, E, F$ be six points on a nondegenerate conic. Let $AB \cap DE$, $BC \cap EF$ and $CD \cap FA$ be the intersections of opposite sides. Then these three points are collinear. The line is called the Pascal line. Pascal's original essay on conics (1640) is lost; historians know of it mainly through a copy that Leibniz saw and described.

Six points can be joined in $6!/(6 \cdot 2) = 60$ different orders, so one set of six points gives 60 hexagons and 60 Pascal lines.

### Duality of Pascal's theorem

Brianchon proved the dual statement in 1806: if a hexagon is drawn around a conic so that its six sides touch the conic, then the three lines joining opposite corners meet in one point. The dual of a point on a conic is a line touching it, which is why the two theorems match.

### What is not proved here

The statements that two lines always meet in one point and two points always lie on one line are properties of the projective plane. They follow from the definition by coordinates, as above. Desargues's theorem is proved in the plane using coordinates, or by lifting to three dimensions; we have not proved it here. Historians credit Desargues with the idea of points at infinity, but the notation and language of his Brouillon project were hard to read, and its influence came later through others such as La Hire and Poncelet.
:::

## Quick check

1. In projective geometry, where do two parallel lines meet? ||| At a point at infinity. All lines with the same direction share the same point at infinity.
2. Write the dual of the sentence: "Three points lie on one line." ||| "Three lines pass through one point." We swap "point" and "line" and change "lie on" to "pass through".
3. Is a point at infinity a place you can travel to? ||| No. It is a bookkeeping device that lets us say any two lines meet, so parallel lines need no special case.
`,
  problems: [
    {
      id: "projective-geometry-parallel-meet",
      kind: "choice",
      level: 1,
      prompt: md`The lines $y = 2x + 1$ and $y = 2x + 5$ are parallel. Where do they meet in the projective plane?`,
      options: [
        "They never meet",
        "At the point $(0, 3)$",
        "At the point at infinity in the direction of slope 2",
        "At the point at infinity in the direction of slope 1",
      ],
      correct: 2,
      hints: ["Parallel lines in the same direction share a point at infinity.", "What is the slope of each line?"],
      solution: md`Both lines have slope 2, so they point in the same direction. In the projective plane, lines with the same direction meet at the point at infinity of that direction. The point $(0,3)$ lies on neither line.`,
    },
    {
      id: "projective-geometry-infinity-slope",
      kind: "symbolic",
      level: 2,
      prompt: md`The lines $y = mx + p$ and $y = mx + q$ (with $p \ne q$) meet at a point at infinity written $[1 : t : 0]$. Find $t$ in terms of $m$.`,
      answer: "m",
      variables: ["m"],
      hints: ["The point at infinity records the direction of the lines.", "A line of slope $m$ has direction $(1, m)$."],
      solution: md`In homogeneous form the lines are $mx - y + pz = 0$ and $mx - y + qz = 0$. Subtracting gives $(p-q)z = 0$, so $z = 0$. Then $mx = y$, so with $x = 1$ we get $y = m$. The point is $[1 : m : 0]$, so $t = m$.`,
    },
    {
      id: "projective-geometry-pascal-hexagons",
      kind: "numeric",
      level: 3,
      prompt: md`Six points lie on a conic. Joining them in different orders gives different hexagons. How many different hexagons are there? (A hexagon is the same if you start at a different corner or go round the other way.)`,
      answer: 60,
      hints: ["Count the orderings of 6 points in a row.", "Divide by 6 for the starting corner and by 2 for the direction."],
      solution: md`There are $6! = 720$ orderings. Each hexagon is counted 6 times for the starting corner and 2 times for the direction, so $720 / 12 = 60$.`,
    },
    {
      id: "projective-geometry-dual-statement",
      kind: "choice",
      level: 2,
      prompt: md`What is the dual of the statement "Two different points lie on exactly one line"?`,
      options: [
        "Two different lines never meet",
        "Two different points lie on exactly two lines",
        "Two different lines meet in exactly one point",
        "Two different lines are always parallel",
      ],
      correct: 2,
      hints: ["Swap the words point and line.", "Swap 'lie on' with 'pass through' or 'meet at'."],
      solution: md`Swapping point and line gives "Two different lines meet in exactly one point." In the projective plane this is true, since parallel lines meet at a point at infinity.`,
    },
    {
      id: "projective-geometry-infinity-numbers",
      kind: "numeric",
      level: 3,
      prompt: md`The lines $2x + 3y = 1$ and $2x + 3y = 7$ meet at a point at infinity $[3 : t : 0]$. Find $t$.`,
      answer: -2,
      hints: ["Write the lines as $2x + 3y - z = 0$ and $2x + 3y - 7z = 0$.", "Subtracting shows that $z = 0$."],
      solution: md`Subtracting the two equations gives $-6z = 0$, so $z = 0$. Then $2x + 3y = 0$. Taking $x = 3$ gives $y = -2$, so the point is $[3 : -2 : 0]$ and $t = -2$.`,
    },
    {
      id: "projective-geometry-infinity-place",
      kind: "choice",
      level: 1,
      prompt: md`What is a point at infinity?`,
      options: [
        "A bookkeeping point that lets parallel lines meet",
        "A real place far away that a very long road would reach",
        "A point where a line stops",
        "The point where two parallel lines cross in ordinary geometry",
      ],
      correct: 0,
      hints: ["Can you travel to it?", "Ordinary parallel lines never cross."],
      solution: md`A point at infinity is an added point, one for each direction. It is not a place you can reach by travelling. It makes the rule "two lines meet in one point" true without exceptions.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Homogeneous coordinates", tex: "(x, y) \\longmapsto [x : y : 1]", note: "Points at infinity have the form [x : y : 0]." },
      { name: "Line in homogeneous form", tex: "ax + by + cz = 0" },
      { name: "Meeting point of two lines", tex: "\\ell \\times m", note: "Cross product of the two coefficient triples." },
      { name: "Point at infinity of slope m", tex: "[1 : m : 0]" },
    ],
    keyIdeas: [
      "Projective geometry keeps what survives a projection: lines, crossings and meetings.",
      "Parallel lines of the same direction share one point at infinity.",
      "Duality swaps points and lines and turns a true statement into another true statement.",
    ],
    pitfalls: [
      "A point at infinity is not a place you can reach; it is a device that removes special cases.",
      "Projective statements do not mention lengths or angles, because projection changes them.",
    ],
  },
  glossary: [
    { term: "point at infinity", plain: "An extra point added to the plane where all lines of one direction meet.", definition: "In the projective plane, the common point of a family of parallel lines; each direction has exactly one.", origin: "Introduced by Desargues in his Brouillon project, 1639." },
    { term: "line at infinity", plain: "The extra line made of all the points at infinity.", definition: "In the projective plane, the line $z = 0$ in homogeneous coordinates, containing one point for every direction." },
    { term: "homogeneous coordinates", plain: "A way to write a point with three numbers so that points at infinity fit in.", definition: "Triples $[x:y:z]$ defined up to a nonzero scale, with $z=0$ giving the points at infinity.", origin: "Developed in the 1820s and 1830s, notably by Möbius and Plücker." },
    { term: "duality of points and lines", plain: "The rule that swapping the words point and line in a true projective statement gives another true statement.", definition: "In the projective plane, the principle that interchanging points and lines (and 'lie on' with 'pass through') maps theorems to theorems.", origin: "Made explicit by Gergonne and Poncelet in the early 1800s." },
    { term: "Pascal's hexagon theorem", plain: "For six points on a conic, the three meeting points of opposite sides lie on one line.", definition: "If a hexagon is inscribed in a nondegenerate conic, the intersections of its three pairs of opposite sides are collinear.", origin: "Found by Blaise Pascal in 1639-40, at about age sixteen." },
  ],
});
