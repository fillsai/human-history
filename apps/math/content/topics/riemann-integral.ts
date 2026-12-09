import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "riemann-integral",
  title: "The Riemann Integral",
  strand: "analysis",
  era: "rigor",
  year: 1854,
  yearNote: "Riemann's habilitation, 1854; published 1868.",
  origin: "Bernhard Riemann",
  prerequisites: ["cauchy-limits", "fundamental-theorem-calculus"],
  difficulty: 4,
  summary: "A precise definition of area under a curve.",
  minutes: 30,
  objectives: [
    "Explain how thin strips define the area under a curve, and when the strip test fails.",
    "Compute left, right, upper and lower strip sums for a simple curve.",
    "Use the squeeze between upper and lower sums to decide whether a function has an area.",
  ],
  lesson: md`
> **In simple words.** To find the area under a curve, cut it into thin strips and add up the strips. Make the strips thinner and thinner. If the total settles on one number however you cut, that number is the area. Riemann turned this picture into a precise rule.

## Cutting an area into strips

Take a curve $y = f(x)$ drawn above the interval from $a$ to $b$ on the number line. We want the area between the curve and the line $y = 0$. This is called the **integral** (the exact area under a curve) of $f$ from $a$ to $b$, and it is written $\int_a^b f(x)\,dx$.

Curves are bent, so there is no simple area formula. But a strip that is very thin is almost a rectangle, and we know how to find the area of a rectangle: width times height.

So we do this:

1. Cut the interval into $n$ pieces. Each piece is the base of one thin strip.
2. On each piece, choose a height and build a rectangle.
3. Add up the areas of all the rectangles.

This total is called a **Riemann sum**. Think of laying narrow boards side by side across a hilly field. The thinner the boards, the better they follow the hills.

## A worked example: the curve $y = x^2$

Let $f(x) = x^2$ on the interval from 0 to 1. Cut it into $n$ equal pieces. Each piece has width $\tfrac1n$. The curve only goes up here, so on each piece:

- the **left edge** gives the lowest height, and
- the **right edge** gives the highest height.

Using the left edges gives a total that is too small. Using the right edges gives a total that is too big. The true area is trapped in between.

Try $n = 4$. The pieces have edges $0, \tfrac14, \tfrac12, \tfrac34, 1$.

$$\text{left total} = \tfrac14\left(0 + \tfrac1{16} + \tfrac4{16} + \tfrac9{16}\right) = \tfrac{14}{64} = 0.21875,$$

$$\text{right total} = \tfrac14\left(\tfrac1{16} + \tfrac4{16} + \tfrac9{16} + \tfrac{16}{16}\right) = \tfrac{30}{64} = 0.46875.$$

So the area is between 0.21875 and 0.46875. That is a wide gap. Now try $n = 10$. The left total is 0.285 and the right total is 0.385. The gap is now only 0.1.

In general the left total is $\dfrac{(n-1)(2n-1)}{6n^2}$ and the right total is $\dfrac{(n+1)(2n+1)}{6n^2}$. Their difference is exactly $\tfrac1n$. As $n$ grows, both totals close in on $\tfrac13$. So the area under $y = x^2$ from 0 to 1 is $\tfrac13$.

## Riemann's contribution

People had used areas under curves for almost two centuries before Riemann. Newton and Leibniz built the integral as the reverse of finding slopes. That worked well for the curves they met, but it gave no clear answer to a question: **which functions have an area at all?**

In his 1854 qualifying paper at Göttingen, Riemann gave a precise rule. His rule asks that the strip totals settle on one number, however you cut the interval and wherever you read the height in each piece. A function that passes is called **Riemann integrable**. The paper was about trigonometric series. It was published only in 1868, after his death.

The easiest way to state the rule uses the two extreme totals. The **upper total** uses the highest height in each piece. The **lower total** uses the lowest. A function has an area exactly when you can make the gap between these two totals as small as you like, by cutting finely enough. Gaston Darboux set out this neat form in 1875.

## When the strip test fails

Here is a jagged function on the interval from 0 to 1. Let $D(x) = 1$ when $x$ is a fraction such as $\tfrac12$ or $\tfrac37$. Let $D(x) = 0$ when $x$ is not a fraction, such as $\sqrt2 - 1$.

Every tiny piece of the interval, however thin, contains both kinds of numbers. So the highest height in every piece is 1, and the lowest is 0. The upper total is always 1 and the lower total is always 0. The gap never shrinks, so $D$ has no Riemann area.

> **Try it.** For $f(x) = x$ on the interval from 0 to 1 with $n = 5$ equal pieces, work out the left and right totals by hand. Then guess the true area and check it against a triangle.

:::detailed
### Precise definition (Darboux form)

A **partition** $P$ of $[a,b]$ is a finite list $a = x_0 < x_1 < \dots < x_n = b$. For a bounded function $f$ let $M_i = \sup_{[x_{i-1},x_i]} f$ and $m_i = \inf_{[x_{i-1},x_i]} f$. Then

$$U(f,P) = \sum_{i=1}^n M_i\,(x_i - x_{i-1}), \qquad L(f,P) = \sum_{i=1}^n m_i\,(x_i - x_{i-1}).$$

The function $f$ is Riemann integrable when $\sup_P L(f,P) = \inf_P U(f,P)$, and the common value is $\int_a^b f$. Equivalent criterion: for every $\varepsilon > 0$ there is a partition with $U(f,P) - L(f,P) < \varepsilon$.

Riemann's own definition used sums $\sum f(t_i)(x_i - x_{i-1})$ with arbitrary sample points $t_i$ and asked that they converge as the mesh (the longest piece) shrinks to 0. For bounded functions the two definitions are equivalent.

### Which functions are integrable?

- Every continuous function on $[a,b]$ is integrable (uniform continuity makes $U - L$ small).
- Every monotone function on $[a,b]$ is integrable, even if it has infinitely many jumps.
- An unbounded function is never Riemann integrable. For example, $f(x) = 1/x$ with $f(0) = 0$ has no Riemann integral on $[0,1]$, because the sums are not bounded.
- **Lebesgue's criterion** (about 1902): a bounded $f$ is Riemann integrable exactly when its set of discontinuity points has Lebesgue measure zero. This is why $D$ fails: it is discontinuous at every point.

Riemann himself gave an example of an integrable function with a dense set of discontinuities, a sum of saw-tooth terms $\sum (nx)/n^2$, where $(y)$ is the signed difference between $y$ and the nearest whole number (taken as 0 at halves). This is why his definition was seen as a real advance.

### Link to the fundamental theorem

If $f$ is continuous, then $F(x) = \int_a^x f$ has $F' = f$. If $F' = f$ everywhere and $f$ is Riemann integrable, then $\int_a^b f = F(b) - F(a)$. For $f(x) = x^2$ and $F(x) = x^3/3$ this gives $\tfrac13$, matching the strip totals above.

### Limits of the definition

For $D$ above, the Lebesgue integral exists and equals 0, because the fractions have measure zero. Also, a limit of Riemann integrable functions need not be Riemann integrable, which makes the Riemann integral awkward for limit arguments. These two weaknesses motivated Lebesgue's integral. This lesson does not develop it.
:::

## Quick check

1. For $f(x) = x$ on the interval from 0 to 2, use 4 equal pieces and the left edges. What is the total? ||| The width is 0.5 and the left heights are $0, 0.5, 1, 1.5$. The total is $0.5 \times 3 = 1.5$.
2. Why does the jagged function $D$ have no area? ||| Every piece contains both fractions and non-fractions, so the highest heights always give total 1 and the lowest always give 0. The gap never shrinks.
3. For $y = x^2$ on 0 to 1 with $n$ pieces, how big is the gap between the right and left totals? ||| Exactly $\tfrac1n$, which shrinks to 0 as $n$ grows. That squeezes the area to $\tfrac13$.
`,
  problems: [
    {
      id: "riemann-integral-left-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Let $f(x) = x$ on the interval from 0 to 2. Cut it into 4 equal pieces and use the **left** edge of each piece for the height. What is the total area of the rectangles?`,
      answer: 1.5,
      hints: ["Each piece has width $2/4 = 0.5$.", "The left edges are $0, 0.5, 1, 1.5$."],
      solution: md`The width is $0.5$. The heights are $0, 0.5, 1, 1.5$, which add to $3$. The total is $0.5 \times 3 = 1.5$. (The true area is the triangle $\tfrac12 \cdot 2 \cdot 2 = 2$, so the left total is too small, as expected for a rising curve.)`,
    },
    {
      id: "riemann-integral-right-sum",
      kind: "numeric",
      level: 2,
      prompt: md`Let $f(x) = x^2$ on the interval from 0 to 1, cut into 4 equal pieces. Find the **right**-edge total. Round to 3 decimal places.`,
      answer: 0.46875,
      tolerance: 0.001,
      hints: ["The right edges are $\\tfrac14, \\tfrac12, \\tfrac34, 1$.", "Square each, add, and multiply by the width $\\tfrac14$."],
      solution: md`Heights: $\tfrac1{16}, \tfrac4{16}, \tfrac9{16}, \tfrac{16}{16}$, which add to $\tfrac{30}{16}$. Multiply by $\tfrac14$: $\tfrac{30}{64} = 0.46875$.`,
    },
    {
      id: "riemann-integral-gap",
      kind: "numeric",
      level: 3,
      prompt: md`For $f(x) = x^2$ on the interval from 0 to 1 with 10 equal pieces, the right total minus the left total is what number?`,
      answer: 0.1,
      hints: ["Most of the heights appear in both totals.", "Only the very first and very last heights are not shared."],
      solution: md`The right total is $\tfrac1{1000}(1^2 + \dots + 10^2) = 0.385$ and the left total is $\tfrac1{1000}(0^2 + \dots + 9^2) = 0.285$. The difference is $0.1$. In general the shared heights cancel and the gap is $\tfrac1n\,(1^2 - 0^2) = \tfrac1n$.`,
    },
    {
      id: "riemann-integral-width",
      kind: "symbolic",
      level: 1,
      prompt: md`The interval from $a$ to $b$ is cut into $n$ equal pieces. Write the width of one piece in terms of $a$, $b$ and $n$.`,
      answer: "(b-a)/n",
      variables: ["a", "b", "n"],
      hints: ["The whole interval has length $b - a$.", "Share that length equally among $n$ pieces."],
      solution: md`The total length is $b - a$. Split into $n$ equal pieces, each has width $\dfrac{b-a}{n}$.`,
    },
    {
      id: "riemann-integral-dirichlet",
      kind: "choice",
      level: 2,
      prompt: md`Let $D(x) = 1$ when $x$ is a fraction of whole numbers and $D(x) = 0$ otherwise, on the interval from 0 to 1. Why is there no Riemann area?`,
      options: [
        "The highest heights always give total 1 and the lowest always give 0, however thin the pieces.",
        "The function is negative somewhere.",
        "The interval from 0 to 1 is too short.",
        "The function only takes the values 0 and 1.",
      ],
      correct: 0,
      hints: ["Look at the upper and lower totals.", "Does every thin piece contain both fractions and non-fractions?"],
      solution: md`Every piece, however thin, contains both fractions and non-fractions. So the upper total is always $1$ and the lower total is always $0$. The gap never shrinks. The other reasons are false: $D$ is never negative, the length of the interval does not matter, and many step functions with only two values are integrable.`,
    },
    {
      id: "riemann-integral-which-integrable",
      kind: "choice",
      level: 3,
      prompt: md`Which of these functions on the interval from 0 to 1 has a Riemann integral?`,
      options: [
        "$f(x) = 1/x$ for $x > 0$, with $f(0) = 0$",
        "The fractions-or-not function $D$ from the lesson",
        "$g(x) = 0$ for $x < \\tfrac12$ and $g(x) = 1$ for $x \\ge \\tfrac12$",
        "A function that is 1 at every fraction and 2 at every other point",
      ],
      correct: 2,
      hints: ["A function that is unbounded cannot work.", "How many places does the step function jump?"],
      solution: md`$g$ has just one jump, so its upper and lower totals differ only on the one piece containing $\tfrac12$. That gap shrinks to 0. The area is $\tfrac12$. The first option is unbounded, and the other two have every piece containing both of two different heights, so the gap does not shrink.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Riemann sum", tex: "\\sum_{i=1}^{n} f(t_i)\\,(x_i - x_{i-1})", note: "t_i is any point of the i-th piece." },
      { name: "Integral as a limit of sums", tex: "\\int_a^b f(x)\\,dx = \\lim_{\\text{mesh}\\to 0} \\sum_{i=1}^{n} f(t_i)\\,\\Delta x_i" },
      { name: "Upper and lower sums", tex: "L(f,P) \\le \\int_a^b f \\le U(f,P)" },
      { name: "Equal pieces", tex: "\\Delta x = \\frac{b-a}{n}" },
    ],
    keyIdeas: [
      "The area is trapped between the lower total and the upper total.",
      "A function has a Riemann integral when the gap between those totals can be made as small as we like.",
      "Continuous functions on a closed interval, and monotone ones, always pass the test.",
      "Very jagged functions, such as the fractions-or-not function, fail it.",
    ],
    pitfalls: [
      "Not every function has a Riemann integral.",
      "A left total is not always too small: it is too small only when the curve is rising.",
      "Unbounded functions have no Riemann integral on a closed interval, even if they are defined at every point.",
    ],
  },
  glossary: [
    { term: "Riemann sum", plain: "The total area of thin rectangles laid side by side under a curve.", definition: "A sum $\\sum f(t_i)(x_i - x_{i-1})$ over a partition of an interval, where $t_i$ lies in the i-th piece.", origin: "Named for Bernhard Riemann, whose 1854 qualifying paper (published 1868) used such sums to define the integral." },
    { term: "Riemann integrable", plain: "A function is Riemann integrable if its strip totals settle on one number.", definition: "A bounded function whose Riemann sums converge to a single value as the pieces shrink, equivalently whose upper and lower sums have the same supremum and infimum.", origin: "Riemann's criterion; the upper-and-lower-sum form is due to Darboux (1875)." },
    { term: "partition of an interval", plain: "A way of cutting an interval into smaller pieces that touch end to end.", definition: "A finite list of points $a = x_0 < x_1 < \\dots < x_n = b$ dividing $[a,b]$ into subintervals.", etymology: "Latin partitio, 'a dividing', from pars, 'a part'." },
    { term: "upper and lower sums", plain: "The biggest and smallest strip totals you can build for a given way of cutting.", definition: "For a partition, the sums using the supremum (upper) or infimum (lower) of $f$ on each piece.", origin: "Introduced by Gaston Darboux in 1875." },
  ],
});
