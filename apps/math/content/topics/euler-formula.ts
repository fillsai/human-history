import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "euler-formula",
  title: "Euler's Formula",
  strand: "analysis",
  era: "calculus",
  year: 1748,
  yearNote: "Introductio in analysin infinitorum, 1748; Cotes had a related logarithmic identity in 1714.",
  origin: "Leonhard Euler",
  prerequisites: ["taylor-series","e-and-natural-log","complex-numbers"],
  difficulty: 4,
  summary: "e^{ix} = cos x + i sin x.",
  minutes: 30,
  objectives: [
    "Explain what $e^{ix}$ means as a point on the unit circle.",
    "Compute values such as $e^{i\\pi}$ and $e^{i\\pi/3}$ with Euler's formula.",
    "Use the formula to derive angle rules such as the double-angle identities.",
  ],
  lesson: md`
> **In simple words.** Euler's formula joins the growth number $e$ with the circle. It says that $e^{ix}$ is the point on a circle of radius 1 at angle $x$. So growth, rotation and waves turn out to be one idea.

## Two things we already know

First, the number $e \approx 2.71828$ is the base of natural growth. The expression $e^x$ describes steady growth, and it is the number that $e$ becomes when raised to the power $x$.

Second, a complex number is a number of the form $a + bi$. Here $i$ is a number with $i^2 = -1$. We draw $a + bi$ as the point $(a, b)$ in a plane.

A third thing: the circle of radius 1 centred at the origin is called the **unit circle**. A point at angle $x$ on it has coordinates $(\cos x,\ \sin x)$, where $\cos x$ is how far right the point is and $\sin x$ is how far up.

Angles here are measured in **radians** (a unit where a full turn is $2\pi$ and a half turn is $\pi$). So $\pi/2$ is a quarter turn.

## The formula

Euler's formula says that for every real number $x$,

$$e^{ix} = \cos x + i \sin x.$$

The left side is a growth-style expression with an imaginary power. The right side is the point on the unit circle at angle $x$. As $x$ grows, the point moves round the circle at a steady speed, like a clock hand.

## Worked examples

Take $x = 0$. Then $\cos 0 = 1$ and $\sin 0 = 0$, so $e^{0} = 1$. That agrees with what we expect.

Take $x = \pi/2$, a quarter turn. Then $\cos(\pi/2) = 0$ and $\sin(\pi/2) = 1$, so $e^{i\pi/2} = i$. The point is at the top of the circle.

Take $x = \pi$, a half turn. Then $\cos \pi = -1$ and $\sin \pi = 0$, so

$$e^{i\pi} = -1, \qquad\text{or}\qquad e^{i\pi} + 1 = 0.$$

This last form is called Euler's identity. It links five of the most important numbers: $e$, $i$, $\pi$, 1 and 0.

Take $x = \pi/4$. Then $\cos x = \sin x = \tfrac{\sqrt 2}{2}$, so $e^{i\pi/4} = \tfrac{\sqrt 2}{2}(1 + i)$.

> **Try it.** Find $e^{2\pi i}$. A full turn brings you back to the point $(1, 0)$, so the answer is 1.

## Why multiplying turns

Powers of $e$ obey the usual rule $e^{a}e^{b} = e^{a+b}$. Apply it to angles:

$$e^{ia} \cdot e^{ib} = e^{i(a+b)}.$$

Multiplying two points on the circle adds their angles. This is why multiplying by $e^{ix}$ rotates the plane by the angle $x$. Multiplying by $i = e^{i\pi/2}$ is a quarter turn.

The rule also gives a tool for powers. Since $(e^{ix})^n = e^{inx}$, we get

$$(\cos x + i\sin x)^n = \cos nx + i \sin nx.$$

This is known as de Moivre's formula. For $n = 2$, expand the left side: $\cos^2 x - \sin^2 x + 2i\sin x\cos x$. Compare with $\cos 2x + i\sin 2x$. The real parts give $\cos 2x = \cos^2 x - \sin^2 x$, and the imaginary parts give $\sin 2x = 2\sin x \cos x$.

## A little history

Euler published the formula in his 1748 book *Introductio in analysin infinitorum* ("Introduction to the analysis of the infinite"). Roger Cotes, an English mathematician, found a related statement about logarithms (the reverse of taking powers) in 1714. He died young, and his work appeared in 1722.

Historians note that the modern notation $e^{ix}$ and the clean statement are Euler's. The history before him is still debated, so credit is shared in a loose way.

:::detailed
### A derivation from power series

Recall the Taylor series (infinite sums of powers) for all real $x$:
$$e^{x} = \sum_{n\ge 0}\frac{x^n}{n!},\quad \cos x = \sum_{k\ge 0}\frac{(-1)^k x^{2k}}{(2k)!},\quad \sin x = \sum_{k\ge 0}\frac{(-1)^k x^{2k+1}}{(2k+1)!}.$$
Use the same series as the definition of $e^{z}$ for complex $z$. The powers of $i$ repeat with period 4: $i^0 = 1,\ i^1 = i,\ i^2 = -1,\ i^3 = -i,\ i^4 = 1$. Put $z = ix$ and split the series into even and odd terms:
$$e^{ix} = \sum_{n\ge0}\frac{(ix)^n}{n!} = \sum_{k}\frac{(-1)^k x^{2k}}{(2k)!} + i\sum_{k}\frac{(-1)^k x^{2k+1}}{(2k+1)!} = \cos x + i \sin x.$$
Rearranging the terms is allowed because these series converge absolutely for every $x$. Euler's own argument in the *Introductio* is in this spirit, though he worked with infinitely large and infinitely small numbers rather than modern limits.

### A derivation from differential equations

Let $f(x) = (\cos x + i\sin x)\,e^{-ix}$. Then
$$f'(x) = (-\sin x + i\cos x)e^{-ix} - i(\cos x + i\sin x)e^{-ix} = 0,$$
so $f$ is constant. Since $f(0) = 1$, we get $\cos x + i \sin x = e^{ix}$. This proof assumes the rule $\tfrac{d}{dx}e^{ix} = ie^{ix}$.

### Sine and cosine in terms of the exponential

Replacing $x$ by $-x$ gives $e^{-ix} = \cos x - i\sin x$. Adding and subtracting:
$$\cos x = \frac{e^{ix} + e^{-ix}}{2}, \qquad \sin x = \frac{e^{ix} - e^{-ix}}{2i}.$$

### What is not proved here

We did not prove that the complex exponential satisfies $e^{a+b} = e^a e^b$ for complex $a, b$; this follows from multiplying the series and rearranging, which again uses absolute convergence. We also did not discuss the complex logarithm, which is many-valued: $e^{ix} = e^{i(x + 2\pi k)}$ for every integer $k$.

### Cotes

Cotes's 1714 statement was written in terms of logarithms of expressions with a square root of a negative number, and in the geometry of the circle. It is usually read as saying that $ix$ is a logarithm of $\cos x + i \sin x$, up to multiples of $2\pi i$ and a factor depending on convention. Reading it that way uses modern language, so the precise wording of his claim is a matter for historians.
:::

## Quick check

1. What is $e^{i\pi}$? ||| By Euler's formula, $e^{i\pi} = \cos \pi + i \sin \pi = -1 + 0i = -1$.
2. Which point on the unit circle is $e^{i\pi/2}$? ||| It is $\cos(\pi/2) + i\sin(\pi/2) = 0 + i = i$, the point at the top of the circle.
3. What happens to the angle when you multiply $e^{ia}$ by $e^{ib}$? ||| The angles add. The product is $e^{i(a+b)}$, so multiplying turns the point by $b$.
`,
  problems: [
    {
      id: "euler-formula-real-part-pi3",
      kind: "numeric",
      level: 1,
      prompt: md`Find the real part of $e^{i\pi/3}$.`,
      answer: 0.5,
      hints: ["The real part of $e^{ix}$ is $\\cos x$."],
      solution: md`$e^{i\pi/3} = \cos(\pi/3) + i\sin(\pi/3) = \tfrac12 + i\tfrac{\sqrt3}{2}$. The real part is $0.5$.`,
    },
    {
      id: "euler-formula-real-part-3pi4",
      kind: "numeric",
      level: 2,
      prompt: md`Find the real part of $e^{3\pi i/4}$. Round to 2 decimal places.`,
      answer: -0.71,
      tolerance: 0.01,
      hints: ["The angle $3\\pi/4$ is 135 degrees.", "Use $\\cos(3\\pi/4) = -\\cos(\\pi/4)$."],
      solution: md`$\cos(3\pi/4) = -\tfrac{\sqrt2}{2} \approx -0.7071$, which rounds to $-0.71$.`,
    },
    {
      id: "euler-formula-full-turn",
      kind: "choice",
      level: 1,
      prompt: md`What is $e^{2\pi i}$?`,
      options: ["$-1$", "$0$", "$1$", "$i$"],
      correct: 2,
      hints: ["$2\\pi$ is one full turn around the circle."],
      solution: md`$e^{2\pi i} = \cos 2\pi + i\sin 2\pi = 1 + 0i = 1$. A full turn returns to the starting point $(1,0)$.`,
    },
    {
      id: "euler-formula-double-angle",
      kind: "symbolic",
      level: 2,
      prompt: md`Expand $(\cos x + i\sin x)^2$ and write its real part using only $\cos x$ and $\sin x$.`,
      answer: "cos(x)^2-sin(x)^2",
      variables: ["x"],
      hints: ["Use $(a + b)^2 = a^2 + 2ab + b^2$.", "Remember $i^2 = -1$."],
      solution: md`$(\cos x + i\sin x)^2 = \cos^2 x + 2i\sin x\cos x + i^2\sin^2 x = (\cos^2 x - \sin^2 x) + 2i \sin x\cos x$. The real part is $\cos^2 x - \sin^2 x$, which equals $\cos 2x$.`,
    },
    {
      id: "euler-formula-minus-i",
      kind: "numeric",
      level: 2,
      prompt: md`Find the angle $x$ with $0 \le x < 2\pi$ such that $e^{ix} = -i$. Round to 2 decimal places.`,
      answer: 4.71,
      tolerance: 0.01,
      hints: ["The point $-i$ is at the bottom of the unit circle.", "It is three quarters of the way round."],
      solution: md`We need $\cos x = 0$ and $\sin x = -1$. That is $x = 3\pi/2 \approx 4.712$, which rounds to $4.71$.`,
    },
    {
      id: "euler-formula-de-moivre",
      kind: "numeric",
      level: 3,
      prompt: md`Find the real part of $\left(e^{i\pi/12}\right)^{8}$.`,
      answer: -0.5,
      hints: ["Combine the powers: $(e^{ix})^8 = e^{8ix}$.", "Compute the angle $8 \\cdot \\pi/12$."],
      solution: md`$\left(e^{i\pi/12}\right)^8 = e^{i\,8\pi/12} = e^{2\pi i/3}$. Its real part is $\cos(2\pi/3) = -\tfrac12$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Euler's formula", tex: "e^{ix} = \\cos x + i\\sin x" },
      { name: "Euler's identity", tex: "e^{i\\pi} + 1 = 0" },
      { name: "De Moivre's formula", tex: "(\\cos x + i\\sin x)^n = \\cos nx + i\\sin nx" },
      { name: "Cosine and sine from e", tex: "\\cos x = \\frac{e^{ix}+e^{-ix}}{2},\\ \\sin x = \\frac{e^{ix}-e^{-ix}}{2i}" },
    ],
    keyIdeas: [
      "e^{ix} is the point on the unit circle at angle x (in radians).",
      "Multiplying by e^{ix} rotates the plane by x, so angles add when you multiply.",
      "Growth and waves are two views of the same function.",
    ],
    pitfalls: [
      "Angles must be in radians, not degrees.",
      "e^{ix} is periodic: adding 2π to x gives the same point.",
      "For real x the point $e^{ix}$ always has distance 1 from the origin; it does not grow.",
    ],
  },
  glossary: [
    { term: "unit circle", plain: "The circle of radius 1 centred at the origin.", definition: "The set of points at distance 1 from the origin; the point at angle $x$ is $(\\cos x, \\sin x)$.", etymology: "Latin circulus, 'small ring'." },
    { term: "radian", plain: "A way to measure angles in which a full turn is 2π.", definition: "The angle at the centre of a circle that cuts off an arc equal in length to the radius; $2\\pi$ radians make a full turn.", etymology: "From 'radius', Latin for 'ray' or 'spoke'.", origin: "The name was first printed in 1873 and is credited to James Thomson." },
    { term: "Euler's identity", plain: "The statement that e to the power iπ plus 1 equals 0.", definition: "The special case $e^{i\\pi} + 1 = 0$ of Euler's formula.", origin: "A consequence of Euler's formula of 1748; the name is a modern label." },
    { term: "de Moivre's formula", plain: "Raising cos x plus i sin x to the power n multiplies the angle by n.", definition: "$(\\cos x + i\\sin x)^n = \\cos nx + i\\sin nx$ for whole numbers n.", origin: "Named after Abraham de Moivre, who used equivalent results in the early 1700s." },
  ],
});
