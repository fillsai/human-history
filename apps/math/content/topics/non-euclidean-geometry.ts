import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "non-euclidean-geometry",
  title: "Non-Euclidean Geometry",
  strand: "geometry",
  era: "enlightenment",
  year: 1829,
  yearNote: "Lobachevsky 1829, Bolyai 1832; Gauss worked privately earlier. Priority is shared.",
  origin: "Lobachevsky, Bolyai, Gauss",
  prerequisites: ["euclid-elements", "proof-and-deduction"],
  difficulty: 4,
  summary: "Geometries where the parallel postulate fails.",
  minutes: 30,
  objectives: [
    "Explain the parallel postulate and what changes when it fails.",
    "Compare angle sums of triangles in flat, spherical and hyperbolic geometry.",
    "Use angle excess and angle defect to compute areas of triangles on a sphere and in the hyperbolic plane.",
  ],
  lesson: md`
> **In simple words.** Euclid's geometry rests on a rule about parallel lines. For two thousand years people tried to prove that rule from simpler ones. In the 1820s and 1830s, mathematicians found that you can drop it and still get a consistent geometry. In that geometry triangles can have angles adding to less than $180^\circ$.

## The rule that bothered people

Euclid built geometry from a short list of starting rules, called postulates (rules accepted without proof). Four of them are short and obvious, like "you can draw a straight line between any two points". The fifth is long and awkward.

Today we usually state it in an equal form, named after the Scottish mathematician John Playfair:

> **Parallel postulate.** Given a line and a point not on it, there is exactly one line through the point that never meets the first line.

Lines that never meet are called **parallel**. This sounds obvious on a flat sheet of paper. But Euclid's other rules talk only about nearby things, and this one talks about lines that go on forever. Many people felt it should be a *theorem* (a fact with a proof), not a rule.

For about two thousand years, mathematicians in Greece, the Islamic world and Europe tried to prove it from the other four. Every attempt secretly used an assumption that was equal to it. The 18th century Italian priest Girolamo Saccheri even assumed the rule was false, hoping to hit a contradiction. He found only strange results, and then wrongly declared them absurd.

## Dropping the rule

In the early 1800s a few people took the other road. They kept the first four rules and assumed that **through a point off a line there are many parallel lines**. Nikolai Lobachevsky published this geometry in 1829 in Kazan, Russia. János Bolyai, a young Hungarian officer, published his version in 1832, as an appendix to a book by his father Farkas. Carl Friedrich Gauss wrote privately that he had thought along the same lines for years. He did not publish. Historians share the credit among the three.

The new world was strange but never contradicted itself. This geometry is now called **hyperbolic geometry**. Here are some of its facts.

- Through a point off a line there are infinitely many lines that never meet it.
- The angles of any triangle add to **less** than $180^\circ$.
- Similar triangles of different sizes do not exist. If two triangles have the same angles, they are the same size.

There is also a second way to fail the rule: have **no** parallel lines at all. That is what happens on a sphere, as the next section shows.

## Triangles on a ball

Imagine the surface of the Earth. The "straight lines" there are great circles, such as the equator and the lines of longitude (meridians). Two meridians are both perpendicular to the equator, yet they meet at the north pole. So on a sphere, there are no parallels.

Take the triangle formed by the north pole and two points on the equator $90^\circ$ of longitude apart. It has three right angles, so its angle sum is $270^\circ$. The angles add to **more** than $180^\circ$.

> **Try it.** Take an orange. Draw a triangle on it with three right angles, as above. Measure each corner with a protractor held flat against the peel as best you can. You should find the angles add to about $270^\circ$.

## Area from angles

In both curved geometries, the angle sum tells you the area of a triangle. Use radians, where $180^\circ = \pi$.

**On a sphere of radius $R$:**

$$\text{Area} = R^2\,(\alpha + \beta + \gamma - \pi).$$

The quantity $\alpha+\beta+\gamma-\pi$ is the *excess*. For the triangle with three right angles on a unit sphere ($R = 1$), the excess is $\tfrac{3\pi}2 - \pi = \tfrac\pi2$. That is one eighth of the sphere's area $4\pi$. It checks.

**In the hyperbolic plane with curvature $-1$:**

$$\text{Area} = \pi - (\alpha + \beta + \gamma).$$

The quantity $\pi - (\alpha+\beta+\gamma)$ is the *defect*. Worked example: a triangle with angles $50^\circ$, $40^\circ$ and $30^\circ$ has angle sum $120^\circ$. The defect is $180^\circ - 120^\circ = 60^\circ = \tfrac\pi3$. So its area is $\tfrac\pi3 \approx 1.047$.

Notice that a hyperbolic triangle can never have area more than $\pi$, however huge it looks. As the corners get sharper, the angle sum shrinks toward $0$, and the area approaches $\pi$.

## Is it a real geometry?

It is fair to ask whether these worlds can really exist, or whether a hidden contradiction is waiting. Mathematicians in the 1860s answered this. Eugenio Beltrami (1868) and later Felix Klein and Henri Poincaré built **models**: pictures inside ordinary Euclidean geometry where hyperbolic geometry's rules hold.

In Poincaré's disk model, the whole hyperbolic plane is the inside of a circle. "Lines" are arcs of circles meeting the edge at right angles, or diameters. Shapes shrink as they near the edge, which is how an endless plane fits inside.

The result is that if Euclid's geometry has no contradiction, neither does hyperbolic geometry. So the parallel postulate really is independent of the other rules. It cannot be proved from them.

This did **not** show that Euclid was wrong. It showed that there is more than one consistent geometry, and that the parallel postulate is a choice. Which geometry describes physical space is a question for measurement.

:::detailed
### A closer look

**Statements.** Fix the first four postulates (in a modern form with Hilbert's more complete axioms, which fill gaps in Euclid). Then there are exactly three possibilities for a plane with a constant measure of curvature, up to scale: Euclidean ($K = 0$), hyperbolic ($K < 0$) and spherical or elliptic ($K > 0$). The angle sum is $\pi$, below $\pi$ and above $\pi$ respectively.

**Spherical caveat.** The sphere itself breaks more than the fifth postulate. Two great circles meet in two antipodal points, and a straight line has finite length. The geometry that keeps the other rules and fails only the parallel one in the "no parallels" way is *elliptic* geometry, which is the sphere with each pair of antipodal points treated as one point. This lesson uses the sphere as an easy picture.

**Area formulas.** For curvature $K$ the Gauss-Bonnet theorem gives, for a geodesic triangle, $\alpha + \beta + \gamma - \pi = K \cdot \text{Area}$. With $K = 1/R^2$ this is the sphere formula above. With $K = -1$ it gives $\text{Area} = \pi - (\alpha+\beta+\gamma)$. For general negative curvature $-1/R^2$ the area is $R^2(\pi - \alpha - \beta - \gamma)$.

**The upper bound.** A triangle with all three vertices at infinity (an ideal triangle) has all angles $0$, so its area is exactly $\pi$ and it is the largest triangle in the plane with $K=-1$.

**Poincaré disk.** Distances are measured with the element $ds = \dfrac{2\,|dz|}{1 - |z|^2}$ inside the unit disk. Angles are the same as the Euclidean angles in the picture. Distances blow up near the boundary circle, which is why the plane is endless.

**History caveats.** Gauss, in letters from the 1820s onwards, said he had worked out a "non-Euclidean" geometry. He asked friends to keep it private, and his early date is known only from his letters. Wolfgang Bolyai (Farkas) and Gauss were friends. Lobachevsky's first paper appeared in a Kazan journal in 1829 to 1830, and the work stayed little known until later. Related earlier ideas by Saccheri, Lambert and Legendre explored what follows if the postulate fails, but they did not accept the geometry as consistent. Beltrami's 1868 paper is usually the first rigorous consistency result. Riemann's 1854 lecture on the foundations of geometry placed all these geometries into one framework.
:::

## Quick check

1. On a sphere, how many lines through a point not on a given line never meet it? ||| None. Any two great circles meet, so there are no parallels on a sphere.
2. A hyperbolic triangle has angles $60^\circ$, $50^\circ$ and $40^\circ$. Is its angle sum more or less than $180^\circ$, and by how much? ||| The sum is $150^\circ$, which is $30^\circ$ less than $180^\circ$.
3. Does hyperbolic geometry show that Euclid made a mistake? ||| No. It shows that the parallel postulate cannot be proved from the other rules, so there are several consistent geometries.
`,
  problems: [
    {
      id: "non-euclidean-geometry-parallels",
      kind: "choice",
      level: 1,
      prompt: md`In hyperbolic geometry, how many lines through a point off a given line never meet that line?`,
      options: ["Exactly one", "None", "Exactly two", "Infinitely many"],
      correct: 3,
      hints: ["Euclid says exactly one. What changes when that rule is dropped on the 'many' side?"],
      solution: md`Hyperbolic geometry assumes that through a point off a line there is more than one parallel, and in fact there are infinitely many. "None" is the spherical case.`,
    },
    {
      id: "non-euclidean-geometry-sphere-area",
      kind: "numeric",
      level: 2,
      prompt: md`On a sphere of radius $1$, a triangle has angles $80^\circ$, $85^\circ$ and $90^\circ$. Use $\text{Area} = \alpha+\beta+\gamma-\pi$ to find its area. Round to 2 decimals.`,
      answer: 1.31,
      tolerance: 0.01,
      hints: ["The angle sum is $255^\\circ$.", "The excess over $180^\\circ$ is $75^\\circ$. Convert it to radians by multiplying by $\\tfrac{\\pi}{180}$."],
      solution: md`The excess is $255^\circ - 180^\circ = 75^\circ$. In radians that is $75 \cdot \tfrac{\pi}{180} = \tfrac{5\pi}{12} \approx 1.309$. So the area is about $1.31$.`,
    },
    {
      id: "non-euclidean-geometry-hyp-area",
      kind: "numeric",
      level: 2,
      prompt: md`A hyperbolic triangle (curvature $-1$) has angles $50^\circ$, $40^\circ$ and $30^\circ$. Find its area, rounded to 2 decimals.`,
      answer: 1.05,
      tolerance: 0.01,
      hints: ["Area is $\\pi$ minus the angle sum, in radians.", "The defect is $60^\\circ$."],
      solution: md`The angle sum is $120^\circ$, so the defect is $60^\circ = \tfrac\pi3$. The area is $\tfrac\pi3 \approx 1.05$.`,
    },
    {
      id: "non-euclidean-geometry-max-area",
      kind: "numeric",
      level: 3,
      prompt: md`In the hyperbolic plane with curvature $-1$, what is the supremum (the least upper bound) of the area of a triangle? Give it as a decimal, rounded to 2 decimals.`,
      answer: 3.14,
      tolerance: 0.01,
      hints: ["Make the angle sum as small as you can.", "Angles can approach $0$ but never be negative."],
      solution: md`Area $= \pi - (\alpha+\beta+\gamma)$. As all angles tend to $0$ the area tends to $\pi \approx 3.14$. No triangle reaches it, but none exceeds it.`,
    },
    {
      id: "non-euclidean-geometry-sphere-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`On a sphere of radius $r$, a triangle has angles adding to $s$ radians. Write its area in terms of $r$ and $s$.`,
      answer: "r^2*(s-pi)",
      variables: ["r", "s"],
      hints: ["The unit-sphere area equals the excess $s - \\pi$.", "Areas scale with the square of the radius."],
      solution: md`The excess is $s - \pi$. On a sphere of radius $r$ areas scale by $r^2$, so the area is $r^2 (s - \pi)$.`,
    },
    {
      id: "non-euclidean-geometry-consistency",
      kind: "choice",
      level: 3,
      prompt: md`What did Beltrami's and Poincaré's models of hyperbolic geometry show?`,
      options: [
        "That Euclid's geometry is false.",
        "That if Euclidean geometry is consistent, so is hyperbolic geometry.",
        "That the parallel postulate can be proved from the other four rules.",
        "That physical space must be hyperbolic.",
      ],
      correct: 1,
      hints: ["A model builds one geometry inside another."],
      solution: md`The models describe hyperbolic geometry using Euclidean objects such as a disk, so a contradiction in hyperbolic geometry would give a contradiction in Euclidean geometry. This also shows the parallel postulate cannot be proved from the other rules. Nothing here says which geometry fits physical space.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Playfair form of the parallel postulate", tex: "\\text{one line through } P \\text{ parallel to } \\ell" },
      { name: "Spherical triangle area (radius R)", tex: "A = R^2(\\alpha+\\beta+\\gamma-\\pi)" },
      { name: "Hyperbolic triangle area (K = -1)", tex: "A = \\pi - (\\alpha+\\beta+\\gamma)" },
    ],
    keyIdeas: [
      "Euclid: one parallel, angle sum 180 degrees. Hyperbolic: many parallels, angle sum less. Spherical: no parallels, angle sum more.",
      "Area of a triangle in a curved geometry is set by how far its angle sum is from 180 degrees.",
      "Lobachevsky (1829) and Bolyai (1832) published hyperbolic geometry; Gauss worked on it privately; models of Beltrami, Klein and Poincare showed it is consistent.",
    ],
    pitfalls: [
      "Non-Euclidean does not mean Euclid was wrong; it means there are other consistent choices.",
      "Use radians in area formulas: 180 degrees is pi.",
    ],
  },
  glossary: [
    { term: "parallel postulate", plain: "Euclid's rule that through a point off a line there is exactly one line that never meets it.", definition: "The fifth postulate of Euclid, usually stated in Playfair's equivalent form about unique parallels.", etymology: "Postulate from Latin postulare, 'to demand'; parallel from Greek parallēlos, 'alongside one another'." },
    { term: "hyperbolic geometry", plain: "A geometry where many lines through a point miss a given line and triangle angles add to less than 180 degrees.", definition: "The geometry of constant negative curvature, satisfying Euclid's first four postulates but not the parallel postulate.", etymology: "Hyperbolic from Greek hyperbolē, 'excess'; the name was given by Felix Klein in 1871.", origin: "Lobachevsky called his version 'imaginary geometry'; Gauss used 'non-Euclidean'." },
    { term: "angle defect", plain: "How far below 180 degrees the angles of a triangle add up.", definition: "The quantity $\\pi - (\\alpha+\\beta+\\gamma)$, which equals area times curvature magnitude in curvature $-1$ geometry.", etymology: "Defect from Latin defectus, 'a lack'." },
    { term: "Poincaré disk", plain: "A picture of the hyperbolic plane drawn inside a circle, where shapes shrink near the edge.", definition: "A model of hyperbolic geometry in the unit disk where lines are circular arcs meeting the boundary at right angles.", origin: "Popularised by Henri Poincaré in the 1880s; Beltrami had described the same model in 1868." },
  ],
});
