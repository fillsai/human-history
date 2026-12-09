import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "monte-carlo",
  title: "Monte Carlo Methods",
  strand: "computation",
  era: "modern",
  year: 1946,
  yearNote: "Ulam and von Neumann, 1946; the name and Metropolis's paper, 1949.",
  origin: "Ulam, von Neumann",
  prerequisites: ["expected-value","algorithm-concept"],
  difficulty: 3,
  summary: "Computing by random sampling.",
  minutes: 25,
  objectives: [
    "Explain how repeated random experiments can estimate a number such as an area or an average.",
    "Compute a Monte Carlo estimate of pi and of a simple integral from sample data.",
    "Use the one-over-root-N rule to predict how the error shrinks as samples grow.",
  ],
  lesson: md`
> **In simple words.** Monte Carlo methods find hard answers by running a cheap random experiment many times and averaging the results. The answer is an estimate, not an exact value. The estimate gets better as you add samples, but slowly.

## Darts at a map

Suppose you want the area of a lake on a map, and the lake has a wiggly shape. Measuring it exactly is painful. Instead, throw darts at random so they land evenly all over the map. Count how many land in the lake.

If 30 out of 100 darts land in the lake, the lake covers about 30 percent of the map. Multiply by the map's area and you have an estimate of the lake's area. A second batch of 100 darts would give a slightly different answer, because the darts are random.

That is the whole idea: turn a hard question into "what fraction of the time does this happen?", and measure the fraction by trying it many times.

## Estimating pi

Draw a square of side 1. Inside it, draw the quarter of a circle of radius 1 centred at one corner. The quarter circle has area $\pi/4$ and the square has area 1. So a random point in the square lands inside the quarter circle with probability (the chance, between 0 and 1) equal to $\pi/4$.

Pick a random point $(x, y)$ with both numbers between 0 and 1. It lands inside the quarter circle when $x^2 + y^2 \le 1$.

Throw $N$ darts, and let $h$ be the number that land inside. Then $h/N$ is close to $\pi/4$, so

$$\pi \approx 4\,\frac{h}{N}.$$

Here is a worked example with just five points: $(0.1, 0.2)$, $(0.9, 0.8)$, $(0.5, 0.5)$, $(0.3, 0.9)$, $(0.7, 0.8)$.

- $(0.1,0.2)$: $0.01 + 0.04 = 0.05 \le 1$, inside.
- $(0.9,0.8)$: $0.81 + 0.64 = 1.45 > 1$, outside.
- $(0.5,0.5)$: $0.25 + 0.25 = 0.5 \le 1$, inside.
- $(0.3,0.9)$: $0.09 + 0.81 = 0.90 \le 1$, inside.
- $(0.7,0.8)$: $0.49 + 0.64 = 1.13 > 1$, outside.

So $h = 3$ and $N = 5$, giving $4 \cdot 3/5 = 2.4$. That is a poor estimate, because five darts are very few. With 10 000 darts you would expect something like $3.14 \pm 0.02$.

> **Try it.** Throw darts at a square of side 1 with a quarter circle drawn in it. If 78 of 100 land inside, what is your estimate for pi? Work it out from the formula above.

## Averages work too

Darts are one case of a broader trick. To find the average of a quantity, sample it many times and average the samples. This is where the expected value (the long-run average) enters.

For example, the area under $y = x^2$ from 0 to 1 equals the average height of the graph. Pick random numbers $x$ between 0 and 1, compute $x^2$, and average. With the four numbers $0.2, 0.4, 0.6, 0.9$:

$$\frac{0.04 + 0.16 + 0.36 + 0.81}{4} = \frac{1.37}{4} = 0.3425.$$

The exact area is $1/3 \approx 0.3333$. Four samples are close but not exact, and more samples would get closer.

## How good is the answer?

The error does not shrink fast. The typical error is about $1/\sqrt{N}$ times a constant that depends on the problem. So to make the error 10 times smaller you need 100 times as many samples. To make it 100 times smaller you need 10 000 times as many.

That sounds bad, and for easy problems it is. The reward is that the same rule holds even when the question has hundreds of variables, where every grid-based method would need an impossible number of points.

Computers do not produce truly random numbers. They run a rule that makes numbers that look random, called pseudo-random numbers. That is good enough for Monte Carlo if the rule is a good one.

:::detailed
### Why one over root N

Let $X_1,\dots,X_N$ be independent samples with mean $\mu$ and variance $\sigma^2$. The sample mean $\bar X = \tfrac1N\sum X_i$ satisfies $E[\bar X]=\mu$ and $\operatorname{Var}(\bar X)=\sigma^2/N$. The law of large numbers says $\bar X\to\mu$ as $N\to\infty$. The central limit theorem says $\sqrt N(\bar X-\mu)/\sigma$ is approximately a standard normal variable for large $N$, so the error is typically of size $\sigma/\sqrt N$, and a 95 percent range is about $\pm1.96\,\sigma/\sqrt N$.

For the dart example $h/N$ has mean $p=\pi/4$ and variance $p(1-p)/N$. The estimate $4h/N$ therefore has standard error $4\sqrt{p(1-p)/N}$. With $p=\pi/4\approx0.785$ this is about $0.0164$ for $N=10\,000$ and about $0.0016$ for $N=1\,000\,000$. So one million darts typically give pi to about two or three decimal places. That is a poor method for pi, and it is used only as a teaching example.

### Where Monte Carlo really wins

A grid method with $k$ points per axis in $d$ dimensions needs $k^d$ points. The Monte Carlo error rate $\sigma/\sqrt N$ does not depend on $d$ (though $\sigma$ may). For integrals in dozens or thousands of dimensions, it is often the only practical tool.

Variance reduction can improve the constant. Importance sampling draws more points where the integrand matters and corrects with weights. Control variates subtract a similar quantity with a known average. These do not change the $1/\sqrt N$ rate but can change $\sigma$ greatly.

### Markov chain Monte Carlo

When you cannot draw independent samples directly, you can build a Markov chain whose long-run behaviour has the distribution you want. The Metropolis algorithm, in the 1953 paper by Metropolis, Rosenbluth, Rosenbluth, Teller and Teller, is the first well-known example. Its later generalisation by Hastings (1970) is a cornerstone of modern statistics. The samples are then dependent, so the effective number of independent samples is smaller than $N$.

### History and its caveats

Random experiments for estimating numbers are older than computers: Buffon's needle problem (18th century) can be read as a Monte Carlo estimate of pi. The modern method is dated to 1946, when Stanislaw Ulam, working at Los Alamos, considered estimating the chance of winning a card game of solitaire by trying it many times, and then applied the same thought to neutron transport. John von Neumann took up the idea and helped turn it into a plan for early electronic computers, and it was used on the ENIAC in the late 1940s. This origin story comes mainly from Ulam's own later recollections, so details may be coloured by memory.

The name "Monte Carlo" is credited to Nicholas Metropolis, who is said to have been inspired by the Monte Carlo casino, where a relative of Ulam is said to have gambled. The first published account is the 1949 paper by Metropolis and Ulam, *The Monte Carlo Method*.
:::

## Quick check

1. In 400 random darts, 300 land inside the quarter circle. What is the estimate for pi? ||| $4 \cdot 300/400 = 3$.
2. You use 1000 samples and want 10 times less error. About how many samples do you need? ||| About 100 times as many, so about 100 000.
3. Why is Monte Carlo called an estimate and not an exact method? ||| It uses random samples, so each run gives a slightly different value that is only close to the true answer.
`,
  problems: [
    {
      id: "monte-carlo-pi-estimate",
      kind: "numeric",
      level: 1,
      prompt: md`In a quarter-circle dart experiment, 7854 of 10 000 random points land inside the quarter circle. What is the Monte Carlo estimate of $\pi$? Give your answer to 3 decimal places.`,
      answer: 3.1416,
      tolerance: 0.001,
      hints: ["The fraction inside estimates $\\pi/4$.", "Multiply the fraction by 4."],
      solution: md`The fraction inside is $7854/10000 = 0.7854$. Then $\pi \approx 4 \times 0.7854 = 3.1416$.`,
    },
    {
      id: "monte-carlo-pi-formula",
      kind: "symbolic",
      level: 1,
      prompt: md`In the dart experiment, $h$ of $n$ darts land inside the quarter circle. Write the estimate of $\pi$ in terms of $h$ and $n$.`,
      answer: "4*h/n",
      variables: ["h", "n"],
      hints: ["The fraction $h/n$ estimates the quarter-circle area $\\pi/4$."],
      solution: md`The fraction $h/n \approx \pi/4$, so $\pi \approx 4h/n$.`,
    },
    {
      id: "monte-carlo-samples-needed",
      kind: "choice",
      level: 2,
      prompt: md`You want a Monte Carlo estimate with 10 times less typical error. How many more samples do you need?`,
      options: ["10 times as many", "About 3 times as many", "1000 times as many", "100 times as many"],
      correct: 3,
      hints: ["The error behaves like $1/\\sqrt{N}$.", "If the error is divided by 10, what must $\\sqrt{N}$ be multiplied by?"],
      solution: md`The error is about $c/\sqrt{N}$. To divide it by 10 you must multiply $\sqrt{N}$ by 10, so multiply $N$ by $10^2 = 100$.`,
    },
    {
      id: "monte-carlo-error-shrink",
      kind: "numeric",
      level: 2,
      prompt: md`With 1000 samples the typical error of an estimate is 0.05. Using the $1/\sqrt{N}$ rule, what is the typical error with 100 000 samples?`,
      answer: 0.005,
      tolerance: 0.0005,
      hints: ["How many times larger is 100 000 than 1000?", "Divide the error by the square root of that factor."],
      solution: md`The sample count grows by a factor of 100, so the error shrinks by $\sqrt{100} = 10$. The new error is $0.05/10 = 0.005$.`,
    },
    {
      id: "monte-carlo-integral",
      kind: "numeric",
      level: 2,
      prompt: md`Estimate $\int_0^1 x^2\,dx$ by averaging $x^2$ at the random points $x = 0.2,\ 0.4,\ 0.6,\ 0.9$. Give your answer to 4 decimal places.`,
      answer: 0.3425,
      tolerance: 0.001,
      hints: ["Square each point.", "Add the four squares and divide by 4."],
      solution: md`$0.04 + 0.16 + 0.36 + 0.81 = 1.37$, and $1.37/4 = 0.3425$. The exact value is $1/3 \approx 0.3333$.`,
    },
    {
      id: "monte-carlo-standard-error",
      kind: "numeric",
      level: 3,
      prompt: md`An event has probability $p = 0.5$. The fraction of successes in $N = 2500$ independent trials has standard error $\sqrt{p(1-p)/N}$. Compute it.`,
      answer: 0.01,
      hints: ["Compute $p(1-p)$ first.", "Then divide by 2500 and take the square root."],
      solution: md`$p(1-p) = 0.25$, so the standard error is $\sqrt{0.25/2500} = \sqrt{0.0001} = 0.01$.`,
    },
    {
      id: "monte-carlo-true-statement",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about Monte Carlo methods is correct?`,
      options: [
        "With enough samples the answer becomes exactly correct.",
        "Two runs with different random numbers give the same estimate.",
        "A few hundred samples always give ten correct decimal places.",
        "The typical error rate $1/\\sqrt{N}$ does not depend on how many variables the problem has.",
      ],
      correct: 3,
      hints: ["Think about what the $1/\\sqrt{N}$ rule depends on."],
      solution: md`Monte Carlo gives estimates that fluctuate from run to run and improve slowly. The $1/\sqrt{N}$ rate holds regardless of the number of dimensions (only the constant changes), which is why the method is useful for problems with many variables.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Estimate of pi from darts", tex: "\\pi\\approx 4\\,\\frac{h}{N}", note: "h of N random points in the unit square fall inside the quarter circle." },
      { name: "Monte Carlo average", tex: "\\int_0^1 f(x)\\,dx\\approx \\frac1N\\sum_{i=1}^N f(x_i)", note: "The points x_i are random numbers between 0 and 1." },
      { name: "Typical error", tex: "\\text{error}\\approx\\frac{\\sigma}{\\sqrt N}" },
    ],
    keyIdeas: [
      "Turn a hard question into a fraction or an average that you can measure by random trials.",
      "The error shrinks like one over the square root of the number of samples.",
      "The rate does not get worse as the number of variables grows, which is the method's main strength.",
    ],
    pitfalls: [
      "The result is an estimate that changes from run to run, not an exact answer.",
      "Ten times more accuracy needs 100 times more samples, not 10 times.",
    ],
  },
  glossary: [
    { term: "Monte Carlo method", plain: "A way to find an answer by using random numbers many times and averaging the outcomes.", definition: "A computational technique that estimates a quantity from the average of many random samples.", etymology: "Named after the Monte Carlo casino in Monaco, a place known for games of chance.", origin: "Credited to Nicholas Metropolis, working with Ulam and von Neumann at Los Alamos in the 1940s; the first paper is Metropolis and Ulam, 1949." },
    { term: "one-over-root-N rule", plain: "The typical error of a Monte Carlo estimate shrinks in proportion to one over the square root of the number of samples.", definition: "For N independent samples with standard deviation sigma, the typical error of the sample mean is about sigma divided by the square root of N." },
    { term: "pseudo-random number", plain: "A number from a computer rule that looks random but is fully determined by its starting value.", definition: "An element of a deterministic sequence designed to pass statistical tests of randomness.", etymology: "Greek pseudes, 'false', plus the word random." },
    { term: "importance sampling", plain: "A way to take more samples where they matter most and then correct for it.", definition: "A variance reduction technique that samples from a different distribution and reweights each sample by the ratio of the two densities." },
  ],
});
