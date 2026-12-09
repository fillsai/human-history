import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "riemannian-geometry",
  title: "Riemannian Geometry",
  strand: "geometry",
  era: "rigor",
  year: 1854,
  yearNote: "Riemann's lecture Ueber die Hypothesen, 1854; published 1868.",
  origin: "Bernhard Riemann",
  prerequisites: ["gauss-surfaces", "non-euclidean-geometry"],
  difficulty: 5,
  summary: "Curved spaces of any dimension.",
  minutes: 35,
  objectives: [
    "Explain how a rule for measuring small distances determines lengths, angles and curvature.",
    "Compute lengths and areas on a sphere and in the hyperbolic half-plane.",
    "Use the angle excess of a triangle to detect and measure curvature from inside a space.",
  ],
  lesson: md`
> **In simple words.** Riemannian geometry studies curved spaces of any size, from a bent surface to spaces with many directions. At every point you are given a rule for measuring tiny distances. From that rule alone you can work out lengths, angles and how much the space curves. You never need to step outside to look at it.

## An ant on a ball

Imagine an ant living on a ball. It cannot see the ball from outside, and it knows nothing about a third direction. Yet it can still find out that its world is curved, just by walking and measuring.

Here is one test. The ant walks straight ahead for a distance $r$, then walks in a circle around its start, always staying at distance $r$. On a flat sheet the circle has length $2\pi r$. On a ball of radius $R$ the circle is shorter:

$$\text{length} = 2\pi R \sin\!\left(\frac rR\right) < 2\pi r.$$

Take $R = 1$ and $r = \tfrac\pi2$. This is a walk from the north pole down to the equator. The circle is the equator itself, of length $2\pi \approx 6.28$. A flat sheet would predict $2\pi \cdot \tfrac\pi2 = \pi^2 \approx 9.87$. The mismatch tells the ant that its world is curved.

This idea comes from Gauss. In 1827 he proved that the curvature of a surface can be found from measurements made on the surface alone. Riemann extended it to spaces with any number of directions.

## The rule for measuring: a metric

Riemann's key step was to start with the measuring rule. At each point, we say how long a tiny step is. This rule is called a **metric** (a rule that gives the length of every tiny step). The rest of the geometry follows from it.

On a flat plane the rule is Pythagoras: a tiny step of $dx$ east and $dy$ north has length $ds$ with

$$ds^2 = dx^2 + dy^2.$$

On a sphere the rule changes from place to place. The Earth has radius about 6371 km. One degree of longitude is a tiny step east. At the equator it is $6371 \times \tfrac{\pi}{180} \approx 111.2$ km long. At latitude $60^\circ$ the lines of longitude have drawn closer together, and the same step is only about half as long, $111.2 \times \cos 60^\circ \approx 55.6$ km.

So the rule needs two ingredients: how long a step is, and how that length depends on the direction and the place. To find the length of a whole path, add up the lengths of all its tiny steps. A **geodesic** (a path that is as straight as the space allows) is a path that is locally the shortest. On the Earth these are great circles.

## Curvature from triangles

Draw a triangle whose sides are geodesics. On a flat sheet its angles add up to $180^\circ$, or $\pi$ in radian measure. On a sphere they add up to more.

Here is the triangle with one corner at the north pole and two on the equator, a quarter of the way around from each other. All three of its angles are right angles. So its angle total is $270^\circ$, which is $90^\circ$ too many. This triangle covers one eighth of the sphere, with area $\tfrac18 \cdot 4\pi R^2 = \tfrac{\pi R^2}{2}$.

Compare: the extra angle is $\tfrac\pi2$ and the area for $R=1$ is $\tfrac\pi2$. This is a general rule on a sphere of radius $R$:

$$\text{extra angle} = \frac{\text{area}}{R^2}.$$

The number $\tfrac{1}{R^2}$ is called the **curvature** of the sphere. A small ball is bent a lot and has large curvature. A huge ball is bent little and has small curvature. A flat sheet has curvature 0. A saddle-like surface has negative curvature, and its triangles have angle totals below $180^\circ$.

A rolled sheet of paper, like the side of a cylinder, has curvature 0. You can unroll it flat without stretching, so an ant on it finds all the usual flat-sheet facts.

> **Try it.** The Earth's radius is about 6371 km. A triangle on it has an angle excess of 0.001 radians. Estimate its area as excess times $R^2$, and compare it with the area of your town.

:::detailed
### Riemann's 1854 lecture

On 10 June 1854 Riemann gave his habilitation lecture at Göttingen, titled *Ueber die Hypothesen, welche der Geometrie zu Grunde liegen* (On the hypotheses that lie at the foundations of geometry). It was published only in 1868, after his death, by Dedekind. Riemann treated "multiply extended magnitudes" of any number $n$ of dimensions, took the length of a tiny step to be the square root of a quadratic expression in the coordinate changes, and described curvature at a point in every two-dimensional direction. The lecture is mostly in words; the full tensor machinery was developed afterwards (Christoffel 1869, Ricci and Levi-Civita around 1900).

### Modern statement

A **Riemannian manifold** $(M,g)$ is a smooth manifold $M$ (a space that looks like $\mathbb{R}^n$ near each point) with, at each point $p$, a symmetric positive-definite inner product $g_p$ on the tangent space, varying smoothly with $p$. In coordinates, $ds^2 = \sum g_{ij}\,dx^i dx^j$. The length of a path $\gamma:[0,1]\to M$ is

$$L(\gamma) = \int_0^1 \sqrt{g_{\gamma(t)}(\gamma'(t),\gamma'(t))}\;dt.$$

Distance is the infimum of lengths. Geodesics are the locally shortest paths and solve a second-order equation involving the Levi-Civita connection, the unique torsion-free connection compatible with $g$. The **Riemann curvature tensor** $R$ is built from this connection. For any two independent directions at $p$ it gives the **sectional curvature** $K$. In dimension 2 there is a single sectional curvature at each point, the Gaussian curvature.

### Worked examples

**Sphere.** With colatitude $\theta$ and longitude $\varphi$, $ds^2 = R^2 d\theta^2 + R^2\sin^2\theta\,d\varphi^2$ and $K = 1/R^2$. The circle at colatitude $\theta_0$ has length $2\pi R\sin\theta_0$.

**Hyperbolic half-plane.** On $\{(x,y): y>0\}$ take $ds^2 = (dx^2 + dy^2)/y^2$. Then $K = -1$. The vertical segment from $(0,1)$ to $(0,t)$ has length $\int_1^t dy/y = \ln t$.

### Angle excess (local Gauss–Bonnet)

For a geodesic triangle with angles $A,B,C$ in a surface,
$$A + B + C - \pi = \iint K\,dA.$$
For constant $K$ this is $K\cdot\text{area}$. On the hyperbolic plane with $K=-1$, the area equals $\pi - (A+B+C)$, so the angle total is always below $\pi$.

### What is not claimed here

Curvature is intrinsic: it depends on $g$ only (Gauss's *Theorema Egregium*, 1827). It does not require an ambient space, although by Nash's embedding theorem (1956) every Riemannian manifold can in fact be placed isometrically in some Euclidean space of large enough dimension. General relativity uses a variant with a metric of mixed signs (pseudo-Riemannian, with signature $(-,+,+,+)$), so Riemann's positive-definite setting is its mathematical ancestor rather than its exact framework. We have not proved any of these results here.
:::

## Quick check

1. On a flat sheet, a circle drawn at distance $r$ from its centre has length $2\pi r$. On a ball of radius $R$, is the circle at distance $r$ longer, shorter or the same? ||| Shorter. Its length is $2\pi R\sin(r/R)$, which is less than $2\pi r$.
2. A triangle on a sphere has three right angles. By how much do its angles exceed $180^\circ$? ||| By $90^\circ$ (or $\tfrac\pi2$ radians).
3. Can a rolled sheet of paper show curvature to an ant living on it? ||| No. It can be unrolled flat without stretching, so its curvature is 0.
`,
  problems: [
    {
      id: "riemannian-geometry-longitude",
      kind: "numeric",
      level: 1,
      prompt: md`The Earth is a ball of radius 6371 km. How long, in km, is one degree of longitude along the circle of latitude $60^\circ$ north? Round to 1 decimal place.`,
      answer: 55.6,
      tolerance: 0.1,
      unit: "km",
      hints: ["The circle at latitude $60^\circ$ has radius $R\\cos 60^\\circ$.", "One degree is $\\tfrac{\\pi}{180}$ of a full turn."],
      solution: md`The circle at latitude $60^\circ$ has radius $6371 \cos 60^\circ = 3185.5$ km. One degree of it is $3185.5 \times \tfrac{\pi}{180} \approx 55.60$ km.`,
    },
    {
      id: "riemannian-geometry-octant",
      kind: "numeric",
      level: 2,
      prompt: md`On a sphere of radius 2, a geodesic triangle has three right angles. Find its area. Round to 2 decimal places.`,
      answer: 6.28,
      tolerance: 0.01,
      hints: ["The excess of the angle total over $\\pi$ is $\\tfrac\\pi2$.", "Area $= R^2 \\times$ excess."],
      solution: md`The angle total is $\tfrac{3\pi}{2}$, so the excess is $\tfrac{\pi}{2}$. The area is $R^2 \cdot \tfrac\pi2 = 4 \cdot \tfrac\pi2 = 2\pi \approx 6.28$. Check: the sphere has area $16\pi$ and this triangle is one eighth of it, $2\pi$.`,
    },
    {
      id: "riemannian-geometry-curvature",
      kind: "numeric",
      level: 1,
      prompt: md`What is the curvature $K = 1/R^2$ of a sphere of radius $R = 2$?`,
      answer: 0.25,
      hints: ["Square the radius first."],
      solution: md`$K = 1/2^2 = 1/4 = 0.25$.`,
    },
    {
      id: "riemannian-geometry-hyperbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`In the upper half-plane with $ds^2 = (dx^2 + dy^2)/y^2$, a path goes straight up from $(0,1)$ to $(0,t)$, where $t > 1$. Write its length in terms of $t$.`,
      answer: "ln(t)",
      variables: ["t"],
      hints: ["On a vertical path $dx = 0$, so $ds = dy/y$.", "Integrate $1/y$ from 1 to $t$."],
      solution: md`With $dx = 0$ we get $ds = dy/y$. The length is $\int_1^t \dfrac{dy}{y} = \ln t - \ln 1 = \ln t$.`,
    },
    {
      id: "riemannian-geometry-cylinder",
      kind: "choice",
      level: 2,
      prompt: md`A cylinder is rolled from a flat sheet of paper. What does an ant living on the cylinder, who measures only along the surface, find for its curvature?`,
      options: [
        "It is positive, like a sphere.",
        "It is zero, like a flat sheet.",
        "It is negative, like a saddle.",
        "It cannot be found without leaving the surface.",
      ],
      correct: 1,
      hints: ["Can the paper be unrolled without stretching or tearing?"],
      solution: md`Unrolling a cylinder does not change any distances measured along the surface. So its curvature is the same as the flat sheet's: zero. The cylinder looks bent from outside, but that bending is not part of its own measuring rule. Curvature is intrinsic, so it can be found from inside, and the other options are wrong.`,
    },
    {
      id: "riemannian-geometry-ant",
      kind: "choice",
      level: 3,
      prompt: md`An ant measures a circle at distance $r$ from its start and finds its length is less than $2\pi r$, for every small $r$. What may it conclude?`,
      options: [
        "Its measuring tape is broken.",
        "Its world is flat.",
        "Its world has positive curvature near that point.",
        "Its world has negative curvature near that point.",
      ],
      correct: 2,
      hints: ["Compare with $2\\pi R\\sin(r/R)$ on a sphere."],
      solution: md`On a sphere the circle length $2\pi R\sin(r/R)$ is less than $2\pi r$. This is the sign of positive curvature. In a space of negative curvature, circles are longer than $2\pi r$, and in a flat space they equal $2\pi r$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Flat metric", tex: "ds^2 = dx^2 + dy^2" },
      { name: "Sphere of radius R", tex: "ds^2 = R^2\\,d\\theta^2 + R^2\\sin^2\\theta\\,d\\varphi^2,\\quad K = \\frac{1}{R^2}" },
      { name: "Angle excess", tex: "A + B + C - \\pi = K \\cdot \\text{area}", note: "For a geodesic triangle in a surface of constant curvature K." },
      { name: "Hyperbolic half-plane", tex: "ds^2 = \\frac{dx^2 + dy^2}{y^2},\\quad K = -1" },
    ],
    keyIdeas: [
      "A rule for measuring tiny distances at each point (the metric) determines all lengths, angles and curvature.",
      "Curvature can be detected from inside a space, for example by triangle angle totals or circle lengths.",
      "Riemann's 1854 lecture allowed any number of dimensions, not just surfaces.",
    ],
    pitfalls: [
      "A surface that looks bent from outside, like a cylinder, can have zero intrinsic curvature.",
      "Negative curvature makes the angle total of a triangle smaller than $\\pi$, not larger.",
    ],
  },
  glossary: [
    { term: "Riemannian metric", plain: "A rule that tells you the length of every tiny step at every point of a space.", definition: "A smoothly varying positive-definite inner product on the tangent spaces of a manifold, giving lengths and angles.", origin: "Introduced in Riemann's 1854 lecture as a quadratic expression for the squared length of a tiny step; the modern form came later." },
    { term: "intrinsic curvature", plain: "How much a space bends, as found only by measuring inside the space.", definition: "A curvature quantity determined by the metric alone, such as Gaussian curvature of a surface, independent of any embedding.", origin: "Gauss showed in 1827 (Theorema Egregium) that the curvature of a surface is intrinsic." },
    { term: "geodesic path", plain: "A path that is as straight as possible in a curved space, like a great circle on the Earth.", definition: "A curve that is locally length-minimizing, with zero acceleration along itself in the sense of the Levi-Civita connection.", etymology: "From Greek geōdaisia, 'division of the earth', from gē, 'earth', and daiein, 'to divide'." },
    { term: "angle excess", plain: "How much the angles of a triangle add up to more than a straight angle.", definition: "For a geodesic triangle with angles A, B, C, the quantity A + B + C − π, equal to the integral of the Gaussian curvature over the triangle." },
  ],
});
