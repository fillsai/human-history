import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fourier-heat",
  title: "Heat Equation and PDEs",
  strand: "analysis",
  era: "enlightenment",
  year: 1822,
  yearNote: "Fourier, Theorie analytique de la chaleur, 1822.",
  origin: "Fourier",
  prerequisites: ["fourier-series","multivariable-calculus"],
  difficulty: 5,
  summary: "Partial differential equations solved by series.",
  minutes: 35,
  objectives: [
    "Explain what the heat equation says about how temperature changes in space and time.",
    "Compute how fast a single wave of temperature fades on a rod with cold ends.",
    "Use a sum of fading waves to find the temperature of a rod at a given place and time.",
  ],
  lesson: md`
> **In simple words.** Fourier wrote an equation for how heat spreads through a solid. It links how hot a spot is now to how its neighbours are doing. He solved it by splitting the starting temperature into simple waves. Each wave fades at its own speed, and adding them back gives the answer.

## The question

Heat a metal rod at one end. Heat creeps along it. After a while the whole rod warms up and the hot end cools. How hot is the rod at a given spot after a given time?

Joseph Fourier, a French mathematician and administrator, studied this question in the early 1800s. In 1807 he sent a long memoir on it to the Paris Academy of Sciences. He later gathered his theory in a book, *Théorie analytique de la chaleur*, published in 1822.

Here the temperature depends on two things at once: the place $x$ along the rod and the time $t$. We write it $u(x,t)$. An equation that involves rates of change in more than one variable is called a **partial differential equation**, or PDE for short. Each rate is a **partial derivative** (a rate of change taken with respect to one variable while the other is held still).

## The heat equation

Fourier's idea is simple to state. Heat flows from hot to cold, and faster when the difference is bigger. So a spot warms up when it is cooler than its two neighbours, and cools down when it is hotter than them.

The curvature of the temperature picture measures this. Where the graph of temperature bends like a bowl (cooler than neighbours), the spot warms. Where it bends like a hill, the spot cools. For a thin rod this gives the **heat equation**:

$$\frac{\partial u}{\partial t} = k\,\frac{\partial^2 u}{\partial x^2}.$$

The left side is how fast the temperature at a spot changes. The right side is how strongly the graph bends there. The number $k > 0$ depends on the material: it is large for copper and small for glass.

## The simplest case: heat that has settled

Suppose the ends of a rod of length 1 are held at $0$ and at $100$ degrees, and we wait a long time. Then nothing changes any more, so $\tfrac{\partial u}{\partial t} = 0$. The equation then says the bending is zero: $\tfrac{\partial^2 u}{\partial x^2} = 0$. A graph with no bending is a straight line. So the settled temperature is $u(x) = 100x$.

At $x = 0.3$ it is 30 degrees. This final picture is called the **steady state**.

## Fading waves

What about the time before things settle? Fourier's key step was to look for the simplest possible solutions. Take a rod from $x = 0$ to $x = \pi$ with both ends held at temperature 0, and take $k = 1$ for simplicity.

A single wave shape $\sin(nx)$, where $n = 1, 2, 3, \ldots$, fits this rod: it is zero at both ends. If the rod starts in exactly that shape, it keeps the shape and just fades:

$$u(x,t) = \sin(nx)\, e^{-n^2 t}.$$

You can check this fits the equation. The time rate is $-n^2 \sin(nx) e^{-n^2 t}$. Bending twice in $x$ gives $-n^2 \sin(nx) e^{-n^2 t}$ too. They match.

The number $n^2$ is the fading rate. A wave with $n = 2$ has four times the rate of the wave with $n = 1$. The jagged waves die quickly. The smooth, wide wave lasts longest.

## A full worked example

Say the rod starts with temperature $u(x,0) = \sin x + 3\sin 2x$. This is two waves added together. Because the heat equation is **linear** (sums of solutions are solutions), each wave fades alone, and

$$u(x,t) = e^{-t}\sin x + 3\,e^{-4t}\sin 2x.$$

At the middle, $x = \tfrac\pi2$, we have $\sin x = 1$ and $\sin 2x = \sin\pi = 0$. So $u(\tfrac\pi2, t) = e^{-t}$. At $t = 0.5$ this is $e^{-0.5} \approx 0.6065$.

At $x = \tfrac\pi4$, we have $\sin x \approx 0.7071$ and $\sin 2x = 1$. So at $t = 0.5$:

$$u \approx 0.7071 \cdot 0.6065 + 3 \cdot e^{-2} \approx 0.4289 + 0.4060 = 0.8349.$$

By $t = 3$ the second wave is $e^{-12}$, which is nearly zero, and only the first wave is visible. The rod ends up close to a single smooth hill that slowly sinks to zero.

> **Try it.** For the same rod, find the size of the $n=3$ wave factor $e^{-9t}$ at $t = 0.1$. (Answer: $e^{-0.9} \approx 0.407$, so it has fallen to about 41% of its starting size.)

## Why it works for any start

Most starting temperatures are not a single wave. Fourier's bold claim was that nearly any starting shape can be built as a sum of such waves, possibly infinitely many. That sum is called a **Fourier series**. Then you let each wave fade at its own rate and add the results.

This idea of splitting a hard problem into simple pieces that behave independently is one of the most useful in mathematics.

:::detailed
### Setting up and solving

**Derivation sketch.** Fourier's law says the heat flow through a point is proportional to the temperature slope: flow $= -\kappa\,u_x$. Conservation of energy says the temperature changes by the difference in flow into and out of a small slice. Together they give $u_t = k\,u_{xx}$, where $k = \kappa/(\rho c)$ combines conductivity, density and specific heat. The unit of $k$ is length squared per time.

**Separation of variables.** For a rod on $0 \le x \le L$ with $u(0,t) = u(L,t) = 0$, look for solutions $u = X(x)T(t)$. Then $\tfrac{T'}{kT} = \tfrac{X''}{X} = -\lambda$ for a constant $\lambda$. The conditions at the ends force $X = \sin(n\pi x/L)$ with $\lambda = (n\pi/L)^2$. So $T = e^{-k n^2 \pi^2 t/L^2}$.

**The general solution.** If the start is $f(x)$, expand

$$f(x) = \sum_{n\ge1} b_n \sin\frac{n\pi x}{L}, \qquad b_n = \frac2L\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx.$$

Then

$$u(x,t) = \sum_{n\ge1} b_n \sin\frac{n\pi x}{L}\,e^{-k n^2\pi^2 t/L^2}.$$

For $L = \pi$ and $k = 1$ this becomes the formula in the lesson. Check of the worked example: $u = e^{-t}\sin x + 3e^{-4t}\sin2x$ gives $u_t = -e^{-t}\sin x - 12e^{-4t}\sin2x$ and $u_{xx} = -e^{-t}\sin x - 12e^{-4t}\sin 2x$. Equal, as needed.

**Smoothing.** For $t > 0$ the factors $e^{-kn^2\pi^2t/L^2}$ decay extremely fast in $n$, so the series is smooth even if the starting temperature is rough. This is the mathematical form of "sharp edges blur first".

**What is not proved here.** We did not show that the sine series of a given $f$ converges back to $f$, nor that the solution is unique. Fourier's claims were challenged by contemporaries including Lagrange and Laplace, who doubted that arbitrary functions could be sums of sines and cosines. Dirichlet gave the first careful convergence conditions in 1829. Fourier's heuristic treatment was nonetheless correct in spirit and drove the creation of rigorous analysis.

**Other boundary conditions.** With ends held at $A$ and $B$, write $u = (A + (B-A)x/L) + v$, where $v$ solves the problem with zero ends. With insulated ends ($u_x = 0$) the waves are cosines, and the rod tends to the average temperature.
:::

## Quick check

1. Rod of length 1, ends held at 0 and 100 degrees, long wait. What is the temperature at $x = 0.8$? ||| The steady state is the straight line $u = 100x$, so $u(0.8) = 80$ degrees.
2. Which fades faster: the wave $\sin 2x$ or $\sin x$ (with $k=1$ on a rod of length $\pi$)? ||| $\sin 2x$ fades faster. Its factor is $e^{-4t}$, while $\sin x$ has $e^{-t}$.
3. In the heat equation, what does a positive $\tfrac{\partial^2 u}{\partial x^2}$ at a spot tell you? ||| The graph bends like a bowl there, so the spot is cooler than its neighbours and its temperature rises.
`,
  problems: [
    {
      id: "fourier-heat-steady",
      kind: "numeric",
      level: 1,
      prompt: md`A rod of length 1 has its ends held at $0$ and $100$ degrees. After a very long time, what is the temperature at $x=0.3$?`,
      answer: 30,
      unit: "degrees",
      hints: ["Steady means $u_t=0$, so $u_{xx}=0$.", "A graph with no bending is a straight line through $(0,0)$ and $(1,100)$."],
      solution: md`In the steady state $u_{xx}=0$, so $u$ is linear: $u(x)=100x$. At $x=0.3$, $u=30$ degrees.`,
    },
    {
      id: "fourier-heat-sign",
      kind: "choice",
      level: 1,
      prompt: md`At some spot, $\dfrac{\partial^2 u}{\partial x^2}>0$ (with $k>0$). What happens to the temperature there?`,
      options: [
        "It rises, since the spot is cooler than its neighbours on average.",
        "It falls, since the spot is hotter than its neighbours on average.",
        "It stays fixed.",
        "It oscillates forever.",
      ],
      correct: 0,
      hints: ["Use $u_t=k\\,u_{xx}$.", "Positive $u_{xx}$ means the graph bends like a bowl."],
      solution: md`$u_t=k\,u_{xx}>0$, so the temperature rises. A bowl-shaped graph means the spot is below the average of its neighbours, so heat flows in.`,
    },
    {
      id: "fourier-heat-decay",
      kind: "numeric",
      level: 2,
      prompt: md`On the rod $0\le x\le\pi$ with ends held at 0 and $k=1$, the wave $\sin 3x$ is multiplied by $e^{-9t}$. Find $e^{-9t}$ at $t=0.1$, rounded to 3 decimals.`,
      answer: 0.407,
      tolerance: 0.001,
      hints: ["The exponent is $-n^2t$ with $n=3$.", "Compute $e^{-0.9}$."],
      solution: md`$e^{-9\cdot0.1}=e^{-0.9}\approx0.4066$, so about $0.407$.`,
    },
    {
      id: "fourier-heat-point",
      kind: "numeric",
      level: 2,
      prompt: md`A rod on $0\le x\le\pi$ has ends held at 0, $k=1$, and starts with $u(x,0)=\sin x+3\sin 2x$. Find $u(\pi/2,\,0.5)$ to 3 decimals.`,
      answer: 0.607,
      tolerance: 0.001,
      hints: ["$u(x,t)=e^{-t}\\sin x+3e^{-4t}\\sin 2x$.", "At $x=\\pi/2$, $\\sin 2x=0$."],
      solution: md`At $x=\tfrac\pi2$: $\sin x=1$ and $\sin2x=\sin\pi=0$, so $u=e^{-t}$. At $t=0.5$, $u=e^{-0.5}\approx0.6065\approx0.607$.`,
    },
    {
      id: "fourier-heat-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`On the rod $0\le x\le\pi$ with ends held at 0 and $k=1$, the starting temperature is $\sin 2x$. Write $u(x,t)$.`,
      answer: "sin(2*x)*exp(-4*t)",
      variables: ["x", "t"],
      hints: ["A single wave $\\sin(nx)$ fades by the factor $e^{-n^2t}$.", "Here $n=2$."],
      solution: md`With $n=2$ the factor is $e^{-n^2 t}=e^{-4t}$, so $u(x,t)=\sin(2x)\,e^{-4t}$. Check: $u_t=-4u$ and $u_{xx}=-4u$.`,
    },
    {
      id: "fourier-heat-time",
      kind: "numeric",
      level: 3,
      prompt: md`On the rod $0\le x\le\pi$ with zero ends, a heat equation with $k=0.5$ is solved with the first wave $\sin x$, which fades as $e^{-0.5t}$. At what time has this wave fallen to $\tfrac1e$ of its starting size?`,
      answer: 2,
      hints: ["You need $e^{-0.5t}=e^{-1}$."],
      solution: md`For general $k$ on $[0,\pi]$ the wave $\sin(nx)$ fades as $e^{-kn^2t}$. With $n=1$ and $k=0.5$ this is $e^{-0.5t}$. Setting $e^{-0.5t}=e^{-1}$ gives $t=2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Heat equation (1D)", tex: "\\frac{\\partial u}{\\partial t}=k\\,\\frac{\\partial^2u}{\\partial x^2}" },
      { name: "Fading wave on [0, L], zero ends", tex: "u_n(x,t)=\\sin\\frac{n\\pi x}{L}\\,e^{-kn^2\\pi^2t/L^2}" },
      { name: "Sine coefficients", tex: "b_n=\\frac2L\\int_0^L f(x)\\sin\\frac{n\\pi x}{L}\\,dx" },
      { name: "Steady state, ends A and B", tex: "u(x)=A+\\frac{B-A}{L}\\,x" },
    ],
    keyIdeas: [
      "A spot warms when it is cooler than its neighbours and cools when it is hotter: $u_t=k\\,u_{xx}$.",
      "Split the starting temperature into simple waves; each wave fades on its own, at a rate that grows like $n^2$.",
      "Because the equation is linear, the solution is the sum of the fading waves.",
      "Sharp, jagged features fade first; the smooth, wide wave lasts longest.",
    ],
    pitfalls: [
      "Heat does not just travel in a straight line; the temperature everywhere changes at once.",
      "The fading rate is $n^2$, not $n$: doubling the wave number quadruples the rate.",
      "A series solution needs the right boundary conditions; sine waves fit zero-temperature ends, cosine waves fit insulated ends.",
    ],
  },
  glossary: [
    { term: "heat equation", plain: "The equation saying that a spot's temperature changes in proportion to how much the temperature graph bends there.", definition: "The partial differential equation u_t = k u_xx (in one space dimension), where k > 0 is the thermal diffusivity.", origin: "Derived by Fourier, who presented the work to the Paris Academy in 1807 and published it in his book of 1822." },
    { term: "partial differential equation", plain: "An equation that links the rates of change of an unknown quantity in more than one variable.", definition: "An equation involving an unknown function of several variables and its partial derivatives.", etymology: "Latin partialis, from pars, 'part'; 'differential' from Latin differentia, 'difference'." },
    { term: "steady state", plain: "The settled condition in which the temperature at every spot no longer changes.", definition: "A solution of the heat equation with u_t = 0 for all time, so that it depends only on position." },
    { term: "thermal diffusivity", plain: "A number that says how quickly heat spreads through a material.", definition: "The constant k = kappa / (rho c) in the heat equation, with units of length squared per time.", etymology: "Greek therme, 'heat'; Latin diffundere, 'to pour out, spread'." },
  ],
});
