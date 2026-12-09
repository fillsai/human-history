import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "binomial-series",
  title: "The Binomial Series",
  strand: "analysis",
  era: "calculus",
  year: 1665,
  yearNote: "Newton, winter of 1664-65; first stated in letters of 1676.",
  origin: "Isaac Newton",
  prerequisites: ["pascals-triangle", "geometric-series"],
  difficulty: 3,
  summary: "Expanding (1 + x)^r for any real r.",
  minutes: 30,
  objectives: [
    "Explain how the binomial series extends the whole-number pattern of Pascal's triangle to any power r.",
    "Compute the first terms of $(1+x)^r$ for fractional and negative r.",
    "Use the series to approximate a square root and say when the sum can be trusted.",
  ],
  lesson: md`
> **In simple words.** For a whole-number power, $(1+x)^n$ expands into a short, finite sum. Newton found that the same pattern still works for fractions and negative powers. The sum then never ends, but its pieces shrink, so a few of them give a good answer when $x$ is small.

## The pattern you already know

Multiply $(1+x)$ by itself and you get $(1+x)^2 = 1 + 2x + x^2$. Do it three times and you get $1 + 3x + 3x^2 + x^3$. The numbers in front of the powers of $x$ come from Pascal's triangle: 1, 3, 3, 1 in the third row.

These numbers have a name. The number in front of $x^k$ is called a **coefficient** (a number that multiplies a power of $x$). For the power $n$, we write it $\binom nk$ and say "n choose k". It has a formula:

$$\binom nk = \frac{n(n-1)(n-2)\cdots(n-k+1)}{k!}.$$

Here $k! = 1\cdot 2\cdot 3\cdots k$. For example, $\binom 52 = \tfrac{5\cdot 4}{1\cdot 2} = 10$, the third number in the row 1, 5, 10, 10, 5, 1.

Look at the top of that fraction. It starts at $n$ and counts down, one step for each factor. When $n$ is a whole number, the count reaches 0 after $n$ steps. Then every later coefficient is 0, and the sum stops.

## Newton's step

Newton asked a bold question. What if the formula for $\binom nk$ still made sense when $n$ is not a whole number? Nothing in the fraction needs $n$ to be whole. You can put in $\tfrac12$ or $-1$ and just count down from there.

So for any number $r$, Newton wrote

$$(1+x)^r = 1 + rx + \frac{r(r-1)}{2!}x^2 + \frac{r(r-1)(r-2)}{3!}x^3 + \cdots$$

If $r$ is not a whole number, the count-down never hits 0. The terms never stop, so this is an **infinite series** (a sum with no last term). It is correct when $x$ is between $-1$ and $1$.

## A worked example: the square root

Take $r = \tfrac12$, because $(1+x)^{1/2}$ is the square root of $1+x$. The coefficients are:

- $k=1$: $\tfrac12$.
- $k=2$: $\tfrac{\frac12\cdot(-\frac12)}{2} = -\tfrac18$.
- $k=3$: $\tfrac{\frac12\cdot(-\frac12)\cdot(-\frac32)}{6} = \tfrac1{16}$.

So

$$\sqrt{1+x} = 1 + \tfrac12 x - \tfrac18 x^2 + \tfrac1{16}x^3 - \cdots$$

Now find $\sqrt{1.1}$ by putting $x = 0.1$. The terms are $1$, then $+0.05$, then $-0.00125$, then $+0.0000625$. Adding the first three gives $1.04875$. Adding the fourth gives $1.0488125$. The true value is $1.0488088\ldots$, so three terms already agree to about four decimal places.

Notice how fast the terms shrink. That is what makes the sum useful. Only a few pieces are needed when $x$ is small.

> **Try it.** Use $x = 0.2$ in $1 + \tfrac12 x - \tfrac18 x^2$ to estimate $\sqrt{1.2}$. You should get $1.095$. A calculator gives $1.0954\ldots$

## Negative powers and the geometric series

Take $r = -1$. Then $(1+x)^{-1} = \tfrac1{1+x}$. The coefficients are $-1$, then $\tfrac{(-1)(-2)}{2} = 1$, then $\tfrac{(-1)(-2)(-3)}{6} = -1$, and so on. The series is

$$\frac1{1+x} = 1 - x + x^2 - x^3 + \cdots$$

You may know this one. It is the geometric series (a sum where each term is the last one times a fixed ratio) with ratio $-x$. So the binomial series contains an old friend as a special case.

## When can you trust it?

An endless sum is not always a number. For $x = 3$, the series for $\tfrac1{1+x}$ is $1 - 3 + 9 - 27 + \cdots$, which grows wildly and does not settle. Yet the true value $\tfrac14$ is perfectly fine.

The rule of thumb is: keep $|x|$ below 1. The closer $x$ is to 0, the faster the pieces shrink. A sum that settles near one number is said to **converge** (settle down to a fixed value).

## Who found it, and how?

Isaac Newton found the pattern in the winter of 1664 to 1665, when he was a young student at Cambridge. He did not publish it then. He explained it in two letters of 1676, sent to Leibniz through Henry Oldenburg, the secretary of the Royal Society.

Newton guessed the general rule from the whole-number cases and from earlier work on areas. He checked it by multiplying a series for the root by itself and seeing that it gave $1+x$. That is a good test, but it is not a proof. Careful proofs came much later.

:::detailed
### Precise statement and caveats

**Definition.** For any real $r$ and whole $k\ge 0$, the generalized binomial coefficient is $\binom rk = \tfrac{r(r-1)\cdots(r-k+1)}{k!}$, with $\binom r0 = 1$.

**Theorem (binomial series).** For real $r$ and $|x|<1$,
$$(1+x)^r = \sum_{k=0}^{\infty}\binom rk x^k.$$
If $r$ is a nonnegative whole number, the sum has $r+1$ nonzero terms and holds for every $x$. For other $r$, the series has radius of convergence exactly 1.

**One way to prove it.** Let $f(x)=\sum \binom rk x^k$. The ratio of consecutive terms is $\tfrac{r-k}{k+1}\,x$, whose size tends to $|x|$, so the series converges for $|x|<1$ by the ratio test. Differentiating term by term, one checks that $(1+x)f'(x) = r f(x)$ and $f(0)=1$. Then $\tfrac{d}{dx}\left[(1+x)^{-r}f(x)\right]=0$, so $f(x)=(1+x)^r$. The step of differentiating term by term inside the radius of convergence is itself a theorem that we do not prove here.

**Endpoints.** At $x=1$ the series converges for $r>-1$. At $x=-1$ it converges for $r\ge 0$. For $r=-1$ at $x=1$ it gives $1-1+1-1+\cdots$, which diverges. Niels Henrik Abel gave a rigorous treatment of the series, including complex numbers, in 1826.

**Example, a square root of 10.** Write $\sqrt{10} = 3\sqrt{1+\tfrac19}$. Using the first four terms with $x=\tfrac19$ gives $3\left(1+\tfrac1{18}-\tfrac1{648}+\tfrac1{11664}\right)\approx 3.162294$. The true value is $3.162278\ldots$ Pulling out a perfect square is the usual trick for making $x$ small.

**History.** Special cases for whole powers were known long before, in Indian, Islamic and Chinese work on Pascal's triangle. Newton's contribution was the extension to fractional and negative powers. Historians credit the influence of John Wallis, whose interpolation method Newton studied, but the exact path of Newton's discovery is reconstructed from his notes and is not fully certain. The result is sometimes called Newton's generalized binomial theorem.
:::

## Quick check

1. What is the coefficient of $x^2$ in $(1+x)^{-1}$? ||| $1$, because $\tfrac{(-1)(-2)}{2!} = 1$.
2. For which kind of power $r$ does the series stop after finitely many terms? ||| When $r$ is a whole number that is 0 or more, because the count-down reaches 0.
3. Use two terms to estimate $\sqrt{1.04}$. ||| $1 + \tfrac12(0.04) = 1.02$. The true value is $1.0198\ldots$
`,
  problems: [
    {
      id: "binomial-series-sqrt-coeff",
      kind: "numeric",
      level: 1,
      prompt: md`In the series for $\sqrt{1+x}$, find the coefficient of $x^2$. Give a decimal.`,
      answer: -0.125,
      tolerance: 0.001,
      hints: ["Use $r=\\tfrac12$ and $\\tfrac{r(r-1)}{2!}$.", "$r-1 = -\\tfrac12$."],
      solution: md`$\dfrac{r(r-1)}{2!} = \dfrac{\frac12\cdot\left(-\frac12\right)}{2} = -\dfrac18 = -0.125$.`,
    },
    {
      id: "binomial-series-finite",
      kind: "choice",
      level: 1,
      prompt: md`For which power $r$ does the expansion of $(1+x)^r$ stop after finitely many terms?`,
      options: ["$r=\\tfrac12$", "$r=-1$", "$r=6$", "$r=-\\tfrac32$"],
      correct: 2,
      hints: ["The coefficient has the factors $r, r-1, r-2,\\ldots$ on top.", "When does one of those factors become 0?"],
      solution: md`For $r=6$ the factor $r-6$ is 0, so every coefficient from $x^7$ on is 0. For the other values the factors $r-k$ are never 0, so the series never stops.`,
    },
    {
      id: "binomial-series-neg-two",
      kind: "numeric",
      level: 2,
      prompt: md`Find the coefficient of $x^3$ in the expansion of $(1+x)^{-2}$.`,
      answer: -4,
      hints: ["Use $\\dfrac{r(r-1)(r-2)}{3!}$ with $r=-2$."],
      solution: md`$\dfrac{(-2)(-3)(-4)}{6} = \dfrac{-24}{6} = -4$. (The full series is $1-2x+3x^2-4x^3+\cdots$.)`,
    },
    {
      id: "binomial-series-approx",
      kind: "numeric",
      level: 2,
      prompt: md`Use the first three terms of the series for $\sqrt{1+x}$ with $x=0.1$ to estimate $\sqrt{1.1}$. Round to 4 decimals.`,
      answer: 1.0488,
      tolerance: 0.0001,
      hints: ["The first three terms are $1 + \\tfrac12 x - \\tfrac18 x^2$."],
      solution: md`$1 + 0.05 - \tfrac18(0.01) = 1 + 0.05 - 0.00125 = 1.04875 \approx 1.0488$.`,
    },
    {
      id: "binomial-series-three-terms",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the first three terms of the series for $\sqrt{1+x}$ as one expression in $x$.`,
      answer: "1 + x/2 - x^2/8",
      variables: ["x"],
      hints: ["The coefficients are $1$, $\\tfrac12$ and $-\\tfrac18$."],
      solution: md`$\sqrt{1+x}\approx 1 + \dfrac x2 - \dfrac{x^2}{8}$.`,
    },
    {
      id: "binomial-series-third-root",
      kind: "numeric",
      level: 3,
      prompt: md`Find the coefficient of $x^2$ in $(1+x)^{1/3}$ (the cube root of $1+x$). Round to 3 decimals.`,
      answer: -0.111,
      tolerance: 0.001,
      hints: ["$r=\\tfrac13$, so $r-1=-\\tfrac23$.", "Divide $r(r-1)$ by 2."],
      solution: md`$\dfrac{\frac13\cdot\left(-\frac23\right)}{2} = -\dfrac{2/9}{2} = -\dfrac19 \approx -0.111$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Generalized binomial coefficient", tex: "\\binom rk = \\frac{r(r-1)\\cdots(r-k+1)}{k!}" },
      { name: "Binomial series", tex: "(1+x)^r = \\sum_{k=0}^{\\infty}\\binom rk x^k,\\quad |x|<1", note: "Finite when r is a whole number 0 or more." },
      { name: "Square root", tex: "\\sqrt{1+x} = 1 + \\tfrac12 x - \\tfrac18 x^2 + \\tfrac1{16}x^3 - \\cdots" },
      { name: "Geometric case", tex: "\\frac1{1+x} = 1 - x + x^2 - x^3 + \\cdots" },
    ],
    keyIdeas: [
      "The coefficient formula only counts down from r, so it makes sense for any real r.",
      "For whole r the series stops; otherwise it is infinite.",
      "The series is trusted for |x| < 1, and works best when x is small.",
    ],
    pitfalls: [
      "Using the series at |x| of 1 or more for non-whole r can give nonsense; the sum may not settle.",
      "The coefficient of x^k is not r times k; it is r(r-1)...(r-k+1) divided by k!.",
    ],
  },
  glossary: [
    { term: "binomial series", plain: "The never-ending sum that equals (1 + x) raised to any power r when x is small.", definition: "The series $\\sum_{k\\ge0}\\binom rk x^k$, equal to $(1+x)^r$ for $|x|<1$.", origin: "Found by Isaac Newton in 1664-65 and described in his letters of 1676." },
    { term: "generalized binomial coefficient", plain: "The number in front of x to the k in the binomial series, found by counting down from r.", definition: "$\\binom rk = r(r-1)\\cdots(r-k+1)/k!$ for any real r.", origin: "The idea of using non-whole r is due to Newton; the modern symbol $\\binom nk$ was popularised later." },
    { term: "Epistola prior", plain: "Newton's first letter of 1676 to Leibniz, where he explained the binomial series.", definition: "Newton's letter of June 1676, sent via Henry Oldenburg, stating the series and examples; a second letter, the Epistola posterior, followed later in 1676.", etymology: "Latin for 'earlier letter'.", origin: "Written by Isaac Newton in 1676." },
  ],
});
