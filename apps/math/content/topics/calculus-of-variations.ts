import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "calculus-of-variations",
  title: "Calculus of Variations",
  strand: "analysis",
  era: "calculus",
  year: 1744,
  yearNote: "Euler's Methodus inveniendi, 1744; Lagrange's analytic method, 1755.",
  origin: "Euler (1744) and Lagrange (1755)",
  prerequisites: ["differentiation-rules", "differential-equations-intro"],
  difficulty: 5,
  summary: "Optimising over functions.",
  minutes: 35,
  objectives: [
    "Explain how choosing the best curve differs from choosing the best number.",
    "Compute the value of a simple functional such as $J[y]=\\int_0^1 (y')^2\\,dx$ for a given curve.",
    "Use the Euler–Lagrange equation to find the curve that makes a simple functional stationary.",
  ],
  lesson: md`
> **In simple words.** Ordinary methods find the best number. This subject finds the best whole curve or path, for example the shortest, the quickest or the one with least area. The answer comes out as an equation that the best curve must satisfy.

## From the best number to the best curve

In school you find the best number: the $x$ that makes a quantity as small as possible. You look for the place where the slope is zero.

Now ask a bigger question. Among all paths from point A to point B, which one is shortest? Here you are choosing a whole curve, not one number. Each curve gets a score, and we want the curve with the lowest score.

A rule that gives each curve a number is called a **functional**. Length is a functional, since every path has a length. So is travel time, and so is the area of a surface.

## An easy case: the shortest path

On flat ground the shortest path between two points is a straight line. Everyone knows that. The interesting part is that the method can prove it, and then handle cases where the answer is not obvious.

Here is a small test. Take paths from $(0,0)$ to $(1,1)$ and score each one by $J = \int_0^1 (y')^2\,dx$. The **integral** (the running total of the thing inside) adds up the squared slope along the path.

- The straight line $y = x$ has slope 1 everywhere, so $J = \int_0^1 1\,dx = 1$.
- The curve $y = x^2$ has slope $2x$, so $J = \int_0^1 4x^2\,dx = \tfrac43 \approx 1.33$.

The straight line scores lower. The method of this topic shows that it scores lowest of all curves with these ends.

## The slide problem

In 1696 Johann Bernoulli posed a challenge. A bead slides without friction from a high point A to a lower point B, pulled only by gravity. Which curve gets it there fastest?

The name for this problem is the **brachistochrone** (the curve of quickest descent). The straight line is the shortest path, but it is not the fastest. A curve that starts steeper lets the bead pick up speed early, and that more than makes up for the extra distance.

The winning curve is a piece of a cycloid (the path traced by a point on the rim of a rolling wheel). Several people solved the challenge. Johann Bernoulli, his brother Jakob, Leibniz, l'Hôpital and an anonymous solver (known to be Newton) all sent answers.

## Nature picks the best path

A soap film stretched across a wire loop takes the shape with the least surface area. Light travelling between two points takes the path that needs the least time. Nature seems to solve such problems on its own.

This is why the topic mattered. Johann Bernoulli's solution used the idea that light bends as it goes through layers where it travels at different speeds. Later, mechanics itself was rewritten as a search for a best path.

## The general method

Euler began a general method in 1744, in a book often called the *Methodus inveniendi*. He worked geometrically, with small steps. In 1755 a nineteen-year-old Joseph-Louis Lagrange sent Euler a simpler method, called the analytic method, that works with formulas and slopes instead of pictures. Euler admired it, and he later gave the subject its name, the calculus of variations.

The idea is to nudge the best curve a little and ask what happens. If the curve is truly the best, the score cannot go down when you nudge it. That condition leads to an equation.

For a score of the form $J[y] = \int_a^b L(x, y, y')\,dx$, the best curve must obey the **Euler–Lagrange equation**:

$$\frac{d}{dx}\!\left(\frac{\partial L}{\partial y'}\right) - \frac{\partial L}{\partial y} = 0.$$

Here $y'$ is the **derivative** (the slope of the curve), and $\partial$ means we change one input at a time while holding the others fixed. This equation is what Euler and Lagrange found. It is the kind of rule called a differential equation, as in the earlier topic: it asks for a curve, not a number.

> **Try it.** Use $L = (y')^2$. Then $\partial L/\partial y' = 2y'$ and $\partial L/\partial y = 0$. The equation reads $2y'' = 0$, so the slope is constant and the curve is a straight line.

## Worked example

Find the curve from $(0,0)$ to $(1,0)$ that makes $J = \int_0^1 \bigl[(y')^2 + 2y\bigr]\,dx$ stationary.

Here $L = (y')^2 + 2y$, so $\partial L/\partial y' = 2y'$ and $\partial L/\partial y = 2$. The equation says $2y'' - 2 = 0$, that is $y'' = 1$.

Going back from the second slope to the curve gives $y = \tfrac12 x^2 + c_1 x + c_0$. The end conditions $y(0)=0$ and $y(1)=0$ give $c_0 = 0$ and $c_1 = -\tfrac12$. So the curve is

$$y = \frac{x^2 - x}{2}.$$

It dips below the straight line, and it is the curve that makes this score smallest.

:::detailed
### A closer look

**Derivation sketch.** Let $y$ be a candidate and $\eta$ a smooth function with $\eta(a) = \eta(b) = 0$. Consider $\Phi(\varepsilon) = J[y + \varepsilon\eta]$. If $y$ gives a minimum, then $\Phi'(0) = 0$ for every such $\eta$. Differentiating under the integral sign gives

$$\Phi'(0) = \int_a^b \left(L_y\,\eta + L_{y'}\,\eta'\right)dx.$$

Integrate the second term by parts. The boundary terms vanish because $\eta$ is zero at both ends, leaving $\int_a^b \left(L_y - \tfrac{d}{dx}L_{y'}\right)\eta\,dx = 0$ for all $\eta$. The fundamental lemma of the calculus of variations says this forces $L_y - \tfrac{d}{dx}L_{y'} = 0$.

**What this does and does not prove.** The Euler–Lagrange equation is a necessary condition. A solution is a stationary curve, called an extremal, but it need not be a minimum. It could be a maximum or a saddle. Second-order conditions (Legendre, Jacobi) and, in the 19th century, Weierstrass's work address that. We also assumed a smooth minimiser exists, which needs its own argument.

**Convex case.** In the worked example $L$ is convex in $(y, y')$. In that case any extremal with the given end values really is the global minimum. The stationary curve $y = (x^2 - x)/2$ is therefore the minimiser.

**Shortest path.** For $L = \sqrt{1 + (y')^2}$, we get $L_{y'} = y'/\sqrt{1+y'^2}$ and $L_y = 0$. The equation says $y'/\sqrt{1+y'^2}$ is constant, so $y'$ is constant, so $y$ is a line.

**Brachistochrone.** With speed $v = \sqrt{2gy}$ measured down from the start, time is $T = \int \sqrt{1 + y'^2}/\sqrt{2gy}\,dx$. Since $L$ does not depend on $x$, the Beltrami identity $L - y' L_{y'} = \text{constant}$ holds. Solving it gives the parametric cycloid $x = r(\theta - \sin\theta)$, $y = r(1 - \cos\theta)$ for some radius $r$.

**History caveats.** Bernoulli set the challenge in 1696 with a deadline that was extended to early 1697. Newton's anonymous solution is a well-known story, and sources differ on the details of the telling. Euler's 1744 book is the first general treatise. Lagrange's 1755 letter to Euler introduced the variation method, and the symbol $\delta$ for the variation is Lagrange's.
:::

## Quick check

1. What is $\int_0^1 (y')^2\,dx$ for $y = x$? ||| The slope is 1, so the integral is $\int_0^1 1\,dx = 1$.
2. Is the fastest slide from A to B always a straight line? ||| No. The straight line is shortest but not quickest. The quickest is a cycloid, which starts steeper.
3. For $L = (y')^2$, what does the Euler–Lagrange equation say? ||| $2y'' = 0$, so $y'' = 0$ and the best curve is a straight line.
`,
  problems: [
    {
      id: "calculus-of-variations-energy-parabola",
      kind: "numeric",
      level: 1,
      prompt: md`For the curve $y = x^2$ on $[0,1]$, compute $J = \int_0^1 (y')^2\,dx$. Round to 2 decimal places.`,
      answer: 1.33,
      tolerance: 0.01,
      hints: ["Find $y'$ first.", "$y' = 2x$, so $(y')^2 = 4x^2$."],
      solution: md`$y' = 2x$, so $J = \int_0^1 4x^2\,dx = \dfrac{4}{3} \approx 1.33$.`,
    },
    {
      id: "calculus-of-variations-fastest-choice",
      kind: "choice",
      level: 1,
      prompt: md`A bead slides without friction from A down to a lower point B. Which statement is correct?`,
      options: [
        md`The straight line is fastest because it is shortest.`,
        md`The fastest path starts steeper than the straight line.`,
        md`All paths take the same time.`,
        md`The fastest path is a circle through A and B.`,
      ],
      correct: 1,
      hints: ["Shortest distance and shortest time are different questions.", "Think about how speed builds up as the bead falls."],
      solution: md`The shortest path is the line, but a steeper start gives more early speed. The fastest path is a cycloid arc, not a line and not a circle.`,
    },
    {
      id: "calculus-of-variations-el-choice",
      kind: "choice",
      level: 2,
      prompt: md`For $L = (y')^2 + y^2$, what is the Euler–Lagrange equation?`,
      options: [md`$y'' = y$`, md`$y'' = -y$`, md`$y'' = 0$`, md`$y'' = 2y$`],
      correct: 0,
      hints: ["$\\partial L/\\partial y' = 2y'$ and $\\partial L/\\partial y = 2y$.", "Compute $\\dfrac{d}{dx}(2y') - 2y$."],
      solution: md`$\dfrac{d}{dx}(2y') - 2y = 2y'' - 2y = 0$, so $y'' = y$.`,
    },
    {
      id: "calculus-of-variations-extremal-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Find the curve $y(x)$ with $y(0) = 0$ and $y(1) = 0$ that makes $J = \int_0^1 \bigl[(y')^2 + 2y\bigr]\,dx$ stationary. Give $y$ as an expression in $x$.`,
      answer: "(x^2-x)/2",
      variables: ["x"],
      hints: ["The Euler–Lagrange equation is $2y'' - 2 = 0$.", "Solve $y'' = 1$, then use both end conditions."],
      solution: md`$y'' = 1$ gives $y = \tfrac12 x^2 + c_1 x + c_0$. From $y(0) = 0$, $c_0 = 0$. From $y(1) = 0$, $\tfrac12 + c_1 = 0$, so $c_1 = -\tfrac12$. Thus $y = \dfrac{x^2 - x}{2}$.`,
    },
    {
      id: "calculus-of-variations-line-extremal",
      kind: "symbolic",
      level: 2,
      prompt: md`Find the curve with $y(0) = 0$ and $y(1) = 3$ that makes $\int_0^1 (y')^2\,dx$ stationary. Give $y$ as an expression in $x$.`,
      answer: "3*x",
      variables: ["x"],
      hints: ["The Euler–Lagrange equation gives $y'' = 0$.", "So $y = c_1 x + c_0$."],
      solution: md`$y'' = 0$ gives $y = c_1 x + c_0$. $y(0) = 0$ gives $c_0 = 0$, and $y(1) = 3$ gives $c_1 = 3$. So $y = 3x$.`,
    },
    {
      id: "calculus-of-variations-line-value",
      kind: "numeric",
      level: 2,
      prompt: md`What is the minimum value of $\int_0^1 (y')^2\,dx$ over all curves with $y(0) = 0$ and $y(1) = 3$?`,
      answer: 9,
      hints: ["The minimising curve is the line $y = 3x$.", "Compute $\\int_0^1 (y')^2\\,dx$ for that line."],
      solution: md`The extremal is $y = 3x$ with $y' = 3$. The integrand $(y')^2$ is convex in $y'$, so this extremal is the minimum. $J = \int_0^1 9\,dx = 9$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Functional", tex: "J[y] = \\int_a^b L(x, y, y')\\,dx" },
      { name: "Euler–Lagrange equation", tex: "\\frac{d}{dx}\\frac{\\partial L}{\\partial y'} - \\frac{\\partial L}{\\partial y} = 0" },
      { name: "Arc length", tex: "\\text{length} = \\int_a^b \\sqrt{1 + (y')^2}\\,dx" },
      { name: "Cycloid", tex: "x = r(\\theta - \\sin\\theta),\\quad y = r(1 - \\cos\\theta)", note: "Solution of the brachistochrone problem (y measured downward)." },
    ],
    keyIdeas: [
      "A functional scores a whole curve; we look for the curve with the best score.",
      "The Euler–Lagrange equation is a differential equation the best curve must satisfy.",
      "Shortest path and quickest path are different problems with different answers.",
    ],
    pitfalls: [
      "The Euler–Lagrange equation finds stationary curves; they may not be minima.",
      "The curve of quickest descent is a cycloid, not a straight line.",
      "End conditions are needed to fix the constants in the solution.",
    ],
  },
  glossary: [
    { term: "functional", plain: "A rule that gives a single number to a whole curve, such as its length.", definition: "A map from a set of functions to the real numbers, for example $J[y]=\\int_a^b L(x,y,y')\\,dx$.", origin: "The term and the systematic study grew in the 19th and early 20th centuries, after Euler and Lagrange." },
    { term: "Euler–Lagrange equation", plain: "The equation that a best curve must satisfy.", definition: "The condition $\\frac{d}{dx}L_{y'} - L_y = 0$ for a curve that makes a functional stationary.", origin: "Euler (1744) and Lagrange (1755)." },
    { term: "brachistochrone", plain: "The curve down which a bead slides from one point to another in the least time.", definition: "The curve of quickest descent under gravity between two points; it is an arc of a cycloid.", etymology: "Greek brachistos, 'shortest', and chronos, 'time'.", origin: "Posed by Johann Bernoulli in 1696." },
    { term: "extremal", plain: "A curve that is a candidate for the best one, because it passes the Euler–Lagrange test.", definition: "A function that satisfies the Euler–Lagrange equation; it makes the functional stationary but may not be a minimum.", etymology: "Latin extremus, 'outermost'." },
  ],
});
