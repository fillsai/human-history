import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "linear-ode",
  title: "Linear Differential Equations",
  strand: "analysis",
  era: "enlightenment",
  year: 1760,
  yearNote: "Euler solved the constant-coefficient case c. 1739-1743; systematised in the 1760s. The date is approximate.",
  origin: "Euler, Lagrange",
  prerequisites: ["differential-equations-intro", "euler-formula"],
  difficulty: 4,
  summary: "Constant-coefficient equations solved by exponentials.",
  minutes: 35,
  objectives: [
    "Explain why exponentials solve equations where the change depends on the current size.",
    "Compute the general solution of a first-order and a second-order constant-coefficient equation.",
    "Use initial values to pick one solution out of the whole family.",
  ],
  lesson: md`
> **In simple words.** Many things change at a speed that depends on how big they are right now. A hot cup cools faster when it is much hotter than the room. Equations of this kind are solved by exponential curves, which grow or shrink by a steady percentage. Euler found a recipe for a whole family of them, around 1740.

## A rule about change

An equation that links a quantity to its own rate of change is called a **differential equation**. It tells you how something moves, not where it is. The simplest example is
$$y' = k\,y.$$
Here $y'$ is the **derivative** of $y$ (its rate of change, or slope), and $k$ is a fixed number. In words: the speed of change is always $k$ times the current size.

If $k = 0.05$, the quantity grows 5 percent of its size per unit of time, like a bank account with interest paid continuously. If $k$ is negative, the quantity shrinks.

## The exponential solves it

Try $y = C e^{kt}$, where $e \approx 2.718$ and $C$ is any number. The derivative of $e^{kt}$ is $k e^{kt}$, so
$$y' = C k e^{kt} = k \cdot \left(C e^{kt}\right) = k y.$$
It works for every $C$. So the equation has a whole **family** of solutions, one for each $C$.

To choose one curve, give the starting value. If $y(0) = 2$ and $k = 3$, then $C = 2$ and $y = 2e^{3t}$. At $t = 1$ this is $2e^3 \approx 40.17$.

## Cooling

Newton's law of cooling says a cup cools at a speed proportional to the gap between its temperature $T$ and the room temperature. Let the room be 20 degrees and $k = 0.1$ per minute:
$$T' = -0.1\,(T - 20).$$
Let $u = T - 20$ be the gap. Then $u' = -0.1\,u$, so $u = u_0 e^{-0.1t}$.

If the cup starts at 90 degrees, the gap starts at $u_0 = 70$. So
$$T(t) = 20 + 70 e^{-0.1 t}.$$
After 10 minutes, $T = 20 + 70e^{-1} \approx 45.75$ degrees. The cup never quite reaches 20, but gets as near as you like.

## Springs and swings: second-order equations

Now take an equation with a second derivative (the rate of change of the rate of change):
$$y'' + 3y' + 2y = 0.$$
Euler's idea was to guess $y = e^{rt}$. Then $y' = r e^{rt}$ and $y'' = r^2 e^{rt}$, and the equation becomes
$$\left(r^2 + 3r + 2\right) e^{rt} = 0.$$
Since $e^{rt}$ is never zero, we need $r^2 + 3r + 2 = 0$. This is a **quadratic** (an equation with $r^2$ as its highest power). It factors as $(r+1)(r+2) = 0$, so $r = -1$ or $r = -2$.

Both $e^{-t}$ and $e^{-2t}$ solve the equation. Adding multiples of solutions gives another solution, so
$$y = A e^{-t} + B e^{-2t}.$$
To fix $A$ and $B$ we need two starting facts. Say $y(0) = 1$ and $y'(0) = 0$. Then $A + B = 1$ and $-A - 2B = 0$. So $B = -1$ and $A = 2$, giving $y = 2e^{-t} - e^{-2t}$.

> **Try it.** Check that $y = 2e^{-t} - e^{-2t}$ gives $y(0) = 1$ and $y'(0) = 0$ by working out $y'$ yourself.

## Swinging back and forth

For $y'' + y = 0$ the helper equation is $r^2 + 1 = 0$, so $r = \pm i$, where $i$ is the number with $i^2 = -1$. Euler's formula $e^{it} = \cos t + i \sin t$ turns these into $\cos t$ and $\sin t$. So solutions are $y = A\cos t + B \sin t$, a wave that swings forever. This is the motion of an ideal spring.

When the helper equation has complex roots $\alpha \pm i\beta$, the solutions are waves $e^{\alpha t}\cos \beta t$ and $e^{\alpha t}\sin\beta t$. If $\alpha$ is negative, the swings die away, like a real pendulum that slows down.

:::detailed
### A closer look

**Statement.** Consider $a\,y'' + b\,y' + c\,y = 0$ with constants $a \ne 0$, $b$, $c$. The *characteristic polynomial* is $a r^2 + b r + c$. There are three cases:
- Two different real roots $r_1, r_2$: $y = A e^{r_1 t} + B e^{r_2 t}$.
- One repeated root $r$: $y = (A + B t)\, e^{r t}$. The solution $t e^{rt}$ is checked by substitution.
- Complex roots $\alpha \pm i\beta$ with $\beta \neq 0$: $y = e^{\alpha t}(A\cos \beta t + B \sin\beta t)$.

In every case the solutions form a two-dimensional family. For given values $y(t_0)$ and $y'(t_0)$ there is exactly one solution (an existence and uniqueness result for linear equations with constant coefficients).

**Why sums work.** The equation is *linear*: if $y_1$ and $y_2$ are solutions, so is $A y_1 + B y_2$, because differentiation is linear. This superposition property is what makes the recipe possible. It fails for nonlinear equations such as $y' = y^2$.

**General order.** For order $n$ the characteristic polynomial has degree $n$. A root of multiplicity $m$ contributes $e^{rt}, t e^{rt}, \dots, t^{m-1} e^{rt}$.

**Non-homogeneous equations.** For $a y'' + b y' + c y = g(t)$ the general solution is one particular solution plus the general solution of the equation with $g = 0$. Lagrange's method of variation of parameters, developed in the 1760s and 1770s, finds a particular solution by letting the constants $A, B$ vary with $t$. The exact dating of this method is disputed.

**Link to determinants.** For variation of parameters one solves a two-by-two linear system whose determinant is the Wronskian $y_1 y_2' - y_2 y_1'$.

**History and caveats.** Euler wrote to Johann Bernoulli around 1739 about equations of higher order with constant coefficients, and published the method in the early 1740s. Johann Bernoulli and d'Alembert also worked on related equations in these decades, and historians do not always agree on who deserves credit for which case. The year 1760 on this page marks a rough period, not a single discovery. Spring and circuit models were applied more broadly in the 1800s.
:::

## Quick check

1. If $y' = 4y$ and $y(0) = 3$, what is $y(t)$? ||| $y = 3e^{4t}$.
2. Solve $r^2 - 3r + 2 = 0$. ||| $(r-1)(r-2) = 0$, so $r = 1$ or $r = 2$.
3. What is the general solution of $y'' + 4y = 0$? ||| $y = A\cos 2t + B\sin 2t$, since $r^2 + 4 = 0$ gives $r = \pm 2i$.
`,
  problems: [
    {
      id: "linear-ode-exp-value",
      kind: "numeric",
      level: 1,
      prompt: md`The quantity $y$ satisfies $y' = 3y$ with $y(0) = 2$. Find $y(1)$. Round to 2 decimals.`,
      answer: 40.17,
      tolerance: 0.01,
      hints: ["The solution is $y = Ce^{3t}$.", "Use $y(0) = 2$ to find $C$."],
      solution: md`$y = 2e^{3t}$, so $y(1) = 2e^3 \approx 2(20.0855) = 40.17$.`,
    },
    {
      id: "linear-ode-symbolic-growth",
      kind: "symbolic",
      level: 1,
      prompt: md`Solve $y' = 2y$ with $y(0) = 5$. Write $y$ as a function of $t$.`,
      answer: "5*exp(2*t)",
      variables: ["t"],
      hints: ["The general solution is $Ce^{2t}$."],
      solution: md`$y = Ce^{2t}$ and $y(0) = C = 5$, so $y = 5e^{2t}$.`,
    },
    {
      id: "linear-ode-larger-root",
      kind: "numeric",
      level: 2,
      prompt: md`For $y'' + 3y' + 2y = 0$, the helper equation is $r^2 + 3r + 2 = 0$. What is its larger root?`,
      answer: -1,
      hints: ["Factor into $(r + \\_)(r + \\_)$.", "The roots are negative numbers."],
      solution: md`$r^2 + 3r + 2 = (r+1)(r+2)$, so the roots are $-1$ and $-2$. The larger one is $-1$.`,
    },
    {
      id: "linear-ode-oscillator",
      kind: "choice",
      level: 2,
      prompt: md`Which is the general solution of $y'' + 4y = 0$?`,
      options: [
        "$y = Ae^{2t} + Be^{-2t}$",
        "$y = A\\cos 4t + B\\sin 4t$",
        "$y = A\\cos 2t + B\\sin 2t$",
        "$y = Ae^{4t}$",
      ],
      correct: 2,
      hints: ["The helper equation is $r^2 + 4 = 0$.", "Its roots are $\\pm 2i$."],
      solution: md`$r^2 + 4 = 0$ gives $r = \pm 2i$. By Euler's formula these give $\cos 2t$ and $\sin 2t$. The exponentials $e^{\pm 2t}$ would solve $y'' - 4y = 0$ instead.`,
    },
    {
      id: "linear-ode-cooling",
      kind: "numeric",
      level: 2,
      prompt: md`A cup follows $T' = -0.1(T - 20)$ and starts at $T(0) = 90$. Find $T(10)$. Round to 2 decimals.`,
      answer: 45.75,
      tolerance: 0.01,
      hints: ["Let $u = T - 20$, so $u' = -0.1u$.", "$u(0) = 70$."],
      solution: md`$u = 70e^{-0.1t}$, so $T = 20 + 70e^{-0.1t}$. At $t = 10$: $20 + 70e^{-1} \approx 20 + 25.75 = 45.75$.`,
    },
    {
      id: "linear-ode-two-roots",
      kind: "numeric",
      level: 3,
      prompt: md`Solve $y'' - 5y' + 6y = 0$ with $y(0) = 1$, $y'(0) = 0$. Write $y = Ae^{2t} + Be^{3t}$ and find $A$.`,
      answer: 3,
      hints: ["The helper equation $r^2 - 5r + 6 = 0$ has roots 2 and 3.", "Use $A + B = 1$ and $2A + 3B = 0$."],
      solution: md`$A + B = 1$ and $2A + 3B = 0$. From the first, $A = 1 - B$, so $2 - 2B + 3B = 0$ and $B = -2$. Then $A = 3$. So $y = 3e^{2t} - 2e^{3t}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "First-order growth/decay", tex: "y' = ky \\;\\Longrightarrow\\; y = y(0)\\,e^{kt}" },
      { name: "Helper (characteristic) equation", tex: "a r^2 + b r + c = 0 \\quad\\text{for } a y'' + b y' + c y = 0" },
      { name: "Two real roots", tex: "y = A e^{r_1 t} + B e^{r_2 t}" },
      { name: "Complex roots", tex: "r = \\alpha \\pm i\\beta \\;\\Longrightarrow\\; y = e^{\\alpha t}(A\\cos\\beta t + B\\sin\\beta t)" },
    ],
    keyIdeas: [
      "If the rate of change is proportional to the current size, the solution is an exponential.",
      "Guessing $e^{rt}$ turns a differential equation into an ordinary quadratic in $r$.",
      "Sums of solutions are solutions, so the answer is a family; starting values choose one member.",
    ],
    pitfalls: [
      "A second-order equation needs two starting values, not one.",
      "A repeated root gives $(A + Bt)e^{rt}$, not $Ae^{rt}$ twice.",
      "Superposition only works for linear equations.",
    ],
  },
  glossary: [
    { term: "linear differential equation", plain: "An equation linking a quantity and its rates of change where sums of solutions are again solutions.", definition: "An equation in $y$ and its derivatives in which $y$ and each derivative appear only to the first power, never multiplied together.", etymology: "Linear from Latin linea, 'line'." },
    { term: "characteristic equation", plain: "The ordinary equation you get when you guess an exponential solution.", definition: "For $ay''+by'+cy=0$, the equation $ar^2+br+c=0$ obtained by substituting $y=e^{rt}$.", origin: "The method is traditionally credited to Euler in the early 1740s." },
    { term: "superposition", plain: "The fact that adding solutions of a linear equation gives another solution.", definition: "If $y_1$ and $y_2$ solve a linear homogeneous equation, so does $Ay_1+By_2$.", etymology: "Latin super, 'above' + ponere, 'to place'." },
  ],
});
