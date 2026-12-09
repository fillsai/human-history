import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fermat-tangents",
  title: "Fermat's Method of Tangents and Maxima",
  strand: "analysis",
  era: "calculus",
  year: 1638,
  yearNote: "Fermat's method dates from c. 1636 and circulated in 1638; it is not independent of Descartes' coordinates in later accounts.",
  origin: "Pierre de Fermat",
  prerequisites: ["cartesian-coordinates"],
  difficulty: 3,
  summary: "Finding extremes by adequality, a proto-derivative.",
  minutes: 30,
  objectives: [
    "Explain Fermat's idea of changing a quantity by a tiny amount and then letting it vanish.",
    "Compute a maximum and a tangent slope by the method for simple curves.",
    "Use the method to find extremes, and say why it was not yet calculus.",
  ],
  lesson: md`
> **In simple words.** Fermat found a way to locate the highest or lowest point of a curve. He changed a quantity by a tiny amount, compared the results, and then let the tiny amount shrink to nothing. The same trick gave the slope of a curve at a point. It was a step on the road to the modern rate of change.

## The hilltop idea

Think of rolling a ball over the top of a hill. At the very top, a tiny step either way barely changes the height. On the slopes the height changes quickly with each step.

So at a highest or lowest point, a tiny nudge makes almost no difference. Fermat turned this simple observation into a method with algebra.

## Splitting 10 for the biggest product

Split the number 10 into two parts so that their product is as big as possible. If one part is $a$, the other is $10 - a$, and the product is $a(10-a)$.

Try a few: $2 \times 8 = 16$, $4 \times 6 = 24$, $5 \times 5 = 25$, $6 \times 4 = 24$. The best seems to be 5 and 5.

Fermat's method finds this without guessing. Nudge $a$ to $a + e$, where $e$ is a tiny amount. The other part becomes $10 - a - e$. The new product is

$$(a+e)(10-a-e) = a(10-a) + e(10-2a) - e^2.$$

At the best point, the new product should be almost the same as the old one. Fermat wrote this as "adequal" (nearly equal, written $\sim$):

$$a(10-a) + e(10-2a) - e^2 \;\sim\; a(10-a).$$

Cancel the common term. What is left is $e(10-2a) - e^2 \sim 0$. Divide everything by $e$, which is allowed while $e$ is not zero:

$$10 - 2a - e \sim 0.$$

Now throw away the terms that still contain $e$, as if $e$ were zero. We get $10 - 2a = 0$, so $a = 5$. The two parts are 5 and 5, and the product is 25.

## The same trick finds slopes

A tangent is a straight line that just touches a curve at one point, like a ruler laid against a wheel. Its slope tells how steeply the curve is rising there.

Let us find the slope of the curve $y = x^2$ at the point where $x = 3$. Nudge $x$ to $x + e$. The curve goes from height $x^2$ to $(x+e)^2$. The rise is

$$(x+e)^2 - x^2 = 2xe + e^2.$$

Rise over run, with run $e$, is $2x + e$. Now let $e$ shrink to nothing and we get slope $2x$. At $x = 3$ the slope is 6.

The tangent line passes through $(3, 9)$ with slope 6, so $y = 6x - 9$. Check: at $x=3$ this gives $18 - 9 = 9$.

For $y = x^3$ the same steps give $\frac{(x+e)^3 - x^3}{e} = 3x^2 + 3xe + e^2$, which becomes $3x^2$. At $x = 2$ the slope is 12.

> **Try it.** Split 10 into two parts so that the product of one part and the square of the other is as large as possible. First try whole numbers. Then see how the method would help you find the exact answer.

## The same idea in other places

The method also finds the largest area and the shortest path. Later, Fermat used a related idea about light: he argued that light takes the path that needs the least time, and this explained how it bends in glass. People wanted such answers for the best choice in a problem, and for lenses.

## Was this calculus?

Not yet. Fermat had a working method. But he lacked a clear idea of a limit (a number that values get closer and closer to). He also lacked general rules and a link between slopes and areas.

Dividing by $e$ and then setting $e = 0$ puzzled readers. How can a number be nonzero and then zero? Clear answers took two more centuries.

:::detailed
### Fermat's own version with the subtangent

Fermat used the word *adaequalitas* (adequality). Historians note that he took the idea from Bachet's Latin edition of Diophantus, where it renders a Greek word for "approximately equal". Fermat's main text on this, *Methodus ad disquirendam maximam et minimam*, was sent to Mersenne and others around 1636 to 1638. It was only printed after his death. Dates and the order of events are discussed by historians.

For tangents, Fermat worked with the **subtangent** (the length along the $x$-axis from the foot of the point to where the tangent meets the axis). For the parabola $y = x^2$ and the point $(a, a^2)$, let the subtangent be $s$. A point on the tangent above $x = a - e$ has height $a^2 \frac{s - e}{s}$ by similar triangles. This is slightly smaller than the curve's height $(a-e)^2$, because the parabola curves above its tangent. Fermat treated the two heights as adequal:

$$(a-e)^2 \sim a^2\,\frac{s-e}{s}.$$

Multiply by $s$ and expand: $s a^2 - 2aes + se^2 \sim sa^2 - a^2 e$. Cancel and divide by $e$: $-2as + se \sim -a^2$. Discard the $e$ term: $s = a/2$. The slope is then $a^2/s = 2a$, matching the modern result.

### Modern reading

In modern language, Fermat's discarding of $e$ is the limit of the difference quotient, so his result is the derivative (the slope function) of a polynomial. The condition "the coefficient of $e$ is zero" is the familiar rule that at a smooth maximum the derivative is zero. This rule only finds *candidates*: at $f'(x) = 0$ the point could be a maximum, a minimum or neither (for example $x^3$ at 0).

### Context and dispute

Descartes saw Fermat's method as too unclear, and the two men had a sharp dispute in 1637 to 1638. Fermat answered by supplying more examples. Later authors, such as Roberval, Barrow, Newton and Leibniz, gave more general and more careful forms. Some historians describe Fermat as a forerunner of the derivative, and others emphasise how much was still missing. We have not covered those debates here.
:::

## Quick check

1. Split 20 into two parts with the biggest product. What is the product? ||| The parts are 10 and 10, and the product is 100.
2. What is the slope of $y = x^2$ at $x = 5$? ||| The slope is $2x = 10$.
3. Why was Fermat's method not yet calculus? ||| It lacked a clear idea of a limit and general rules. Dividing by $e$ and then setting $e=0$ was not fully justified.
`,
  problems: [
    {
      id: "fermat-tangents-split20",
      kind: "numeric",
      level: 1,
      prompt: md`Split $20$ into two parts whose product is as large as possible. What is that product?`,
      answer: 100,
      hints: ["Call the parts $a$ and $20-a$.", "The best split is into equal parts."],
      solution: md`The product is $a(20-a)$. Nudging gives $e(20-2a)-e^2$, so divide by $e$ and set $e=0$: $20-2a=0$, $a=10$. The product is $10\times10=100$.`,
    },
    {
      id: "fermat-tangents-slope-sq",
      kind: "numeric",
      level: 1,
      prompt: md`Using Fermat's nudge $x \to x+e$, find the slope of $y=x^2$ at $x=5$.`,
      answer: 10,
      hints: ["Compute $((x+e)^2-x^2)/e$.", "Then let $e$ shrink to zero."],
      solution: md`$((x+e)^2-x^2)/e = 2x+e \to 2x$. At $x=5$ the slope is $10$.`,
    },
    {
      id: "fermat-tangents-slope-cube",
      kind: "numeric",
      level: 2,
      prompt: md`Find the slope of $y=x^3$ at $x=2$.`,
      answer: 12,
      hints: ["Expand $(x+e)^3 = x^3+3x^2e+3xe^2+e^3$.", "Divide by $e$ and drop the $e$ terms."],
      solution: md`$((x+e)^3-x^3)/e = 3x^2+3xe+e^2 \to 3x^2$. At $x=2$ this is $3\cdot4=12$.`,
    },
    {
      id: "fermat-tangents-intercept",
      kind: "numeric",
      level: 3,
      prompt: md`The tangent to $y=x^2$ at $x=3$ is a straight line. At what $y$-value does it cross the $y$-axis?`,
      answer: -9,
      hints: ["The slope at $x=3$ is $6$.", "The line passes through $(3,9)$."],
      solution: md`Slope $6$ through $(3,9)$: $y-9=6(x-3)$, so $y=6x-9$. At $x=0$, $y=-9$.`,
    },
    {
      id: "fermat-tangents-why-divide",
      kind: "choice",
      level: 2,
      prompt: md`In Fermat's method, why is it allowed to divide by $e$ before setting $e=0$?`,
      options: [
        "Because $e$ is always exactly zero.",
        "Because dividing by zero is fine in algebra.",
        "Because $e$ is treated as nonzero while dividing, and only dropped afterwards.",
        "Because the answer does not depend on $e$.",
      ],
      correct: 2,
      hints: ["You cannot divide by zero."],
      solution: md`Fermat treats $e$ as tiny but nonzero when dividing, then discards leftover $e$ terms. This logic puzzled critics and was only fully justified with limits.`,
    },
    {
      id: "fermat-tangents-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`For splitting $b$ into $a$ and $b-a$, nudging $a$ to $a+e$ and dividing by $e$ leaves $b-2a-e$. Setting $e=0$, write the expression that must equal zero at the maximum.`,
      answer: "b-2*a",
      variables: ["a", "b"],
      hints: ["Drop the $e$ term."],
      solution: md`Dropping $-e$ leaves $b-2a$. Setting it to zero gives $a=b/2$.`,
    },
    {
      id: "fermat-tangents-symbolic-slope",
      kind: "symbolic",
      level: 1,
      prompt: md`Write the slope of $y=x^2$ at the point $x=a$.`,
      answer: "2*a",
      variables: ["a"],
      hints: ["Rise over run is $2a+e$ before $e$ shrinks."],
      solution: md`$((a+e)^2-a^2)/e=2a+e\to2a$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Nudge", tex: "x\\to x+e,\\ e \\text{ tiny}" },
      { name: "Slope of x squared", tex: "\\frac{(x+e)^2-x^2}{e}=2x+e\\ \\to\\ 2x" },
      { name: "Slope of x cubed", tex: "\\frac{(x+e)^3-x^3}{e}=3x^2+3xe+e^2\\ \\to\\ 3x^2" },
      { name: "Split b for maximum product", tex: "a(b-a)\\ \\text{is largest at}\\ a=\\tfrac b2" },
    ],
    keyIdeas: [
      "At a highest or lowest point, a tiny nudge changes the value almost not at all.",
      "Steps: nudge by $e$, set adequal, cancel, divide by $e$, then drop terms with $e$.",
      "The same steps give the slope of a tangent.",
      "Fermat had a working method, not the full idea of a limit.",
    ],
    pitfalls: [
      "A zero slope marks a candidate for a maximum or minimum, not a guarantee of one.",
      "Do not set $e=0$ before dividing by $e$.",
      "Fermat's method is not the same as modern calculus.",
    ],
  },
  glossary: [
    {
      term: "Adequality",
      plain: "Fermat's word for two quantities that are nearly equal, used before dropping a tiny amount.",
      definition: "Fermat's technique of setting two expressions approximately equal, cancelling, dividing by a small quantity, and then discarding the small quantity.",
      etymology: "From Latin adaequalitas, meaning a making equal.",
      origin: "Used by Fermat around 1636; historians trace the term to Bachet's edition of Diophantus.",
    },
    {
      term: "Subtangent",
      plain: "The length along the horizontal axis between a point's foot and where the tangent line meets the axis.",
      definition: "For a point on a curve, the horizontal distance from the foot of its ordinate to the place where the tangent crosses the $x$-axis.",
      etymology: "From Latin sub (under) and tangent.",
      origin: "Used in the 1600s by Fermat, Descartes and Roberval to describe tangent lines.",
    },
    {
      term: "Extremum",
      plain: "A highest or lowest value of a quantity.",
      definition: "A maximum or minimum value of a quantity, possibly only locally.",
      etymology: "From Latin extremus, meaning outermost.",
    },
    {
      term: "Secant line",
      plain: "A straight line that cuts a curve at two points.",
      definition: "A line through two points on a curve; its slope is the rise over run between them, and it approaches the tangent as the points merge.",
      etymology: "From Latin secare, meaning to cut.",
    },
  ],
});
