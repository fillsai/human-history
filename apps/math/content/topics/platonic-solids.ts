import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "platonic-solids",
  title: "Platonic Solids",
  strand: "geometry",
  era: "greece",
  year: -300,
  yearNote: "Theaetetus (c. 380 BCE) proved there are five; Euclid's Elements XIII (c. 300 BCE) gives the full account.",
  origin: "Theaetetus and Euclid (Elements XIII)",
  prerequisites: ["euclid-elements"],
  difficulty: 2,
  summary: "Why exactly five regular polyhedra exist.",
  minutes: 25,
  objectives: [
    "Explain what makes a solid regular and name the five Platonic solids.",
    "Compute the angle total at a corner and the numbers of faces, edges and corners.",
    "Use the corner-angle argument to show that no sixth regular solid exists.",
  ],
  lesson: md`
> **In simple words.** A Platonic solid is a 3D shape whose faces are all the same flat shape and whose corners all look the same. Only five exist. The reason is simple: the angles around a corner must add up to less than a full turn.

## What is a regular solid?

A **polyhedron** is a 3D shape made of flat faces. Think of a box, a pyramid or a die. The faces meet along **edges**, and the edges meet at points called **vertices** (corners).

A polyhedron is **regular** when two things are true:

1. All its faces are the same regular polygon. A regular polygon has equal sides and equal angles, like a square or an equilateral triangle.
2. The same number of faces meet at every vertex.

A cube is regular: six identical squares, with three squares meeting at each corner. A box that is not a cube is not regular, because its faces are not all alike.

## The five solids

There are exactly five regular polyhedra. They are called the Platonic solids.

| Solid | Faces | Face shape | Faces at a vertex | Vertices | Edges |
|---|---|---|---|---|---|
| Tetrahedron | 4 | triangle | 3 | 4 | 6 |
| Cube | 6 | square | 3 | 8 | 12 |
| Octahedron | 8 | triangle | 4 | 6 | 12 |
| Dodecahedron | 12 | pentagon | 3 | 20 | 30 |
| Icosahedron | 20 | triangle | 5 | 12 | 30 |

The names are Greek counts: tetra is four, hexa six, octa eight, dodeca twelve and icosa twenty, followed by "hedron", a face.

## Why only five? The corner argument

Imagine building a corner from flat faces. The faces must fold up into a point. If you lay them flat around the point and they fill the whole circle, there is no gap to fold. The corner is flat. If the angles add up to *more* than a full turn, the faces cannot fit together at all.

So at every vertex the face angles must add up to **less than 360 degrees**. You also need at least 3 faces at a vertex, since two faces cannot make a corner.

Try each face shape.

- **Triangles.** Each angle is 60 degrees. Three triangles give 180. Four give 240. Five give 300. All are under 360. Six give exactly 360, which is flat. So triangles allow exactly three solids: with 3, 4 or 5 at a corner.
- **Squares.** Each angle is 90 degrees. Three squares give 270, which works. Four give 360, which is flat. So squares allow one solid: the cube.
- **Pentagons.** Each angle is 108 degrees. Three give 324, which works. Four give 432, which is too much. So pentagons allow one solid: the dodecahedron.
- **Hexagons.** Each angle is 120 degrees. Three give 360, which is flat. So no hexagon solid exists. Larger polygons have even bigger angles, so none works.

That adds up to $3 + 1 + 1 = 5$ solids, and the list is complete.

> **Try it.** Cut out several equilateral triangles from paper. Tape them edge to edge so that 3, then 4, then 5 meet at each corner. Then try 6 and watch the shape lie flat.

## Counting faces, edges and corners

Counting is easier with a trick. Take a solid with $F$ faces. Each face has $p$ sides, and each edge is shared by exactly 2 faces. So the number of edges is $E = pF/2$. Each corner has $q$ faces meeting, and each face has $p$ corners, so the number of vertices is $V = pF/q$.

Worked example, the cube: $F = 6$, $p = 4$, $q = 3$. Then $E = 4 \cdot 6 / 2 = 12$ and $V = 4 \cdot 6 / 3 = 8$.

Now a surprise. Compute $V - E + F$ for the cube: $8 - 12 + 6 = 2$. For the icosahedron: $12 - 30 + 20 = 2$. For every Platonic solid the answer is 2.

## Who found them?

Theaetetus, a mathematician in Plato's circle in Athens, is credited with the first proof that there are exactly five, around 380 BCE. Euclid's *Elements*, Book XIII (about 300 BCE), shows how to build each solid, and the last results explain why there are no others. The solids carry Plato's name because he wrote about them in his dialogue *Timaeus*. There he linked four of them to the classical elements of nature: fire, earth, air and water.

:::detailed
### A precise statement

A convex polyhedron is **regular** if all faces are congruent regular polygons and all vertices look alike. Write $p$ for the number of sides of a face and $q$ for the number of faces at each vertex. The theorem is: there are exactly five convex regular polyhedra, with $(p,q)$ equal to $(3,3)$, $(4,3)$, $(3,4)$, $(5,3)$ and $(3,5)$.

The angle condition is that a convex vertex has total face angle strictly less than $2\pi$. A regular $p$-gon has angle $\pi(1 - 2/p)$, so the condition is

$$q\,\pi\left(1 - \frac{2}{p}\right) < 2\pi \quad\Longleftrightarrow\quad (p-2)(q-2) < 4.$$

With $p \ge 3$ and $q \ge 3$ the only integer solutions are $(3,3), (3,4), (3,5), (4,3), (5,3)$. This is the number check behind the table above. It shows no sixth solid *can* exist. That each of the five solids *does* exist needs a construction, which Euclid supplies in Book XIII.

### Euler's formula

For all five, $V - E + F = 2$. The relation was noticed by Descartes and proved by Euler in the 1750s. It holds for every convex polyhedron, not just regular ones. Using $E = pF/2$ and $V = pF/q$ in it gives $F\left(\tfrac{p}{q} - \tfrac{p}{2} + 1\right) = 2$. This gives another way to find $F$ from $(p, q)$. For the dodecahedron, $p=5$, $q=3$: $F\left(\tfrac53 - \tfrac52 + 1\right) = F \cdot \tfrac16 = 2$, so $F = 12$.

### Duality

Join the centres of neighbouring faces of one solid and you get another. The cube and octahedron swap in this way, as do the dodecahedron and icosahedron. The tetrahedron gives another tetrahedron. Duals have the same number of edges, and faces and vertices trade places.

### Historical caution

The *Timaeus* gives fire the tetrahedron, earth the cube, air the octahedron, water the icosahedron, and the dodecahedron to the whole universe. Plato's text is a philosophical story, not a physical theory. Ancient sources also say that some of these solids were known before Theaetetus, for example to the Pythagoreans, but the details are uncertain. The credit for the *proof of completeness* is the traditional part.
:::

## Quick check

1. Why can you not make a regular solid with 3 hexagons at each corner? ||| Each hexagon angle is 120 degrees, so three give $3 \times 120 = 360$. That is flat, so the faces cannot fold into a corner.
2. How many edges does an octahedron have, if it has 8 triangular faces? ||| Each edge is shared by 2 faces, so $E = 8 \times 3 / 2 = 12$.
3. What shape are the faces of a dodecahedron, and how many are there? ||| The faces are regular pentagons, and there are 12 of them.
`,
  problems: [
    {
      id: "platonic-solids-edges",
      kind: "numeric",
      level: 1,
      prompt: md`An icosahedron has 20 triangular faces. How many edges does it have?`,
      answer: 30,
      hints: ["Each face has 3 edges, but each edge is shared by 2 faces."],
      solution: md`$E = 20 \times 3 / 2 = 30$.`,
    },
    {
      id: "platonic-solids-vertices",
      kind: "numeric",
      level: 2,
      prompt: md`A dodecahedron has 12 pentagonal faces, with 3 faces meeting at each vertex. How many vertices does it have?`,
      answer: 20,
      hints: ["Count face corners: $12 \\times 5$.", "Each vertex is counted once for each face that meets there."],
      solution: md`There are $12 \times 5 = 60$ face corners, and each vertex uses 3 of them. So $V = 60 / 3 = 20$.`,
    },
    {
      id: "platonic-solids-angle",
      kind: "numeric",
      level: 1,
      prompt: md`Five equilateral triangles meet at a corner. What is the total of the angles at that corner, in degrees?`,
      answer: 300,
      unit: "degrees",
      hints: ["Each angle of an equilateral triangle is 60 degrees."],
      solution: md`$5 \times 60 = 300$ degrees. This is less than 360, so the corner can fold up. It is the icosahedron.`,
    },
    {
      id: "platonic-solids-why",
      kind: "choice",
      level: 2,
      prompt: md`Why can there be no regular solid made of regular hexagons?`,
      options: [
        "Hexagons cannot be drawn with equal sides.",
        "Three hexagons at a corner already total 360 degrees, which is flat.",
        "Hexagons have too few sides to meet at an edge.",
        "Four hexagons at a corner total less than 360 degrees but cannot be joined.",
      ],
      correct: 1,
      hints: ["A hexagon's angle is 120 degrees.", "You need at least three faces at a corner."],
      solution: md`The smallest possible corner has 3 faces. Three hexagons give $3 \times 120 = 360$ degrees, so the corner lies flat and cannot fold. More faces or bigger polygons only add more angle.`,
    },
    {
      id: "platonic-solids-euler",
      kind: "symbolic",
      level: 3,
      prompt: md`For any Platonic solid, $V - E + F = 2$. Let $x$ be the number of edges and $f$ the number of faces. Write the number of vertices $V$ in terms of $x$ and $f$.`,
      answer: "2+x-f",
      variables: ["x", "f"],
      hints: ["Move the edge and face counts to the other side."],
      solution: md`From $V - x + f = 2$ we get $V = 2 + x - f$. Check with the cube: $2 + 12 - 6 = 8$.`,
    },
    {
      id: "platonic-solids-count",
      kind: "choice",
      level: 1,
      prompt: md`Which solid has square faces?`,
      options: ["Tetrahedron", "Icosahedron", "Cube", "Dodecahedron"],
      correct: 2,
      hints: ["Think of a die."],
      solution: md`The cube has six square faces. The tetrahedron and icosahedron have triangles. The dodecahedron has pentagons.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Edges from faces", tex: "E = \\dfrac{pF}{2}" },
      { name: "Vertices from faces", tex: "V = \\dfrac{pF}{q}" },
      { name: "Euler's formula", tex: "V - E + F = 2" },
      { name: "Existence condition", tex: "(p-2)(q-2) < 4" },
    ],
    keyIdeas: [
      "Regular means identical regular faces and the same number of faces at each corner.",
      "The angles at a corner must total less than 360 degrees.",
      "Triangles give 3 solids, squares 1, pentagons 1, and nothing else works.",
      "Euler's formula gives V - E + F = 2 for all five.",
    ],
    pitfalls: [
      "Do not count each edge twice: each edge is shared by two faces.",
      "Angles totalling exactly 360 degrees make a flat surface, not a corner.",
      "Plato did not prove there are five; the proof is credited to Theaetetus, and Euclid gives the full account.",
    ],
  },
  glossary: [
    { term: "regular polyhedron", plain: "A 3D shape whose faces are all the same regular flat shape, with the same number meeting at each corner.", definition: "A polyhedron whose faces are congruent regular polygons and whose vertices all look alike.", etymology: "Greek polys, 'many' + hedra, 'seat, base, face'." },
    { term: "tetrahedron", plain: "A solid with four triangular faces.", definition: "The regular polyhedron with four equilateral-triangle faces.", etymology: "Greek tetra, 'four' + hedra, 'face'." },
    { term: "dodecahedron", plain: "A solid with twelve pentagonal faces.", definition: "The regular polyhedron with twelve regular-pentagon faces, twenty vertices and thirty edges.", etymology: "Greek dōdeka, 'twelve' + hedra, 'face'." },
    { term: "icosahedron", plain: "A solid with twenty triangular faces.", definition: "The regular polyhedron with twenty equilateral-triangle faces, twelve vertices and thirty edges.", etymology: "Greek eikosi, 'twenty' + hedra, 'face'." },
    { term: "Theaetetus", plain: "The Athenian mathematician credited with proving that there are exactly five regular solids.", definition: "Greek mathematician (c. 417 to 369 BCE) of Plato's circle, credited with work on irrational lengths and the regular solids; the main source is later commentary.", origin: "Plato named a dialogue after him." },
  ],
});
