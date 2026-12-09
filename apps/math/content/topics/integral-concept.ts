import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "integral-concept",
  title: "The Integral",
  strand: "analysis",
  era: "calculus",
  year: 1666,
  yearNote: "Newton 1666 (tract on fluxions), Leibniz 1675; the notation is Leibniz's.",
  origin: "Newton and Leibniz",
  prerequisites: ["cavalieri-indivisibles","cartesian-coordinates"],
  difficulty: 3,
  summary: "Accumulation and area as a limit of sums.",
  minutes: 30,
  objectives: [
    "Explain the integral as the total that thin slices add up to as the slices get thinner.",
    "Compute an approximate area under a curve by adding strips, and see the exact value emerge for $x^2$.",
    "Use integrals to turn a changing speed into a total distance, with signed area.",
  ],
  lesson: md`
> **In simple words.** An integral (a total built by adding many tiny pieces) finds the area under a curve. You cut the area into thin strips, add them up, and make the strips thinner and thinner. It also turns a speed at every moment into a total distance. The long S sign for it is Leibniz's.

## Adding up pieces

A car drives at 10 metres per second for 6 seconds. The distance is speed times time: $10 \times 6 = 60$ metres.

Draw a graph with time across and speed up. The speed is a flat line at height 10. The area of the rectangle under it, from time 0 to 6, is also $10 \times 6 = 60$. The distance and the area are the same number.

This works because every second adds a thin slice of distance, and every slice is also a thin strip of area. Now suppose the speed keeps changing. Distance is still the area under the speed graph, but the shape is no longer a rectangle.

## Strips under a curve

Take the curve $y = x^2$ between $x = 0$ and $x = 1$. What is the area between the curve and the $x$-axis? It is not a rectangle or a triangle.

Cut the stretch from 0 to 1 into 4 equal strips, each of width $\tfrac14$. On each strip, build a rectangle whose height is the curve's height at the strip's right edge. The heights are $\left(\tfrac14\right)^2, \left(\tfrac24\right)^2, \left(\tfrac34\right)^2, 1^2$. The total area of the rectangles is

$$\tfrac14\left(\tfrac1{16} + \tfrac4{16} + \tfrac9{16} + \tfrac{16}{16}\right) = \tfrac14 \cdot \tfrac{30}{16} = 0.46875.$$

This is too big, because on each strip the curve lies under the rectangle. Using the left edges instead gives $\tfrac14 \cdot \tfrac{14}{16} = 0.21875$, which is too small. The true area lies between these two.

Use more strips and the two estimates squeeze together.

| Strips | Left edges (too small) | Right edges (too big) |
|---|---|---|
| 4 | 0.21875 | 0.46875 |
| 10 | 0.285 | 0.385 |
| 100 | 0.32835 | 0.33835 |
| 1000 | 0.33283 | 0.33383 |

Both columns close in on one number, $\tfrac13$. We say the integral of $x^2$ from 0 to 1 is $\tfrac13$.

## The idea and the notation

In general, to find the area under a curve $y = f(x)$ from $x = a$ to $x = b$, cut it into $n$ strips of width $\Delta x = \tfrac{b-a}{n}$. Add up the areas of the rectangles. Then let $n$ grow without end. The number that the sums settle toward is the **definite integral**, written

$$\int_a^b f(x)\,dx.$$

Leibniz wrote the long S as a stretched letter for *summa*, the Latin word for sum. The $dx$ stands for the tiny width of a strip. The curve's height $f(x)$ is called the **integrand**.

A short example with a straight line. For $f(x) = x$ from 0 to 4, the region is a triangle with base 4 and height 4. Its area is $\tfrac12 \cdot 4 \cdot 4 = 8$, so $\int_0^4 x\,dx = 8$. For a curve that is a straight line you can check an integral with plain geometry.

## Signed area

If the curve dips below the $x$-axis, the strips there count as negative. Their heights are negative numbers. The integral measures *signed* area: area above the axis minus area below it.

That is exactly right for motion. If you walk forward 5 metres and back 5 metres, your net change of position is 0, not 10.

> **Try it.** Use 4 strips with left edges to estimate the area under $y = x^2$ from 0 to 2. Each strip has width 0.5. Do you get less than the true area or more? The true value is $\tfrac83$.

## A long history of areas

The idea is old. Archimedes (3rd century BCE) found the area under a parabola (a U-shaped curve) with a clever argument about shapes that fill it. In the 1600s, Cavalieri compared areas by slicing them into very thin lines, and Fermat and others computed areas under $x^n$ for many $n$.

Newton and Leibniz gave a general approach and a notation. Newton worked on this around 1666 and Leibniz in 1675. The next lesson shows the surprising shortcut that made these sums fast to evaluate.

:::detailed
### A closer look

**Exact sum for $x^2$.** With $n$ strips on $[0,1]$ and right edges, the sum is
$$\sum_{k=1}^{n} \frac{k^2}{n^2}\cdot\frac1n = \frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = \frac13 + \frac{1}{2n} + \frac{1}{6n^2}.$$
As $n \to \infty$ the last two terms vanish, leaving exactly $\tfrac13$. The formula for the sum of squares can be proved by induction. The left-edge sum is $\tfrac13 - \tfrac1{2n} + \tfrac1{6n^2}$, so the two estimates differ by exactly $\tfrac1n$, which matches the table.

**What is rigorous.** For a continuous function, left sums and right sums squeeze together, and the common limit exists. This was proved with care by Cauchy (1820s) for continuous functions and generalised by Riemann (1850s), whose definition allows other sample points and uneven strips. Newton and Leibniz did not have this definition. They treated the integral partly as a sum of infinitely thin pieces and partly as the reverse of the derivative. The second view is the subject of the next lesson.

**Which functions have integrals?** Every continuous function on $[a,b]$ does. Some wild functions do not in Riemann's sense, such as one equal to 1 at rational points and 0 elsewhere. Lebesgue (1902) built a broader integral that handles more cases.

**Properties.** $\int_a^b (f+g) = \int_a^b f + \int_a^b g$, constants pull out, and $\int_a^c = \int_a^b + \int_b^c$. Reversing the limits flips the sign: $\int_b^a f = -\int_a^b f$.

**The symbol.** The integral sign appears in Leibniz's manuscripts in October 1675. The word "integral" (from Latin *integer*, whole) is generally credited to Jacob Bernoulli, around 1690.
:::

## Quick check

1. A car drives at a steady 8 metres per second for 5 seconds. What is the area under its speed graph, and what does it mean? ||| The area is $8 \times 5 = 40$. It is the distance travelled, 40 metres.
2. What is $\int_0^4 x\,dx$? ||| The region is a triangle with base 4 and height 4, so the area is $\tfrac12 \cdot 4 \cdot 4 = 8$.
3. A curve lies entirely below the $x$-axis between $a$ and $b$. Is its integral positive or negative? ||| Negative. Area below the axis counts as negative.
`,
  problems: [
    {
      id: "integral-concept-flat-speed",
      kind: "numeric",
      level: 1,
      prompt: md`A cyclist rides at a steady 7 metres per second for 12 seconds. Find the area under the speed graph, which is the distance in metres.`,
      answer: 84,
      unit: "m",
      hints: ["The region is a rectangle."],
      solution: md`Area = height times width = $7 \times 12 = 84$. The cyclist travels 84 metres.`,
    },
    {
      id: "integral-concept-triangle",
      kind: "numeric",
      level: 1,
      prompt: md`Use geometry to find $\int_0^4 x\,dx$, the area under $y = x$ from $x = 0$ to $x = 4$.`,
      answer: 8,
      hints: ["The region is a triangle.", "Area of a triangle is $\\tfrac12 \\times \\text{base} \\times \\text{height}$."],
      solution: md`The base is 4 and the height at $x = 4$ is 4. Area $= \tfrac12 \cdot 4 \cdot 4 = 8$.`,
    },
    {
      id: "integral-concept-left-sum",
      kind: "numeric",
      level: 2,
      prompt: md`Estimate the area under $y = x^2$ from $x = 0$ to $x = 2$ using 4 strips of width 0.5 with heights taken at the left edge of each strip.`,
      answer: 1.75,
      tolerance: 0.001,
      hints: ["The left edges are $x = 0, 0.5, 1, 1.5$.", "Add the heights $x^2$ there, then multiply by the width 0.5."],
      solution: md`Heights: $0,\ 0.25,\ 1,\ 2.25$. Sum $= 3.5$. Multiply by width $0.5$: $1.75$. This is below the true value $\tfrac83 \approx 2.667$, because $x^2$ is rising.`,
    },
    {
      id: "integral-concept-right-sum",
      kind: "numeric",
      level: 3,
      prompt: md`For $y = x^2$ on $[0,1]$ with $n$ strips and right edges, the sum equals $\tfrac13 + \tfrac1{2n} + \tfrac1{6n^2}$. Find the sum for $n = 10$, to 4 decimal places.`,
      answer: 0.385,
      tolerance: 0.0001,
      hints: ["Compute $\\tfrac1{2n} = 0.05$ and $\\tfrac1{6n^2}$.", "$\\tfrac13 \\approx 0.333333$."],
      solution: md`$\tfrac13 + 0.05 + \tfrac{1}{600} = 0.333333 + 0.05 + 0.001667 = 0.385$. This matches the table value.`,
    },
    {
      id: "integral-concept-signed",
      kind: "choice",
      level: 2,
      prompt: md`A curve has area 5 above the $x$-axis and area 3 below it between $x = a$ and $x = b$. What is $\int_a^b f(x)\,dx$?`,
      options: ["8", "2", "$-2$", "15"],
      correct: 1,
      hints: ["Area below the axis counts as negative."],
      solution: md`Signed area $= 5 - 3 = 2$.`,
    },
    {
      id: "integral-concept-symbol",
      kind: "choice",
      level: 1,
      prompt: md`What does the long S sign $\int$ in Leibniz's notation stand for?`,
      options: ["A sum (Latin *summa*)", "A slope", "A square root", "A distance"],
      correct: 0,
      hints: ["The integral is a total of many small pieces."],
      solution: md`Leibniz stretched the letter S from *summa*, the Latin for sum, because an integral is a sum of thin slices.`,
    },
    {
      id: "integral-concept-area-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`The area under $y = 2t$ from $t = 0$ to $t = x$ is a triangle. Write its area as a formula in $x$.`,
      answer: "x^2",
      variables: ["x"],
      hints: ["The base is $x$. The height at the right end is $2x$."],
      solution: md`Base $x$, height $2x$. Area $= \tfrac12 \cdot x \cdot 2x = x^2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Definite integral", tex: "\\int_a^b f(x)\\,dx = \\text{limit of } \\sum f(x_i)\\,\\Delta x" },
      { name: "Strip width", tex: "\\Delta x = \\frac{b-a}{n}" },
      { name: "Integral of x squared", tex: "\\int_0^1 x^2\\,dx = \\frac13" },
    ],
    keyIdeas: [
      "The integral is the number that sums of thin strips settle toward as the strips get thinner.",
      "Area under a speed graph is distance travelled.",
      "Area below the axis counts as negative, so the integral is signed area.",
    ],
    pitfalls: [
      "Fewer strips give only an estimate; the exact value needs the limit.",
      "Signed area can be zero even when the curve is far from the axis.",
    ],
  },
  glossary: [
    { term: "definite integral", plain: "The exact total you get by adding thinner and thinner slices between two chosen endpoints.", definition: "The limit of sums $\\sum f(x_i)\\Delta x$ over $[a,b]$ as the strip width tends to 0, written $\\int_a^b f(x)\\,dx$.", etymology: "Latin definitus, 'limited, bounded', for the fixed endpoints." },
    { term: "integrand", plain: "The formula for the height of the curve inside an integral.", definition: "The function $f(x)$ being integrated in $\\int f(x)\\,dx$.", etymology: "From Latin integrandus, 'that which is to be integrated'." },
    { term: "signed area", plain: "Area that counts as positive above the axis and negative below it.", definition: "The value of a definite integral: area above the $x$-axis minus area below it." },
    { term: "summa", plain: "The Latin word for sum, whose first letter Leibniz stretched into the integral sign.", definition: "Latin summa, 'the top, the total'; the long S is a stylised s.", origin: "The sign appears in Leibniz's manuscripts of October 1675." },
  ],
});
