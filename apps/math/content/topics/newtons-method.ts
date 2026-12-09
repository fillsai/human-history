import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "newtons-method",
  title: "Newton's Method",
  strand: "computation",
  era: "calculus",
  year: 1669,
  yearNote: "Newton, De analysi, 1669 (published 1711); Raphson's simpler version 1690.",
  origin: "Isaac Newton, Joseph Raphson",
  prerequisites: ["derivative-concept"],
  difficulty: 3,
  summary: "Root-finding by repeated tangent lines.",
  minutes: 25,
  objectives: [
    "Explain how one step of Newton's method follows a tangent line to the $x$-axis.",
    "Compute several steps of $x_{n+1} = x_n - f(x_n)/f'(x_n)$ for a given equation.",
    "Use the method to approximate square roots, and recognise when it can fail.",
  ],
  lesson: md`
> **In simple words.** Newton's method finds where a curve crosses zero by guessing and improving. At your guess, draw the straight line that just touches the curve. Follow it to where it hits zero, and use that spot as the next guess. Newton worked on it around 1669, and Raphson wrote a simpler version in 1690.

## Solving what has no formula

Some equations are easy. The solution of $2x - 6 = 0$ is $x = 3$. Others have no tidy answer. What number multiplied by itself gives 2? What number $x$ makes $x^3 - 2x - 5 = 0$ true? (This is the equation Newton himself used as an example.)

A value of $x$ that makes $f(x) = 0$ is called a **root** of $f$. If you cannot get a root from a formula, you can still get it as a decimal as accurately as you like. Newton's method is a way to do that.

## The idea: slide down the tangent line

Imagine the graph of $y = f(x)$. A root is a spot where the curve crosses the $x$-axis.

Make a first guess $x_0$. Go up to the curve at that $x$. A curve is hard to follow, but its tangent line there (the straight line that just touches it, with slope equal to the derivative) is easy. Follow that line down to the $x$-axis and mark where it lands. Call that point $x_1$. It is your improved guess.

Then repeat from $x_1$. Each trip uses a straight line in place of a curve, and straight lines are simple.

## The formula

At $x_0$ the curve has height $f(x_0)$ and slope $f'(x_0)$. The tangent line is a straight line with that slope. To drop from height $f(x_0)$ down to height 0, you need to move sideways by $\frac{f(x_0)}{f'(x_0)}$. Moving left (for an upward slope) gives

$$x_1 = x_0 - \frac{f(x_0)}{f'(x_0)}.$$

Do the same again and again:

$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.$$

## Worked example: the square root of 2

The number $\sqrt2$ is the positive root of $f(x) = x^2 - 2$. The slope is $f'(x) = 2x$. The formula becomes

$$x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{x_n}{2} + \frac{1}{x_n} = \frac12\left(x_n + \frac{2}{x_n}\right).$$

This is the old averaging rule for square roots. Start with $x_0 = 1$.

| Step | Guess | Correct digits |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1.5 | 1 |
| 2 | 1.416667 | 3 |
| 3 | 1.414216 | 6 |
| 4 | 1.414213562 | 9 |

The true value is $1.41421356237\ldots$ Look at how fast it improves. After a few steps the number of correct digits roughly doubles each time. That is why the method is so powerful.

> **Try it.** Find $\sqrt5$ as a root of $x^2 - 5$, starting from $x_0 = 2$. Work out $x_1$ and $x_2$. Then check $x_2 \times x_2$.

## When it goes wrong

Newton's method does not always work.

- If the slope at your guess is 0, the tangent line is flat and never reaches the axis. The formula would divide by zero.
- If your guess is far from the root, the tangent can throw you far away, or into a loop that never settles.
- If the curve has no root, nothing can be found. For $x^2 + 1$ the guesses wander forever.

A good starting guess, close to the root, usually fixes these problems. If you get nonsense, try another start.

## History

Newton described a method like this in a manuscript of 1669 (*De analysi*, published in 1711) for solving $x^3 - 2x - 5 = 0$. His version was worked out digit by digit on polynomials (sums of powers of x). It did not use the derivative (the slope formula) as we now write it.

In 1690, Joseph Raphson published a simpler, repeated version of the idea, which is closer to the formula above. For this reason the method is often called Newton-Raphson. The version with derivatives and tangent lines, as taught today, took shape later through the work of others, including Simpson in the 1740s.

:::detailed
### A closer look

**Derivation by linear approximation.** Near $x_n$, $f(x) \approx f(x_n) + f'(x_n)(x - x_n)$. Setting the right side to 0 and solving for $x$ gives $x = x_n - f(x_n)/f'(x_n)$.

**Why the digits roughly double.** Suppose $r$ is a root with $f'(r) \ne 0$, and write the error as $e_n = x_n - r$. Taylor's theorem gives
$$e_{n+1} \approx \frac{f''(r)}{2 f'(r)}\,e_n^2.$$
The new error is about a constant times the *square* of the old one. This is called **quadratic convergence**. If $e_n \approx 10^{-3}$, then $e_{n+1} \approx 10^{-6}$ times a constant. The statement is asymptotic: it holds once $x_n$ is close enough to $r$. A rigorous theorem (the Kantorovich theorem, 1940s) gives conditions under which the iteration converges from a given start.

**Check with $\sqrt2$.** Here $f''/(2f') = \frac{2}{2\cdot 2\sqrt2} = \frac1{2\sqrt2} \approx 0.354$. From $x_2 = 1.416667$ the error is about $2.45\times10^{-3}$. Predicted next error: $0.354 \times (2.45\times10^{-3})^2 \approx 2.1\times10^{-6}$, and indeed $x_3 - \sqrt2 \approx 2.1\times 10^{-6}$.

**Double roots.** If $f'(r) = 0$ (a repeated root), the convergence is only linear: the error shrinks by a constant factor each step, about one half for a double root.

**Behaviour can be chaotic.** For complex numbers, the set of starting points converging to each root of $z^3 - 1$ has a fractal boundary (Cayley posed the problem in 1879; the pictures came with computers). This is a precise sense in which a "poor start" can be unpredictable.

**History caveats.** Newton's 1669 method was an algebraic procedure for polynomial equations, and Raphson's 1690 version made it a repeated procedure. Modern textbook form with $f'$ appeared only gradually. Credit is often simplified.
:::

## Quick check

1. Apply one step of Newton's method to $f(x) = x^2 - 5$ from $x_0 = 2$. ||| $f(2) = -1$, $f'(2) = 4$. So $x_1 = 2 - (-1)/4 = 2.25$.
2. Why can Newton's method fail if $f'(x_n) = 0$? ||| The tangent line is flat and never meets the $x$-axis, and the formula would divide by zero.
3. Each guess for $\sqrt2$ roughly doubles the number of correct digits. Starting from 3 correct digits, about how many after one more step? ||| About 6.
`,
  problems: [
    {
      id: "newtons-method-sqrt2-step",
      kind: "numeric",
      level: 1,
      prompt: md`For $f(x) = x^2 - 2$ and $x_0 = 1$, compute $x_1$ using $x_1 = x_0 - f(x_0)/f'(x_0)$.`,
      answer: 1.5,
      hints: ["$f'(x) = 2x$.", "$f(1) = -1$ and $f'(1) = 2$."],
      solution: md`$x_1 = 1 - \frac{-1}{2} = 1.5$.`,
    },
    {
      id: "newtons-method-sqrt5-step",
      kind: "numeric",
      level: 1,
      prompt: md`For $f(x) = x^2 - 5$ and $x_0 = 2$, find $x_1$.`,
      answer: 2.25,
      hints: ["$f'(x) = 2x$, so $f'(2) = 4$."],
      solution: md`$f(2) = 4 - 5 = -1$. So $x_1 = 2 - \frac{-1}{4} = 2.25$.`,
    },
    {
      id: "newtons-method-sqrt10",
      kind: "numeric",
      level: 2,
      prompt: md`Use Newton's method on $f(x) = x^2 - 10$ starting at $x_0 = 3$. Find $x_1$, rounded to 4 decimal places.`,
      answer: 3.1667,
      tolerance: 0.0001,
      hints: ["The step simplifies to $\\tfrac12\\left(x + \\tfrac{10}{x}\\right)$."],
      solution: md`$x_1 = \tfrac12\left(3 + \tfrac{10}{3}\right) = \tfrac12(3 + 3.33333) = 3.16667$. The true $\sqrt{10} = 3.16228$.`,
    },
    {
      id: "newtons-method-cube-root",
      kind: "numeric",
      level: 3,
      prompt: md`Apply one step of Newton's method to $f(x) = x^3 - 2$ starting from $x_0 = 1$. Round $x_1$ to 3 decimal places.`,
      answer: 1.333,
      tolerance: 0.001,
      hints: ["$f'(x) = 3x^2$.", "$f(1) = -1$, $f'(1) = 3$."],
      solution: md`$x_1 = 1 - \frac{-1}{3} = 1.3333$. The true cube root of 2 is $1.2599$.`,
    },
    {
      id: "newtons-method-sqrt3-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`For $f(x) = x^2 - 3$, simplify the Newton step $x - f(x)/f'(x)$ to the averaging form, as an expression in $x$.`,
      answer: "(x+3/x)/2",
      variables: ["x"],
      hints: ["$f'(x) = 2x$.", "Write $x - \\frac{x^2-3}{2x}$ over a common denominator."],
      solution: md`$x - \frac{x^2 - 3}{2x} = \frac{2x^2 - x^2 + 3}{2x} = \frac{x^2 + 3}{2x} = \frac12\left(x + \frac3x\right)$.`,
    },
    {
      id: "newtons-method-fail",
      kind: "choice",
      level: 2,
      prompt: md`For $f(x) = x^2 - 4$, why can you not start Newton's method at $x_0 = 0$?`,
      options: [
        "The curve has no roots",
        "The slope $f'(0) = 0$, so the formula divides by zero",
        "Roots can only be found from positive guesses",
        "$f(0)$ is zero, so you are already at the root",
      ],
      correct: 1,
      hints: ["Compute $f'(0)$."],
      solution: md`$f'(x) = 2x$, so $f'(0) = 0$. The tangent line there is horizontal at height $-4$ and never hits the axis. The curve does have roots, $\pm2$, and $f(0) = -4 \ne 0$.`,
    },
    {
      id: "newtons-method-speed",
      kind: "choice",
      level: 3,
      prompt: md`Near a simple root, how does the error of Newton's method typically behave from one step to the next?`,
      options: [
        "It shrinks by a fixed amount each step",
        "It stays the same",
        "The new error is roughly a constant times the square of the old error",
        "It is cut exactly in half each step",
      ],
      correct: 2,
      hints: ["Look at how the correct digits grow in the table."],
      solution: md`This is quadratic convergence: $e_{n+1} \approx C e_n^2$. So the number of correct digits roughly doubles each step. Halving the error would be the behaviour at a repeated root.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Newton's step", tex: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}" },
      { name: "Square roots", tex: "x_{n+1} = \\tfrac12\\left(x_n + \\frac{N}{x_n}\\right)", note: "Newton's method for x² − N = 0." },
      { name: "Error behaviour", tex: "e_{n+1} \\approx \\frac{f''(r)}{2f'(r)}\\,e_n^2" },
    ],
    keyIdeas: [
      "Replace the curve with its tangent line, and find where that line crosses zero.",
      "Near a simple root the number of correct digits roughly doubles each step.",
      "Newton's step for $x^2 - N$ is the ancient averaging rule for square roots.",
    ],
    pitfalls: [
      "It does not always work: a flat slope or a poor start can fail or loop.",
      "Stopping early gives only an approximation, never an exact irrational root.",
    ],
  },
  glossary: [
    { term: "Newton-Raphson method", plain: "The repeated guess-and-improve method that follows tangent lines toward a root.", definition: "The iteration $x_{n+1} = x_n - f(x_n)/f'(x_n)$ for finding roots of $f$.", origin: "Named for Newton (1669, published 1711) and Joseph Raphson (1690); the modern form took shape later." },
    { term: "root of a formula", plain: "A number that makes a formula equal to zero when you put it in.", definition: "A value $r$ with $f(r) = 0$, where the graph of $f$ meets the $x$-axis.", etymology: "Old English rot, from Old Norse rot; the mathematical use mirrors a plant's root as a hidden source." },
    { term: "iteration", plain: "Repeating the same improving step over and over, feeding each answer back in.", definition: "A procedure that applies the same rule repeatedly, producing a sequence of approximations.", etymology: "Latin iterare, 'to repeat', from iterum, 'again'." },
    { term: "quadratic convergence", plain: "When each new error is about the square of the previous one, so correct digits roughly double.", definition: "A sequence converges quadratically if $|e_{n+1}| \\le C|e_n|^2$ for large $n$.", etymology: "Quadratic from Latin quadratus, 'squared'." },
  ],
});
