import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fundamental-group",
  title: "The Fundamental Group",
  strand: "topology",
  era: "rigor",
  year: 1895,
  yearNote: "Poincare, Analysis situs, 1895.",
  origin: "Henri Poincaré",
  prerequisites: ["topology-surfaces", "group-theory"],
  difficulty: 5,
  summary: "Algebra detects holes.",
  minutes: 35,
  objectives: [
    "Explain how loops on a shape can be joined, reversed and shrunk, and why this gives a group.",
    "Compute the net winding of combined loops on a circle and the number of cancel-free words of a given length in two loops.",
    "Use the fundamental group to tell apart the sphere, the circle and the torus, and state what the argument does and does not prove.",
  ],
  lesson: md`
> **In simple words.** Pick a point on a shape and walk a loop that starts and ends there. Loops can be joined one after another and reversed, so they form a group (a set of moves that can be combined and undone). Which loops can be shrunk to a point tells shapes apart.

## Loops on a shape

Stand at a point on a surface. Walk anywhere you like and come back to the start. That is a **loop**. Two loops count as the same if you can slide and stretch one into the other without lifting it off the shape and without moving the starting point.

On a sphere (the surface of a ball) every loop can be pulled tight into the starting point, like a lasso that slips off the end of a ball. On a flat sheet of paper, the same is true.

Now take a donut shape, called a torus. A loop that goes once around the hole cannot be shrunk. The hole is in the way, just as a rubber band around a pole can slide but never lift off.

So loops notice holes. Poincaré saw in 1895 that you can turn this into algebra.

## Combining loops

Given loop $a$ and loop $b$, both starting at the same point, walk $a$ first and then $b$. This new loop is called $a \cdot b$. Walking $a$ backwards gives the reverse loop $a^{-1}$. Walking $a$ and then $a^{-1}$ lets you undo everything, so it can be shrunk to a point. The do-nothing loop plays the role of the number zero (or one).

These facts make the loops, up to sliding and stretching, into a **group**. The result is called the **fundamental group** of the shape. We write it $\pi_1$. It depends only on the shape, not on how you stretch it.

## The circle: counting turns

On a circle, a loop is described by how many times it winds around. Count counterclockwise turns as positive and clockwise turns as negative. This number is called the winding number.

Joining two loops adds their winding numbers. Reversing a loop changes the sign. So the fundamental group of the circle behaves exactly like the whole numbers $\ldots,-2,-1,0,1,2,\ldots$ under addition. Winding numbers are the only thing that matters: two loops with the same winding number can be slid into each other.

Here is a worked example. Walk twice clockwise, that is $-2$. Then walk once counterclockwise, that is $+1$. The total is $-2+1=-1$. The net result is one clockwise turn.

> **Try it.** Walk 3 times counterclockwise and then 5 times clockwise around a circle. What is the net winding number? What single loop is the same as this walk?

## Telling shapes apart

A disk (a flat filled-in circle) has only trivial loops, since each loop shrinks. A circle does not. So a circle and a disk are different shapes, even though one sits inside the other. A sphere has only trivial loops, so a sphere and a torus are different.

On a torus there are two basic loops: one around the hole, and one around the tube. They can be done in either order with the same result, so the group is the pairs $(m,n)$ of whole numbers, written $\mathbb{Z}\times\mathbb{Z}$.

The result is only a test. If two shapes have different groups, they cannot be the same shape in the sense of stretching. If the groups are equal, the test does not prove the shapes are the same.

## Two holes: order matters

Take a figure eight, which is two circles joined at a point. Call the loop around the left circle $a$ and the loop around the right circle $b$. Write $A$ for $a$ reversed and $B$ for $b$ reversed.

Now $a$ followed by $b$ is **not** the same loop as $b$ followed by $a$. The only shortcuts are the cancellations $aA$, $Aa$, $bB$ and $Bb$. Every other string of letters is a different loop.

For example, count the strings of exactly two letters with no cancelling neighbours. The first letter can be any of 4 letters. The second can be any letter except the reverse of the first, so 3 choices. That gives $4\times3=12$ different loops of length two.

This shows that the fundamental group holds more than a count of holes. It also records how loops combine, and here they do not commute.

:::detailed
### A closer look

**Definition.** Let $X$ be a space and $x_0\in X$. A loop is a continuous map $\gamma:[0,1]\to X$ with $\gamma(0)=\gamma(1)=x_0$. Two loops are homotopic rel $x_0$ if there is a continuous $H:[0,1]\times[0,1]\to X$ with $H(\cdot,0)=\gamma_0$, $H(\cdot,1)=\gamma_1$ and $H(0,t)=H(1,t)=x_0$ for all $t$. Homotopy is an equivalence relation. The set $\pi_1(X,x_0)$ of classes is a group under concatenation, with the constant loop as identity and the reversed loop as inverse. Associativity holds only up to homotopy, which is why one works with classes.

**Basepoint and invariance.** If $X$ is path-connected, the groups for different basepoints are isomorphic (conjugating by a path). A continuous map $f:X\to Y$ induces a homomorphism $f_*:\pi_1(X)\to\pi_1(Y)$. Homotopy equivalent spaces have isomorphic fundamental groups, so $\pi_1$ is a topological invariant. This is what makes it a test: $\pi_1(S^1)\cong\mathbb{Z}$ while $\pi_1(D^2)=1$, so the circle is not homotopy equivalent to the disk.

**Computing $\pi_1(S^1)=\mathbb{Z}$.** The map $\mathbb{R}\to S^1$, $t\mapsto e^{2\pi it}$, is a covering. Every loop lifts uniquely to a path in $\mathbb{R}$ starting at $0$, ending at an integer, the winding number. Homotopic loops have the same endpoint, and the loop going $n$ times around has endpoint $n$. This is a sketch; the lifting lemmas are the real work and are not proved here.

**More examples.** $\pi_1(S^n)=1$ for $n\ge2$. $\pi_1(T^2)\cong\mathbb{Z}\times\mathbb{Z}$, which is abelian. $\pi_1(\text{figure eight})$ is the free group on two generators $a,b$, computed with the Seifert–van Kampen theorem. The real projective plane has $\pi_1\cong\mathbb{Z}/2$. For a closed orientable surface of genus $g\ge1$, $\pi_1=\langle a_1,b_1,\ldots,a_g,b_g\mid [a_1,b_1]\cdots[a_g,b_g]\rangle$, which is abelian only for $g=1$. The Klein bottle has a nonabelian group.

**Applications.** Since $\pi_1(S^1)\ne1$ but $\pi_1(D^2)=1$, there is no continuous map of the disk onto its boundary circle that fixes the circle. From this one proves the two-dimensional Brouwer fixed point theorem. The same method shows the fundamental theorem of algebra (a nonconstant complex polynomial has a root) by a winding-number argument.

**Limits of the invariant.** Equal fundamental groups do not imply the same shape. For instance, the sphere $S^2$ has trivial $\pi_1$, as does a single point, yet the sphere is not shrinkable to a point; invariants such as homology detect this. Poincaré himself introduced homology in the same 1895 work, and the interplay of the two led to his famous question of 1904: is a closed three-dimensional manifold with trivial $\pi_1$ necessarily the three-sphere? This is the Poincaré conjecture, resolved by Perelman's work around 2002–2003 (checked by several teams over the following years).

**History and terms.** Poincaré introduced the idea in *Analysis situs* (1895) and its supplements, and used it for surfaces and three-dimensional spaces. The word "homotopy" (Greek *homos* 'same' + *topos* 'place') is usually traced to Dehn and Heegaard (1907). Historians note that the modern definition with equivalence classes of paths developed gradually after Poincaré, so the 1895 text is not stated in today's language.
:::

## Quick check

1. On a circle you walk 2 times counterclockwise, then 2 times clockwise. What is the net result? ||| The net winding number is $0$, so the loop can be shrunk to the starting point.
2. Why is a sphere different from a torus in this test? ||| Every loop on the sphere shrinks to a point, but a loop around the torus hole cannot be shrunk.
3. On a figure eight, are the loops $ab$ and $ba$ the same? ||| No. The order matters, because the group of the figure eight is not commutative.
`,
  problems: [
    {
      id: "fundamental-group-net-winding",
      kind: "numeric",
      level: 1,
      prompt: md`On a circle, count counterclockwise turns as positive. You walk twice clockwise, then once counterclockwise. What is the net winding number?`,
      answer: -1,
      hints: ["Clockwise turns count as negative.", "Add the winding numbers of the pieces."],
      solution: md`Two clockwise turns are $-2$. One counterclockwise turn is $+1$. The total is $-2+1=-1$, one net clockwise turn.`,
    },
    {
      id: "fundamental-group-trivial-shape",
      kind: "choice",
      level: 1,
      prompt: md`Which of these shapes has the property that every loop on it can be shrunk to a point?`,
      options: ["A circle", "A ring (a flat washer with a hole)", "A sphere", "A torus (donut surface)"],
      correct: 2,
      hints: ["Which shapes have a hole that a loop can go around?"],
      solution: md`The circle, the ring and the torus all have a loop that goes around a hole and cannot be shrunk. On a sphere, every loop slips off like a lasso on a ball, so only the sphere has this property.`,
    },
    {
      id: "fundamental-group-three-loops",
      kind: "numeric",
      level: 2,
      prompt: md`On a circle, with counterclockwise turns positive, you walk 3 turns counterclockwise, then 4 turns counterclockwise, then 2 turns clockwise. What is the net winding number?`,
      answer: 5,
      hints: ["Joining loops adds winding numbers.", "The clockwise turns count as $-2$."],
      solution: md`$3+4-2=5$. The walk is equivalent to 5 counterclockwise turns.`,
    },
    {
      id: "fundamental-group-symbolic-net",
      kind: "symbolic",
      level: 2,
      prompt: md`You walk $a$ times counterclockwise around a circle and then $b$ times clockwise ($a$ and $b$ are whole numbers). Enter the net winding number in terms of $a$ and $b$, with counterclockwise positive.`,
      answer: "a-b",
      variables: ["a", "b"],
      hints: ["Clockwise turns count negative.", "Joining loops adds winding numbers."],
      solution: md`The first part has winding number $a$ and the second has $-b$. Adding gives $a-b$.`,
    },
    {
      id: "fundamental-group-torus-group",
      kind: "choice",
      level: 3,
      prompt: md`Which group is the fundamental group of the torus (the surface of a donut)?`,
      options: [
        "The whole numbers $\\mathbb{Z}$",
        "Pairs of whole numbers, $\\mathbb{Z}\\times\\mathbb{Z}$, where the order of loops does not matter",
        "The free group on two generators, where $ab\\ne ba$",
        "The trivial group with one element",
      ],
      correct: 1,
      hints: ["There are two independent directions of loops.", "Going around the hole and then around the tube gives the same loop as doing them in the other order."],
      solution: md`There are two independent loop directions (around the hole, and around the tube). Their order does not matter, so the group is $\mathbb{Z}\times\mathbb{Z}$. The free group on two generators belongs to the figure eight, and the trivial group to the sphere.`,
    },
    {
      id: "fundamental-group-figure-eight-words",
      kind: "numeric",
      level: 3,
      prompt: md`On a figure eight, loops $a$ and $b$ go around the two circles, and $A,B$ are their reverses. Strings with no cancelling neighbours ($aA$, $Aa$, $bB$, $Bb$ are cancelling) give different loops. How many different loops are given by strings of exactly 2 letters from $a,A,b,B$ with no cancelling neighbours?`,
      answer: 12,
      hints: ["The first letter has 4 choices.", "The second letter cannot be the reverse of the first."],
      solution: md`There are 4 choices for the first letter. The second can be any of the 3 letters other than the reverse of the first. So there are $4\times3=12$ strings, each a different loop on the figure eight.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Circle", tex: "\\pi_1(S^1)\\cong\\mathbb{Z}" },
      { name: "Sphere", tex: "\\pi_1(S^2)=1" },
      { name: "Torus", tex: "\\pi_1(T^2)\\cong\\mathbb{Z}\\times\\mathbb{Z}" },
      { name: "Figure eight", tex: "\\pi_1(S^1\\vee S^1)\\cong F_2=\\langle a,b\\rangle" },
    ],
    keyIdeas: [
      "Loops based at a point can be joined, reversed and shrunk, so they form a group.",
      "On a circle, the winding number classifies loops, and joining loops adds winding numbers.",
      "Different fundamental groups prove two shapes are different; equal groups do not prove they are the same.",
    ],
    pitfalls: [
      "The group is not just a count of holes; it records how loops combine, and the order can matter.",
      "A trivial fundamental group does not mean the shape is a point or a ball; the sphere has trivial group but is not a ball.",
    ],
  },
  glossary: [
    { term: "fundamental group", plain: "The group of all loops on a shape from a chosen point, where loops that can be slid into each other count as the same.", definition: "The set $\\pi_1(X,x_0)$ of homotopy classes of loops based at $x_0$, with concatenation as the operation.", etymology: "From Latin fundamentum, 'foundation'.", origin: "Introduced by Henri Poincaré in Analysis situs (1895)." },
    { term: "winding number", plain: "The number of times a loop goes around a circle, with turns in one direction counted as negative.", definition: "The integer given by the endpoint of the lift of a loop in the circle to the real line.", etymology: "From English 'wind' (Old English windan, 'to turn')." },
    { term: "simply connected", plain: "A shape in which every loop can be shrunk to a point.", definition: "A path-connected space whose fundamental group is trivial.", etymology: "'Connected' is from Latin connectere, 'to bind together'; 'simply' marks that there are no loops to get stuck on." },
    { term: "homotopy", plain: "A smooth stretching of one loop or map into another.", definition: "A continuous family of maps $H_t$ joining two maps.", etymology: "Greek homos, 'same', + topos, 'place'.", origin: "The term is usually traced to Dehn and Heegaard in 1907." },
  ],
});
