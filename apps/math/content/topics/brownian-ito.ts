import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "brownian-ito",
  title: "Brownian Motion and Stochastic Calculus",
  strand: "probability",
  era: "modern",
  year: 1944,
  yearNote: "Wiener's construction of Brownian motion, 1923; Ito's stochastic calculus, 1944.",
  origin: "Wiener, Itô",
  prerequisites: ["kolmogorov-probability"],
  difficulty: 5,
  summary: "Calculus for random paths.",
  minutes: 35,
  objectives: [
    "Explain why a random walk's typical distance grows like the square root of the number of steps.",
    "Compute the sum of squared steps of a scaled random walk and see why it equals the elapsed time.",
    "Use the Ito correction term to expand the square of a Brownian path.",
  ],
  lesson: md`
> **In simple words.** Brownian motion is the jittery path of a tiny particle knocked about at random. The path is continuous but so rough that it has no slope anywhere. Ito built a new kind of calculus in 1944 for such paths, and it has one extra term that ordinary calculus does not.

## A drunk walk

Picture a person leaving a pub. Each moment they take one step, either 1 metre left or 1 metre right, by a fair coin flip. This is called a **random walk**.

After 4 steps, where can they be? Count the 16 equally likely coin sequences. The end point can be $-4, -2, 0, 2$ or $4$ metres from the pub. These happen in $1, 4, 6, 4, 1$ of the 16 sequences.

So the chance of ending back at the pub is $\tfrac{6}{16} = 0.375$. The average end point is 0, since left and right are equally likely. But the person is usually not at 0.

## How far do they wander

Each step is $+1$ or $-1$, so its square is always 1. The average of the square of the end point is the sum of the squares of the steps, plus cross terms that average to zero. After $n$ steps this gives

$$\text{average of (end point)}^2 = n.$$

Check it for 4 steps. The squares of the end points are $16, 4, 0, 4, 16$ with weights $1, 4, 6, 4, 1$ out of 16. The average is $\tfrac{16 + 16 + 0 + 16 + 16}{16} = 4$. It matches $n = 4$.

So the typical distance is about $\sqrt{n}$, not $n$. After 100 steps the person is typically about 10 metres away, not 100. Random movement spreads out slowly, like a square root.

## From a walk to Brownian motion

Now take many tiny steps in a short time. Fix a total time $t$ and cut it into $n$ pieces. Let each step be $+h$ or $-h$ with $h = \sqrt{t/n}$. This size is chosen so that the final spread stays fixed: $n h^2 = t$.

Let $n$ grow without limit. The walk turns into **Brownian motion**, written $B_t$. It is named after the botanist Robert Brown, who in 1827 watched pollen grains jiggle in water. Norbert Wiener built a precise model of it in 1923, so it is also called the Wiener process.

The model has four simple rules.

- It starts at zero: $B_0 = 0$.
- Its path has no jumps. You can draw it without lifting the pen.
- Movements over separate time spans are unrelated to one another.
- The movement over a span of length $s$ has the bell-curve shape, centred at 0, with spread $\sqrt{s}$.

## Why ordinary calculus fails

A smooth curve has a slope at each point. Zoom in far enough and it looks like a straight line. The Brownian path never straightens out. Zoom in and it looks just as rough as before.

In fact, with probability 1 a Brownian path has no slope at any point. This result is from Paley, Wiener and Zygmund in 1933. Without slopes we cannot use the usual rule "tiny change equals slope times tiny time".

## The key fact: squared steps add up to time

Look at the sum of the squares of all the steps of the scaled walk. Each step has square $h^2 = t/n$. There are $n$ steps, so the sum is exactly

$$n \cdot \frac{t}{n} = t.$$

For a smooth path it is totally different. Take the straight line $s \mapsto s$ on the time span $0$ to $t$ and cut it into $n$ pieces. Each piece goes up by $t/n$, with square $t^2/n^2$. The sum is $t^2/n$, which shrinks to zero as $n$ grows.

For random paths the squared pieces do not vanish. They add up to the elapsed time. This is called the **quadratic variation** of Brownian motion. It is the reason a new calculus is needed.

## The Ito correction

Try to expand $B_t^2$ the way ordinary calculus expands $x^2$. For a smooth path the expansion would be just $2\int x\,dx$. For the walk, look at one step. If $W$ is the position before a step and $\Delta W$ is the step, then

$$(W + \Delta W)^2 - W^2 = 2W\,\Delta W + (\Delta W)^2.$$

Add this over all steps. The left side telescopes (the middle terms cancel in pairs) to the final square. The last term adds up to $t$ by the key fact above. So

$$W_{\text{end}}^2 = 2 \sum W \,\Delta W + t.$$

In the limit, the sum becomes the Ito integral (a running total of many tiny pieces, each weighted by a random step), and we get $B_t^2 = 2\int_0^t B\,dB + t$. The extra $+\,t$ is the **Ito correction**. Ordinary calculus has no such term.

A concrete check: take $t = 1$, $n = 4$, so $h = \tfrac12$, and let all four steps go up. The positions are $0, \tfrac12, 1, \tfrac32, 2$. The final square is $4$. The sum $W\,\Delta W$ is $0\cdot\tfrac12 + \tfrac12\cdot\tfrac12 + 1\cdot\tfrac12 + \tfrac32\cdot\tfrac12 = \tfrac32$. Then $2\cdot\tfrac32 + 1 = 4$. It matches.

> **Try it.** Take $t=1$, $n=4$, $h=\tfrac12$ and the steps up, up, down, up. The positions are $0, \tfrac12, 1, \tfrac12, 1$. The final square is 1. Compute $\sum W\,\Delta W$ and check that $2\sum W\,\Delta W + 1 = 1$.

:::detailed
### Precise definitions

**Standard Brownian motion** is a family of random variables $(B_t)_{t \ge 0}$ on a probability space with: $B_0 = 0$; independent increments (for $0 \le t_0 < t_1 < \dots < t_k$ the quantities $B_{t_i} - B_{t_{i-1}}$ are independent); $B_t - B_s \sim N(0, t-s)$ for $s < t$; and continuous paths.

Wiener (1923) proved that such a process exists, as a measure on the space of continuous paths. Earlier physical models were given by Bachelier (1900, for prices) and Einstein (1905, for particles). Their models were not a rigorous construction on path space.

**Roughness.** Almost every path is continuous but nowhere differentiable (Paley, Wiener, Zygmund, 1933). Almost every path also has infinite total variation on every interval, so $\int f\,dB$ cannot be defined path by path as a Riemann-Stieltjes integral.

**Quadratic variation.** For partitions of $[0,t]$ with mesh going to zero, $\sum (B_{t_{i+1}} - B_{t_i})^2 \to t$ in $L^2$ (and almost surely along nested dyadic partitions). We write $[B]_t = t$.

### The Ito integral and formula

For an adapted process $H$ (one whose value at time $s$ depends only on the past) with $E\int_0^T H_s^2\,ds < \infty$, the **Ito integral** is the limit in $L^2$ of the left-endpoint sums $\sum H_{t_i}(B_{t_{i+1}} - B_{t_i})$. Using the left endpoint is essential. The midpoint rule gives a different answer, called the Stratonovich integral, which obeys the ordinary chain rule but loses the martingale property.

**Ito's formula.** If $f$ has two continuous derivatives, then
$$f(B_t) = f(0) + \int_0^t f'(B_s)\,dB_s + \tfrac12 \int_0^t f''(B_s)\,ds.$$
For $f(x) = x^2$ this gives $B_t^2 = 2\int_0^t B_s\,dB_s + t$, as found above. Taking expectations, the Ito integral has mean zero, so $E[B_t^2] = t$.

Ito introduced the stochastic integral in 1944. The change-of-variables formula appeared in his work a few years later; I am not certain of the exact date.

**Example.** For $f(x)=x^3$, $f'' = 6x$, so $d(B_t^3) = 3B_t^2\,dB_t + 3B_t\,dt$. The $dt$ coefficient is $\tfrac12 f''(B_t) = 3B_t$.

**Geometric Brownian motion.** The equation $dS = \mu S\,dt + \sigma S\,dB$ has solution $S_t = S_0 \exp\big((\mu - \tfrac12\sigma^2)t + \sigma B_t\big)$. The $-\tfrac12\sigma^2$ comes from the Ito correction. This model is the base of the Black-Scholes pricing work of the early 1970s.

### Scope

This lesson does not prove existence, nowhere-differentiability, or the general Ito formula. The step from the walk to the limit is only sketched.
:::

## Quick check

1. After 4 fair $\pm 1$ steps, what is the chance of being back at 0? ||| $\tfrac{6}{16} = 0.375$.
2. A scaled walk has $n$ steps of size $\pm\sqrt{t/n}$. What is the sum of the squares of its steps? ||| Each square is $t/n$, and there are $n$ steps, so the sum is exactly $t$.
3. What extra term appears in $B_t^2 = 2\int_0^t B\,dB + \ ?$ ||| The Ito correction $+\,t$.
`,
  problems: [
    {
      id: "brownian-ito-return-chance",
      kind: "numeric",
      level: 1,
      prompt: md`A walker takes 4 fair steps, each $+1$ or $-1$. What is the probability of ending exactly at 0? Give a decimal.`,
      answer: 0.375,
      tolerance: 0.001,
      hints: ["Count the sequences of 4 steps with exactly 2 ups and 2 downs.", "There are $2^4 = 16$ sequences in total."],
      solution: md`Choosing which 2 of the 4 steps go up gives $\binom{4}{2} = 6$ sequences, out of 16. So the probability is $\tfrac{6}{16} = 0.375$.`,
    },
    {
      id: "brownian-ito-typical-distance",
      kind: "numeric",
      level: 1,
      prompt: md`A walker takes 100 fair steps, each $+1$ or $-1$. The average of the square of the end point is 100. What is the square root of this number, the typical distance from the start?`,
      answer: 10,
      hints: ["The average square equals the number of steps.", "Take the square root of 100."],
      solution: md`The average of the squared end point is $n = 100$. Its square root is $\sqrt{100} = 10$, so the typical distance is about 10, not 100.`,
    },
    {
      id: "brownian-ito-squared-steps",
      kind: "choice",
      level: 2,
      prompt: md`A walk of total time $t = 3$ uses $n = 12$ steps of size $\pm\sqrt{t/n}$. What is the sum of the squares of its steps?`,
      options: ["0.25", "3", "36", "12"],
      correct: 1,
      hints: ["Find the square of one step first.", "Each square is $t/n$. Multiply by the number of steps."],
      solution: md`One step has square $t/n = 3/12 = 0.25$. Twelve steps give $12 \times 0.25 = 3 = t$. Whatever the signs, the sum is exactly $t$.`,
    },
    {
      id: "brownian-ito-discrete-sum",
      kind: "numeric",
      level: 2,
      prompt: md`Take $t = 1$, $n = 4$, $h = \tfrac12$, and all four steps up. The positions are $0, \tfrac12, 1, \tfrac32, 2$. Compute $\sum W_{k-1}(W_k - W_{k-1})$, adding the four products.`,
      answer: 1.5,
      hints: ["Each step $W_k - W_{k-1}$ equals $\\tfrac12$.", "The positions before the steps are $0, \\tfrac12, 1, \\tfrac32$."],
      solution: md`The sum is $\tfrac12(0 + \tfrac12 + 1 + \tfrac32) = \tfrac12 \cdot 3 = 1.5$. Check: $2(1.5) + t = 4 = W_4^2$.`,
    },
    {
      id: "brownian-ito-why-calculus-fails",
      kind: "choice",
      level: 2,
      prompt: md`Why can ordinary calculus not be applied directly to a Brownian path?`,
      options: [
        "The path is not continuous.",
        "The path has no slope at any point, and its squared steps add up to the elapsed time instead of vanishing.",
        "The path always stays at 0.",
        "The path grows like a straight line.",
      ],
      correct: 1,
      hints: ["Recall what happens when you zoom in on a Brownian path.", "Compare the sum of squared steps for a smooth path and a random path."],
      solution: md`A Brownian path is continuous but has no slope anywhere. Also, the sum of squared steps tends to $t$, whereas for a smooth path it tends to 0. Ordinary calculus relies on that vanishing.`,
    },
    {
      id: "brownian-ito-increment-variance",
      kind: "symbolic",
      level: 2,
      prompt: md`For $s < t$, the move $B_t - B_s$ of standard Brownian motion has a bell-curve shape centred at 0. Write its variance (the average of its square) in terms of $s$ and $t$.`,
      answer: "t-s",
      variables: ["s", "t"],
      hints: ["The spread grows like the square root of the time span.", "The time span is $t - s$."],
      solution: md`The increment over a span of length $t-s$ has spread $\sqrt{t-s}$, so its variance is $t - s$.`,
    },
    {
      id: "brownian-ito-cubic-drift",
      kind: "symbolic",
      level: 3,
      prompt: md`By Ito's formula, $d(B_t^3) = 3B_t^2\,dB_t + c(B_t)\,dt$. Write the coefficient $c$ as an expression in $x = B_t$.`,
      answer: "3*x",
      variables: ["x"],
      hints: ["Ito's extra term is $\\tfrac12 f''(x)\\,dt$.", "For $f(x) = x^3$ the second derivative is $6x$."],
      solution: md`With $f(x)=x^3$: $f'(x) = 3x^2$ and $f''(x) = 6x$. The Ito term is $\tfrac12 \cdot 6x = 3x$, so $c = 3x$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Spread of a walk", tex: "E[W_n^2] = n", note: "For n fair steps of size 1." },
      { name: "Quadratic variation", tex: "[B]_t = t" },
      { name: "Increment rule", tex: "B_t - B_s \\sim N(0,\\,t-s)", note: "For s < t, independent over separate spans." },
      { name: "Ito's formula", tex: "f(B_t)=f(0)+\\int_0^t f'(B_s)\\,dB_s+\\tfrac12\\int_0^t f''(B_s)\\,ds" },
      { name: "Square of a path", tex: "B_t^2 = 2\\int_0^t B_s\\,dB_s + t" },
    ],
    keyIdeas: [
      "Random wandering has typical size $\\sqrt{\\text{time}}$, not time.",
      "A Brownian path is continuous but has no slope anywhere.",
      "Squared steps of a Brownian path add up to the elapsed time, so ordinary calculus gets an extra term.",
      "The Ito correction $\\tfrac12 f''$ is that extra term.",
    ],
    pitfalls: [
      "Random does not mean anything can happen; the size of the wandering is exactly predictable.",
      "Using the ordinary chain rule on a Brownian path and forgetting the correction term.",
      "The Ito integral uses the left end of each step; other choices give a different integral.",
    ],
  },
  glossary: [
    { term: "Brownian motion", plain: "The random, jittery path of a tiny particle, modelled as the limit of ever smaller random steps.", definition: "A continuous random path starting at 0 with independent increments, where the move over a time span s has a bell-curve shape with mean 0 and variance s.", etymology: "Named after the botanist Robert Brown, who described the jiggling of pollen grains in water in 1827.", origin: "Wiener gave the rigorous construction in 1923." },
    { term: "random walk", plain: "A path made by taking steps whose directions are chosen by chance.", definition: "A sum of independent random steps, for example +1 or -1 chosen by a fair coin." },
    { term: "quadratic variation", plain: "The total of the squares of the small moves of a path, which for Brownian motion equals the elapsed time.", definition: "The limit of the sum of squared increments over finer and finer partitions; for standard Brownian motion it is t on [0, t]." },
    { term: "Ito formula", plain: "The chain rule for Brownian paths, which has one extra term involving the second derivative.", definition: "f(B_t) = f(0) + integral of f'(B) dB + one half the integral of f''(B) ds.", origin: "Kiyoshi Ito introduced the stochastic integral in 1944; the formula was published a few years later." },
  ],
});
