import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fourier-series",
  title: "Fourier Series",
  strand: "analysis",
  era: "enlightenment",
  year: 1807,
  yearNote: "Fourier submitted his memoir in 1807; published in Theorie analytique de la chaleur, 1822.",
  origin: "Joseph Fourier",
  prerequisites: ["euler-formula", "fundamental-theorem-calculus"],
  difficulty: 4,
  summary: "Any periodic signal as a sum of waves.",
  minutes: 35,
  objectives: [
    "Explain how a repeating signal can be built by adding simple waves.",
    "Compute the Fourier coefficients of a square wave.",
    "Use partial sums to approximate a signal and describe where they overshoot.",
  ],
  lesson: md`
> **In simple words.** Fourier claimed that a repeating signal can be built by adding simple waves. Each wave is smooth and wiggles at its own speed and size. Add enough of them and you can copy even a sharp, jagged shape. This lets you take a complicated signal apart into simple notes.

## Waves as building blocks

A **periodic** signal is one that repeats the same pattern again and again. A sound from a steady violin note and the tide at a harbour are close examples.

The simplest repeating shape is a sine wave, $\sin(kx)$. The number $k$ says how fast it wiggles: $\sin x$ makes one full wiggle as $x$ goes from $0$ to $2\pi$, $\sin 2x$ makes two, $\sin 3x$ makes three. These faster copies are called **harmonics** of the first.

Scaling a wave up or down changes its loudness, and a cosine is a sine shifted sideways. Fourier's idea is that a repeating signal with period $2\pi$ can be written as

$$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \big( a_n \cos nx + b_n \sin nx \big).$$

The numbers $a_n$ and $b_n$ say how much of each harmonic is inside the signal.

## A jagged example: the square wave

Take the **square wave**: it equals $1$ for $x$ between $0$ and $\pi$, then $-1$ for $x$ between $-\pi$ and $0$, and repeats. It has sharp jumps. It looks nothing like a smooth wave.

Yet it can be built from sine waves alone:

$$f(x) = \frac{4}{\pi}\left( \sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \frac{\sin 7x}{7} + \cdots \right).$$

Only the odd harmonics appear, and each one is weaker by the factor $1/k$.

Test it at $x = \pi/2$, where the square wave equals $1$. Here $\sin(\pi/2) = 1$, $\sin(3\pi/2) = -1$, $\sin(5\pi/2) = 1$, and so on. The bracket becomes

$$1 - \frac13 + \frac15 - \frac17 + \cdots.$$

This famous sum equals $\pi/4$. Multiply by $4/\pi$ and you get exactly $1$. The formula passes the test.

## Adding waves one at a time

Add the first wave only: $\frac{4}{\pi}\sin x$ is a smooth hump, a rough guess. At $x = \pi/2$ it gives $4/\pi \approx 1.27$.

Add the second term: $\frac{4}{\pi}(\sin x + \frac13 \sin 3x)$. The hump gets flatter on top and steeper on the sides. At $x = \pi/2$ the bracket is $1 - 1/3 = 2/3$, so the value is $\approx 0.85$.

With three terms the bracket is $1 - \frac13 + \frac15 = \frac{13}{15}$, giving $\approx 1.10$. The values swing around the target $1$ and settle in as you add more waves.

> **Try it.** Using a graphing tool, plot $\frac{4}{\pi}\sin x$, then add $\frac{4}{3\pi}\sin 3x$, then $\frac{4}{5\pi}\sin 5x$. Watch the curve get closer to a flat-topped square shape. Look near the jumps: you will see small bumps that do not go away.

## Finding the amounts

How do we know how much of each wave is inside a signal? The key fact is that different waves do not interfere. If you multiply two different waves, say $\sin 2x$ and $\sin 5x$, and average the product over one full period, the result is exactly zero. Multiplying a wave by itself gives a positive average.

So to measure how much of $\sin nx$ is in $f$, multiply $f$ by $\sin nx$ and average over a period. All other waves contribute zero, and only the matching one survives. The formulas are

$$a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx,\qquad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx.$$

For the square wave, a short calculation gives $b_n = \frac{4}{n\pi}$ when $n$ is odd, and $b_n = 0$ when $n$ is even. All $a_n$ are zero.

## The Gibbs bump

Near a jump, the partial sums always overshoot. Adding more waves squeezes the bump closer to the jump, but it does not shrink. For the square wave it stays at about 9 percent of the jump size. This is called the Gibbs phenomenon.

So the waves approach the square wave everywhere away from the jumps, yet the picture never looks perfectly clean at the corner. This is one reason why the question "does the series equal the function?" was delicate.

## A bit of history

Fourier studied how heat spreads along a metal bar. He found that a hot spot can be handled by splitting it into waves, each of which cools in a simple way. He submitted his memoir to the Paris Institute in 1807 and published the book *Theorie analytique de la chaleur* in 1822.

Some leading mathematicians of his day doubted that jagged shapes could come from smooth waves, and sorting this out reshaped analysis. Earlier mathematicians such as Euler and Daniel Bernoulli had already used sums of sine waves for vibrating strings, but they did not claim it for arbitrary shapes.

:::detailed
### Precise statements

For a function $f$ of period $2\pi$ that is integrable over one period, the Fourier coefficients are defined by the integrals above, and the Fourier series is the formal series built from them. In complex form, using Euler's formula,

$$f(x) \sim \sum_{n=-\infty}^{\infty} c_n e^{inx},\qquad c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x) e^{-inx}\,dx.$$

The symbol $\sim$ matters: the series is attached to $f$, but whether it converges, and to what, needs a theorem.

- **Dirichlet (1829):** if $f$ is piecewise smooth, the series converges at every point to $\frac{f(x^+) + f(x^-)}{2}$, which is $f(x)$ where $f$ is continuous. For the square wave at a jump that value is $0$.
- If $f$ is continuous and its coefficients are summable, the series converges uniformly.
- In the mean-square sense, if $\int |f|^2 < \infty$, the partial sums converge to $f$ and Parseval's identity holds: $\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|^2\,dx = \sum |c_n|^2$. For the square wave this gives $1 = \frac{8}{\pi^2}\sum_{n\ \mathrm{odd}} \frac{1}{n^2}$, and so $\sum_{n \text{ odd}} 1/n^2 = \pi^2/8$.
- Pointwise convergence can fail even for continuous $f$ (du Bois-Reymond, 1873). Kolmogorov (1923) gave an integrable function whose series diverges almost everywhere, and Carleson (1966) proved convergence almost everywhere for square-integrable $f$. We prove none of these here.

### Orthogonality

On $[-\pi,\pi]$, $\int \sin mx \sin nx\,dx = \pi$ if $m = n \geq 1$ and $0$ if $m \neq n$, with similar relations for cosines and for mixed pairs. This is what lets each coefficient be isolated. It is the same as saying the functions $\{1, \cos nx, \sin nx\}$ form an orthogonal family in the space of square-integrable functions. The partial sum is the least squares best approximation by waves up to frequency $N$, which links this topic to least squares.

### Computing the square wave coefficient

$$b_n = \frac{1}{\pi}\left(\int_0^{\pi} \sin nx\,dx - \int_{-\pi}^{0} \sin nx\,dx\right) = \frac{2}{\pi}\int_0^{\pi}\sin nx\,dx = \frac{2}{n\pi}(1 - \cos n\pi).$$

Since $\cos n\pi = (-1)^n$, this is $\frac{4}{n\pi}$ for odd $n$ and $0$ for even $n$.

### Gibbs phenomenon

The partial sums $S_N$ of the square wave reach a first maximum at a distance from the jump that shrinks in proportion to $1/N$, with value tending to $\frac{2}{\pi}\mathrm{Si}(\pi) \approx 1.179$, so an overshoot of about $0.179$ on a jump of size $2$, which is about $8.95\%$ of the jump. Henry Wilbraham observed this in 1848, and J. Willard Gibbs described it in 1898-99.

### Credit and what grew from it

Fourier's claim that every function has such a series was too strong as stated; Dirichlet gave the first careful conditions. The attempt to understand this led to a clearer idea of function, to the Riemann integral and Cantor's set theory, and later to the Fourier transform, distributions, and the fast Fourier transform.
:::

## Quick check

1. Which harmonics appear in the square wave series? ||| Only the odd ones: $\sin x, \sin 3x, \sin 5x, \dots$, with sizes $\frac{4}{k\pi}$.
2. How many full wiggles does $\sin 4x$ make as $x$ goes from $0$ to $2\pi$? ||| Four.
3. If you add more and more waves, does the Gibbs bump at a jump disappear? ||| No. It moves closer to the jump, but its height stays about 9 percent of the jump.
`,
  problems: [
    {
      id: "fourier-series-period",
      kind: "numeric",
      level: 1,
      prompt: md`What is the period of $\sin(4x)$? Give a decimal rounded to 2 places.`,
      answer: 1.57,
      tolerance: 0.01,
      hints: ["$\\sin(kx)$ repeats when $kx$ increases by $2\\pi$.", "The period is $2\\pi / 4$."],
      solution: md`The period is $2\pi/4 = \pi/2 \approx 1.57$.`,
    },
    {
      id: "fourier-series-b1",
      kind: "numeric",
      level: 2,
      prompt: md`The square wave (equal to $1$ on $(0,\pi)$ and $-1$ on $(-\pi,0)$) has Fourier series $\sum b_n \sin nx$. Find $b_1$, rounded to 2 decimals.`,
      answer: 1.27,
      tolerance: 0.01,
      hints: ["$b_n = \\frac{4}{n\\pi}$ for odd $n$.", "Put $n = 1$."],
      solution: md`$b_1 = 4/\pi \approx 1.2732$, which rounds to $1.27$.`,
    },
    {
      id: "fourier-series-even-harmonic",
      kind: "choice",
      level: 2,
      prompt: md`In the Fourier series of the square wave (equal to $1$ on $(0,\pi)$, $-1$ on $(-\pi,0)$), what is the coefficient $b_2$ of $\sin 2x$?`,
      options: ["$\\dfrac{2}{\\pi}$", "$\\dfrac{4}{\\pi}$", "$0$", "$\\dfrac{1}{2}$"],
      correct: 2,
      hints: ["Compute $1 - \\cos n\\pi$ for $n = 2$.", "$\\cos 2\\pi = 1$."],
      solution: md`$b_n = \dfrac{2}{n\pi}(1 - \cos n\pi)$. For $n = 2$, $\cos 2\pi = 1$, so $b_2 = 0$. Only odd harmonics appear.`,
    },
    {
      id: "fourier-series-three-terms",
      kind: "numeric",
      level: 2,
      prompt: md`Take the first three terms $\frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5}\right)$ of the square wave series. Evaluate at $x = \pi/2$ and round to 2 decimals.`,
      answer: 1.1,
      tolerance: 0.01,
      hints: ["At $x = \\pi/2$: $\\sin x = 1$, $\\sin 3x = -1$, $\\sin 5x = 1$.", "The bracket is $1 - \\frac13 + \\frac15$."],
      solution: md`The bracket is $1 - \frac13 + \frac15 = \frac{13}{15}$. Then $\frac{4}{\pi}\cdot\frac{13}{15} \approx 1.1035$, so $1.10$.`,
    },
    {
      id: "fourier-series-coefficient-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the coefficient $b_n$ of the square wave series for odd $n$ as a formula in $n$.`,
      answer: "4/(n*pi)",
      variables: ["n"],
      hints: ["$b_n = \\frac{2}{n\\pi}(1 - \\cos n\\pi)$.", "For odd $n$, $\\cos n\\pi = -1$."],
      solution: md`For odd $n$, $1 - \cos n\pi = 2$, so $b_n = \dfrac{2}{n\pi}\cdot 2 = \dfrac{4}{n\pi}$.`,
    },
    {
      id: "fourier-series-leibniz",
      kind: "numeric",
      level: 3,
      prompt: md`The square wave equals $1$ at $x=\pi/2$. Use its series to find the value of $1 - \frac13 + \frac15 - \frac17 + \cdots$. Round to 2 decimals.`,
      answer: 0.79,
      tolerance: 0.01,
      hints: ["At $x=\\pi/2$ the series is $\\frac{4}{\\pi}\\left(1 - \\frac13 + \\frac15 - \\cdots\\right)$.", "Set that equal to $1$ and solve for the bracket."],
      solution: md`$\dfrac{4}{\pi}S = 1$, so $S = \dfrac{\pi}{4} \approx 0.7854$, which rounds to $0.79$.`,
    },
    {
      id: "fourier-series-gibbs",
      kind: "choice",
      level: 3,
      prompt: md`You add more and more terms to the Fourier series of a square wave. What happens to the overshoot near a jump?`,
      options: [
        "It shrinks to zero.",
        "It grows without bound.",
        "It moves closer to the jump but stays about 9% of the jump size.",
        "It switches sides of the jump each time a term is added.",
      ],
      correct: 2,
      hints: ["This is called the Gibbs phenomenon."],
      solution: md`The overshoot does not vanish. Its location approaches the jump, but its height tends to about $8.95\%$ of the jump size.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Fourier series", tex: "f(x)=\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\big(a_n\\cos nx+b_n\\sin nx\\big)", note: "period 2π" },
      { name: "Coefficients", tex: "a_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx,\\quad b_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx" },
      { name: "Square wave", tex: "\\frac{4}{\\pi}\\left(\\sin x+\\frac{\\sin 3x}{3}+\\frac{\\sin 5x}{5}+\\cdots\\right)" },
      { name: "Complex form", tex: "f(x)\\sim\\sum_{n\\in\\mathbb Z}c_ne^{inx},\\quad c_n=\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}f(x)e^{-inx}\\,dx" },
    ],
    keyIdeas: [
      "A repeating signal is a sum of waves at whole-number multiples of a base speed.",
      "Different waves average to zero against each other, so each amount can be found separately.",
      "Smooth waves can add up to a jagged shape, but near a jump the partial sums overshoot (Gibbs).",
    ],
    pitfalls: [
      "A few terms give only an approximation; exact equality usually needs infinitely many terms.",
      "At a jump the series converges to the midpoint of the two sides, not to either value.",
    ],
  },
  glossary: [
    { term: "Fourier series", plain: "A way of writing a repeating signal as a sum of sine and cosine waves.", definition: "The series a_0/2 + Σ (a_n cos nx + b_n sin nx) built from the Fourier coefficients of a periodic function.", origin: "Named for Joseph Fourier, who submitted his work on heat to the Paris Institute in 1807." },
    { term: "Fourier coefficient", plain: "A number that says how much of one particular wave is inside a signal.", definition: "The number a_n or b_n (or c_n in complex form) found by averaging the signal against the wave of frequency n over one period." },
    { term: "harmonic frequency", plain: "A wave that wiggles a whole number of times faster than the base wave.", definition: "A sine or cosine wave sin(kx) or cos(kx) with k a positive whole number, relative to the base period.", etymology: "Greek harmonikos, 'skilled in music', from harmonia, 'joining, agreement'." },
    { term: "Gibbs phenomenon", plain: "The stubborn overshoot that appears next to a jump when you add up waves.", definition: "The partial sums of a Fourier series overshoot a jump discontinuity by about 9 percent of the jump, with the overshoot moving toward the jump but not shrinking.", origin: "Observed by Henry Wilbraham in 1848 and explained by J. Willard Gibbs in 1898-99." },
  ],
});
