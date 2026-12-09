import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "derivative-concept",
  title: "The Derivative",
  strand: "analysis",
  era: "calculus",
  year: 1665,
  yearNote: "Newton's fluxions c. 1665-66 (unpublished); Leibniz's calculus c. 1675, published 1684. The priority dispute is well documented.",
  origin: "Newton and Leibniz",
  prerequisites: ["cartesian-coordinates","fermat-tangents"],
  difficulty: 3,
  summary: "Instantaneous rate of change.",
  minutes: 30,
  objectives: [
    "Explain the derivative as the number that average rates of change settle toward, and as the slope of a curve at a point.",
    "Compute the derivative of a simple formula such as $x^2$ from the definition, and use the rule for $x^n$.",
    "Use derivatives to find the speed of a moving object at an exact moment.",
  ],
  lesson: md`
> **In simple words.** The derivative (how fast something is changing at one exact moment) is the speed on a car's speedometer. You find it by measuring the change over a shorter and shorter stretch. It is also the slope of a curve at one point. Newton and Leibniz each built the idea in the late 1600s.

## Speed right now

A car drives 100 km in 2 hours. Its average speed is 50 km per hour. But the speedometer does not show an average. It shows the speed right now, and that can be 20 one minute and 90 the next.

How can "speed at one instant" mean anything? In an instant no time passes and no distance is covered. Zero divided by zero tells you nothing. The idea that solves this puzzle is the heart of the derivative.

Do not look at one instant alone. Look at shorter and shorter stretches of time around it. Compute the average speed over each one. If those averages settle toward one number, that number is the speed at the instant.

## A falling stone

Say a stone falls so that after $t$ seconds it has dropped $s(t) = 5t^2$ metres. (This is a good approximation near the ground, ignoring air.) What is its speed at exactly $t = 2$?

Start with the average speed from $t = 2$ to $t = 2 + h$, where $h$ is a small time gap:

$$\text{average speed} = \frac{s(2+h) - s(2)}{h} = \frac{5(2+h)^2 - 20}{h}.$$

Expand $(2+h)^2 = 4 + 4h + h^2$. Then $5(4 + 4h + h^2) - 20 = 20h + 5h^2$. Divide by $h$:

$$\frac{20h + 5h^2}{h} = 20 + 5h.$$

Now try smaller gaps.

| Gap $h$ | Average speed $20 + 5h$ |
|---|---|
| 1 | 25 |
| 0.1 | 20.5 |
| 0.01 | 20.05 |
| 0.001 | 20.005 |

The averages close in on 20. We say the speed at $t = 2$ is 20 metres per second. Notice what we did. We never set $h$ equal to zero before dividing. We simplified first, and only then asked what happens as $h$ gets tiny.

## The slope of a curve

Draw the graph of $y = x^2$. The slope of a straight line is how much it rises for each step sideways. A curve bends, so its steepness changes from place to place.

To get the steepness at the point where $x = 3$, draw a line through that point and a nearby point where $x = 3 + h$. This line is called a **secant line** (a line that cuts a curve at two points). Its slope is

$$\frac{(3+h)^2 - 3^2}{h} = \frac{6h + h^2}{h} = 6 + h.$$

As the second point slides toward the first, $h$ shrinks and the slope $6 + h$ settles at 6. The line with slope 6 that just touches the curve at $x = 3$ is the tangent line. We say the **derivative** of $x^2$ at 3 is 6.

This is the same story as the falling stone. Speed is the steepness of the distance graph.

## The definition and a rule

For any formula $f(x)$, the derivative at $x$ is written $f'(x)$ and defined as

$$f'(x) = \text{the value that } \frac{f(x+h) - f(x)}{h} \text{ settles toward as } h \text{ shrinks to } 0.$$

Doing the same steps for $x^2$ at a general point gives $\frac{(x+h)^2 - x^2}{h} = 2x + h$, so $f'(x) = 2x$. Check: at $x = 3$ this gives 6, as above.

The same method gives a pattern. For a whole number $n$,

$$\text{the derivative of } x^n \text{ is } n\,x^{n-1}.$$

So $x^3$ has derivative $3x^2$, and $x^5$ has derivative $5x^4$. A constant never changes, so its derivative is 0. Derivatives also add up and scale. The derivative of $4x^2 + x$ is $4 \cdot 2x + 1 = 8x + 1$.

> **Try it.** A cyclist is $s(t) = t^2$ metres from the start after $t$ seconds. Work out the average speed from $t = 3$ to $t = 3.1$. Then compare it with the speed $2t = 6$ at $t = 3$. Is the average a little bigger or a little smaller?

## Where the idea came from

Newton developed his version in 1665 and 1666, during the years the plague closed Cambridge. He called changing quantities **fluxions** and thought of them as flowing with time. He did not publish it for many years.

Leibniz worked in Paris and later reached the idea from the geometry of curves. His notation $\frac{dy}{dx}$ for the derivative appeared in print in 1684, and it is the notation we still use most.

Both men were partly building on earlier work. Fermat had found tangent lines to curves by a clever trick, and Descartes had made curves into equations. Later, Newton and Leibniz's followers fought bitterly over who was first. Historians today generally agree that each found calculus independently.

:::detailed
### A closer look

**The precise definition.** A formula $f$ is **differentiable** at $x$ if the limit
$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$
exists. The quotient inside is called the **difference quotient**. The limit means: for every tolerance $\varepsilon > 0$ there is a $\delta > 0$ such that whenever $0 < |h| < \delta$, the quotient is within $\varepsilon$ of $f'(x)$. This careful wording was only supplied in the nineteenth century, mainly by Cauchy and Weierstrass. Newton and Leibniz used less precise ideas ("vanishing quantities", infinitely small amounts), and critics such as Bishop Berkeley attacked these as unclear in 1734.

**Why the power rule holds.** By the binomial theorem, $(x+h)^n = x^n + n x^{n-1} h + \binom n2 x^{n-2}h^2 + \cdots + h^n$. Subtract $x^n$ and divide by $h$: the result is $n x^{n-1} + h\,(\text{terms that stay bounded for small } h)$. As $h \to 0$ only $n x^{n-1}$ remains. The rule also holds for non-whole exponents, but that needs a separate argument.

**Not every curve has a derivative everywhere.** The function $|x|$ has a sharp corner at 0. Slopes from the right are $+1$ and from the left are $-1$, so there is no single value and $|x|$ is not differentiable at 0. Weierstrass (1872) gave a continuous function that has a derivative nowhere.

**Differentiable implies continuous.** If the difference quotient settles toward a finite number, then $f(x+h) - f(x) = h \cdot \text{quotient} \to 0$. The converse fails, as $|x|$ shows.

**Notation and history.** The prime notation $f'$ is due to Lagrange, and the word "derivative" (French *dérivée*) is generally traced to him in the late 1700s. The dot notation $\dot{x}$ for a fluxion is Newton's, and is still used in physics for rates with respect to time.
:::

## Quick check

1. If $s(t) = 5t^2$ metres, what is the speed at $t = 1$? ||| The derivative is $10t$, so at $t = 1$ the speed is 10 metres per second. Check: $\frac{5(1+h)^2 - 5}{h} = 10 + 5h \to 10$.
2. What is the derivative of $x^4$? ||| By the rule, $4x^3$.
3. A curve has a tangent line with slope 0 at some point. What does that mean about the curve there? ||| It is momentarily flat there, neither rising nor falling. This happens, for example, at the bottom of the curve $y = x^2$ at $x = 0$.
`,
  problems: [
    {
      id: "derivative-concept-average-rate",
      kind: "numeric",
      level: 1,
      prompt: md`A cyclist is $s(t) = t^2$ metres from the start after $t$ seconds. Find the average speed (in metres per second) between $t = 3$ and $t = 3.1$.`,
      answer: 6.1,
      tolerance: 0.001,
      unit: "m/s",
      hints: ["Average speed = change in distance divided by change in time.", "Compute $s(3.1) = 9.61$ and $s(3) = 9$."],
      solution: md`$s(3.1) = 3.1^2 = 9.61$ and $s(3) = 9$. The change is $0.61$ over $0.1$ seconds, so the average speed is $0.61/0.1 = 6.1$ m/s. This matches $6 + h$ with $h = 0.1$.`,
    },
    {
      id: "derivative-concept-speed-at-instant",
      kind: "numeric",
      level: 2,
      prompt: md`A stone falls $s(t) = 5t^2$ metres in $t$ seconds. Its speed at time $t$ is $10t$. What is its speed at $t = 3$ seconds, in metres per second?`,
      answer: 30,
      unit: "m/s",
      hints: ["Put $t = 3$ into $10t$.", "You can check: $\\frac{5(3+h)^2 - 45}{h} = 30 + 5h$."],
      solution: md`The difference quotient is $\frac{5(3+h)^2 - 45}{h} = \frac{30h + 5h^2}{h} = 30 + 5h$. As $h \to 0$ this settles at 30 m/s.`,
    },
    {
      id: "derivative-concept-power-rule",
      kind: "symbolic",
      level: 2,
      prompt: md`Using the rule for $x^n$, write the derivative of $f(x) = x^3$.`,
      answer: "3*x^2",
      variables: ["x"],
      hints: ["The rule: bring the exponent down, then lower the exponent by one."],
      solution: md`With $n = 3$, the derivative is $3x^{3-1} = 3x^2$.`,
    },
    {
      id: "derivative-concept-sum-rule",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the derivative of $f(x) = 4x^2 + x$.`,
      answer: "8*x+1",
      variables: ["x"],
      hints: ["Differentiate each term separately.", "The derivative of $x$ alone is 1."],
      solution: md`The derivative of $x^2$ is $2x$, so $4x^2$ gives $8x$. The derivative of $x$ is 1. Total: $8x + 1$.`,
    },
    {
      id: "derivative-concept-meaning",
      kind: "choice",
      level: 1,
      prompt: md`Which statement best describes the derivative of a position formula at a time $t$?`,
      options: [
        "The total distance travelled up to time $t$",
        "The speed at the exact moment $t$",
        "The average speed over the whole trip",
        "The time at which the object stops",
      ],
      correct: 1,
      hints: ["Think of the speedometer."],
      solution: md`The derivative is what the average speeds over shorter and shorter stretches around $t$ settle toward, which is the speed at that exact moment.`,
    },
    {
      id: "derivative-concept-corner",
      kind: "choice",
      level: 3,
      prompt: md`Why does $f(x) = |x|$ have no derivative at $x = 0$?`,
      options: [
        "Its value at 0 is zero, and you cannot divide by zero",
        "The curve is too steep there",
        "The slopes from the left and right are $-1$ and $+1$, so there is no single slope",
        "It is a straight line, and straight lines have no derivative",
      ],
      correct: 2,
      hints: ["Compute $\\frac{|h| - 0}{h}$ for small positive $h$, then for small negative $h$."],
      solution: md`For $h > 0$ the quotient $\frac{|h|}{h}$ is $+1$. For $h < 0$ it is $-1$. The quotients do not settle toward one number, so the derivative does not exist at 0.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Definition of the derivative", tex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}" },
      { name: "Power rule", tex: "\\frac{d}{dx}\\, x^n = n\\,x^{n-1}", note: "Shown here for whole numbers n." },
      { name: "Sum and constant multiple", tex: "(a f + b g)' = a f' + b g'" },
    ],
    keyIdeas: [
      "The derivative is what average rates of change settle toward as the stretch shrinks.",
      "Geometrically it is the slope of the tangent line; physically it is instantaneous speed.",
      "Simplify the difference quotient first, then let $h$ shrink. Never divide by $h = 0$.",
    ],
    pitfalls: [
      "The derivative is not the average rate over a trip; it is the rate at one moment.",
      "A curve with a corner, like $|x|$ at 0, has no derivative there.",
    ],
  },
  glossary: [
    { term: "difference quotient", plain: "The change in a quantity divided by the change in the input, giving an average rate.", definition: "The expression $\\frac{f(x+h)-f(x)}{h}$, the slope of a secant line; its limit as $h \\to 0$ is the derivative.", etymology: "Quotient is from Latin quotiens, 'how many times'." },
    { term: "fluxion", plain: "Newton's name for how fast a changing quantity flows.", definition: "In Newton's calculus, the rate of change of a quantity (a 'fluent') with respect to time; roughly our derivative.", etymology: "Latin fluxio, 'a flowing', from fluere, 'to flow'.", origin: "Newton's term from his work of the 1660s, with the dot notation for it." },
    { term: "differentiable", plain: "Smooth enough at a point that it has a single, well-defined slope there.", definition: "A function is differentiable at a point if its difference quotient has a limit there.", etymology: "From Latin differentia, 'difference'." },
  ],
});
