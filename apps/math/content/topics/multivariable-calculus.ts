import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "multivariable-calculus",
  title: "Multivariable Calculus",
  strand: "analysis",
  era: "enlightenment",
  year: 1760,
  yearNote: "Partial derivatives appear in Euler, Clairaut and d'Alembert across 1730-1760; there is no single date.",
  origin: "Euler, Lagrange",
  prerequisites: ["differentiation-rules", "cartesian-coordinates"],
  difficulty: 3,
  summary: "Partial derivatives, gradients, multiple integrals.",
  minutes: 35,
  objectives: [
    "Explain what a partial derivative and a gradient measure.",
    "Compute partial derivatives, a gradient and a simple double integral.",
    "Use a linear approximation to estimate a change in a two-variable quantity.",
  ],
  lesson: md`
> **In simple words.** Many real things depend on more than one thing at once. The height of a hill depends on how far east and how far north you stand. Multivariable calculus lets you ask how the height changes if you move only one way. Putting those answers together gives the gradient, an arrow that points straight uphill.

## Quantities with two inputs

A temperature map, a hillside and a stretched drum skin all have the same shape: you give two numbers and get one number back. We write $f(x, y)$ for the height at the spot $x$ east and $y$ north.

Take a simple example,
$$f(x, y) = x^2 + 3xy + y^2.$$
At the spot $(1, 2)$ the height is $1 + 6 + 4 = 11$.

## Partial derivatives: one direction at a time

A **partial derivative** (the slope when only one input changes and the others are held still) answers a simple question. Standing at $(1, 2)$, how fast does $f$ rise if you step east and stay at the same north position?

To find it, treat $y$ as a fixed number and differentiate in $x$ with the usual rules. We write the answer $\tfrac{\partial f}{\partial x}$ or $f_x$.
$$f_x = 2x + 3y.$$
The term $x^2$ gives $2x$. The term $3xy$ gives $3y$, because $y$ acts like a constant. The term $y^2$ has no $x$ in it, so it gives $0$.

Similarly, holding $x$ fixed and changing $y$,
$$f_y = 3x + 2y.$$
At $(1, 2)$: $f_x = 2 + 6 = 8$ and $f_y = 3 + 4 = 7$. So one small step east raises the height by about 8 times the step. One small step north raises it by about 7 times the step.

## The gradient

Put the two partial derivatives side by side as an arrow:
$$\nabla f = (f_x, f_y).$$
This is the **gradient**. At $(1, 2)$ it is $(8, 7)$.

The gradient points in the direction in which $f$ climbs fastest. Its length, $\sqrt{8^2 + 7^2} = \sqrt{113} \approx 10.63$, is the steepest slope there. On a contour map the gradient points straight across the contour lines, uphill. Going exactly sideways along a contour line, the height does not change.

> **Try it.** Find the gradient of $f(x,y) = x^2 + y^2$ at $(3, 4)$. Which way is uphill, and how steep is it?

## Small changes

Calculus lets you estimate small changes. If you move by $\Delta x$ east and $\Delta y$ north, then
$$f(x + \Delta x,\, y + \Delta y) \approx f(x, y) + f_x\,\Delta x + f_y\,\Delta y.$$
From $(1, 2)$ step to $(1.1, 2.05)$. The estimate is $11 + 8(0.1) + 7(0.05) = 12.15$. The true value is $12.1775$, so the estimate is close. The error is small because the steps are small.

## Adding up over a region: double integrals

A single **integral** (the total of many tiny pieces, such as an area under a curve) adds up along a line. A **double integral** adds up over a flat region.

Think of $f(x, y) = xy$ as the height of a roof over the rectangle $0 \le x \le 2$, $0 \le y \le 3$. The double integral is the volume under that roof. Work it out one variable at a time:
$$\int_0^3 \int_0^2 xy \, dx\, dy = \int_0^3 \left[\tfrac{x^2}{2} y\right]_{x=0}^{x=2} dy = \int_0^3 2y \, dy = \left[y^2\right]_0^3 = 9.$$
Here is the same answer by a different route. The $x$ part gives $\int_0^2 x\,dx = 2$ and the $y$ part gives $\int_0^3 y\,dy = 4.5$, and $2 \times 4.5 = 9$.

## Where it came from

In the 1700s, scientists studied fluids, heat and vibrating strings. These quantities depend on both space and time. Euler, Clairaut, d'Alembert and Lagrange all used what we now call partial derivatives, often without a settled notation, and no single person is credited with inventing them.

:::detailed
### A closer look

**Definition.** For $f(x,y)$ the partial derivative at $(a,b)$ is
$$f_x(a,b) = \lim_{h\to 0}\frac{f(a+h,b)-f(a,b)}{h},$$
when the limit exists, and $f_y$ is defined the same way with $b+h$.

**Differentiability.** The linear approximation above is exact in the limit only when $f$ is *differentiable* at the point, which means $f(a+h,b+k) = f(a,b) + f_x h + f_y k + o(\sqrt{h^2+k^2})$. Existence of $f_x$ and $f_y$ alone is not enough: a function can have both partial derivatives at a point and still fail to be continuous there. If $f_x$ and $f_y$ exist near the point and are continuous at it, then $f$ is differentiable.

**Direction of steepest ascent.** For a unit vector $\mathbf u$, the rate of change of a differentiable $f$ in direction $\mathbf u$ is $\nabla f\cdot\mathbf u = |\nabla f|\cos\theta$, where $\theta$ is the angle between $\nabla f$ and $\mathbf u$. This is largest, equal to $|\nabla f|$, when $\theta = 0$, which is why the gradient points uphill.

**Mixed partials.** If $f_{xy}$ and $f_{yx}$ both exist and are continuous near a point, then $f_{xy} = f_{yx}$ there (the Clairaut or Schwarz theorem). For $f = x^2y$ both equal $2x$. Without continuity, equality can fail, and there are standard counterexamples.

**Iterated integrals.** For a continuous function on a rectangle, the double integral equals either order of iterated integration (Fubini's theorem). For nastier functions the order can matter.

**Change of variables.** For polar coordinates the area element becomes $dA = r\,dr\,d\theta$. More generally the factor is the absolute value of the Jacobian determinant, which links this topic to the one on determinants.

**History and caveats.** Euler's work in the 1730s and 1740s, Clairaut's in the 1740s and d'Alembert's in the 1740s and 1750s all use partial differentiation, and the equality of mixed partials is already used implicitly. The curly symbol $\partial$ is generally traced to Legendre (1786) and became standard through Jacobi's use in the 1840s. The modern rigorous definitions came in the 1800s. Treat the dates as approximate.
:::

## Quick check

1. For $f(x,y) = x^2 y$, what is $f_x$? ||| $2xy$, treating $y$ as a constant.
2. In which direction does the gradient point? ||| In the direction of steepest increase of the function.
3. What is $\int_0^1\int_0^1 xy\,dx\,dy$? ||| $\tfrac12 \cdot \tfrac12 = \tfrac14$.
`,
  problems: [
    {
      id: "multivariable-calculus-fx-value",
      kind: "numeric",
      level: 1,
      prompt: md`Let $f(x,y) = x^2 + 3xy + y^2$. Find $f_x$ at the point $(1, 2)$.`,
      answer: 8,
      hints: ["Treat $y$ as a constant when you differentiate in $x$.", "$f_x = 2x + 3y$."],
      solution: md`$f_x = 2x + 3y$. At $(1,2)$ this is $2 + 6 = 8$.`,
    },
    {
      id: "multivariable-calculus-fy-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Find $\dfrac{\partial f}{\partial y}$ for $f(x,y) = x^2 y^3$.`,
      answer: "3*x^2*y^2",
      variables: ["x", "y"],
      hints: ["Hold $x$ fixed, so $x^2$ is a constant factor.", "The derivative of $y^3$ in $y$ is $3y^2$."],
      solution: md`With $x$ held fixed, $x^2$ is a constant multiplier, so $f_y = x^2\cdot 3y^2 = 3x^2y^2$.`,
    },
    {
      id: "multivariable-calculus-gradient-direction",
      kind: "choice",
      level: 1,
      prompt: md`At a point on a hillside, the gradient of the height function points:`,
      options: [
        "along the contour line",
        "in the direction of steepest uphill",
        "straight downhill",
        "toward the origin of the map",
      ],
      correct: 1,
      hints: ["The gradient measures where the function increases fastest."],
      solution: md`The gradient points in the direction of fastest increase, which is steepest uphill. Along a contour line the height does not change, so the gradient is perpendicular to it.`,
    },
    {
      id: "multivariable-calculus-double-integral",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $\displaystyle\int_0^3\int_0^2 xy\,dx\,dy$.`,
      answer: 9,
      hints: ["The $x$ and $y$ parts separate: $\\int_0^2 x\\,dx$ times $\\int_0^3 y\\,dy$.", "$\\int_0^2 x\\,dx = 2$."],
      solution: md`$\int_0^2 x\,dx = 2$ and $\int_0^3 y\,dy = \tfrac92$. The product is $2\cdot\tfrac92 = 9$.`,
    },
    {
      id: "multivariable-calculus-gradient-length",
      kind: "numeric",
      level: 3,
      prompt: md`For $f(x,y) = x^2 + 3xy + y^2$, find the length $|\nabla f|$ at $(1, 2)$. Round to 2 decimals.`,
      answer: 10.63,
      tolerance: 0.01,
      hints: ["First find $f_x = 8$ and $f_y = 7$ at $(1,2)$.", "The length is $\\sqrt{f_x^2 + f_y^2}$."],
      solution: md`$|\nabla f| = \sqrt{8^2 + 7^2} = \sqrt{113} \approx 10.63$.`,
    },
    {
      id: "multivariable-calculus-mixed-partial",
      kind: "symbolic",
      level: 3,
      prompt: md`For $f(x,y) = x^2 y$, find the mixed partial $\dfrac{\partial^2 f}{\partial y\,\partial x}$ (differentiate in $x$ first, then in $y$).`,
      answer: "2*x",
      variables: ["x"],
      hints: ["First find $f_x$.", "$f_x = 2xy$."],
      solution: md`$f_x = 2xy$. Differentiating this in $y$ gives $2x$. Differentiating in the other order, $f_y = x^2$ and then $\tfrac{\partial}{\partial x}x^2 = 2x$, gives the same result.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Partial derivative", tex: "f_x(a,b) = \\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h}" },
      { name: "Gradient", tex: "\\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}\\right)", note: "Points in the direction of steepest increase." },
      { name: "Linear approximation", tex: "f(x+\\Delta x, y+\\Delta y) \\approx f + f_x\\Delta x + f_y\\Delta y" },
      { name: "Double integral as iterated integral", tex: "\\iint_R f\\,dA = \\int_c^d\\int_a^b f(x,y)\\,dx\\,dy", note: "For a rectangle R and continuous f." },
    ],
    keyIdeas: [
      "A partial derivative changes one input and freezes the others.",
      "The gradient collects the partial derivatives and points uphill; its length is the steepest slope.",
      "A double integral adds up a quantity over a region, one variable at a time.",
    ],
    pitfalls: [
      "Forgetting to treat the other variables as constants.",
      "The gradient points uphill, not along the contour line.",
      "Having partial derivatives at a point does not by itself guarantee the function is differentiable there.",
    ],
  },
  glossary: [
    { term: "partial derivative", plain: "The slope of a many-input quantity when you change one input and freeze the rest.", definition: "The derivative of $f(x,y)$ with respect to one variable, holding the other fixed.", etymology: "Partial from Latin pars, 'part'.", origin: "Used by Euler, Clairaut and d'Alembert in the 1740s; the curly symbol is generally traced to Legendre (1786)." },
    { term: "gradient", plain: "An arrow made from all the partial slopes that points in the steepest uphill direction.", definition: "The vector $\\nabla f$ of all partial derivatives of $f$.", etymology: "Latin gradus, 'step'." },
    { term: "double integral", plain: "A total of a quantity over a flat region, such as the volume under a roof.", definition: "The limit of sums of $f\\,\\Delta A$ over small pieces of a region in the plane." },
    { term: "contour line", plain: "A line on a map joining places of the same height or value.", definition: "A level set $\\{(x,y): f(x,y)=c\\}$ of a function of two variables.", etymology: "Italian contorno, 'outline'." },
  ],
});
