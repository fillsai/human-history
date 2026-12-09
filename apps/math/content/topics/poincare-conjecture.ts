import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "poincare-conjecture",
  title: "The Poincaré Conjecture",
  strand: "topology",
  era: "modern",
  year: 2003,
  yearNote: "Perelman posted the proof in 2002-2003; confirmed by 2006.",
  origin: "Grigori Perelman",
  prerequisites: ["fundamental-group", "riemannian-geometry", "differential-topology"],
  difficulty: 5,
  summary: "Three-dimensional spheres characterised.",
  minutes: 35,
  objectives: [
    "Explain what the Poincaré conjecture says and why it concerns three dimensions.",
    "Compute with points on spheres and use the loop test on a sphere and a torus.",
    "Use the outline of Ricci flow to say how Perelman's proof is organised.",
  ],
  lesson: md`
> **In simple words.** Imagine a three-dimensional space that is finite, has no edges, and has no holes, in the sense that every loop of string can be pulled tight to a point. Poincaré asked if such a space must be a three-dimensional sphere. Grigori Perelman proved the answer is yes.

## Loops on surfaces

Start with something you can hold. Take a rubber band and lay it on the surface of a ball. You can slide it around and shrink it to a tiny loop, then to a point. It never gets stuck.

Now lay the rubber band on the surface of a doughnut (the mathematical name is a **torus**). Put the band around the thin tube, so it goes through the hole. You cannot shrink it to a point without cutting it. The loop is stuck because the hole is in the way.

So the loop test detects holes. A shape where every loop can shrink to a point is called **simply connected**.

For surfaces, the story is complete. A surface here means a two-dimensional shape that is finite and has no edge, like a ball, a doughnut or a pretzel. If such a surface is simply connected, then it is a sphere. A sphere can be stretched and bent, without tearing or gluing, into any other simply connected surface of this kind.

## The question in three dimensions

Now go up one dimension. We want shapes where every small neighbourhood looks like ordinary three-dimensional space, as the surface of the Earth looks flat to a walker. Such a shape is called a **three-manifold** (a space that looks like ordinary 3D space near each of its points). We ask that it is finite and has no edge.

The simplest example is the **three-sphere**. It is not the surface of a ball. It lives in four-dimensional space. A point in 4D has four coordinates, $(x, y, z, w)$. The three-sphere is all the points that satisfy

$$x^2 + y^2 + z^2 + w^2 = 1.$$

For example, $\left(\tfrac12, \tfrac12, \tfrac12, \tfrac12\right)$ is on it, because four copies of $\tfrac14$ add to 1. The 4D space is only a helper. The three-sphere itself is a three-dimensional world with no edge, where every loop can shrink.

**The Poincaré conjecture** asks a plain question. A conjecture is a guess that nobody has proved yet. If a finite, edgeless three-dimensional shape is simply connected, must it be the three-sphere?

"Must be" means that the shape can be stretched and bent, without tearing, into the three-sphere. This is hard to settle. Nobody can look at a three-dimensional shape from outside, and many strange shapes exist. All we can do is test loops inside it.

> **Try it.** Check the pattern one dimension down. A circle of radius 1 is the set where $x^2 + y^2 = 1$. The point $(0.6, 0.8)$ is on it, since $0.36 + 0.64 = 1$. Now find a point on the ordinary sphere $x^2+y^2+z^2=1$ with $x = y = z$. It is $\left(\tfrac{1}{\sqrt3}, \tfrac1{\sqrt3}, \tfrac1{\sqrt3}\right)$.

## A short history

Henri Poincaré created much of the area called topology (the study of shape that ignores stretching and bending). Around 1900 he asked a version of this question using an older test for holes, based on a tool called homology (a way to count holes). In 1904 he found that this test was too weak, because a strange shape (now called the Poincaré homology sphere) passes it without being a sphere. He then asked the question with the loop test, and the question has carried his name since.

Mathematicians then solved the same question in higher dimensions first. Stephen Smale proved it for five dimensions and up in 1961. Michael Freedman did four dimensions in 1982. Three dimensions stayed open for a century.

In 1982 Richard Hamilton introduced the **Ricci flow**. It is an equation that smooths out the bumps of a shape over time, much like heat evens out hot and cold spots in a metal plate. Hamilton hoped it would turn any three-dimensional shape into a nice, even one. It often did, but sometimes the flow created pinches where it stopped making sense.

Grigori Perelman, a Russian mathematician, posted three short papers online in 2002 and 2003. He found a way to control the pinches and to continue the flow past them by cutting out small pieces. His proof covers the Poincaré conjecture and a larger claim by William Thurston about all three-dimensional shapes. Other teams spent years checking the details and agreed that the proof was right by 2006.

The Clay Mathematics Institute had listed the problem as one of seven Millennium Prize Problems in 2000. Perelman declined the Fields Medal in 2006 and the Clay prize offered in 2010.

:::detailed
### Precise statement

**Poincaré conjecture (now a theorem).** Every closed, simply connected 3-manifold is homeomorphic to the 3-sphere $S^3$.

Here "closed" means compact and without boundary. "Simply connected" means path-connected with trivial fundamental group $\pi_1 = 1$. "Homeomorphic" means there is a continuous bijection with continuous inverse. For 3-manifolds, homeomorphic and diffeomorphic are equivalent, by older work of Moise, so the smooth version also holds in dimension 3.

In every dimension $n \ge 1$ the $n$-sphere is $S^n = \{x \in \mathbb R^{n+1} : |x| = 1\}$. The topological version for $n \ge 5$ is due to Smale (1961, for the smooth case) and Newman, and $n = 4$ is Freedman (1982). The smooth four-dimensional version is still open.

### Ricci flow

On a Riemannian manifold with metric $g$, the Ricci flow is

$$\frac{\partial g}{\partial t} = -2\,\mathrm{Ric}(g),$$

where $\mathrm{Ric}$ is the Ricci curvature tensor. It acts like a heat equation on the metric, shrinking directions of positive curvature and expanding those of negative curvature. Hamilton proved in 1982 that on a closed 3-manifold with positive Ricci curvature, the flow rescales to a round metric, so the manifold is a quotient of the 3-sphere. He then developed a programme for the general case.

### Perelman's contributions

Perelman introduced an entropy-type functional, now called Perelman's $\mathcal W$-functional, that is monotone along the flow. It yields a no-local-collapsing theorem, which gives control of the geometry near a singularity. He classified the possible singular models and defined Ricci flow with surgery, in which regions near singularities are cut out and capped off. For a simply connected closed 3-manifold, he showed that the flow with surgery dies out in finite time, and that this forces the manifold to be $S^3$.

His preprints are dated 11 November 2002, 10 March 2003 and 17 July 2003 on the arXiv. The third paper gives the finite-extinction argument that completes the proof of the Poincaré conjecture. Detailed expositions by Kleiner and Lott, by Cao and Zhu, and by Morgan and Tian, appeared around 2006 to 2007. Credit and the writing of complete proofs were debated at the time. The mathematics community accepts that Perelman's proof is correct and that the key new ideas are his.

### Thurston's geometrization

Thurston's geometrization conjecture says that every closed 3-manifold can be cut along spheres and tori into pieces, each with one of eight model geometries. Perelman's methods also prove this. The Poincaré conjecture is a special case of it.

### Why the loop test is enough

The hypothesis uses $\pi_1$ only. In dimension 3, if $\pi_1 = 1$ then the homology groups of the manifold already match those of $S^3$, by Poincaré duality and the Hurewicz theorem. So the loop condition forces the same holes-count as a sphere, and the hard part is to show that the shape itself is the sphere.
:::

## Quick check

1. Can a loop through the hole of a doughnut be shrunk to a point? ||| No. The hole blocks it, so the doughnut is not simply connected.
2. Is $\left(\tfrac12,\tfrac12,\tfrac12,\tfrac12\right)$ on the three-sphere? ||| Yes. $\left(\tfrac12\right)^2 \cdot 4 = \tfrac14\cdot 4 = 1$.
3. Who proved the Poincaré conjecture, and when was the proof posted? ||| Grigori Perelman, in papers posted in 2002 and 2003, using Hamilton's Ricci flow.
`,
  problems: [
    {
      id: "poincare-conjecture-on-sphere",
      kind: "numeric",
      level: 1,
      prompt: md`The point $\left(\tfrac12, \tfrac12, \tfrac12, w\right)$ with $w > 0$ lies on the three-sphere $x^2+y^2+z^2+w^2=1$. Find $w$.`,
      answer: 0.5,
      hints: ["Compute $x^2+y^2+z^2$ first.", "Then $w^2 = 1 - \\text{that sum}$."],
      solution: md`$x^2+y^2+z^2 = 3\cdot\tfrac14 = \tfrac34$. So $w^2 = 1 - \tfrac34 = \tfrac14$, and since $w>0$, $w = \tfrac12$.`,
    },
    {
      id: "poincare-conjecture-years",
      kind: "numeric",
      level: 1,
      prompt: md`Poincaré posed the loop version of the question in 1904. Perelman's final paper was posted in 2003. How many years passed?`,
      answer: 99,
      hints: ["Subtract the years."],
      solution: md`$2003 - 1904 = 99$ years.`,
    },
    {
      id: "poincare-conjecture-ambient",
      kind: "numeric",
      level: 2,
      prompt: md`The three-sphere is defined as the set $x_1^2 + \cdots + x_k^2 = 1$. What is the smallest number $k$ of coordinates that makes this a three-dimensional shape?`,
      answer: 4,
      hints: ["The ordinary sphere in 3D space is two-dimensional, using 3 coordinates."],
      solution: md`One equation removes one dimension. So the shape has dimension $k - 1$. For dimension 3 we need $k = 4$.`,
    },
    {
      id: "poincare-conjecture-statement",
      kind: "choice",
      level: 1,
      prompt: md`Which statement is the Poincaré conjecture, now proved?`,
      options: [
        "Every closed, simply connected three-dimensional shape is a three-sphere",
        "Every closed three-dimensional shape has a hole",
        "Every loop on a torus can be shrunk to a point",
        "Every surface is a sphere",
      ],
      correct: 0,
      hints: ["Look for 'simply connected' and 'three-dimensional'."],
      solution: md`The conjecture says that a closed three-manifold that is simply connected is homeomorphic to the three-sphere. A torus has loops that cannot shrink, and not every surface is a sphere.`,
    },
    {
      id: "poincare-conjecture-torus",
      kind: "choice",
      level: 2,
      prompt: md`On which of these surfaces can every loop be shrunk to a point?`,
      options: ["The torus", "The sphere", "A pretzel with two holes", "A torus with one extra hole"],
      correct: 1,
      hints: ["Which surface has no holes?"],
      solution: md`Loops that go around a hole cannot shrink. The torus and the pretzel have holes. The sphere has none, so every loop shrinks.`,
    },
    {
      id: "poincare-conjecture-order",
      kind: "choice",
      level: 3,
      prompt: md`Which describes the order in which the conjecture was settled in different dimensions?`,
      options: [
        "Dimension 3 first, then 4, then 5 and up",
        "Dimensions 5 and up (Smale, 1961), then 4 (Freedman, 1982), then 3 (Perelman, 2002-2003)",
        "All dimensions at the same time",
        "Dimension 4 first, then 3, then 5 and up",
      ],
      correct: 1,
      hints: ["Three dimensions stayed open for a century."],
      solution: md`Smale proved the high-dimensional case in 1961, Freedman the four-dimensional topological case in 1982, and Perelman the three-dimensional case in 2002 and 2003.`,
    },
    {
      id: "poincare-conjecture-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`The surface area of an ordinary two-dimensional sphere of radius $r$ is a formula in $r$. Write it.`,
      answer: "4*pi*r^2",
      variables: ["r"],
      hints: ["It is a constant times $r^2$."],
      solution: md`The area of a sphere of radius $r$ is $4\pi r^2$. (Archimedes found this.)`,
    },
  ],
  sheet: {
    formulas: [
      { name: "The n-sphere", tex: "S^n = \\{x \\in \\mathbb{R}^{n+1} : |x| = 1\\}" },
      { name: "Three-sphere", tex: "x^2 + y^2 + z^2 + w^2 = 1" },
      { name: "Ricci flow", tex: "\\frac{\\partial g}{\\partial t} = -2\\,\\mathrm{Ric}(g)" },
      { name: "Poincaré conjecture", tex: "M^3 \\text{ closed},\\ \\pi_1(M) = 1 \\ \\Rightarrow\\ M \\cong S^3" },
    ],
    keyIdeas: [
      "A shape is simply connected when every loop can shrink to a point.",
      "In two dimensions a closed simply connected surface is a sphere; the conjecture asks the same in three dimensions.",
      "Perelman completed Hamilton's Ricci flow programme and proved the conjecture in 2002 to 2003.",
    ],
    pitfalls: [
      "The conjecture is about the three-sphere in four-dimensional space, not the surface of an ordinary ball.",
      "Higher dimensions were solved first. Three dimensions was not the easiest case.",
      "The smooth four-dimensional version is still open.",
    ],
  },
  glossary: [
    { term: "Poincaré conjecture", plain: "The claim that a finite, edgeless three-dimensional shape with no holes must be a three-sphere.", definition: "Every closed, simply connected 3-manifold is homeomorphic to the 3-sphere.", origin: "Posed by Henri Poincaré in 1904; proved by Perelman in 2002-2003." },
    { term: "three-sphere", plain: "A three-dimensional shape with no edge, made of the points at distance 1 from the origin in four dimensions.", definition: "The set $S^3$ of points $(x,y,z,w)$ in $\\mathbb R^4$ with $x^2+y^2+z^2+w^2=1$." },
    { term: "Ricci flow", plain: "An equation that smooths out the bumps of a shape over time, like heat spreading through a plate.", definition: "The evolution equation $\\partial g/\\partial t = -2\\,\\mathrm{Ric}(g)$ for a Riemannian metric $g$.", origin: "Introduced by Richard Hamilton in 1982; named for the Italian mathematician Gregorio Ricci-Curbastro." },
    { term: "three-manifold", plain: "A shape that looks like ordinary three-dimensional space when you zoom in on any point.", definition: "A space in which every point has a neighbourhood homeomorphic to an open ball in $\\mathbb R^3$.", etymology: "'Manifold' from Old English manigfeald, 'many-fold', used by Riemann as the German Mannigfaltigkeit." },
  ],
});
