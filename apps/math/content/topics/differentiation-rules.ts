import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "differentiation-rules",
  title: "Differentiation Rules and Leibniz Notation",
  strand: "analysis",
  era: "calculus",
  year: 1684,
  yearNote: "Leibniz, Nova Methodus, 1684.",
  origin: "Gottfried Leibniz",
  prerequisites: ["derivative-concept"],
  difficulty: 3,
  summary: "Product, quotient and chain rules.",
  minutes: 30,
  objectives: [
    "Explain what $\\tfrac{dy}{dx}$ means and why the product, quotient and chain rules have the shape they do.",
    "Compute derivatives of products, quotients and nested functions with real numbers.",
    "Use the rules to find the slope of a curve at a point.",
  ],
  lesson: md`
> **In simple words.** A derivative (the rate at which something changes, or the slope of a curve) can be worked out from scratch, but that is slow. Leibniz found short rules for sums, products, quotients and nested functions. His notation $\tfrac{dy}{dx}$ made the rules easy to write and to remember.

## Why we want rules

You already know that the derivative of $x^2$ is $2x$, and of $x^3$ is $3x^2$. In general the **power rule** says that the derivative of $x^n$ is $n x^{n-1}$. Each of these needed some work with tiny steps.

Real problems mix pieces together. A curve might be $x^2$ times $(3x+1)$, or one expression divided by another, or one expression inside another. Rules tell us how to handle such combinations without starting over.

Write $f'(x)$ for the derivative of $f$. We use two simple rules first:

- **Constant multiple.** The derivative of $c\,f$ is $c\,f'$. So the derivative of $5x^2$ is $10x$.
- **Sum.** The derivative of $f+g$ is $f'+g'$. So the derivative of $x^3 + 4x$ is $3x^2 + 4$.

## Leibniz notation

Leibniz thought of a tiny change in $x$ and called it $dx$. The matching tiny change in $y$ is $dy$. The slope is then the ratio of the two:

$$\frac{dy}{dx}.$$

Read it as "the change in $y$ per change in $x$." It looks like a fraction, and it behaves a lot like one. That is why the notation is so handy. It is still the one used in school and in science today.

Newton, working separately, used dots for rates of change. Leibniz's version won in most places because it makes the rules almost write themselves.

## The product rule

Take two changing quantities, $f$ and $g$, and multiply them. How fast does $f\,g$ change? A common guess is $f'g'$. That is wrong.

Picture a rectangle with sides $f$ and $g$. Its area is $f\,g$. If the sides grow a little, the area gains a strip along each side, plus a tiny corner. The corner is so small that it can be ignored. So

$$(fg)' = f'g + fg'.$$

Worked example. Let $f = x^2$ and $g = 3x+1$. Then $f' = 2x$ and $g' = 3$.

$$(fg)' = 2x(3x+1) + x^2\cdot 3 = 6x^2 + 2x + 3x^2 = 9x^2 + 2x.$$

Check by multiplying first: $fg = 3x^3 + x^2$, whose derivative is $9x^2 + 2x$. It matches.

## The quotient rule

For one thing divided by another, the rule is

$$\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}.$$

Worked example. Let $f = x$ and $g = x+1$. Then $f'=1$ and $g'=1$.

$$\left(\frac{x}{x+1}\right)' = \frac{1\cdot(x+1) - x\cdot 1}{(x+1)^2} = \frac{1}{(x+1)^2}.$$

At $x = 1$ the slope is $\tfrac14$.

## The chain rule

Sometimes one change feeds into another. Say $y$ depends on $u$, and $u$ depends on $x$. Then a small change in $x$ changes $u$, which changes $y$. In Leibniz's notation, the rates multiply:

$$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}.$$

It looks like the $du$ cancels, which is a good way to remember it.

Worked example. Let $y = (3x+1)^5$. Put $u = 3x+1$, so $y = u^5$. Then $\tfrac{dy}{du} = 5u^4$ and $\tfrac{du}{dx} = 3$. So

$$\frac{dy}{dx} = 5(3x+1)^4\cdot 3 = 15(3x+1)^4.$$

Think of gears. One gear turns 3 times for each turn of the handle. A second gear turns 5 times for each turn of the first. So the second turns $3\times 5 = 15$ times per turn of the handle.

> **Try it.** Find the slope of $y = (2x+1)^3$ at $x = 1$. Use $u = 2x+1$. You should get $3u^2\cdot 2 = 3\cdot 9\cdot 2 = 54$.

## A bit of history

Gottfried Leibniz published his method in 1684 in a short paper in the journal *Acta Eruditorum*. Its title begins *Nova Methodus pro Maximis et Minimis*, which means "A new method for maxima and minima." It gave rules for sums, products, quotients, powers and roots. It was brief and hard to follow, and students learned the method mostly from later books.

Leibniz and Newton found calculus independently. A long quarrel about who was first followed. Historians now agree that each worked it out on his own.

:::detailed
### Where the rules come from

**Definition.** $f'(x) = \lim_{h\to 0}\tfrac{f(x+h)-f(x)}{h}$ when this limit exists.

**Product rule, proof.** Write
$$\frac{f(x+h)g(x+h)-f(x)g(x)}{h} = \frac{f(x+h)-f(x)}{h}\,g(x+h) + f(x)\,\frac{g(x+h)-g(x)}{h}.$$
Let $h\to 0$. Since $g$ is differentiable, it is continuous, so $g(x+h)\to g(x)$. The limit is $f'g + fg'$.

**Leibniz's version.** In differentials, $d(xv) = x\,dv + v\,dx$. Leibniz had expanded $(x+dx)(v+dv) - xv = x\,dv + v\,dx + dx\,dv$ and dropped $dx\,dv$ as negligible next to the other terms. In the modern limit proof, this corresponds to the corner of the rectangle vanishing faster than the strips.

**Quotient rule.** Apply the product rule to $f\cdot g^{-1}$, using $(g^{-1})' = -g'/g^2$, which itself follows from differentiating $g\cdot g^{-1} = 1$. The rule needs $g(x)\neq 0$.

**Chain rule, statement.** If $g$ is differentiable at $x$ and $f$ is differentiable at $g(x)$, then $(f\circ g)'(x) = f'(g(x))\,g'(x)$. The simple proof "divide and cancel $\Delta u$" fails when $\Delta u = 0$ for small steps $\Delta x$; a correct proof defines an auxiliary function to avoid dividing by zero.

**Caveats on history.** Leibniz's 1684 paper is traditionally credited with the first published statement of the product and quotient rules in this form. The paper is said to contain misprints in some formulas, and the chain rule appears only implicitly through his differential notation. Newton had his own fluxion methods from the 1660s, but they were published later, and the exact priority questions have been argued for centuries. Leibniz's notation $dx$, $dy$ and the integral sign $\int$ are his own inventions.
:::

## Quick check

1. What is the derivative of $x^2(x+3)$? ||| $2x(x+3) + x^2\cdot 1 = 3x^2 + 6x$.
2. Which is correct: $(fg)' = f'g'$ or $(fg)' = f'g + fg'$? ||| The second one. The first is a common mistake.
3. Use the chain rule on $y=(x^2+1)^4$. ||| $\tfrac{dy}{dx} = 4(x^2+1)^3\cdot 2x = 8x(x^2+1)^3$.
`,
  problems: [
    {
      id: "differentiation-rules-product-slope",
      kind: "numeric",
      level: 2,
      prompt: md`Let $y = x^2(3x+1)$. Use the product rule to find the slope $\dfrac{dy}{dx}$ at $x=2$.`,
      answer: 40,
      hints: ["$(fg)'=f'g+fg'$ with $f=x^2$, $g=3x+1$.", "The derivative is $9x^2+2x$."],
      solution: md`$y' = 2x(3x+1) + 3x^2 = 9x^2+2x$. At $x=2$: $9\cdot 4 + 4 = 40$.`,
    },
    {
      id: "differentiation-rules-chain",
      kind: "symbolic",
      level: 2,
      prompt: md`Find the derivative of $(3x+1)^5$ with respect to $x$.`,
      answer: "15*(3*x+1)^4",
      variables: ["x"],
      hints: ["Let $u=3x+1$.", "$\\tfrac{dy}{du}=5u^4$ and $\\tfrac{du}{dx}=3$."],
      solution: md`$\dfrac{dy}{dx} = 5(3x+1)^4\cdot 3 = 15(3x+1)^4$.`,
    },
    {
      id: "differentiation-rules-which-product",
      kind: "choice",
      level: 1,
      prompt: md`Which formula is the product rule?`,
      options: ["$(fg)' = f'g'$", "$(fg)' = f'g - fg'$", "$(fg)' = f'g + fg'$", "$(fg)' = f' + g'$"],
      correct: 2,
      hints: ["Each factor is differentiated in turn while the other stays as it is."],
      solution: md`$(fg)' = f'g + fg'$. The product of derivatives $f'g'$ is the common wrong guess, and the sum rule is for $f+g$, not $fg$.`,
    },
    {
      id: "differentiation-rules-quotient",
      kind: "numeric",
      level: 2,
      prompt: md`Find the slope of $y=\dfrac{x}{x+1}$ at $x=1$. Give a decimal.`,
      answer: 0.25,
      hints: ["$(f/g)'=\\dfrac{f'g-fg'}{g^2}$.", "The derivative simplifies to $\\dfrac1{(x+1)^2}$."],
      solution: md`$y' = \dfrac{1\cdot(x+1) - x\cdot 1}{(x+1)^2} = \dfrac1{(x+1)^2}$. At $x=1$ this is $\tfrac14 = 0.25$.`,
    },
    {
      id: "differentiation-rules-product-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Differentiate $x^3(x+2)$ and give the simplified result.`,
      answer: "4*x^3+6*x^2",
      variables: ["x"],
      hints: ["Product rule: $3x^2(x+2)+x^3\\cdot 1$.", "You can also multiply out first: $x^4+2x^3$."],
      solution: md`$x^3(x+2) = x^4 + 2x^3$, so the derivative is $4x^3 + 6x^2$. The product rule gives $3x^2(x+2)+x^3 = 4x^3+6x^2$ as well.`,
    },
    {
      id: "differentiation-rules-sqrt-chain",
      kind: "numeric",
      level: 3,
      prompt: md`Let $y=\sqrt{x^2+1}$. Find $\dfrac{dy}{dx}$ at $x=2$. Round to 3 decimals.`,
      answer: 0.894,
      tolerance: 0.001,
      hints: ["Write $y=u^{1/2}$ with $u=x^2+1$.", "$\\tfrac{dy}{dx}=\\tfrac12 u^{-1/2}\\cdot 2x$."],
      solution: md`$\dfrac{dy}{dx} = \dfrac12(x^2+1)^{-1/2}\cdot 2x = \dfrac{x}{\sqrt{x^2+1}}$. At $x=2$: $\dfrac{2}{\sqrt5} \approx 0.894$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Power rule", tex: "\\frac{d}{dx}x^n = n x^{n-1}" },
      { name: "Product rule", tex: "(fg)' = f'g + fg'" },
      { name: "Quotient rule", tex: "\\left(\\frac fg\\right)' = \\frac{f'g - fg'}{g^2}", note: "Needs g not equal to 0." },
      { name: "Chain rule", tex: "\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}" },
    ],
    keyIdeas: [
      "Leibniz notation dy/dx is the slope as a ratio of tiny changes.",
      "The product rule has two terms; the extra corner of the rectangle is negligible.",
      "The chain rule multiplies rates, like gears.",
    ],
    pitfalls: [
      "The derivative of a product is not the product of the derivatives.",
      "In the quotient rule the order matters: f'g minus fg', not the other way round.",
      "Forgetting the inner derivative in the chain rule.",
    ],
  },
  glossary: [
    { term: "Leibniz notation", plain: "Writing a slope as dy over dx, the tiny change in y per tiny change in x.", definition: "The notation $\\tfrac{dy}{dx}$ for the derivative, with differentials $dx$ and $dy$.", origin: "Introduced by Gottfried Leibniz in the 1670s and published in 1684." },
    { term: "product rule", plain: "The rule that finds the slope of two changing things multiplied together.", definition: "$(fg)' = f'g + fg'$.", origin: "Published in Leibniz's 1684 paper in differential form." },
    { term: "quotient rule", plain: "The rule that finds the slope of one changing thing divided by another.", definition: "$(f/g)' = (f'g - fg')/g^2$ where $g\\neq0$.", origin: "Given in Leibniz's 1684 paper." },
    { term: "chain rule", plain: "The rule that finds the slope when one change feeds into another.", definition: "$(f\\circ g)'(x) = f'(g(x))\\,g'(x)$.", origin: "Implicit in Leibniz's differential notation; no single inventor is clear." },
  ],
});
