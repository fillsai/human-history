import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "gauss-surfaces",
  title: "Differential Geometry of Surfaces",
  strand: "geometry",
  era: "enlightenment",
  year: 1827,
  yearNote: "Disquisitiones generales circa superficies curvas, 1827 (Theorema Egregium).",
  origin: "Gauss",
  prerequisites: ["multivariable-calculus"],
  difficulty: 5,
  summary: "Curvature that can be measured from within the surface.",
  minutes: 35,
  objectives: [
    "Explain what Gaussian curvature measures and why the Theorema Egregium is surprising.",
    "Compute the Gaussian curvature of a sphere, a cylinder and a simple saddle or bowl from its two principal curvatures.",
    "Use the angle excess of a small triangle to detect curvature from inside a surface.",
  ],
  lesson: md`
> **In simple words.** A curved surface has a number at each point that says how much it bends, called its Gaussian curvature. Gauss proved that this number can be found by measuring only along the surface, without ever stepping off it. So a tiny ant could tell a ball from a flat sheet.

## Curving lines first

Start with a curve. A straight line does not bend, so its curvature is 0. A circle of radius $r$ bends the same amount everywhere, and we say its curvature is $\tfrac1r$. A small circle bends sharply. A huge circle is nearly straight.

Now picture a surface, like the skin of an orange. At one point, stand a pin straight out of the surface. Slice the surface with a flat plane that contains the pin. The cut edge is a curve, and it has a curvature at that point.

Turn the slicing plane around the pin. The curvature changes as you turn. Among all the slices there is a largest value and a smallest value. These two numbers are called the **principal curvatures**, and we write them $k_1$ and $k_2$. A curve that bends away from the pin side gets a minus sign.

## Gaussian curvature

Gauss multiplied the two principal curvatures. The result is the **Gaussian curvature**:

$$K = k_1 \, k_2.$$

Look at some shapes.

- **Flat plane.** Every slice is a straight line, so $k_1 = k_2 = 0$ and $K = 0$.
- **Sphere of radius $R$.** Every slice through the pin is a circle of radius $R$, so $k_1 = k_2 = \tfrac1R$ and $K = \tfrac{1}{R^2}$.
- **Cylinder of radius $R$.** Slice around the tube and you get a circle, so $k_1 = \tfrac1R$. Slice along the tube and you get a straight line, so $k_2 = 0$. Then $K = 0$.
- **Saddle (like a mountain pass).** One slice curves up and the other curves down. The two numbers have opposite signs, so $K < 0$.

A bowl or a ball has $K > 0$. A saddle has $K < 0$. A cylinder, like a flat sheet rolled up, has $K = 0$.

> **Try it.** Roll a sheet of paper into a tube. It is easy and the paper does not stretch. Now try to wrap the same sheet smoothly around a ball. It wrinkles. The tube has $K = 0$, the ball has $K > 0$.

## The remarkable theorem

So far, curvature seems to need an outside view, because the slices stick out of the surface. Gauss's big result, a theorem (a fact with a proof) from 1827, says otherwise. He called it *egregium*, Latin for outstanding.

**Theorema Egregium.** The Gaussian curvature of a surface does not change when you bend the surface without stretching or tearing it. So it can be computed from distances measured along the surface alone.

Bending paper keeps every length on the paper the same. So a bent sheet has the same $K$ as a flat sheet, namely 0. That is why a folded pizza slice stays stiff along its length: the fold gives it a curvature in one direction, and the other direction cannot then bend without stretching.

The other direction of the story is a famous consequence. A piece of a sphere has $K > 0$, and a flat map has $K = 0$. No bending-free trick can match them, so **every flat map of the Earth distorts distances**.

## Measuring curvature from inside

How could an ant on the surface find $K$? Here is one way. Walk around a small triangle made of the straightest possible paths. On a flat sheet the three angles add to exactly $180^\circ$, which is $\pi$ in radians. On a curved surface they do not.

For a small triangle with area $A$ on a surface with nearly constant curvature $K$:

$$\text{(sum of angles)} - \pi \approx K \cdot A.$$

The difference is called the angle excess. It is positive on a ball, zero on a plane, and negative on a saddle.

**Worked example.** Take a sphere of radius $R = 1$. Start at the north pole and walk down one meridian (a line of longitude) to the equator. Turn right by $90^\circ$ and walk a quarter of the way along the equator. Turn right by $90^\circ$ again and walk back up to the pole. You have made a triangle with three right angles.

The angle sum is $90^\circ + 90^\circ + 90^\circ = 270^\circ$, so the excess is $90^\circ = \tfrac\pi2$. This triangle covers one eighth of the sphere. The sphere has area $4\pi R^2 = 4\pi$, so $A = \tfrac{4\pi}{8} = \tfrac\pi2$. With $K = 1$ we check $K \cdot A = \tfrac\pi2$. It matches exactly, even though the triangle is not small.

:::detailed
### A closer look

**Setting.** Here a surface means a smooth surface in ordinary three-dimensional space. Near a point, write the surface as a graph $z = f(x,y)$ after choosing axes so that the tangent plane is horizontal at the origin. If $f_{xx}, f_{xy}, f_{yy}$ are the second derivatives at the origin, then
$$K = \frac{f_{xx} f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}.$$
At the origin $f_x = f_y = 0$, so $K = f_{xx}f_{yy} - f_{xy}^2$. This is the determinant of the matrix of second derivatives. Its eigenvalues are the principal curvatures $k_1, k_2$, so $K = k_1 k_2$.

**What "intrinsic" means.** The surface has a first fundamental form, written $ds^2 = E\,du^2 + 2F\,du\,dv + G\,dv^2$. It records the lengths of all curves on the surface. The Theorema Egregium says $K$ can be written using only $E$, $F$, $G$ and their derivatives. Two surfaces with the same first fundamental form are locally isometric (they match with all lengths preserved), so they have the same $K$ at corresponding points.

**An explicit formula.** In geodesic polar coordinates around a point, $ds^2 = dr^2 + f(r,\theta)^2\,d\theta^2$, and
$$K = -\frac{f_{rr}}{f}.$$
On a sphere of radius $R$, $f = R\sin(r/R)$, so $f_{rr} = -\tfrac1R \sin(r/R)$ and $K = \tfrac1{R^2}$. A circle of geodesic radius $r$ then has circumference $2\pi R \sin(r/R) \approx 2\pi r - \tfrac{\pi K}{3} r^3$. So an ant can measure $K$ by comparing circumferences with $2\pi r$.

**Angle excess exactly.** For a triangle whose sides are geodesics (locally shortest paths), the Gauss-Bonnet theorem gives
$$\alpha + \beta + \gamma - \pi = \iint_T K \, dA.$$
For constant $K$ this is $K \cdot A$ exactly, as in the octant above. The statement above with "$\approx$" is the small-triangle version.

**What is not claimed here.** The converse direction needs care. Two surfaces with the same $K$ at every point need not be isometric in general. The sphere, plane and saddle are the easy constant-curvature cases. A surface of constant curvature $K = 0$ is locally isometric to the plane, which is why the cylinder and the cone (away from its tip) unroll flat.

**History.** Gauss worked for years as a surveyor in the kingdom of Hanover, measuring triangles on the curved Earth. His paper on curved surfaces was presented in 1827 and printed in 1828. A popular tale says he tried to detect curvature of space with a large survey triangle. Historians doubt that story, so treat it as legend. Riemann generalised these ideas to any number of dimensions in 1854.
:::

## Quick check

1. A sphere has radius 3. What is its Gaussian curvature? ||| $K = \tfrac{1}{R^2} = \tfrac19$.
2. Why is the Gaussian curvature of a cylinder equal to 0? ||| One principal curvature is $\tfrac1R$ (around the tube) and the other is 0 (along the tube). The product $\tfrac1R \cdot 0$ is 0.
3. A small triangle on a surface has angles adding to less than $180^\circ$. Is the curvature positive, zero or negative there? ||| Negative. The angle excess is below zero, like on a saddle.
`,
  problems: [
    {
      id: "gauss-surfaces-cylinder",
      kind: "choice",
      level: 1,
      prompt: md`Which surface has Gaussian curvature $K = 0$ everywhere?`,
      options: ["A sphere", "A saddle $z = x^2 - y^2$", "A cylinder", "An egg"],
      correct: 2,
      hints: ["Which of these can be made by rolling up a flat sheet without stretching it?"],
      solution: md`A cylinder is a rolled-up plane. Its principal curvatures are $\tfrac1R$ and $0$, so $K = 0$. The sphere has $K > 0$ and the saddle has $K < 0$ at the origin. An egg is curved like a ball, so $K > 0$.`,
    },
    {
      id: "gauss-surfaces-sphere-k",
      kind: "numeric",
      level: 1,
      prompt: md`A sphere has radius $5$. Find its Gaussian curvature $K$.`,
      answer: 0.04,
      hints: ["Both principal curvatures equal $\\tfrac1R$.", "Multiply them."],
      solution: md`$k_1 = k_2 = \tfrac15$, so $K = \tfrac15 \cdot \tfrac15 = \tfrac1{25} = 0.04$.`,
    },
    {
      id: "gauss-surfaces-product",
      kind: "numeric",
      level: 2,
      prompt: md`At a point on a surface the principal curvatures are $k_1 = 3$ and $k_2 = -2$. Find $K$.`,
      answer: -6,
      hints: ["$K$ is the product of the two principal curvatures."],
      solution: md`$K = k_1 k_2 = 3 \cdot (-2) = -6$. The negative sign means the surface is saddle-shaped there.`,
    },
    {
      id: "gauss-surfaces-excess",
      kind: "numeric",
      level: 2,
      prompt: md`A geodesic triangle of area $6$ lies on a sphere of radius $2$. By the formula angle sum $-\ \pi = K \cdot A$, find the angle excess in radians.`,
      answer: 1.5,
      hints: ["First find $K$ for radius 2.", "Then multiply by the area."],
      solution: md`$K = \tfrac1{2^2} = \tfrac14$. The excess is $K \cdot A = \tfrac14 \cdot 6 = 1.5$ radians, which is about $85.9^\circ$.`,
    },
    {
      id: "gauss-surfaces-symbolic",
      kind: "symbolic",
      level: 1,
      prompt: md`Write the Gaussian curvature $K$ of a sphere of radius $r$ as an expression in $r$.`,
      answer: "1/r^2",
      variables: ["r"],
      hints: ["Each principal curvature is $\\tfrac1r$."],
      solution: md`$K = \tfrac1r \cdot \tfrac1r = \tfrac{1}{r^2}$.`,
    },
    {
      id: "gauss-surfaces-bowl",
      kind: "numeric",
      level: 3,
      prompt: md`Consider the surface $z = x^2 + 2y^2$ at the origin. Its tangent plane there is horizontal, so $K = f_{xx} f_{yy} - f_{xy}^2$. Find $K$ at the origin.`,
      answer: 8,
      hints: ["Compute $f_{xx}$, $f_{yy}$ and $f_{xy}$ for $f = x^2 + 2y^2$.", "$f_{xx} = 2$ and $f_{yy} = 4$."],
      solution: md`$f_{xx} = 2$, $f_{yy} = 4$ and $f_{xy} = 0$. So $K = 2 \cdot 4 - 0 = 8$. It is positive, as expected for a bowl.`,
    },
    {
      id: "gauss-surfaces-egregium",
      kind: "choice",
      level: 3,
      prompt: md`What does the Theorema Egregium say?`,
      options: [
        "Gaussian curvature is unchanged by bending a surface without stretching it.",
        "Every surface has a flat map with no distortion.",
        "The two principal curvatures are always equal.",
        "Curvature can only be found by looking at the surface from outside.",
      ],
      correct: 0,
      hints: ["Think of the ant that cannot leave the surface."],
      solution: md`The theorem says $K$ is intrinsic: it depends only on lengths measured along the surface, so bending without stretching keeps it fixed. The other options are false. A sphere has no distortion-free flat map, the principal curvatures of a cylinder are $\tfrac1R$ and $0$, and the whole point is that no outside view is needed.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Gaussian curvature", tex: "K = k_1 k_2" },
      { name: "Sphere of radius R", tex: "K = \\frac{1}{R^2}" },
      { name: "Graph with horizontal tangent plane", tex: "K = f_{xx} f_{yy} - f_{xy}^2" },
      { name: "Gauss-Bonnet for a geodesic triangle", tex: "\\alpha + \\beta + \\gamma - \\pi = \\iint_T K \\, dA" },
    ],
    keyIdeas: [
      "Gaussian curvature is the product of the two principal curvatures at a point.",
      "The Theorema Egregium: K depends only on measurements made along the surface, so bending without stretching keeps it fixed.",
      "Angle sums of small triangles reveal curvature: more than 180 degrees means K > 0, less means K < 0.",
    ],
    pitfalls: [
      "The principal curvatures are not intrinsic; only their product K is. A cylinder has k1 = 1/R but K = 0.",
      "A flat sheet can be rolled into a cylinder or cone, but not wrapped on a sphere without stretching, because K differs.",
    ],
  },
  glossary: [
    { term: "Gaussian curvature", plain: "A number at each point of a surface that says whether it bends like a ball, a flat sheet or a saddle.", definition: "The product $k_1 k_2$ of the two principal curvatures; it is positive, zero or negative.", etymology: "Named for Carl Friedrich Gauss; 'curvature' comes from Latin curvatura, 'a bending', from curvus, 'bent'.", origin: "Introduced by Gauss in his 1827 paper on curved surfaces; he called it the measure of curvature." },
    { term: "Theorema Egregium", plain: "Gauss's result that curvature can be found just by measuring along the surface.", definition: "The Gaussian curvature is invariant under local isometries, so it is intrinsic to the surface.", etymology: "Latin for 'outstanding theorem'; egregius means 'standing out from the flock' (ex, 'out of' + grex, 'flock').", origin: "Named by Gauss in his 1827 paper." },
    { term: "principal curvatures", plain: "The largest and smallest bending of a surface at a point, found by slicing it in different directions.", definition: "The extreme values of the curvature of normal sections at a point.", etymology: "Principal from Latin principalis, 'first, chief'." },
    { term: "geodesic", plain: "The straightest possible path along a curved surface, like a great circle on a globe.", definition: "A curve that is locally the shortest path between its points.", etymology: "From Greek geōdaisia, 'division of the earth', from gē, 'earth' + daiein, 'to divide'; the word first meant the science of surveying." },
  ],
});
