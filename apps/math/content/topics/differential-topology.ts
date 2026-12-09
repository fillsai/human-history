import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "differential-topology",
  title: "Differential Topology",
  strand: "topology",
  era: "modern",
  year: 1956,
  yearNote: "Milnor's exotic 7-sphere, 1956.",
  origin: "Milnor, Smale, Thom",
  prerequisites: ["riemannian-geometry","homology","smooth-manifolds"],
  difficulty: 5,
  summary: "Exotic spheres and cobordism.",
  minutes: 35,
  objectives: [
    "Explain the difference between being the same shape under stretching and being the same smooth shape.",
    "Compute with cobordism in small cases, such as counting signed points or finding the Euler characteristic of a surface with holes.",
    "Use the statements about exotic spheres accurately, including which dimensions are known and unknown.",
  ],
  lesson: md`
> **In simple words.** This subject studies smooth shapes and asks when two of them are the same. In 1956 John Milnor found a seven-dimensional shape that is a sphere if stretching is allowed, yet cannot be smoothed into the round sphere. Later work by Stephen Smale and René Thom gave tools to sort shapes.

## Two meanings of "the same shape"

Take a rubber sheet. Stretch and bend it with no tearing or gluing. Two shapes that match this way are the same for **topology** (the study of shape under stretching). A coffee cup and a doughnut are the same, since each has one hole.

Now ask for more. Suppose the stretching must be smooth: no creases and no sharp corners at any stage, in either direction. Two shapes that match this way are called **diffeomorphic**, and the matching map is a **diffeomorphism**. Every diffeomorphism is a stretch, but a stretch need not be smooth. A cube is a sphere with its corners sharpened, so it is stretchy-equal to a sphere but not a smooth surface.

The shapes in this subject are **manifolds** (spaces that look flat up close, like the surface of the Earth). A circle is a manifold of dimension 1. A sphere's surface is a manifold of dimension 2. The $n$-sphere $S^n$ is the set of points at distance 1 from the origin in $(n+1)$-dimensional space.

## The surprise: exotic spheres

For a long time people assumed that smooth and stretchy sameness agree. For small dimensions they do. In dimensions 1, 2 and 3 any shape that is stretchy-equal to a sphere is also smoothly equal to it.

In 1956 Milnor showed this fails. He built a smooth 7-dimensional manifold that is stretchy-equal to the 7-sphere, but is not diffeomorphic to the round one. We now call such a shape an **exotic sphere**. Later, Michel Kervaire and Milnor (1963) counted them. Up to orientation-preserving diffeomorphism (smooth sameness that respects a chosen sense of direction), there are exactly 28 smooth structures on the 7-sphere. One is the round sphere, so 27 are exotic.

Exotic spheres are not weirdly bent shapes. Each one is a nice smooth shape, and each is a sphere if you forget smoothness. What differs is the smooth structure, which is the rule telling you which maps are smooth. It is like two pieces of cloth sewn into the same overall form but with different stitching that cannot be ironed flat.

## Cobordism: shapes that bound a shape

Thom's idea is to sort shapes by when they form the edge of a bigger shape. Two closed $n$-dimensional shapes are **cobordant** if together they make up the entire edge of some $(n+1)$-dimensional shape. A shape that is the whole edge by itself is called a boundary.

Examples with circles: one circle is the edge of a disk. Two circles are the edge of a tube (a cylinder). Three circles are the edge of a pair of pants, which is a sphere with three holes cut out.

**Worked example: points.** The simplest shapes are collections of points, dimension 0. The bigger shape is then a curve. A segment has two ends, and a point at one end is read with sign + and the other with sign − (an orientation). So any curve piece has its signed count of end points equal to 0.

- 4 plus points and 4 minus points: net $4-4=0$, so they bound (pair each + with a − by a segment).
- 7 plus points and 4 minus points: net $7-4=3$, so they cannot bound. Whatever you attach, the net count stays 3.

So the net signed count is an **invariant** (a number that cannot change when the shape is replaced by a cobordant one), and it sorts collections of points completely.

**Worked example: surfaces with holes.** The Euler characteristic of a sphere is $2$. Cutting out a disk lowers it by 1. So a sphere with 3 holes has $\chi = 2-3 = -1$. Its edge is three circles, so three circles are cobordant to nothing.

> **Try it.** Count the signed points: 5 plus points and 2 minus points. What is the net count? Can they be the entire edge of a curve? (Net is 3, so no.)

## Smale and the big picture

Smale (around 1960) proved the h-cobordism theorem (a fact that has been proved). Take two shapes of dimension 5 or more with no loops that cannot shrink. Suppose a cobordism joins them with no extra holes. Then the cobordism is just one shape stretched along an interval. A consequence: in dimensions 5 and up, any shape with the same basic holes as a sphere (called a homotopy sphere) is stretchy-equal to a sphere.

What about dimension 4? That case behaves very differently, and the question of smooth 4-dimensional spheres is still open.

:::detailed
### Precise statements and history

**Definitions.** A smooth $n$-manifold is a Hausdorff, second-countable space with an atlas of charts to $\mathbb R^n$ whose transition maps are $C^\infty$. A diffeomorphism is a smooth bijection with smooth inverse. Two closed (compact, boundaryless) manifolds $M_0, M_1$ are cobordant if there is a compact manifold $W$ with $\partial W = M_0 \sqcup M_1$. Oriented cobordism uses oriented manifolds with $\partial W = M_1 \sqcup (-M_0)$. The cobordism classes form a ring $\Omega_*$ under disjoint union and product, and Thom (1954) computed unoriented cobordism and, modulo torsion, oriented cobordism in terms of Pontryagin numbers and Stiefel–Whitney numbers. The tool is the Pontryagin–Thom construction, which turns cobordism classes into homotopy classes of maps to a Thom space.

**Dimension 0.** The oriented cobordism group of 0-manifolds is $\mathbb Z$, by net signed count. Unoriented, it is $\mathbb Z/2$ by parity: a segment has two ends, so a single point is never a boundary.

**Milnor's example.** Milnor considered $S^3$-bundles over $S^4$ classified by integer pairs $(h,j)$ and picked cases whose total space $M$ has the integral cohomology of $S^7$. A real-valued function on $M$ with only two nondegenerate critical points shows, by Reeb's theorem, that $M$ is homeomorphic to $S^7$. To show $M$ is not diffeomorphic to $S^7$, he used an invariant computed from the first Pontryagin class and the Hirzebruch signature theorem. If $M$ were the standard sphere, this invariant would have a value that a suitable choice of $(h,j)$ rules out. Milnor's paper is "On manifolds homeomorphic to the 7-sphere" (Annals of Math, 1956). The name "exotic sphere" came later.

**Kervaire–Milnor.** The group $\Theta_n$ of oriented diffeomorphism classes of homotopy $n$-spheres (under connected sum) is finite for every $n\ne 4$ (it is trivial for $n\le 3$; $n=4$ is unknown). $\Theta_7 \cong \mathbb Z/28$, $\Theta_8\cong\mathbb Z/2$, $\Theta_9\cong(\mathbb Z/2)^3$, and $\Theta_{11}\cong \mathbb Z/992$. For $n=1,2,3$ every such manifold is standard (dimension 3 by Moise's theorem together with the Poincaré conjecture, proved by Perelman). Whether $S^4$ has exotic smooth structures is open, as is the smooth 4-dimensional Poincaré conjecture.

**h-cobordism and Poincaré.** Smale's h-cobordism theorem: a simply connected cobordism $W^n$ with $n\ge 6$, between simply connected $M_0, M_1$, whose inclusions are homotopy equivalences, is diffeomorphic to $M_0\times[0,1]$. It gives the generalized Poincaré conjecture in dimensions $\ge 5$ (Smale 1960–61): a smooth manifold homotopy equivalent to $S^n$ is homeomorphic to $S^n$, though not necessarily diffeomorphic to it. Note the statement about spheres in dimension 7 is not contradicted: a homotopy 7-sphere is homeomorphic to $S^7$, but need not be diffeomorphic to it.

**Four dimensions.** Smooth and topological behavior differ most there. Using gauge theory (Donaldson, 1980s) and the topological work of Freedman, one finds exotic smooth structures on $\mathbb R^4$, and in fact uncountably many. In every other dimension $\mathbb R^n$ has a unique smooth structure.

**History caveat.** Thom received the Fields Medal in 1958, Milnor in 1962 and Smale in 1966. I state the dimension-by-dimension results as commonly cited. Do not rely on the table of $\Theta_n$ here beyond $n=7$ without checking a reference.
:::

## Quick check

1. In what dimension did Milnor find his first exotic sphere? ||| Dimension 7.
2. A sphere with 4 holes has Euler characteristic $2-4=-2$. How many circles form its edge? ||| 4 circles.
3. Are 3 plus points and 3 minus points the entire edge of some collection of curves? ||| Yes. The net signed count is $3-3=0$, so each plus point can be joined to a minus point by a segment.
`,
  problems: [
    {
      id: "differential-topology-signed",
      kind: "numeric",
      level: 1,
      prompt: md`A collection has 9 points marked + and 4 points marked − (oriented points). Find the net signed count. This is the number that decides whether it can be the entire edge of some curves.`,
      answer: 5,
      hints: ["Each curve segment has one + end and one − end.", "Net count = (number of +) − (number of −)."],
      solution: md`$9-4=5$. Since the net count is not 0, the points cannot be the whole edge of any collection of curves.`,
    },
    {
      id: "differential-topology-pants",
      kind: "numeric",
      level: 2,
      prompt: md`The Euler characteristic of a sphere is 2, and cutting out one open disk lowers it by 1. Find the Euler characteristic of a sphere with 5 disks removed.`,
      answer: -3,
      hints: ["Start from 2 and subtract once for each hole."],
      solution: md`$\chi = 2 - 5 = -3$. The edge consists of 5 circles.`,
    },
    {
      id: "differential-topology-structures",
      kind: "numeric",
      level: 2,
      prompt: md`By the Kervaire–Milnor count, how many smooth structures (up to orientation-preserving diffeomorphism) does the topological 7-sphere have? Include the standard one.`,
      answer: 28,
      hints: ["The group of homotopy 7-spheres is cyclic of a certain order."],
      solution: md`The group $\Theta_7\cong\mathbb Z/28$ has 28 elements, one for each smooth structure up to oriented diffeomorphism. One is the standard sphere, so 27 are exotic.`,
    },
    {
      id: "differential-topology-genus",
      kind: "symbolic",
      level: 3,
      prompt: md`A closed surface of genus $g$ (a torus with $g$ holes) has Euler characteristic $2-2g$. Cut out $k$ disks. Write the Euler characteristic of the result as a formula in $g$ and $k$.`,
      answer: "2-2*g-k",
      variables: ["g", "k"],
      hints: ["Each removed disk lowers $\\chi$ by 1."],
      solution: md`Start with $2-2g$ and subtract 1 for each of the $k$ disks: $\chi = 2-2g-k$. For $g=1,k=3$ this gives $-3$.`,
    },
    {
      id: "differential-topology-exotic",
      kind: "choice",
      level: 1,
      prompt: md`What is an exotic 7-sphere?`,
      options: [
        "A seven-dimensional shape that is not a sphere even under stretching",
        "A smooth seven-dimensional shape that is a sphere when stretching is allowed but is not smoothly the round sphere",
        "A round 7-sphere seen in a bent coordinate system",
        "A 7-dimensional sphere with a hole",
      ],
      correct: 1,
      hints: ["The difference is in smoothness, not in rough form."],
      solution: md`An exotic 7-sphere is homeomorphic (stretchy-equal) to $S^7$ but not diffeomorphic to it. A bent coordinate system gives a diffeomorphic shape, so it would not be exotic.`,
    },
    {
      id: "differential-topology-dim4",
      kind: "choice",
      level: 2,
      prompt: md`Which statement is correct about smooth structures on $\mathbb R^n$?`,
      options: [
        "$\\mathbb R^n$ has a unique smooth structure for every $n$ except $n=4$",
        "$\\mathbb R^n$ has exotic smooth structures for every $n\\ge 2$",
        "$\\mathbb R^n$ has a unique smooth structure only for $n=1$",
        "$\\mathbb R^n$ has exotic smooth structures for every $n\\ge 7$",
      ],
      correct: 0,
      hints: ["Dimension 4 is the strange one."],
      solution: md`For $n\ne4$ there is exactly one smooth structure on $\mathbb R^n$ up to diffeomorphism. For $n=4$ there are uncountably many. The exotic spheres in dimension 7 are compact, a different question from $\mathbb R^n$.`,
    },
    {
      id: "differential-topology-hcob",
      kind: "choice",
      level: 3,
      prompt: md`Which result of Smale is consistent with the existence of exotic 7-spheres?`,
      options: [
        "Every shape homotopy equivalent to a sphere of dimension $\\ge5$ is homeomorphic to the sphere",
        "Every shape homotopy equivalent to a sphere of dimension $\\ge5$ is diffeomorphic to the round sphere",
        "Every 7-dimensional shape is a sphere",
        "Cobordism classes of points are all trivial",
      ],
      correct: 0,
      hints: ["Exotic 7-spheres are homeomorphic to $S^7$ but not diffeomorphic to it."],
      solution: md`The h-cobordism argument gives homeomorphism to the sphere in dimensions $\ge5$. It does not give diffeomorphism, and exotic 7-spheres show diffeomorphism can fail.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Euler characteristic of a sphere with k holes", tex: "\\chi = 2 - k" },
      { name: "Genus g surface with k holes", tex: "\\chi = 2 - 2g - k" },
      { name: "Homotopy 7-spheres", tex: "\\Theta_7 \\cong \\mathbb Z/28" },
      { name: "Boundary condition for oriented points", tex: "\\#(+) - \\#(-) = 0" },
    ],
    keyIdeas: [
      "Homeomorphism allows any continuous stretching; diffeomorphism needs smoothness both ways. These can differ.",
      "Milnor (1956) found a smooth manifold homeomorphic but not diffeomorphic to $S^7$; there are 28 smooth structures up to oriented diffeomorphism.",
      "Cobordism sorts closed shapes by whether together they bound a bigger shape; invariants like signed counts detect obstructions.",
    ],
    pitfalls: [
      "An exotic sphere is not a badly drawn sphere; it is a different smooth structure on the same stretchy shape.",
      "In dimension 4 the smooth Poincaré conjecture is open, and dimension 4 is special for $\\mathbb R^n$.",
      "The count 28 is for oriented diffeomorphism classes, not for unoriented ones.",
    ],
  },
  glossary: [
    { term: "diffeomorphism", plain: "A smooth stretch from one shape to another that can also be undone smoothly.", definition: "A smooth bijection between manifolds with a smooth inverse.", etymology: "From 'differentiable' + Greek morphē, 'form'." },
    { term: "exotic sphere", plain: "A smooth shape that is a sphere under stretching but not smoothly the usual sphere.", definition: "A smooth manifold homeomorphic but not diffeomorphic to a standard sphere.", etymology: "Greek exōtikos, 'from outside'.", origin: "First example found by Milnor in 1956; the name 'exotic' came into use later." },
    { term: "cobordism", plain: "Two shapes are cobordant if together they are the whole edge of a bigger shape.", definition: "An equivalence relation on closed manifolds: $M_0\\sim M_1$ if $M_0\\sqcup M_1$ is the boundary of a compact manifold.", etymology: "Co- ('together') + French bord, 'edge'.", origin: "Developed by René Thom in his 1954 work; related ideas came earlier from Pontryagin." },
    { term: "h-cobordism theorem", plain: "A result saying that a cobordism between two simply connected shapes with no extra holes is just the shape times an interval.", definition: "If $W^n$, $n\\ge6$, is a simply connected cobordism between simply connected closed manifolds and both inclusions are homotopy equivalences, then $W\\cong M\\times[0,1]$.", origin: "Proved by Stephen Smale around 1960." },
  ],
});
