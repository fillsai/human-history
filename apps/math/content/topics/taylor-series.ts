import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "taylor-series",
  title: "Taylor Series",
  strand: "analysis",
  era: "calculus",
  year: 1715,
  yearNote: "Taylor, Methodus incrementorum, 1715; Gregory and Newton knew special cases earlier, and Madhava earlier still.",
  origin: "Brook Taylor",
  prerequisites: ["differentiation-rules", "binomial-series"],
  difficulty: 4,
  summary: "Functions as infinite polynomials.",
  minutes: 35,
  objectives: [
    "Explain how a Taylor series builds a function from its slopes at a single point.",
    "Compute Taylor polynomials of $e^x$, $\\sin x$ and $\\ln x$ and use them to approximate values.",
    "Use the series with care, knowing that it may match the function only near the starting point.",
  ],
  lesson: md`
> **In simple words.** A Taylor series writes a smooth curve as an endless sum of simple pieces: a constant, a straight part, a squared part, and so on. Each piece is fixed by how the curve behaves at one point. Adding more pieces gives a better match near that point.

## Describing a hill

Suppose you stand on a hill and want to describe the ground around you. First say how high you are. That is one number. Next say how steep the ground is. Then say how the steepness itself is changing, so whether the hill curves up or down. More detail gives a better picture of the nearby ground.

A Taylor series does exactly this for a curve $y = f(x)$. It uses the height $f(a)$, the slope (the first **derivative** (the rate of change)), the way the slope changes, and so on. All of them are measured at one spot $x = a$.

## Building a polynomial that fits

A **polynomial** is a sum of powers of $x$ with number multipliers, like $1 + 2x + 5x^2$. We want a polynomial that matches $f$ at $x=a$ in height, slope, bend and beyond. To keep things simple, take $a = 0$.

Write the polynomial as $c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots$. At $x=0$ its value is $c_0$, so $c_0 = f(0)$. Its slope at 0 is $c_1$, so $c_1 = f'(0)$. Its second derivative at 0 is $2c_2$, so $c_2 = \tfrac{f''(0)}{2}$. The next is $3\cdot 2\, c_3 = f'''(0)$, so $c_3 = \tfrac{f'''(0)}{6}$.

The pattern is $c_k = \tfrac{f^{(k)}(0)}{k!}$, where $f^{(k)}$ is the $k$-th derivative and $k! = 1\cdot2\cdots k$. For any centre $a$, the **Taylor series** is

$$f(x) = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \frac{f'''(a)}{3!}(x-a)^3 + \cdots$$

## Example 1: the exponential

Let $f(x) = e^x$. Every derivative of $e^x$ is $e^x$ again, and $e^0 = 1$. So every $c_k = \tfrac1{k!}$:

$$e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \frac{x^4}{24} + \cdots$$

Put $x = 1$. The first five terms give $1 + 1 + 0.5 + 0.16667 + 0.04167 = 2.70833$. The true value is $e = 2.71828\ldots$ Adding more terms closes the gap quickly.

## Example 2: the sine

Let $f(x) = \sin x$, with $x$ in radians. The derivatives go round in a cycle: $\sin x$, $\cos x$, $-\sin x$, $-\cos x$, then $\sin x$ again. At 0 their values are $0, 1, 0, -1, 0, 1, \ldots$ Only odd powers survive:

$$\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$$

Try $x = 0.5$. The first two terms give $0.5 - \tfrac{0.125}{6} = 0.5 - 0.020833 = 0.479167$. Adding the next term gives $0.479427$. The true value is $0.479426$. Only adding and multiplying were needed.

That was the great use of these series. Before computers, tables of sines and exponentials were built this way.

> **Try it.** Estimate $\cos 0.2$ with $1 - \tfrac{x^2}{2}$. You get $1 - 0.02 = 0.98$. A calculator gives $0.98007$.

## Example 3: a curve not at zero

Take $f(x) = \ln x$ near $a = 1$. We have $f(1) = 0$, $f'(x) = \tfrac1x$ so $f'(1) = 1$, $f''(x) = -\tfrac1{x^2}$ so $f''(1)=-1$, and $f'''(1) = 2$. So

$$\ln x = (x-1) - \frac{(x-1)^2}{2} + \frac{(x-1)^3}{3} - \cdots$$

At $x = 1.2$, the first three terms give $0.2 - 0.02 + 0.002667 = 0.182667$. The true value is $0.182322$.

## It works near the centre, not always far away

Do not think that the sum always matches the curve everywhere. The series for $\ln x$ above only settles down to $\ln x$ when $x$ lies between 0 and 2. At $x = 3$ it gives $2 - 2 + \tfrac83 - \cdots$, which does not settle.

The sine and exponential series are lucky: they work for every $x$. Still, far from 0 you need many terms.

## Who found it?

Brook Taylor published the general result in 1715 in his book *Methodus incrementorum directa et inversa*. Special cases were found earlier. James Gregory knew several series around 1670. Newton had series methods, and the Indian astronomer Madhava (about 1340 to 1425) and his Kerala school found series for sine, cosine (its partner curve) and arctangent long before. The version with centre 0 is often called a Maclaurin series, after Colin Maclaurin, who presented it in 1742.

:::detailed
### Precise statements

**Taylor polynomial and remainder (Lagrange form).** If $f$ has $n+1$ continuous derivatives on an interval containing $a$ and $x$, then
$$f(x) = \sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k + R_n(x),\qquad R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$
for some $c$ between $a$ and $x$. The remainder form is due to Lagrange, later than Taylor.

**Example of the error bound.** For $\sin x$ every derivative has size at most 1, so $|R_n(x)|\le \tfrac{|x|^{n+1}}{(n+1)!}$. For $x=0.5$ and the polynomial through $x^3$ (take $n=4$, since the $x^4$ term is 0), the error is below $\tfrac{0.5^5}{120}\approx 0.00026$. This is consistent with the observed error $0.479427 - 0.479167 = 0.00026$.

**Convergence is not automatic.** A Taylor series converges to $f$ at $x$ exactly when $R_n(x)\to 0$. The series of $e^x$, $\sin x$ and $\cos x$ converge to the function for all real $x$. The series of $\ln x$ about 1 and of $\tfrac1{1-x}$ about 0 both have radius of convergence 1.

**A smooth function equal to its series nowhere.** Let $f(x) = e^{-1/x^2}$ for $x\neq 0$ and $f(0)=0$. This function has derivatives of all orders at 0, and all of them equal 0. So its Taylor series at 0 is the zero series, yet $f(x)\neq 0$ for $x\neq0$. The series converges, but not to $f$. A function that does equal its series near each point is called analytic.

**Connection to the binomial series.** The binomial series is the Taylor series of $(1+x)^r$ at 0, since $\tfrac{f^{(k)}(0)}{k!} = \binom rk$. Newton found it before the general theory existed.

**History caveats.** Taylor's 1715 derivation used finite differences and a limiting step, not the derivative notation used above. Gregory's discoveries are known mainly through letters to John Collins. The attribution of the Kerala school's results to Madhava is traditional; many of them are recorded in later texts by his followers, so historians sometimes say "Madhava and his school."
:::

## Quick check

1. What is the coefficient (the multiplier) of $x^3$ in the Taylor series of $e^x$ at 0? ||| $\tfrac{1}{3!} = \tfrac16$.
2. Which powers of $x$ appear in the series for $\sin x$? ||| Only odd powers: $x, x^3, x^5, \ldots$
3. Can you trust the $\ln x$ series about 1 at $x = 3$? ||| No. It only settles to $\ln x$ for $x$ between 0 and 2.
`,
  problems: [
    {
      id: "taylor-series-exp-coeff",
      kind: "numeric",
      level: 1,
      prompt: md`Find the coefficient of $x^3$ in the Taylor series of $e^x$ about 0. Round to 3 decimals.`,
      answer: 0.167,
      tolerance: 0.001,
      hints: ["The $k$-th coefficient is $\\dfrac{f^{(k)}(0)}{k!}$.", "Every derivative of $e^x$ at 0 is 1."],
      solution: md`$c_3 = \dfrac{e^0}{3!} = \dfrac16 \approx 0.167$.`,
    },
    {
      id: "taylor-series-sin-approx",
      kind: "numeric",
      level: 2,
      prompt: md`Use $\sin x \approx x - \dfrac{x^3}{6}$ at $x = 0.5$. Round to 4 decimals.`,
      answer: 0.4792,
      tolerance: 0.0001,
      hints: ["$0.5^3 = 0.125$."],
      solution: md`$0.5 - \dfrac{0.125}{6} = 0.5 - 0.020833 = 0.479167 \approx 0.4792$. (The true value is $0.479426$.)`,
    },
    {
      id: "taylor-series-cos-start",
      kind: "choice",
      level: 2,
      prompt: md`Which expression gives the first three terms of the Taylor series of $\cos x$ about 0?`,
      options: ["$x - \\dfrac{x^3}{6} + \\dfrac{x^5}{120}$", "$1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24}$", "$1 + x + \\dfrac{x^2}{2}$", "$1 - \\dfrac{x^2}{6} + \\dfrac{x^4}{120}$"],
      correct: 1,
      hints: ["$\\cos 0 = 1$ and the slope $-\\sin 0$ is 0.", "Only even powers appear."],
      solution: md`The derivatives of $\cos x$ at 0 are $1, 0, -1, 0, 1,\ldots$, so the terms are $1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!}$. The first option is $\sin x$ and the third is $e^x$.`,
    },
    {
      id: "taylor-series-ln-poly",
      kind: "symbolic",
      level: 3,
      prompt: md`Write the Taylor polynomial of degree 3 for $\ln x$ about $a=1$, as an expression in $x$.`,
      answer: "(x-1)-(x-1)^2/2+(x-1)^3/3",
      variables: ["x"],
      hints: ["$f(1)=0$, $f'(1)=1$, $f''(1)=-1$, $f'''(1)=2$.", "Divide by $k!$: $1$, $-\\tfrac12$, $\\tfrac26$."],
      solution: md`The coefficients are $\dfrac{0}{0!}, \dfrac{1}{1!}, \dfrac{-1}{2!}, \dfrac{2}{3!}$. So the polynomial is $(x-1) - \dfrac{(x-1)^2}{2} + \dfrac{(x-1)^3}{3}$.`,
    },
    {
      id: "taylor-series-quartic-centre",
      kind: "numeric",
      level: 3,
      prompt: md`For $f(x)=x^4$ expanded about $a=1$, find the coefficient of $(x-1)^2$.`,
      answer: 6,
      hints: ["The coefficient is $\\dfrac{f''(1)}{2!}$.", "$f''(x)=12x^2$."],
      solution: md`$f''(x) = 12x^2$, so $f''(1)=12$ and the coefficient is $\dfrac{12}{2} = 6$. (Indeed $x^4 = 1 + 4(x-1) + 6(x-1)^2 + 4(x-1)^3 + (x-1)^4$.)`,
    },
    {
      id: "taylor-series-limits",
      kind: "choice",
      level: 3,
      prompt: md`The Taylor series of $\ln x$ about 1 settles to $\ln x$ only for $0<x<2$ (apart from the endpoint 2). What does this say about $x=3$?`,
      options: ["The series gives $\\ln 3$ if you add enough terms.", "The series cannot be used to find $\\ln 3$ directly.", "The series gives $\\ln 3$ only after rounding.", "$\\ln 3$ does not exist."],
      correct: 1,
      hints: ["Look at the terms: $(x-1)^k/k$ with $x-1=2$."],
      solution: md`At $x=3$ the terms are $2^k/k$ with alternating signs, which grow without bound. So the sum does not settle. $\ln 3$ exists ($\approx1.0986$), but this series cannot be used for it. Another centre or another series is needed.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Taylor series about a", tex: "f(x)=\\sum_{k=0}^{\\infty}\\frac{f^{(k)}(a)}{k!}(x-a)^k" },
      { name: "Exponential", tex: "e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots" },
      { name: "Sine", tex: "\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots" },
      { name: "Cosine", tex: "\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots" },
      { name: "Lagrange remainder", tex: "R_n(x)=\\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}" },
    ],
    keyIdeas: [
      "The k-th coefficient is the k-th derivative at the centre divided by k!.",
      "More terms means a better match near the centre.",
      "Series for e^x, sin x and cos x work for every x; others work only on an interval.",
    ],
    pitfalls: [
      "Forgetting to divide by k! in the coefficients.",
      "Using x in radians for sine and cosine series; degrees give wrong answers.",
      "Assuming the series equals the function everywhere; the remainder must go to 0.",
    ],
  },
  glossary: [
    { term: "Taylor series", plain: "An endless sum of powers that copies a smooth curve near one chosen point.", definition: "For $f$ infinitely differentiable at $a$, the series $\\sum f^{(k)}(a)(x-a)^k/k!$.", origin: "Named for Brook Taylor, who published the general method in 1715." },
    { term: "Maclaurin series", plain: "A Taylor series that is built around the point zero.", definition: "The Taylor series with centre $a=0$.", origin: "Named for Colin Maclaurin, who presented the case in his 1742 Treatise of Fluxions, though he credited Taylor." },
    { term: "Taylor polynomial", plain: "The first few terms of a Taylor series, used as a quick approximation.", definition: "The partial sum $\\sum_{k=0}^n f^{(k)}(a)(x-a)^k/k!$ of degree $n$." },
    { term: "Lagrange remainder", plain: "A formula that tells how far a Taylor polynomial can be from the true value.", definition: "The error $R_n(x)=f^{(n+1)}(c)(x-a)^{n+1}/(n+1)!$ for some $c$ between $a$ and $x$.", origin: "Named for Joseph-Louis Lagrange, who gave this form in the later 1700s." },
  ],
});
