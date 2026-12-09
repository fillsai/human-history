import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "smooth-manifolds",
  title: "Smooth Manifolds",
  strand: "topology",
  era: "modern",
  year: 1936,
  yearNote: "Whitney, 1936 (embedding theorem); the manifold concept is Weyl's (1913).",
  origin: "Hassler Whitney",
  prerequisites: ["point-set-topology","multivariable-calculus"],
  difficulty: 4,
  summary: "Calculus on curved spaces.",
  minutes: 35,
  objectives: [
    "Explain how charts and an atlas describe a curved shape using flat pieces.",
    "Compute coordinates of a point on the sphere in a stereographic chart and move between two charts.",
    "Use the idea of dimension and state what Whitney's embedding theorem says.",
  ],
  lesson: md`
> **In simple words.** A smooth manifold is a shape that looks flat when you zoom in close, like the surface of the Earth. Each small piece can be described with ordinary coordinates, and the pieces are glued together without sharp corners. That lets you do calculus on curved shapes.

## Flat up close, curved overall

Stand in a field. The ground looks flat, yet the Earth is a ball. A small enough piece of any sphere looks like a piece of a flat plane.

A shape with this property is called a **manifold**. Its **dimension** is the number of numbers you need to say where you are. A circle is 1-dimensional: one number, the angle, gives your place. A sphere is 2-dimensional: latitude and longitude.

Not every shape qualifies. The letter X, drawn as two crossing lines, looks like a line almost everywhere. At the crossing point it does not look like a single straight line, however far you zoom in. So the X is not a manifold. A cone has the same problem at its tip.

## Charts and atlases

A map of part of the world is a **chart**. It assigns to each point of a patch two numbers, such as coordinates on a flat page. A collection of charts that together cover the whole shape is called an **atlas**.

No single flat map shows the whole Earth without tearing or squashing. So we use several maps. Where two maps overlap, there is a rule that converts coordinates of one into coordinates of the other. This rule is called a **transition map**.

The shape is **smooth** when every transition map can be differentiated (the rate of change can be found) as many times as you like, with no sharp corners. Then calculus makes sense on the whole shape. You can talk about slopes, speeds and curved paths using any chart, and the answers agree between charts.

## A worked example: the sphere

Take the unit sphere, the points $(x,y,z)$ with $x^2 + y^2 + z^2 = 1$. Stand at the north pole $(0,0,1)$ and shine a light through each other point. The light lands on the flat plane through the middle. This gives the north chart:

$$(x,y,z) \longmapsto (u,v) = \left(\frac{x}{1-z},\ \frac{y}{1-z}\right).$$

It works for every point except the north pole itself, where we would divide by zero. Try a point. For $(\tfrac23, \tfrac13, \tfrac23)$ we have $1 - z = \tfrac13$. Then $u = \tfrac{2/3}{1/3} = 2$ and $v = \tfrac{1/3}{1/3} = 1$. So this point has chart coordinates $(2,1)$.

The south pole $(0,0,-1)$ goes to $(0,0)$. A point on the equator, like $(1,0,0)$, goes to $(1,0)$. Points near the north pole land far away from the middle of the page.

To cover the north pole too, use a second chart that shines the light from the south pole:

$$(x,y,z) \longmapsto (s,t) = \left(\frac{x}{1+z},\ \frac{y}{1+z}\right).$$

Two charts are enough to cover the sphere, so these two form an atlas.

> **Try it.** Find both chart coordinates of the point $(0, \tfrac35, \tfrac45)$. The north chart gives $(0, 3)$ and the south chart gives $(0, \tfrac13)$. Notice that $3 \cdot \tfrac13 = 1$.

## Moving between charts

On the overlap, the coordinates are linked. If a point has north coordinates $(u,v)$, then its south coordinates are

$$(s,t) = \left(\frac{u}{u^2+v^2},\ \frac{v}{u^2+v^2}\right).$$

Check with the point above: $(u,v) = (2,1)$ has $u^2 + v^2 = 5$, so $(s,t) = (\tfrac25, \tfrac15)$. Direct computation with $1 + z = \tfrac53$ gives $s = \tfrac{2/3}{5/3} = \tfrac25$ and $t = \tfrac{1/3}{5/3} = \tfrac15$. The two agree.

This transition map is smooth wherever $u^2 + v^2 \ne 0$, and that is exactly the overlap, since the overlap excludes both poles. Its formulas involve only sums, products and one division, so we can differentiate them as often as we like. That is what makes the sphere a smooth manifold.

## Why the idea matters

Physicists and geometers needed to study curved spaces on their own terms. The surface of a sphere is easy to picture as sitting in ordinary space. The shape of space-time is not obviously sitting inside anything bigger.

The manifold idea describes a curved space using only its own charts, with no outside view. Hermann Weyl gave a clear version of this in 1913 for the surfaces studied by Riemann. Hassler Whitney in 1936 gave a firm general definition and proved that such abstract shapes can always be placed inside ordinary space of high enough dimension.

:::detailed
### A closer look

**Definition.** A topological $n$-manifold is a topological space $M$ that is Hausdorff, second countable, and locally homeomorphic to $\mathbb R^n$: every point has an open neighbourhood $U$ and a homeomorphism $\varphi : U \to \varphi(U) \subseteq \mathbb R^n$ onto an open set. The pair $(U, \varphi)$ is a chart. A smooth structure is a maximal atlas whose transition maps $\psi \circ \varphi^{-1}$ are $C^\infty$ (infinitely differentiable) on $\varphi(U \cap V)$. A smooth manifold is a topological manifold together with a smooth structure. The Hausdorff and second countable conditions rule out pathological examples such as a line with two origins, which is locally Euclidean but not Hausdorff.

**Smooth maps and tangent spaces.** A map $f : M \to N$ is smooth if its coordinate expressions in charts are $C^\infty$. At each point $p$ the tangent space $T_pM$ is an $n$-dimensional vector space (the possible velocities of curves through $p$), and the derivative of a smooth map is a linear map between tangent spaces. Multivariable calculus, in particular the inverse function theorem, carries over chart by chart.

**The stereographic atlas.** The inverse of the north chart is $(u,v) \mapsto \dfrac{(2u,\ 2v,\ u^2+v^2-1)}{u^2+v^2+1}$. For $(u,v) = (0,3)$ this gives $(0, 6, 8)/10 = (0, \tfrac35, \tfrac45)$, matching the example. Composing with the south chart gives the transition map $(u,v) \mapsto (u,v)/(u^2+v^2)$ on $\mathbb R^2 \setminus \{0\}$, which is its own inverse and smooth.

**Whitney's theorems.** The 1936 paper "Differentiable manifolds" (Annals of Mathematics) gave the modern definition of a smooth manifold and proved that every smooth $n$-manifold (Hausdorff and second countable) can be embedded as a closed subset of $\mathbb R^{2n+1}$. The sharper bound $\mathbb R^{2n}$ was proved later, in 1944. The bound $2n$ cannot be lowered in general: the Klein bottle, a 2-manifold, does not embed in $\mathbb R^3$ but does embed in $\mathbb R^4$. An embedding means a smooth injective map that is a homeomorphism onto its image and has injective derivative everywhere.

**History and caveats.** Riemann's 1854 lecture spoke of multiply extended magnitudes (Mannigfaltigkeiten), but without a precise definition. Weyl's 1913 book on Riemann surfaces gave an abstract definition for surfaces. Historians credit several people for the general modern formulation, and Whitney's 1936 paper is the standard reference point. Exotic structures also exist: the 7-sphere has several smooth structures that are not equivalent (Milnor, 1956), so a topological manifold can carry more than one smooth structure.

**Not covered here.** Tangent bundles, differential forms, orientation, partitions of unity (needed for Whitney's proof) and the construction of embeddings are not proved here.
:::

## Quick check

1. What is the dimension of the surface of a sphere? ||| 2. Two numbers, such as latitude and longitude, locate a point.
2. Why is the letter X (two crossing lines) not a manifold? ||| Near the crossing point it does not look like a single straight line, however far you zoom in.
3. The north chart sends $(1,0,0)$ to which point? ||| $(u,v) = \left(\tfrac{1}{1-0}, \tfrac{0}{1-0}\right) = (1,0)$.
`,
  problems: [
    {
      id: "smooth-manifolds-which-shape",
      kind: "choice",
      level: 1,
      prompt: md`Which of these shapes is a 1-dimensional manifold?`,
      options: [
        "A figure-eight curve that crosses itself at one point",
        "The letter X made of two crossing line segments",
        "A circle",
        "A filled-in square including its edges and corners",
      ],
      correct: 2,
      hints: ["Zoom in near each point. Does it always look like a single piece of straight line?"],
      solution: md`Near the crossing point, the figure-eight and the X look like two lines crossing, not one line. The filled square is 2-dimensional. Only the circle looks like a line piece at every point.`,
    },
    {
      id: "smooth-manifolds-stereo-sum",
      kind: "numeric",
      level: 2,
      prompt: md`The point $(\tfrac23, \tfrac13, \tfrac23)$ lies on the unit sphere. Its north-chart coordinates are $(u,v) = \left(\tfrac{x}{1-z}, \tfrac{y}{1-z}\right)$. Find $u^2 + v^2$.`,
      answer: 5,
      hints: ["First compute $1 - z$.", "Then find $u$ and $v$ separately."],
      solution: md`$1 - z = \tfrac13$, so $u = \tfrac{2/3}{1/3} = 2$ and $v = \tfrac{1/3}{1/3} = 1$. Then $u^2 + v^2 = 4 + 1 = 5$.`,
    },
    {
      id: "smooth-manifolds-product-dim",
      kind: "numeric",
      level: 1,
      prompt: md`The dimension of a product of manifolds is the sum of the dimensions. What is the dimension of $S^2 \times S^1 \times S^1$ (a sphere, times two circles)?`,
      answer: 4,
      hints: ["A sphere has dimension 2, and a circle has dimension 1."],
      solution: md`$2 + 1 + 1 = 4$. A point is located by 4 numbers: two for the sphere and one for each circle.`,
    },
    {
      id: "smooth-manifolds-transition",
      kind: "symbolic",
      level: 3,
      prompt: md`A point of the unit sphere has north-chart coordinates $(u,v)$. Its south-chart first coordinate is $s = \tfrac{x}{1+z}$. Write $s$ in terms of $u$ and $v$. (Hint on the formulas: $x = \tfrac{2u}{u^2+v^2+1}$ and $z = \tfrac{u^2+v^2-1}{u^2+v^2+1}$.)`,
      answer: "u/(u^2+v^2)",
      variables: ["u", "v"],
      hints: ["Let $r^2 = u^2 + v^2$. Then $1 + z = \\tfrac{2r^2}{r^2+1}$.", "Divide $x$ by $1 + z$."],
      solution: md`With $r^2 = u^2 + v^2$: $1 + z = \tfrac{r^2 + 1 + r^2 - 1}{r^2+1} = \tfrac{2r^2}{r^2+1}$. So $s = \tfrac{2u/(r^2+1)}{2r^2/(r^2+1)} = \tfrac{u}{u^2+v^2}$.`,
    },
    {
      id: "smooth-manifolds-whitney",
      kind: "choice",
      level: 2,
      prompt: md`Whitney's 1936 embedding theorem says that every smooth $n$-dimensional manifold (with the usual technical conditions) can be placed inside ordinary Euclidean space of which dimension?`,
      options: ["$n$", "$n+1$", "Exactly 3, for every $n$", "$2n+1$"],
      correct: 3,
      hints: ["The dimension needed grows with $n$, and it is more than $n+1$ in general."],
      solution: md`The 1936 result gives an embedding in $\mathbb R^{2n+1}$. A sharper bound of $2n$ was proved later (1944). Dimension $n$ or $n+1$ is not always enough: the Klein bottle has $n=2$ and does not embed in $\mathbb R^3$.`,
    },
    {
      id: "smooth-manifolds-inverse-chart",
      kind: "numeric",
      level: 2,
      prompt: md`The inverse of the north chart sends $(u,v)$ to the sphere point with $z = \dfrac{u^2+v^2-1}{u^2+v^2+1}$. Find $z$ for $(u,v) = (0,3)$. Give a decimal.`,
      answer: 0.8,
      hints: ["Compute $u^2 + v^2$ first."],
      solution: md`$u^2 + v^2 = 9$, so $z = \tfrac{9-1}{9+1} = \tfrac{8}{10} = 0.8$. This matches the point $(0, \tfrac35, \tfrac45)$ from the lesson.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Stereographic chart (north pole)", tex: "(x,y,z)\\mapsto\\left(\\dfrac{x}{1-z},\\dfrac{y}{1-z}\\right)", note: "Defined for every point of the unit sphere except (0,0,1)." },
      { name: "Inverse of the chart", tex: "(u,v)\\mapsto\\dfrac{(2u,\\,2v,\\,u^2+v^2-1)}{u^2+v^2+1}" },
      { name: "Transition map between the two sphere charts", tex: "(u,v)\\mapsto\\dfrac{(u,v)}{u^2+v^2}" },
      { name: "Whitney embedding bounds", tex: "M^n\\hookrightarrow\\mathbb R^{2n+1}\\ (1936),\\qquad M^n\\hookrightarrow\\mathbb R^{2n}\\ (1944)" },
    ],
    keyIdeas: [
      "A manifold of dimension n looks like flat n-dimensional space near every point.",
      "An atlas of charts plus smooth transition maps lets you do calculus on the whole shape.",
      "The sphere needs at least two charts.",
      "Whitney: abstract smooth manifolds can always be viewed as sitting in a Euclidean space of high enough dimension.",
    ],
    pitfalls: [
      "Looking flat up close does not mean the whole shape is flat.",
      "A shape with a crossing, a corner point or a sharp tip is not a smooth manifold at that point.",
      "Embedding in some Euclidean space is a choice of view. The manifold itself does not need an outside space.",
    ],
  },
  glossary: [
    { term: "smooth manifold", plain: "A shape that looks like flat space near every point and is glued together without sharp corners.", definition: "A Hausdorff, second countable topological space with a maximal atlas of charts whose transition maps are infinitely differentiable.", etymology: "From German Mannigfaltigkeit, 'manifoldness' or 'many-foldedness', used by Riemann in 1854; English manifold has Old English roots meaning 'many-fold'.", origin: "Riemann used the German word in 1854; Weyl (1913) and Whitney (1936) gave the precise modern definitions." },
    { term: "chart", plain: "A flat map of one patch of a curved shape, giving each point of the patch some coordinates.", definition: "A homeomorphism from an open subset of the manifold onto an open subset of Euclidean space.", etymology: "From Latin charta, 'paper' or 'map'." },
    { term: "atlas", plain: "A set of charts that together cover the whole shape.", definition: "A family of charts whose domains cover the manifold; in a smooth atlas the overlaps are smooth.", etymology: "Named after the Titan Atlas of Greek myth; map collections were called atlases after Mercator's work in the later sixteenth century." },
    { term: "transition map", plain: "The rule that converts coordinates from one chart into coordinates of another chart on their overlap.", definition: "For charts $\\varphi$ and $\\psi$, the map $\\psi \\circ \\varphi^{-1}$ on $\\varphi(U \\cap V)$." },
    { term: "Whitney embedding theorem", plain: "Every smooth shape of dimension n can be placed in ordinary space of dimension 2n+1 without crossing itself.", definition: "Every smooth $n$-manifold (Hausdorff, second countable) embeds smoothly in $\\mathbb R^{2n+1}$; the sharper bound $\\mathbb R^{2n}$ is due to Whitney in 1944.", origin: "Hassler Whitney, 1936 (the $2n+1$ version); 1944 for $2n$." },
  ],
});
