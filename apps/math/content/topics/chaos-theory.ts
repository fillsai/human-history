import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "chaos-theory",
  title: "Chaos Theory",
  strand: "analysis",
  era: "modern",
  year: 1963,
  yearNote: "Lorenz, 1963; Poincare's three-body work (1890s) is earlier.",
  origin: "Edward Lorenz",
  prerequisites: ["linear-ode"],
  difficulty: 4,
  summary: "Sensitive dependence on initial conditions.",
  minutes: 30,
  objectives: [
    "Explain sensitive dependence on initial conditions and why chaos is not randomness.",
    "Compute orbits of the logistic map and compare nearby starting values.",
    "Use the Lyapunov exponent idea to estimate how long a prediction stays useful.",
  ],
  lesson: md`
> **In simple words.** Chaos theory studies systems that follow exact rules but are still hard to predict. A tiny difference at the start grows fast until the two outcomes look unrelated. Edward Lorenz found this in 1963 in a simple weather model, building on ideas of Henri Poincare from the 1890s.

## Exact rules, unpredictable results

Most of the machines we trust behave gently. If you start a pendulum clock a hair off, it stays a hair off. Chaos is different. A **chaotic** system has fixed rules and no dice, yet a tiny change at the start grows until the results are completely different.

This is *not* the same as randomness. Start a chaotic system from exactly the same number twice and you get exactly the same path both times. The trouble is that we can never know a starting number perfectly. Every real measurement has some error.

Picture a ball balanced on a ridge between two valleys. A nudge of any size picks the valley. In a chaotic system, that kind of choice happens again and again.

## A tiny rule with wild behaviour

Take a number $x$ between 0 and 1. It could be the fraction of a pond filled by fish. Each year, apply the rule

$$x_{\text{next}} = r\,x\,(1 - x).$$

This is called the **logistic map**. The number $r$ is a setting you choose. Here is $r = 4$, started at $x_0 = 0.2$.

- $x_1 = 4(0.2)(0.8) = 0.64$
- $x_2 = 4(0.64)(0.36) = 0.9216$
- $x_3 = 4(0.9216)(0.0784) \approx 0.2890$

Now start again from $x_0 = 0.2001$, only $0.0001$ away. The table shows both paths.

| Step | from 0.2 | from 0.2001 |
|---|---|---|
| 0 | 0.2000 | 0.2001 |
| 2 | 0.9216 | 0.9213 |
| 4 | 0.8219 | 0.8235 |
| 6 | 0.9708 | 0.9734 |
| 8 | 0.4020 | 0.3708 |
| 10 | 0.1478 | 0.2492 |

At first the paths stay together. The gap is $0.0001$ at step 0 and about $0.0016$ at step 4. By step 10 the gap is about $0.1$, a thousand times bigger. A few more steps and the two paths have nothing in common. This is **sensitive dependence on initial conditions**.

Now compare with a calmer setting, $r = 2.5$. Both starting values settle at $x = 0.6$ and stay there. Check: $2.5 \times 0.6 \times 0.4 = 0.6$. Chaos depends on the rule, not just on having a rule.

> **Try it.** On a calculator, run the rule with $r = 4$ from $x_0 = 0.3$ and from $x_0 = 0.3001$. Write down both paths for 10 steps and see when they split apart.

## How fast do errors grow?

A simpler rule shows the idea clearly: double the number and keep only the part after the decimal point. A starting error doubles each step. After $n$ steps it is about $2^n$ times bigger.

Say your measurement is off by $0.001$. After 10 steps the error is about $1024 \times 0.001 \approx 1$, which is as big as the whole range. Your forecast is useless.

Scientists measure the speed of growth with a number $\lambda$ called the **Lyapunov exponent**. An error grows roughly like $e^{\lambda n}$ after $n$ steps. For the doubling rule, $\lambda = \ln 2 \approx 0.69$.

This explains the weather problem. Better instruments help only a little, because to look twice as far ahead you must measure the start far more precisely than before.

## Lorenz and weather

Edward Lorenz was a meteorologist at MIT. He studied a small set of three equations describing a heated layer of air. The 1963 paper "Deterministic Nonperiodic Flow" shows that its paths never repeat and are very sensitive to the start.

The usual story is that he restarted a computer run from numbers rounded to three decimals and found a very different forecast. Accounts differ on the details. His 1963 paper is the documented result.

Henri Poincare met the same behaviour in the 1890s while studying three bodies pulling on each other by gravity, such as the Sun, Earth and Moon. He saw that the orbits can be impossibly tangled.

:::detailed
### The Lorenz system

Lorenz's equations are

$$\dot x = \sigma(y - x),\qquad \dot y = x(\rho - z) - y,\qquad \dot z = xy - \beta z.$$

With the classic values $\sigma = 10$, $\rho = 28$ and $\beta = \tfrac83$, typical orbits stay in a bounded region, never settle to a fixed point or a repeating cycle, and trace a butterfly-shaped set called the Lorenz attractor. The products $xy$ and $xz$ make the system nonlinear. Linear systems like those in the prerequisite cannot produce this: their solutions are sums of exponentials and sines. Also, in the plane the Poincare-Bendixson theorem rules out chaos for continuous flows, so three variables are the minimum.

### The Lyapunov exponent

For a map $f$ on the line, the Lyapunov exponent of the orbit of $x_0$ is

$$\lambda = \lim_{n\to\infty} \frac1n \sum_{i=0}^{n-1} \ln |f'(x_i)|.$$

For the doubling map, $f' = 2$, so $\lambda = \ln 2$. For the logistic map with $r = 4$, typical starting points give $\lambda = \ln 2$ as well, though the proof is not obvious. A positive $\lambda$ on a bounded orbit is the usual signature of chaos. If the initial error is $\delta_0$ and you tolerate error $L$, the prediction horizon is about $n \approx \dfrac{1}{\lambda}\ln\dfrac{L}{\delta_0}$. Doubling the precision buys only about $\tfrac{\ln 2}{\lambda}$ extra steps.

### Fixed points and period doubling

A fixed point satisfies $x = f(x)$. For the logistic map, $x^* = 1 - \tfrac1r$ (and $x=0$). It attracts nearby points when $|f'(x^*)| < 1$, where $f'(x) = r(1-2x)$. At $r = 2.5$, $f'(0.6) = -0.5$, so $0.6$ is stable. As $r$ rises past 3, the fixed point splits into a 2-cycle, then a 4-cycle, and so on, reaching chaos near $r \approx 3.57$. Feigenbaum found, in the 1970s, that the gaps between these splitting points shrink by a universal ratio of about $4.669$.

### What "chaotic" means exactly

There is no single universal definition. One common one (Devaney's) asks for sensitive dependence, topological transitivity (orbits that wander everywhere) and dense periodic points. Another uses a positive Lyapunov exponent. Chaotic systems are also not unpredictable in every sense: their statistics, such as the long-run fraction of time spent in a region, can be predicted well.
:::

## Quick check

1. A chaotic system is started from exactly the same number twice. Do the two runs agree? ||| Yes. The rules are exact, so the same start gives the same path. Chaos means tiny differences in the start grow, not that the system is random.
2. In the doubling rule, an error of $0.01$ doubles each step. About how large is it after 5 steps? ||| $0.01 \times 2^5 = 0.32$.
3. With $r = 2.5$, why does the logistic map not look chaotic? ||| Every starting value settles to the steady value $0.6$, so small differences shrink instead of growing.
`,
  problems: [
    {
      id: "chaos-theory-logistic-step",
      kind: "numeric",
      level: 1,
      prompt: md`The logistic map is $x_{\text{next}} = r\,x\,(1-x)$. With $r = 3.2$ and $x_0 = 0.5$, find $x_2$.`,
      answer: 0.512,
      tolerance: 0.001,
      hints: ["First find $x_1 = 3.2 \\times 0.5 \\times 0.5$.", "Then apply the rule to $x_1$."],
      solution: md`$x_1 = 3.2(0.5)(0.5) = 0.8$. Then $x_2 = 3.2(0.8)(0.2) = 0.512$.`,
    },
    {
      id: "chaos-theory-logistic-r4",
      kind: "numeric",
      level: 2,
      prompt: md`With $r = 4$ and $x_0 = 0.2$, find $x_2$ (give 4 decimals).`,
      answer: 0.9216,
      tolerance: 0.0001,
      hints: ["$x_1 = 4(0.2)(0.8)$.", "Then $x_2 = 4x_1(1-x_1)$."],
      solution: md`$x_1 = 4(0.2)(0.8) = 0.64$. Then $x_2 = 4(0.64)(0.36) = 0.9216$.`,
    },
    {
      id: "chaos-theory-not-random",
      kind: "choice",
      level: 1,
      prompt: md`Which statement best describes a chaotic system?`,
      options: [
        "Its rules involve dice, so its future is random.",
        "Its rules are exact, but tiny differences at the start grow quickly.",
        "Its future can be predicted perfectly if you wait long enough.",
        "Its paths never depend on the starting value.",
      ],
      correct: 1,
      hints: ["Same start, same result. What goes wrong then?"],
      solution: md`Chaotic systems are deterministic: the same start always gives the same path. The unpredictability comes from tiny start differences growing fast, and from the fact that we can never measure a start perfectly.`,
    },
    {
      id: "chaos-theory-doubling-steps",
      kind: "numeric",
      level: 2,
      prompt: md`In the doubling rule an error doubles each step while it is small. An error starts at $\tfrac{1}{1024}$. After how many steps does it reach $\tfrac12$?`,
      answer: 9,
      hints: ["$\\tfrac{1}{1024} = 2^{-10}$ and $\\tfrac12 = 2^{-1}$.", "You need $2^{-10} \\cdot 2^n = 2^{-1}$."],
      solution: md`$2^{-10}\cdot 2^{n} = 2^{-1}$ gives $n - 10 = -1$, so $n = 9$ steps.`,
    },
    {
      id: "chaos-theory-fixed-point",
      kind: "numeric",
      level: 2,
      prompt: md`For the logistic map with $r = 2.5$, find the nonzero value $x$ with $x = 2.5\,x\,(1-x)$.`,
      answer: 0.6,
      hints: ["Divide both sides by $x$ (it is not zero).", "Solve $1 = 2.5(1-x)$."],
      solution: md`Dividing by $x$ gives $1 = 2.5(1 - x)$, so $1 - x = 0.4$ and $x = 0.6$.`,
    },
    {
      id: "chaos-theory-logistic-slope",
      kind: "symbolic",
      level: 3,
      prompt: md`For $f(x) = r\,x\,(1-x)$, write the derivative $f'(x)$ in terms of $r$ and $x$. (Its size at a fixed point decides whether the point attracts nearby values.)`,
      answer: "r*(1-2*x)",
      variables: ["r", "x"],
      hints: ["Write $f(x) = r(x - x^2)$.", "Differentiate term by term."],
      solution: md`$f(x) = r(x - x^2)$, so $f'(x) = r(1 - 2x)$. At $r = 2.5$, $x = 0.6$ this is $-0.5$, with size less than 1, so that fixed point attracts.`,
    },
    {
      id: "chaos-theory-lyapunov",
      kind: "numeric",
      level: 3,
      prompt: md`For the doubling rule the slope is $2$ everywhere, so $\lambda = \ln 2$. An error is multiplied by about $e^{\lambda}$ per step. Compute $\lambda$ to 2 decimals.`,
      answer: 0.69,
      tolerance: 0.01,
      hints: ["Use a calculator for $\\ln 2$."],
      solution: md`$\ln 2 \approx 0.6931$, so $\lambda \approx 0.69$. Indeed $e^{0.6931} = 2$: the error doubles each step.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Logistic map", tex: "x_{n+1} = r\\,x_n(1-x_n)" },
      { name: "Error growth", tex: "\\delta_n \\approx \\delta_0\\,e^{\\lambda n}" },
      { name: "Lyapunov exponent", tex: "\\lambda = \\lim_{n\\to\\infty}\\frac1n\\sum_{i=0}^{n-1}\\ln|f'(x_i)|" },
      { name: "Prediction horizon", tex: "n \\approx \\frac1\\lambda \\ln\\frac{L}{\\delta_0}" },
    ],
    keyIdeas: [
      "Chaos is exact rules plus sensitive dependence on initial conditions.",
      "A chaotic system is deterministic: the same start gives the same path.",
      "Small errors grow roughly exponentially, so long-range forecasts have a built-in limit.",
      "Whether a rule is chaotic depends on its settings, such as $r$ in the logistic map.",
    ],
    pitfalls: [
      "Chaotic does not mean random or without rules.",
      "More precise measurements help only a little: doubling the precision adds a fixed number of steps.",
      "Sensitivity alone is not chaos: a system that blows up to infinity is not called chaotic.",
    ],
  },
  glossary: [
    { term: "sensitive dependence on initial conditions", plain: "A tiny change in the starting point grows quickly into a large change later.", definition: "Nearby starting points have orbits that separate at an exponential rate on average." },
    { term: "logistic map", plain: "A simple yearly rule, $x \\to r\\,x(1-x)$, that gives calm or wild behaviour depending on $r$.", definition: "The map $x_{n+1} = r x_n(1-x_n)$ on $[0,1]$, a standard example of how complex behaviour can arise from a simple formula.", etymology: "From logistic, from Greek logistikos, 'skilled in calculating'." },
    { term: "Lyapunov exponent", plain: "A number that says how fast tiny errors grow, or shrink, as a system runs.", definition: "The long-run average exponential rate at which nearby orbits separate; positive values signal chaos on bounded orbits.", origin: "Named after the Russian mathematician Aleksandr Lyapunov, who studied stability in the 1890s." },
    { term: "strange attractor", plain: "A tangled shape that the paths of a chaotic system keep returning to, without ever repeating.", definition: "A bounded attracting set on which the dynamics are chaotic, often with fractal structure; the Lorenz attractor is the best-known example.", etymology: "Attractor from Latin attrahere, 'to draw to'.", origin: "The term 'strange attractor' was introduced by David Ruelle and Floris Takens in 1971." },
  ],
});
