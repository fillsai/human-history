import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "topology-surfaces",
  title: "Surfaces and the Möbius Strip",
  strand: "topology",
  era: "rigor",
  year: 1858,
  yearNote: "Mobius and Listing independently, 1858.",
  origin: "Möbius, Listing",
  prerequisites: ["graph-theory-konigsberg"],
  difficulty: 3,
  summary: "One-sided surfaces and the first topology.",
  minutes: 30,
  objectives: [
    "Explain why a Möbius strip has one side and one edge.",
    "Compute the Euler characteristic V − E + F of simple surfaces.",
    "Use the Euler characteristic and the number of sides to tell basic surfaces apart.",
  ],
  lesson: md`
> **In simple words.** Take a paper strip, give one end a half twist, and glue the ends together. You get a loop with only one side and one edge. An ant could walk along it and reach both "sides" of the paper without crossing an edge. This is a first taste of topology (the study of shape that ignores exact size and bending).

## A strip with one side

Take a long strip of paper. Glue its two short ends together to make a plain ring, like a bracelet. This ring has two sides: an outside and an inside. It also has two edges, a top rim and a bottom rim.

Now do it again, but before gluing, give one end a half twist (turn it over once). Glue the ends. The result is called a **Möbius strip**.

You can check that it has only one side. Draw a line along the middle of the strip with a pencil. Keep going without lifting the pencil. After one trip around, you are back at the start, but on the "other" side of the paper. After a second trip, you meet your first mark. The pencil line covers the whole strip, and you never crossed an edge.

You can also check the edges. Run a finger along the edge. After one trip around you are not back at the start. You need two trips. So there is just one edge, which is a single loop twice as long as the strip.

> **Try it.** Make both rings from paper strips and tape. Mark the Möbius strip's middle line with a pencil. Count how many times you go around before you meet your first mark. It should be two.

## Who found it, and why it matters

August Ferdinand Möbius and Johann Benedict Listing each described this strip in 1858, working separately. Listing had already used the German word *Topologie* in print in 1847, in a short work on the study of position and shape.

Before this, geometry was mostly about lengths, angles and areas. The Möbius strip showed that a surface can have a basic property, such as the number of sides, that has nothing to do with measuring. That idea grew into topology.

## What does topology ignore?

Imagine a surface made of stretchy rubber. You may stretch it, squeeze it and bend it. You may not tear it, and you may not glue new parts together. Two surfaces are the same, for a topologist, if one can be bent into the other this way.

A coffee mug and a doughnut are the classic pair. Both have exactly one hole, so you can reshape a rubber mug into a doughnut. A ball has no hole, so it is a different surface.

So topology asks questions such as: how many holes does this surface have? Does it have an edge? Does it have two sides or one?

## Counting with vertices, edges and faces

You met Euler's counting idea in the Königsberg bridge story. Here is how it applies to surfaces. Cut a surface into flat pieces called **faces**. The pieces meet along **edges**, and the edges meet at points called **vertices**.

Let $V$ be the number of vertices, $E$ the number of edges and $F$ the number of faces. The number

$$\chi = V - E + F$$

is called the **Euler characteristic**, and the Greek letter $\chi$ is read "kye". Its great surprise is that for a given surface the answer does not depend on how you cut it up.

**Worked example 1: a cube.** The surface of a cube has 8 vertices, 12 edges and 6 square faces. So $\chi = 8 - 12 + 6 = 2$. A ball cut into pieces in any other way also gives 2. For example, an octahedron (8 triangular faces) has $6 - 12 + 8 = 2$.

**Worked example 2: a torus.** A torus is the surface of a doughnut. Cut a rubber doughnut open and flatten it into a rectangle. Its opposite sides must be glued back, left to right and top to bottom. After gluing, the four corners become one vertex, the four sides become two edges, and there is one face. So $\chi = 1 - 2 + 1 = 0$.

**Worked example 3: the Möbius strip.** Draw the strip as a rectangle. Glue the left and right sides together after a flip, so the top-left corner meets the bottom-right corner. The four corners become 2 vertices. The left and right sides become one edge, and the top and bottom are two more, for 3 edges in all. There is one face. So $\chi = 2 - 3 + 1 = 0$.

The torus and the Möbius strip share the same $\chi = 0$, yet they are very different. The torus has two sides and no edge. The Möbius strip has one side and one edge. So the Euler characteristic alone does not tell every surface apart. We need the number of sides too.

## Closed surfaces

A surface with no edge that can be stretched into a finite shape is a **closed surface**. Closed surfaces that have two sides, like the ball and the doughnut, are called **orientable**. A ball has no holes. A doughnut has one. A doughnut with two holes is like a pretzel, and so on. The number of holes is called the **genus** $g$.

For these two-sided closed surfaces the Euler characteristic is given by

$$\chi = 2 - 2g.$$

A ball ($g=0$) gives 2, a doughnut ($g=1$) gives 0, and a two-holed pretzel ($g=2$) gives $-2$.

A closed surface with only one side cannot sit in ordinary 3-dimensional space without crossing itself. The best-known example is the Klein bottle, described by Felix Klein in 1882. It can be made by gluing two Möbius strips together along their edges.

## Cutting a Möbius strip

Here are two surprises you can try with scissors.

1. Cut the strip along its middle line. You might expect two loops. You get one longer loop instead, with two full twists. It has two sides now.
2. Cut the strip one third of the way in from the edge, going all the way around. You get two loops, linked together. One is a thinner Möbius strip. The other is a longer loop with two full twists.

:::detailed
### More precise statements

**Surfaces and equivalence.** In modern language, a surface is a 2-dimensional manifold: a space where each point has a small neighbourhood that looks like a piece of the flat plane. Two surfaces count as the same when there is a homeomorphism between them, which is a continuous one-to-one correspondence whose inverse is also continuous. Stretching and bending give homeomorphisms. Tearing and gluing do not.

**What the Euler characteristic really is.** For a closed surface cut into polygons, $V-E+F$ is the same for every cutting, so it is a topological invariant: a number that does not change under a homeomorphism. Proving this properly uses homology theory, which came later (Poincaré, around 1895 onward). The Euler characteristic of the ball, namely $2$, is Euler's polyhedron formula of 1750. For the compact surfaces here, the formula for orientable surfaces is $\chi = 2 - 2g$, and for non-orientable closed surfaces made by adding $k$ cross-caps it is $\chi = 2 - k$.

**Classification of closed surfaces.** Every compact, connected closed surface is homeomorphic to exactly one of these: the sphere, the connected sum of $g\ge1$ tori, or the connected sum of $k\ge1$ projective planes. Here $k=1$ is the projective plane ($\chi=1$) and $k=2$ is the Klein bottle ($\chi=0$). So for closed surfaces, $\chi$ together with a yes-or-no answer to "is it orientable?" decides which surface it is. The classification is usually credited to work in the late nineteenth century and was made fully rigorous in the early twentieth century. We state it here without proof.

**Orientable means two-sided, with care.** The simple test for one-sidedness in this lesson is correct for a strip with an edge. The precise idea is that a surface is orientable when a consistent choice of "clockwise" can be made everywhere. On a Möbius strip, carrying a clockwise circle once around the core brings it back as a counterclockwise circle. That failure is why the strip is non-orientable.

**The cuts.** A Möbius strip has a core circle. Cutting along the core gives one band that wraps twice around the core with two full twists, so its boundary is a single circle and it has two sides. The one-third cut gives a thinner Möbius strip (around the core) and a band of one-third width (around the edge) with two full twists, linked once.

**Dates and credit.** The two discoveries were independent. Möbius's description of the strip is dated to 1858, but it appeared in print only after his death, so the exact publication history is easy to misstate. Historians also note that one-sided bands show up in earlier craft and art, but the mathematical study dates from 1858.
:::

## Quick check

1. A tetrahedron has 4 vertices, 6 edges and 4 faces. What is $V - E + F$? ||| $4 - 6 + 4 = 2$, the same as the cube, because a tetrahedron's surface can be stretched into a ball.
2. How many sides and how many edges does a Möbius strip have? ||| One side and one edge.
3. You cut a Möbius strip along its middle line. Do you get two loops or one? ||| One longer loop. It has two full twists and two sides.
`,
  problems: [
    {
      id: "topology-surfaces-octahedron",
      kind: "numeric",
      level: 1,
      prompt: md`An octahedron has 6 vertices and 12 edges and 8 faces. Compute $V - E + F$.`,
      answer: 2,
      hints: ["Use $\\chi = V - E + F$ and substitute the three counts.", "$6 - 12 = -6$."],
      solution: md`$\chi = 6 - 12 + 8 = 2$. This matches the cube, as expected for any surface that is a stretched ball.`,
    },
    {
      id: "topology-surfaces-sides",
      kind: "choice",
      level: 1,
      prompt: md`How many sides and how many edges does a Möbius strip have?`,
      options: ["Two sides and two edges", "One side and two edges", "One side and one edge", "Two sides and one edge"],
      correct: 2,
      hints: ["Follow the middle line with a pencil until it returns.", "Follow the edge with a finger until it returns."],
      solution: md`The middle line covers the whole strip after two trips, so there is one side. A finger on the edge also needs two trips, so there is one edge. The answer is one side and one edge.`,
    },
    {
      id: "topology-surfaces-genus",
      kind: "numeric",
      level: 2,
      prompt: md`A closed two-sided surface has genus $g = 3$ (like a pretzel with three holes). What is its Euler characteristic $\chi$?`,
      answer: -4,
      hints: ["Use $\\chi = 2 - 2g$.", "$2g = 6$."],
      solution: md`$\chi = 2 - 2\cdot 3 = 2 - 6 = -4$.`,
    },
    {
      id: "topology-surfaces-torus-mesh",
      kind: "numeric",
      level: 3,
      prompt: md`A torus is cut into triangles. The cut has $E = 21$ edges and $F = 14$ faces. How many vertices $V$ does it have?`,
      answer: 7,
      hints: ["A torus has $\\chi = 0$, so $V - E + F = 0$.", "Solve $V - 21 + 14 = 0$."],
      solution: md`Since $\chi = 0$, we have $V = E - F = 21 - 14 = 7$. (This is a known 7-vertex triangulation of the torus.)`,
    },
    {
      id: "topology-surfaces-cut",
      kind: "choice",
      level: 2,
      prompt: md`You cut a paper Möbius strip all the way around along its middle line. What do you get?`,
      options: [
        "Two separate Möbius strips",
        "One longer loop with two full twists and two sides",
        "Two separate plain rings",
        "A flat strip with no twists",
      ],
      correct: 1,
      hints: ["Recall the scissors experiment in the lesson.", "The result is a single piece."],
      solution: md`The cut gives one longer loop that has two full twists. It has two sides and two edges, so it is no longer a Möbius strip.`,
    },
    {
      id: "topology-surfaces-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the Euler characteristic $\chi$ of a closed two-sided surface with $g$ holes as an expression in $g$.`,
      answer: "2-2*g",
      variables: ["g"],
      hints: ["A ball has $g=0$ and $\\chi=2$.", "Each added hole lowers $\\chi$ by 2."],
      solution: md`$\chi = 2 - 2g$. Check: $g=0$ gives 2, and $g=1$ gives 0 for the torus.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Euler characteristic", tex: "\\chi = V - E + F" },
      { name: "Orientable closed surface of genus g", tex: "\\chi = 2 - 2g" },
      { name: "Ball, torus, Möbius strip", tex: "\\chi(\\text{ball})=2,\\quad \\chi(\\text{torus})=0,\\quad \\chi(\\text{Möbius})=0" },
    ],
    keyIdeas: [
      "A Möbius strip is a paper strip with a half twist, glued into a loop. It has one side and one edge.",
      "Topology ignores size and bending. It only keeps properties that survive stretching without tearing or gluing.",
      "The Euler characteristic V − E + F does not depend on how a surface is cut into pieces.",
      "Closed two-sided surfaces are told apart by their number of holes g, where χ = 2 − 2g.",
    ],
    pitfalls: [
      "A Möbius strip does not have two edges like an ordinary ribbon. It has just one.",
      "Equal Euler characteristics do not mean equal surfaces. The torus and Möbius strip both have χ = 0.",
      "Cutting a Möbius strip down the middle does not give two strips. It gives one longer loop.",
    ],
  },
  glossary: [
    { term: "Möbius strip", plain: "A twisted paper loop that has only one side and only one edge.", definition: "The surface made by gluing the ends of a rectangle after a half twist. It is non-orientable and has a single boundary circle.", origin: "Described independently by August Ferdinand Möbius and Johann Benedict Listing in 1858." },
    { term: "Euler characteristic", plain: "The number you get from vertices minus edges plus faces, which does not change when a surface is stretched.", definition: "For a surface cut into polygons, V − E + F. It is the same for every such cutting and is unchanged by stretching.", origin: "Euler noticed V − E + F = 2 for convex polyhedra around 1750; the general idea for surfaces came later." },
    { term: "orientable surface", plain: "A surface that has two sides, so a clockwise turn stays clockwise as you move it around.", definition: "A surface on which a consistent choice of clockwise direction can be made at every point.", etymology: "From orient, from Latin oriens, 'rising (sun), east'; to orient means to choose a direction." },
    { term: "genus", plain: "The number of holes in a closed two-sided surface, such as 0 for a ball and 1 for a doughnut.", definition: "For a closed orientable surface, the number g of handles, which satisfies χ = 2 − 2g.", etymology: "Latin genus, 'kind, type'." },
    { term: "Klein bottle", plain: "A closed one-sided surface, made by gluing two Möbius strips together along their edges.", definition: "A closed non-orientable surface with Euler characteristic 0, which cannot sit in 3-dimensional space without crossing itself.", origin: "Described by Felix Klein in 1882." },
  ],
});
