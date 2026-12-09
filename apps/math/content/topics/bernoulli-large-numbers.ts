import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "bernoulli-large-numbers",
  title: "The Law of Large Numbers",
  strand: "probability",
  era: "calculus",
  year: 1713,
  yearNote: "Ars Conjectandi, 1713 (posthumous).",
  origin: "Jacob Bernoulli",
  prerequisites: ["expected-value", "binomial-series"],
  difficulty: 4,
  summary: "Averages stabilise as samples grow.",
  minutes: 30,
  objectives: [
    "Explain what the law of large numbers says and what it does not say.",
    "Compute the typical size of the wobble in the share of heads for n coin flips.",
    "Use a simple bound to find how many trials make a large error unlikely.",
  ],
  lesson: md`
> **In simple words.** When you repeat a chancy trial many times, the average result settles down near the true chance. Ten coin flips can easily give 70% heads. Ten thousand flips will give a share very close to 50%. Jacob Bernoulli proved a first version of this, and it was printed in 1713, after his death.

## The question: when can a sample be trusted?

Suppose a coin looks fair, but you do not know the real chance of heads. You flip it and count. After 10 flips you see 7 heads. Is the coin biased?

Hard to say. Even a fair coin often gives 7 heads in 10 flips. With 10,000 flips, though, seeing 7000 heads would be astonishing for a fair coin.

Jacob Bernoulli (1655–1705), a Swiss mathematician, wanted to know how many trials are enough. He worked on the problem for about twenty years. His book *Ars Conjectandi* ("the art of conjecturing") appeared in 1713, eight years after he died. His nephew Nicolaus helped to prepare it for print.

## Fractions settle down

Let $p$ be the true chance of heads. After $n$ flips, let the **share of heads** be (heads) $\div\, n$. The law of large numbers says that this share gets close to $p$ as $n$ grows.

Look at a fair coin, so $p = \tfrac12$. The number of heads in 100 flips is usually around 50, but it wobbles. A typical wobble is 5 heads, either way. That is $\tfrac{5}{100} = 5\%$ of the flips.

In 10,000 flips the typical wobble is 50 heads. That is a lot more heads, but only $\tfrac{50}{10000} = 0.5\%$ of the flips. The wobble in the count grows, but the wobble in the share shrinks.

## The size of the wobble

For $n$ flips of a coin with heads-chance $p$, the typical wobble in the share of heads is

$$\sqrt{\frac{p(1-p)}{n}}.$$

For a fair coin this is $\sqrt{\tfrac{1/4}{n}} = \tfrac{1}{2\sqrt n}$. Check it. For $n = 100$: $\tfrac{1}{2\cdot 10} = 0.05$. For $n = 10000$: $\tfrac{1}{2\cdot 100} = 0.005$. These match the numbers above.

Notice the square root. To make the wobble 10 times smaller you need 100 times as many flips. Accuracy is slow to buy.

> **Try it.** Flip a coin 20 times and write down the share of heads. Repeat this three times. The three shares will differ a lot, perhaps 0.35, 0.55, 0.60. The typical wobble for 20 flips is $\tfrac{1}{2\sqrt{20}} \approx 0.11$. So shares between about 0.39 and 0.61 are typical.

## What the law does not say

A common mistake is to think the coin "makes up" for a run of heads. After 5 heads in a row, the next flip is still 50% heads. The coin has no memory.

What happens instead is dilution. If you have 5 extra heads after 10 flips, those 5 extra heads are a big share of the total. After 10,000 flips the same 5 extra heads are a tiny share. The extra heads are never cancelled; they are just swamped by the new flips.

The law also does not say the count of heads gets close to $\tfrac n2$. The count can be far from $\tfrac n2$ in absolute terms. It is the share that gets close to $p$.

## How many trials are enough?

Bernoulli wanted a number. Today a simple tool is the bound

$$P\left(\left|\text{share} - p\right| \ge \varepsilon\right) \le \frac{p(1-p)}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}.$$

Here $\varepsilon$, called epsilon, is how far off you will allow the share to be. For a fair coin, 1000 flips and $\varepsilon = 0.05$:

$$\frac{1}{4\cdot 1000\cdot 0.05^2} = \frac{1}{4 \cdot 1000 \cdot 0.0025} = \frac{1}{10} = 0.1.$$

So the chance that the share is off by 0.05 or more is at most 10%. The bound is not tight, but it proves that more flips make big errors unlikely. This bound came long after Bernoulli, in the 1800s.

:::detailed
**Statement (weak law, Bernoulli's case).** Let $X_n$ be the number of successes in $n$ independent trials, each with success probability $p$. For every $\varepsilon > 0$,
$$\lim_{n\to\infty} P\left(\left|\tfrac{X_n}{n} - p\right| \ge \varepsilon\right) = 0.$$
This is convergence in probability. It says nothing about every single infinite sequence behaving well; the strong law (Borel 1909, Cantelli, and later Kolmogorov) says that, with probability 1, $\tfrac{X_n}{n} \to p$.

**Proof by Chebyshev's inequality.** $X_n$ has mean $np$ and variance $np(1-p)$. So $\tfrac{X_n}{n}$ has mean $p$ and variance $\tfrac{p(1-p)}{n}$. Chebyshev's inequality says $P(|Y - E[Y]| \ge \varepsilon) \le \tfrac{\mathrm{Var}(Y)}{\varepsilon^2}$. Apply it to $Y = \tfrac{X_n}{n}$ to get the bound in the lesson. Since $p(1-p) \le \tfrac14$ and $\tfrac{1}{n} \to 0$, the right side tends to 0.

**What Bernoulli actually proved.** Bernoulli's argument, in Part IV of *Ars Conjectandi*, estimates the tails of the binomial expansion directly, by comparing terms of $(r+s)^{n}$. It predates Chebyshev's inequality (1867) by more than 150 years. He worked with a case where $p = \tfrac{r}{r+s}$ is a ratio $\tfrac{30}{50} = \tfrac35$ and showed that a large number of trials, commonly reported as 25,550, makes it "morally certain" (odds of at least 1000 to 1) that the observed ratio is within $\tfrac1{50}$ of $\tfrac35$. His bound is much weaker than what we can now prove with the normal approximation, which needs far fewer trials for that accuracy.

**Name and history.** The result is often called Bernoulli's "golden theorem". The phrase "law of large numbers" is credited to Poisson, who used it in 1837 for a generalisation to trials whose probabilities vary.

**Inverse problem.** Bernoulli hoped to use the result to infer an unknown probability from observed frequencies. He did not complete a theory of that inference; what he proved concerns the direction from known $p$ to likely frequencies. The inverse direction was developed later, by Bayes and Laplace.

**Scope.** This lesson assumes independent trials with the same $p$. It does not prove Chebyshev's inequality in full, and it does not cover the strong law.
:::

## Quick check

1. A fair coin is flipped 400 times. What is the typical wobble in the share of heads? ||| $\tfrac{1}{2\sqrt{400}} = \tfrac{1}{40} = 0.025$.
2. After 6 heads in a row, what is the chance that the next flip is heads, for a fair coin? ||| Still $\tfrac12$. The coin has no memory.
3. To make the typical wobble in the share 3 times smaller, how many times as many flips do you need? ||| 9 times as many, because the wobble shrinks like $\tfrac{1}{\sqrt n}$.
`,
  problems: [
    {
      id: "bernoulli-large-numbers-wobble-400",
      kind: "numeric",
      level: 1,
      prompt: md`A fair coin is flipped 400 times. Using $\sqrt{p(1-p)/n}$, what is the typical wobble in the share of heads? Give a decimal.`,
      answer: 0.025,
      tolerance: 0.0005,
      hints: ["For a fair coin $p(1-p) = \\tfrac14$.", "Compute $\\sqrt{0.25/400}$."],
      solution: md`$\sqrt{\tfrac{0.25}{400}} = \sqrt{0.000625} = 0.025$.`,
    },
    {
      id: "bernoulli-large-numbers-gambler",
      kind: "choice",
      level: 1,
      prompt: md`A fair coin has just shown 5 heads in a row. According to the law of large numbers, what is true?`,
      options: [
        "The next flip is more likely to be tails, to balance things out",
        "The next flip is still 50% heads, and the early run fades in the long-run share",
        "The next flip is more likely to be heads, because the coin is on a streak",
        "The coin must be biased",
      ],
      correct: 1,
      hints: ["Flips are independent: the coin does not remember."],
      solution: md`Independent flips keep the same chance $\tfrac12$ each. The law says the share of heads settles near $\tfrac12$ because new flips dilute the early run, not because the coin compensates.`,
    },
    {
      id: "bernoulli-large-numbers-flips-needed",
      kind: "numeric",
      level: 2,
      prompt: md`For a fair coin, how many flips $n$ make the typical wobble in the share of heads equal to $0.005$?`,
      answer: 10000,
      hints: ["The wobble is $\\tfrac{1}{2\\sqrt n}$.", "Solve $\\tfrac{1}{2\\sqrt n} = 0.005$ for $\\sqrt n$ first."],
      solution: md`$\tfrac{1}{2\sqrt n} = 0.005$ gives $\sqrt n = \tfrac{1}{0.01} = 100$, so $n = 10000$.`,
    },
    {
      id: "bernoulli-large-numbers-wobble-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`For a fair coin flipped $n$ times, write the typical wobble in the share of heads as an expression in $n$.`,
      answer: "1/(2*sqrt(n))",
      variables: ["n"],
      hints: ["Use $\\sqrt{p(1-p)/n}$ with $p = \\tfrac12$.", "$p(1-p) = \\tfrac14$ and $\\sqrt{1/4} = \\tfrac12$."],
      solution: md`$\sqrt{\tfrac{1/4}{n}} = \tfrac{1/2}{\sqrt n} = \tfrac{1}{2\sqrt n}$.`,
    },
    {
      id: "bernoulli-large-numbers-chebyshev",
      kind: "numeric",
      level: 3,
      prompt: md`A fair coin is flipped $n = 1000$ times. Use the bound $\tfrac{1}{4n\varepsilon^2}$ with $\varepsilon = 0.05$. What is the largest possible chance that the share of heads is off by $0.05$ or more? Give a decimal.`,
      answer: 0.1,
      tolerance: 0.001,
      hints: ["Compute $\\varepsilon^2 = 0.0025$.", "Then $4 \\cdot 1000 \\cdot 0.0025 = 10$."],
      solution: md`$4n\varepsilon^2 = 4 \cdot 1000 \cdot 0.0025 = 10$. So the bound is $\tfrac1{10} = 0.1$, or at most 10%.`,
    },
    {
      id: "bernoulli-large-numbers-meaning",
      kind: "choice",
      level: 2,
      prompt: md`Which statement matches the law of large numbers for flipping a fair coin?`,
      options: [
        "The number of heads minus the number of tails gets closer to 0",
        "The share of heads tends to get closer to one half as the number of flips grows",
        "After 1000 flips there are always exactly 500 heads",
        "A long run of tails must be followed by a long run of heads",
      ],
      correct: 1,
      hints: ["The law is about the share (a fraction), not the difference in counts."],
      solution: md`The law concerns the share of heads. The difference between heads and tails typically grows like $\sqrt n$, so it does not get closer to 0. Exact balance is not promised, and the coin does not compensate.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Typical wobble of the share", tex: "\\sqrt{\\dfrac{p(1-p)}{n}}", note: "For a fair coin: 1/(2√n)." },
      {
        name: "Weak law of large numbers",
        tex: "P\\left(\\left|\\tfrac{X_n}{n}-p\\right|\\ge\\varepsilon\\right)\\to 0 \\text{ as } n\\to\\infty",
      },
      {
        name: "Chebyshev bound for the share",
        tex: "P\\left(\\left|\\tfrac{X_n}{n}-p\\right|\\ge\\varepsilon\\right)\\le \\dfrac{p(1-p)}{n\\varepsilon^2}",
      },
    ],
    keyIdeas: [
      "The share of successes settles near the true chance p as n grows.",
      "The wobble of the share shrinks like 1 over the square root of n.",
      "The count's wobble grows, but more slowly than n, so the share steadies.",
      "Past results are diluted, not cancelled.",
    ],
    pitfalls: [
      "The gambler's fallacy: the next flip does not depend on past flips.",
      "The law is about the share, not about the count being close to n/2.",
      "Ten times the accuracy costs a hundred times the trials.",
    ],
  },
  glossary: [
    {
      term: "law of large numbers",
      plain: "The share of times something happens gets close to its true chance if you repeat it many times.",
      definition: "For independent repeated trials with success chance p, the observed share of successes converges (in probability, and also almost surely) to p as the number of trials grows.",
      etymology: "French loi des grands nombres.",
      origin: "Bernoulli proved the first version, published in 1713. The name was introduced by Siméon Denis Poisson in 1837.",
    },
    {
      term: "Ars Conjectandi",
      plain: "Jacob Bernoulli's book on probability, printed in 1713 after his death.",
      definition: "Latin for 'the art of conjecturing'. Its four parts cover Huygens's treatise with commentary, permutations and combinations, games of chance, and applications of probability, including the law of large numbers.",
      etymology: "Latin ars, 'art, skill' and conjectare, 'to guess, to infer'.",
      origin: "Jacob Bernoulli, edited by his nephew Nicolaus Bernoulli, Basel, 1713.",
    },
    {
      term: "fallacy of the due outcome",
      plain: "The mistaken belief that a chance event is more likely to happen soon because it has not happened lately.",
      definition: "The false belief that independent trials 'balance out' in the short run, so that past results change the chance of the next one.",
    },
    {
      term: "moral certainty",
      plain: "A chance so close to 1 that people treat the event as sure, although it is not logically sure.",
      definition: "Bernoulli's name for probability high enough that a prudent person would act as if the event were certain.",
      origin: "Used by Jacob Bernoulli in Ars Conjectandi, where he suggested odds such as 1000 to 1.",
    },
  ],
});
