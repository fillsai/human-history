import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "distribution-theory",
  title: "Distributions",
  strand: "analysis",
  era: "modern",
  year: 1945,
  yearNote: "Schwartz, 1945-1950.",
  origin: "Laurent Schwartz",
  prerequisites: ["fourier-series","lebesgue-measure","functional-analysis"],
  difficulty: 5,
  summary: "Generalised functions.",
  minutes: 30,
  objectives: [
    "Explain how a distribution is tested by averaging it against smooth functions.",
    "Compute the pairing of the delta and its slopes with a given smooth function.",
    "Use the integration-by-parts rule to find the slope of a step or a corner.",
  ],
  lesson: md`
> **In simple words.** Some useful objects, like an infinitely sharp spike, are not ordinary functions. Laurent Schwartz made them respectable by asking what they do when you average them against smooth functions. That one idea lets you take slopes of things that have jumps and corners.

## Two things that break the old rules

Picture a light switch. For all times before zero the value is 0, and from time zero on the value is 1. This is the **Heaviside step**, and we call it $H(x)$. It jumps at $x = 0$.

What is the slope of $H$? Away from zero the graph is flat, so the slope is 0. At the jump the graph climbs by 1 in no distance at all. No ordinary number can be that slope.

Now think of a hammer blow. A huge force acts for a tiny time, and the total push is 1. Physicists wrote this as the **Dirac delta**, $\delta(x)$. They said it is 0 everywhere except at $x = 0$, and it has total area 1.

No ordinary function does that. A function that is 0 except at one point has total area 0. For decades engineers used these symbols anyway, and they got right answers. Schwartz explained why.

## Test it by averaging

You cannot see a single grain of sand on a scale, but you can still say how much it weighs. Schwartz used the same trick. Do not ask for the value of the object at a point. Ask what it does to a smooth **test function** $\varphi$. This is a function that can be differentiated as often as you like, and is 0 outside some bounded stretch.

For an ordinary function $f$, the averaging is the area under $f(x)\varphi(x)$. We write it $\langle f, \varphi\rangle$:

$$\langle f,\varphi\rangle = \int_{-\infty}^{\infty} f(x)\,\varphi(x)\,dx.$$

Here the integral (the signed area under a graph) just adds up $f\varphi$ over the whole line. The new idea is to allow any rule that turns each test function into a number, as long as the rule is linear. The delta is defined by

$$\langle \delta,\varphi\rangle = \varphi(0).$$

So the delta is the rule that reads off the value of $\varphi$ at zero. It is not a function with a big value at a point.

### Why that rule is sensible

Squeeze a rectangle of width $\varepsilon$ and height $1/\varepsilon$. Its area is always 1. Average a test function against it. Take $\varphi(x) = x^2 + 3$ and width $0.2$, so the height is 5. The average is

$$5\int_{-0.1}^{0.1}(x^2+3)\,dx = 5\left(\tfrac{2(0.1)^3}{3} + 0.6\right) \approx 3.0033.$$

With width 0.02 you get about 3.00003. As the width shrinks, the answer heads to $\varphi(0) = 3$. The delta is the limit of these spikes, seen through the test.

> **Try it.** A rectangle has width 0.01 and area 1, so its height is 100. Now squeeze the width toward zero while the area stays 1. What happens to the height, and what happens to the area?

## Slopes of jumps

How do we define the slope (the derivative, which measures how steeply a graph rises) of such an object? Use the rule that works for smooth functions. For a smooth $f$ and a test function $\varphi$ that is 0 far away, integration by parts gives

$$\int f'\,\varphi\,dx = -\int f\,\varphi'\,dx.$$

The boundary terms vanish because $\varphi$ is 0 far out. Schwartz turned this into a definition. The slope $T'$ of any distribution $T$ is the rule

$$\langle T',\varphi\rangle = -\langle T,\varphi'\rangle.$$

Only the smooth test function gets differentiated. So every distribution has slopes of every order.

### Worked example: the step

Take $T = H$. Then $\langle H',\varphi\rangle = -\int_0^\infty \varphi'(x)\,dx = -\big(\varphi(\infty) - \varphi(0)\big) = \varphi(0)$, since $\varphi$ is 0 far out.

Check with $\varphi(x) = e^{-x^2}$. Here $\varphi'(x) = -2xe^{-x^2}$, so $-\int_0^\infty \varphi' = \int_0^\infty 2x e^{-x^2}\,dx = 1$. And $\varphi(0) = e^0 = 1$. The two agree.

(This particular $\varphi$ is not 0 outside a bounded stretch, but it dies off fast enough that the same computation holds.)

That is exactly the rule for the delta. So the slope of the step is the delta: $H' = \delta$. The mysterious spike is the slope of the switch.

### A corner

Take $|x|$, which has a corner at 0. Its slope is $-1$ on the left and $+1$ on the right, so $|x|' = \operatorname{sgn}(x)$ (the sign: $-1$ or $+1$). Take the slope once more. The sign jumps by 2 at zero, so $|x|'' = 2\delta$. A corner has a spike in its second slope.

:::detailed
### Precise definitions

Let $\mathcal{D}(\mathbb{R})$ be the space of smooth functions $\varphi:\mathbb{R}\to\mathbb{C}$ with bounded support. A sequence $\varphi_n \to \varphi$ in $\mathcal{D}$ if all supports lie in one bounded interval and every derivative $\varphi_n^{(k)}\to\varphi^{(k)}$ uniformly. A **distribution** is a linear map $T:\mathcal{D}\to\mathbb{C}$ that is continuous for this convergence. The space of distributions is called $\mathcal{D}'$, the dual of $\mathcal{D}$, so this is a topic in the functional analysis you have already met.

Every locally integrable function $f$ (integrable on each bounded interval, in the Lebesgue sense) gives a distribution $T_f(\varphi) = \int f\varphi$. Two such functions give the same distribution exactly when they are equal almost everywhere. That uses the fundamental lemma of the calculus of variations, a Lebesgue-measure fact. So ordinary functions sit inside $\mathcal{D}'$ as a subset.

The delta $\delta_a(\varphi)=\varphi(a)$ is a distribution but is not $T_f$ for any locally integrable $f$. If it were, then $f$ would vanish almost everywhere away from $a$ (test with bumps supported there), hence $f=0$ a.e., contradicting $\delta_a(\varphi)=\varphi(a)\ne 0$ for a bump with $\varphi(a)=1$.

The derivative is defined by $\langle T^{(k)},\varphi\rangle = (-1)^k\langle T,\varphi^{(k)}\rangle$. In particular $\langle\delta',\varphi\rangle = -\varphi'(0)$ and $\langle\delta'',\varphi\rangle = \varphi''(0)$.

### Existence of test functions

Nonzero test functions exist. The bump $\varphi(x)=\exp\!\big(-1/(1-x^2)\big)$ for $|x|<1$, and $0$ otherwise, is smooth with support in $[-1,1]$. Dividing by its integral and rescaling to $\varphi_\varepsilon(x)=\varepsilon^{-1}\varphi(x/\varepsilon)$ gives smooth spikes of area 1 that converge to $\delta$ in $\mathcal{D}'$.

### What is not allowed

You can add distributions, multiply by a smooth function $g$ (via $\langle gT,\varphi\rangle=\langle T,g\varphi\rangle$), differentiate, and shift. You cannot multiply two arbitrary distributions. Expressions like $\delta^2$ have no meaning in this theory. A known impossibility result (usually credited to Schwartz) says that a product defined for all distributions cannot also keep the usual rules, so the limitation is real.

### Tempered distributions and Fourier series

The Fourier transform of an integrable function is defined by $\hat f(\xi)=\int f(x)e^{-ix\xi}\,dx$. For distributions one enlarges the test space to rapidly decaying smooth functions (the Schwartz space $\mathcal{S}$) and defines $\langle\hat T,\varphi\rangle=\langle T,\hat\varphi\rangle$ on its dual $\mathcal{S}'$, the **tempered distributions**. With this convention $\hat\delta = 1$ and $\hat 1 = 2\pi\delta$. This finally makes sense of the Fourier transform of a constant, or of a pure tone, and of the periodic spike train whose Fourier series has all coefficients equal.

### Dates and credit

Oliver Heaviside used step and spike symbols in his operational calculus in the 1890s, and Paul Dirac introduced the delta into quantum mechanics around 1927, naming it by analogy with the Kronecker delta. Sergei Sobolev developed weak (generalised) solutions of differential equations in the 1930s, which is a close relative of the idea. Schwartz developed the full theory in the mid 1940s, with the main exposition in his two-volume *Théorie des distributions* (1950 and 1951). He received a Fields Medal in 1950 largely for this work. The exact dates of his first drafts are less well documented than the published books, which is why the year here is given as a range.
:::

## Quick check

1. What number does the delta give for the test function $\varphi(x) = x^2 + 5$? ||| $\langle\delta,\varphi\rangle = \varphi(0) = 0 + 5 = 5$.
2. What is the slope of the step $H(x)$ in the sense of distributions? ||| It is the delta, $H' = \delta$, because $\langle H',\varphi\rangle = -\int_0^\infty\varphi' = \varphi(0)$.
3. Why is the delta not an ordinary function with a huge value at 0? ||| An ordinary function that is zero except at one point has area 0, but the delta must have area 1. It is defined only by what it does to test functions.
`,
  problems: [
    {
      id: "distribution-theory-delta-value",
      kind: "numeric",
      level: 1,
      prompt: md`Let $\varphi(x) = \cos x + x^2 + 3$. Find $\langle\delta,\varphi\rangle$.`,
      answer: 4,
      hints: ["The delta reads off the value of the test function at 0."],
      solution: md`$\langle\delta,\varphi\rangle = \varphi(0) = \cos 0 + 0 + 3 = 1 + 3 = 4$.`,
    },
    {
      id: "distribution-theory-shifted-delta",
      kind: "numeric",
      level: 1,
      prompt: md`The shifted delta $\delta(x-2)$ pairs with a test function $\varphi$ to give $\varphi(2)$. Find $\int \delta(x-2)\,x^3\,dx$.`,
      answer: 8,
      hints: ["Evaluate the other factor at the point where the delta sits."],
      solution: md`The delta sits at $x = 2$, so the result is $2^3 = 8$.`,
    },
    {
      id: "distribution-theory-abs-slope",
      kind: "choice",
      level: 2,
      prompt: md`What is the slope (derivative) of $|x|$ in the sense of distributions?`,
      options: ["$\\delta$", "$\\operatorname{sgn}(x)$, which is $-1$ for $x<0$ and $+1$ for $x>0$", "$2\\delta$", "$0$"],
      correct: 1,
      hints: ["Away from zero, $|x|$ has slope $-1$ on the left and $+1$ on the right.", "A corner has no spike in the first slope, only a jump."],
      solution: md`The graph of $|x|$ has slope $-1$ for $x<0$ and $+1$ for $x>0$. The first slope has a jump but is a bounded ordinary function, so it is $\operatorname{sgn}(x)$. The spike $2\delta$ appears in the second slope.`,
    },
    {
      id: "distribution-theory-delta-at-a",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $a$ be a number. Write $\int \delta(x-a)\,(x^2+1)\,dx$ as an expression in $a$.`,
      answer: "a^2+1",
      variables: ["a"],
      hints: ["The delta at $a$ evaluates the test function at $a$."],
      solution: md`The result is $\varphi(a)$ with $\varphi(x) = x^2+1$, so it is $a^2 + 1$.`,
    },
    {
      id: "distribution-theory-delta-prime",
      kind: "numeric",
      level: 3,
      prompt: md`Use $\langle T',\varphi\rangle = -\langle T,\varphi'\rangle$ to find $\langle\delta',\varphi\rangle$ for $\varphi(x) = 3x + x^2 + e^x$.`,
      answer: -4,
      hints: ["$\\langle\\delta',\\varphi\\rangle = -\\langle\\delta,\\varphi'\\rangle = -\\varphi'(0)$.", "Differentiate $\\varphi$ first, then put in $x = 0$."],
      solution: md`$\varphi'(x) = 3 + 2x + e^x$, so $\varphi'(0) = 3 + 0 + 1 = 4$. Then $\langle\delta',\varphi\rangle = -\varphi'(0) = -4$.`,
    },
    {
      id: "distribution-theory-abs-second-slope",
      kind: "numeric",
      level: 3,
      prompt: md`Since $|x|'' = 2\delta$, find $\langle |x|'',\varphi\rangle$ for $\varphi(x) = \cos x + 4$.`,
      answer: 10,
      hints: ["The second slope of $|x|$ is twice the delta.", "Evaluate $\\varphi(0)$ and double it."],
      solution: md`$\langle 2\delta,\varphi\rangle = 2\varphi(0) = 2(\cos 0 + 4) = 2\cdot 5 = 10$.`,
    },
    {
      id: "distribution-theory-what-is-delta",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about the delta is correct?`,
      options: [
        "It is an ordinary function that equals infinity at 0 and 0 elsewhere.",
        "The product $\\delta\\cdot\\delta$ is defined and equals $\\delta$.",
        "It is a rule sending each test function $\\varphi$ to the number $\\varphi(0)$.",
        "It has total area 0 because it is 0 away from the origin.",
      ],
      correct: 2,
      hints: ["Recall how the delta was defined."],
      solution: md`The delta is defined by $\langle\delta,\varphi\rangle=\varphi(0)$. It is not an ordinary function, its total pairing with $\varphi = 1$ near the origin is 1, and the square $\delta^2$ is not defined in distribution theory.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Pairing with a function", tex: "\\langle f,\\varphi\\rangle=\\int_{-\\infty}^{\\infty} f(x)\\,\\varphi(x)\\,dx" },
      { name: "Dirac delta", tex: "\\langle\\delta_a,\\varphi\\rangle=\\varphi(a)" },
      { name: "Slope of a distribution", tex: "\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle" },
      { name: "Step and corner", tex: "H'=\\delta,\\quad |x|'=\\operatorname{sgn}(x),\\quad |x|''=2\\delta", note: "Slopes are taken in the sense of distributions." },
    ],
    keyIdeas: [
      "A distribution is defined by what it does to smooth test functions, not by values at points.",
      "Every distribution has slopes of all orders, found by moving the derivative onto the test function with a minus sign.",
      "The delta is the slope of the step, and a corner has a delta in its second slope.",
    ],
    pitfalls: [
      "The delta is not a function with value infinity at 0; do not try to plug numbers into it.",
      "Products of two distributions, such as $\\delta^2$, are not defined in general.",
    ],
  },
  glossary: [
    { term: "generalised function", plain: "A rule that is not an ordinary function but can still be averaged against smooth functions to give numbers.", definition: "Another name for a distribution: a continuous linear map from test functions to numbers.", etymology: "Latin distribuere, 'to divide up'; the word 'distribution' in this sense was chosen by Schwartz.", origin: "Developed by Laurent Schwartz in the 1940s, with the main books published in 1950 and 1951." },
    { term: "test function", plain: "A very smooth function that is 0 outside a bounded stretch, used to probe other objects by averaging.", definition: "An infinitely differentiable function with bounded support; the space of them is written D." },
    { term: "Dirac delta", plain: "The rule that takes a smooth function and returns its value at 0, like a spike of area 1 at a single point.", definition: "The distribution defined by the pairing of delta with phi equal to phi of 0.", etymology: "Named for the Greek letter delta, by analogy with the Kronecker delta.", origin: "Introduced into quantum mechanics by Paul Dirac around 1927." },
    { term: "Heaviside step", plain: "A switch that is 0 before time zero and 1 from then on.", definition: "The function H with H(x)=0 for x<0 and H(x)=1 for x>0; its distributional slope is the delta.", origin: "Named for Oliver Heaviside, who used it in his operational calculus in the 1890s." },
  ],
});
