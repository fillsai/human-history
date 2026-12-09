import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fundamental-theorem-calculus",
  title: "The Fundamental Theorem of Calculus",
  strand: "analysis",
  era: "calculus",
  year: 1670,
  yearNote: "Barrow (1670) proved a geometric version; Newton (1666) and Leibniz (1675) made it general.",
  origin: "Barrow, Newton and Leibniz",
  prerequisites: ["integral-concept","derivative-concept"],
  difficulty: 3,
  summary: "Derivatives and integrals are inverse operations.",
  minutes: 30,
  objectives: [
    "Explain that the rate of change of the area under a curve is the height of the curve.",
    "Compute a definite integral by finding an antiderivative and subtracting its values at the ends.",
    "Use the theorem to differentiate an accumulated area, with care about the stated hypotheses.",
  ],
  lesson: md`
> **In simple words.** The fundamental theorem (a fact that has been proved) says two big tools undo each other. The rate of change of the area under a curve is the height of the curve. So to find an area, you look for a formula whose slope matches the curve. Barrow proved a geometric form around 1670, and Newton and Leibniz made it general.

## Two jobs that look unrelated

You now know two ideas. The derivative (how fast something changes at one moment) finds slopes and speeds. The integral (a total built from tiny pieces) finds areas and distances.

They seem to be different jobs. One cuts a curve down to a local slope. The other piles up many strips into a total. Finding an area by adding strips is slow work, as the last lesson showed for $x^2$.

The surprise is that the two jobs are opposites. Each one undoes the other. That fact lets you find areas in a few lines.

## The bath and the tap

Picture a bath filling. The tap's flow rate is how many litres per minute run in. The amount of water in the bath is the total of all the flow so far.

Now ask two questions. How fast is the water amount growing at a given moment? It is growing at exactly the tap's flow rate right now. And how much water is in the bath after 10 minutes? It is the total of the flow.

So the rate of growth of the total is the flow. That is the first half of the theorem. Draw the flow rate as a graph. The water amount is the area under it. The area grows, at each moment, at a speed equal to the height of the graph.

## An area that grows

Let $f(t) = 3t^2$. Let $A(x)$ be the area under this curve from $t = 0$ to $t = x$. Push $x$ a tiny bit to the right, by $h$. A thin new strip is added. It is about $f(x)$ high and $h$ wide, so

$$A(x+h) - A(x) \approx f(x)\cdot h, \qquad \text{so} \qquad \frac{A(x+h) - A(x)}{h} \approx f(x).$$

The left side is a difference quotient, which settles toward the derivative $A'(x)$. So $A'(x) = f(x)$: the rate of growth of the area is the height of the curve.

Check with a formula. The derivative of $x^3$ is $3x^2$. So $x^3$ has exactly the slope $3x^2$, the height of the curve. Since the area $A(0)$ is 0 and $0^3 = 0$ too, the area must be $A(x) = x^3$.

## The shortcut for areas

A formula $F$ whose derivative is $f$ is called an **antiderivative** of $f$. Here $F(x) = x^3$ is an antiderivative of $3x^2$.

The second half of the theorem says: to find the area under $f$ from $a$ to $b$, find any antiderivative $F$ and compute

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Worked example. Find the area under $y = 3x^2 + 1$ from $x = 0$ to $x = 2$. An antiderivative is $F(x) = x^3 + x$, since its slope is $3x^2 + 1$. Then

$$F(2) - F(0) = (8 + 2) - (0 + 0) = 10.$$

That took two lines. By adding strips you would need an exact formula for sums and a limit.

Any antiderivative works. $x^3 + x + 5$ would give $(8+2+5) - 5 = 10$ too, because a constant cancels in the subtraction.

> **Try it.** Find the area under $y = 2x$ from $x = 1$ to $x = 3$. Use the antiderivative $x^2$. Then check with geometry: the shape is a trapezoid (a four-sided shape with two parallel sides).

## Who found it

Nobody discovered the theorem in a flash. Before the 1660s, mathematicians such as Fermat, Torricelli and Gregory had met pieces of the link. Isaac Barrow, Newton's teacher at Cambridge, proved a geometric version in his *Lectiones geometricae* (1670).

Newton, around 1666, and Leibniz, around 1675, turned it into a general method with algorithms and notation, and so made calculus a tool anyone could use. Historians stress that the theorem emerged from several people, and the credit is shared.

:::detailed
### A closer look

**Precise statements.** Let $f$ be continuous on $[a,b]$.

*Part 1.* The function $A(x) = \int_a^x f(t)\,dt$ is differentiable on $(a,b)$, and $A'(x) = f(x)$. The hypothesis of continuity matters: for a function with a jump, the accumulated area has a corner there and is not differentiable at the jump.

*Part 2.* If $F$ is any function with $F' = f$ on $[a,b]$, then $\int_a^b f(x)\,dx = F(b) - F(a)$. (The theorem holds under weaker conditions too, such as $f$ being merely Riemann integrable, but the statement is more delicate.)

**Sketch of Part 1.** For $h > 0$, $A(x+h) - A(x) = \int_x^{x+h} f(t)\,dt$. Because $f$ is continuous, on $[x, x+h]$ it lies between its smallest and largest values $m_h$ and $M_h$, so the integral is between $m_h h$ and $M_h h$. Dividing by $h$ gives a number between $m_h$ and $M_h$, and both tend to $f(x)$ as $h \to 0$ by continuity. The argument for $h<0$ is similar. This is a sketch: it relies on the existence of the integral and on a continuous function attaining its extreme values.

**Why a constant cancels.** If $F' = G'$ on an interval then $F - G$ has derivative 0, so it is constant (this uses the mean value theorem). Hence any two antiderivatives differ by a constant, and $F(b) - F(a)$ does not depend on the choice.

**Chain-rule version.** If $u(x)$ is differentiable, then $\frac{d}{dx}\int_a^{u(x)} f(t)\,dt = f(u(x))\,u'(x)$. For example, $\frac{d}{dx}\int_0^{x^2} t\,dt = x^2 \cdot 2x = 2x^3$. Check: $\int_0^{x^2} t\,dt = \tfrac{x^4}{2}$, whose derivative is $2x^3$.

**Not every antiderivative is a nice formula.** The function $e^{-x^2}$ is continuous, so it has an antiderivative $\int_0^x e^{-t^2}dt$, but no formula built from the usual elementary functions gives it (a theorem of Liouville, 1830s).

**History caveats.** Barrow's proof is geometric and does not use the modern notation. Some historians argue the idea was also implicit in work by James Gregory (1668). Claims that one person alone found it are oversimplified.
:::

## Quick check

1. Find an antiderivative of $4x^3$. ||| $x^4$, because its derivative is $4x^3$. Any $x^4 + C$ also works.
2. Compute $\int_1^3 2x\,dx$. ||| With $F(x) = x^2$: $F(3) - F(1) = 9 - 1 = 8$.
3. Let $A(x)$ be the area under a curve $y = f(t)$ from 0 to $x$. What is $A'(x)$? ||| It is $f(x)$, the height of the curve at $x$.
`,
  problems: [
    {
      id: "fundamental-theorem-calculus-basic-area",
      kind: "numeric",
      level: 1,
      prompt: md`Use an antiderivative to compute $\int_1^3 2x\,dx$.`,
      answer: 8,
      hints: ["An antiderivative of $2x$ is $x^2$.", "Compute $F(3) - F(1)$."],
      solution: md`With $F(x) = x^2$: $F(3) - F(1) = 9 - 1 = 8$. Geometry agrees: the region is a trapezoid with parallel sides 2 and 6 and width 2, area $\tfrac{2+6}{2}\cdot 2 = 8$.`,
    },
    {
      id: "fundamental-theorem-calculus-polynomial-area",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $\int_0^2 (3x^2 + 1)\,dx$.`,
      answer: 10,
      hints: ["An antiderivative of $3x^2$ is $x^3$, and of $1$ is $x$."],
      solution: md`$F(x) = x^3 + x$. Then $F(2) - F(0) = 10 - 0 = 10$.`,
    },
    {
      id: "fundamental-theorem-calculus-sine-area",
      kind: "numeric",
      level: 3,
      prompt: md`The derivative of $-\cos x$ is $\sin x$. Use this to find the area under $y = \sin x$ from $x = 0$ to $x = \pi$.`,
      answer: 2,
      hints: ["Take $F(x) = -\\cos x$.", "$\\cos \\pi = -1$ and $\\cos 0 = 1$."],
      solution: md`$F(\pi) - F(0) = -\cos\pi - (-\cos 0) = 1 + 1 = 2$.`,
    },
    {
      id: "fundamental-theorem-calculus-area-function",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $A(x)$ be the area under $y = 3t^2$ from $t = 0$ to $t = x$. Write $A(x)$ as a formula in $x$.`,
      answer: "x^3",
      variables: ["x"],
      hints: ["Find a formula whose derivative is $3x^2$ and which is 0 at $x = 0$."],
      solution: md`$\frac{d}{dx}x^3 = 3x^2$ and $0^3 = 0$, so $A(x) = x^3$.`,
    },
    {
      id: "fundamental-theorem-calculus-derivative-of-area",
      kind: "symbolic",
      level: 3,
      prompt: md`Let $A(x) = \int_0^{x^2} t\,dt$. Write $A'(x)$.`,
      answer: "2*x^3",
      variables: ["x"],
      hints: ["You can first compute $A(x)$ with an antiderivative of $t$, then differentiate.", "An antiderivative of $t$ is $t^2/2$."],
      solution: md`$A(x) = \frac{(x^2)^2}{2} - 0 = \frac{x^4}{2}$. So $A'(x) = 2x^3$. The chain-rule form gives the same: $f(x^2)\cdot 2x = x^2 \cdot 2x$.`,
    },
    {
      id: "fundamental-theorem-calculus-meaning",
      kind: "choice",
      level: 1,
      prompt: md`If $A(x)$ is the area under a curve $y = f(t)$ from a fixed start to $x$, what is the rate of change of $A$?`,
      options: ["The total area so far", "The height $f(x)$ of the curve at $x$", "Always zero", "The width of the area"],
      correct: 1,
      hints: ["Think of the bath: how fast does the amount grow?"],
      solution: md`Adding a thin strip of width $h$ adds about $f(x)h$ of area, so $A$ grows at rate $f(x)$.`,
    },
    {
      id: "fundamental-theorem-calculus-constant",
      kind: "choice",
      level: 2,
      prompt: md`You compute $\int_a^b f(x)\,dx$ using the antiderivative $F(x) + 7$ instead of $F(x)$. What happens to the answer?`,
      options: ["It increases by 7", "It decreases by 7", "It is unchanged", "It doubles"],
      correct: 2,
      hints: ["Compute $(F(b)+7) - (F(a)+7)$."],
      solution: md`The two 7s cancel in the subtraction, so the answer is the same $F(b) - F(a)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Part 1: derivative of accumulated area", tex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)", note: "For f continuous." },
      { name: "Part 2: evaluating integrals", tex: "\\int_a^b f(x)\\,dx = F(b) - F(a),\\quad F' = f" },
      { name: "Chain-rule version", tex: "\\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\,u'(x)" },
    ],
    keyIdeas: [
      "Differentiating and integrating undo each other.",
      "To find an area, find an antiderivative and subtract its values at the ends.",
      "Any two antiderivatives differ by a constant, which cancels.",
    ],
    pitfalls: [
      "Finding an area and finding a slope are opposite tasks, not the same task.",
      "Continuity matters: a jump in the curve means the accumulated area has a corner there.",
    ],
  },
  glossary: [
    { term: "antiderivative", plain: "A formula whose slope at every point equals a given formula.", definition: "A function $F$ with $F' = f$. Any two antiderivatives of $f$ on an interval differ by a constant.", etymology: "Anti- from Greek, 'against, opposite', plus derivative." },
    { term: "accumulation function", plain: "A formula giving the total area collected so far, as a moving end point slides along.", definition: "The function $A(x) = \\int_a^x f(t)\\,dt$, which by the fundamental theorem satisfies $A' = f$ when $f$ is continuous.", etymology: "Latin accumulare, 'to heap up'." },
    { term: "Barrow's theorem", plain: "Isaac Barrow's geometric proof, around 1670, that finding areas and finding tangents are inverse tasks.", definition: "A geometric form of the fundamental theorem in Barrow's Lectiones geometricae (1670), without modern notation.", origin: "Isaac Barrow, first Lucasian professor at Cambridge and Newton's teacher." },
  ],
});
