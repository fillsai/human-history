import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "normal-distribution",
  title: "The Normal Distribution",
  strand: "probability",
  era: "calculus",
  year: 1733,
  yearNote: "de Moivre, 1733 (as a limit of binomials); Gauss's error-law use is c. 1809.",
  origin: "Abraham de Moivre",
  prerequisites: ["bernoulli-large-numbers", "e-and-natural-log"],
  difficulty: 3,
  summary: "The bell curve as the limit of binomials.",
  minutes: 30,
  objectives: [
    "Explain why counts of many coin flips follow a bell shape centred on the average.",
    "Compute a z-score and use the 68–95–99.7 rule.",
    "Use the formula for the normal curve and say where it came from historically.",
  ],
  lesson: md`
> **In simple words.** The normal distribution is the bell-shaped curve. Most values bunch near the middle, and extreme values get rare very fast on both sides. De Moivre found it in 1733 as the shape that counts of many coin flips approach.

## Counting heads

Flip a fair coin 100 times and count the heads. You will usually get something near 50. Getting exactly 50 happens only about 8% of the time. Getting 70 or more is very rare.

Now repeat the whole experiment many times and draw a bar chart of the head counts. The bars form a smooth hill. The top is at 50, and the hill falls away on both sides in the same way. This hill is the **bell curve**.

De Moivre wanted a quick way to estimate such chances. Adding up the exact binomial counts for 100 flips (the counts from Pascal's triangle, scaled) is slow by hand. He found a smooth curve that gives the answer to a good approximation.

## Two numbers describe the bell

Every normal bell is set by two numbers.

- The **mean**, written $\mu$ (the Greek letter mu), is the centre, where the hill peaks.
- The **standard deviation**, written $\sigma$ (the Greek letter sigma), measures how wide the hill is. It is the typical distance from the centre.

For $n$ fair coin flips the mean number of heads is $\tfrac n2$ and the standard deviation is $\tfrac{\sqrt n}{2}$. For 100 flips: $\mu = 50$ and $\sigma = \tfrac{10}{2} = 5$.

## The 68–95–99.7 rule

For a normal bell, the share of values within some number of standard deviations of the mean is fixed:

| Within | Share of values |
|---|---|
| 1 standard deviation | about 68% |
| 2 standard deviations | about 95% |
| 3 standard deviations | about 99.7% |

For 100 coin flips this says that about 68% of the time the head count is between 45 and 55. About 95% of the time it is between 40 and 60. An exact count gives 73% and 96%, close to the rule, because the rule is an approximation.

## Z-scores: measuring in standard deviations

To compare values from different bells, count how many standard deviations a value is from its mean. This is the **z-score**:

$$z = \frac{x - \mu}{\sigma}.$$

Example. Adult heights in some group have mean 170 cm and standard deviation 10 cm. A person 190 cm tall has $z = \tfrac{190 - 170}{10} = 2$. They are 2 standard deviations above the mean. The rule says about 95% of people lie within 2, so about 5% lie outside, and half of those (2.5%) are taller. So about 1 person in 40 is as tall as 190 cm or taller.

> **Try it.** Another group has mean height 160 cm and standard deviation 8 cm. Where do the middle 68% of heights lie? They lie within one standard deviation: from $160 - 8 = 152$ to $160 + 8 = 168$ cm.

## The formula

The height of the curve at $x$ is

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(x-\mu)^2}{2\sigma^2}}.$$

Here $e \approx 2.718$ is the number from the study of growth and natural logs, and $\pi \approx 3.14159$. Reading it:

- The top is at $x = \mu$, where the power of $e$ is 0 and $e^0 = 1$.
- The power has $(x-\mu)^2$, so the curve is a mirror image on both sides of $\mu$.
- The minus sign makes the curve fall as you move away. It falls fast, since the power grows with the square of the distance.
- The factor $\tfrac{1}{\sigma\sqrt{2\pi}}$ makes the total area under the curve equal to 1, because chances add up to 1.

For the standard bell, $\mu = 0$ and $\sigma = 1$, the peak height is $\tfrac{1}{\sqrt{2\pi}} \approx 0.399$.

## Not everything is a bell

Many things are not normal. Incomes and city sizes are lopsided, with a few huge values. A bell curve appears when a value is the sum of many small independent bits, as head counts are. Do not assume a bell without a reason.

:::detailed
**De Moivre's result.** Let $X$ be the number of heads in $n$ fair flips. De Moivre showed, with a lot of hard work on the size of $n!$ and the terms of the binomial expansion, that for large $n$,
$$P(X = k) \approx \frac{1}{\sqrt{2\pi\,\sigma^2}}\, e^{-\frac{(k-n/2)^2}{2\sigma^2}},\qquad \sigma^2 = \tfrac n4.$$
He did this in a privately circulated Latin paper of 1733, and included an English version in the 1738 edition of his *Doctrine of Chances*. He worked the case where heads and tails are equally likely; the general case $p \neq \tfrac12$ was treated by Laplace (1812). The famous constant $\sqrt{2\pi}$ appears through Stirling's formula for $n!$. Historians note that de Moivre acknowledged help from James Stirling for the constant in the approximation of $n!$.

**Precise statement (de Moivre–Laplace).** For $S_n$ binomial with parameters $n$ and $p$, and fixed $a < b$,
$$P\left(a \le \frac{S_n - np}{\sqrt{np(1-p)}} \le b\right) \to \int_a^b \frac{1}{\sqrt{2\pi}}e^{-t^2/2}\,dt \quad (n\to\infty).$$
This is a special case of the central limit theorem, which holds for sums of many other kinds of independent variables.

**Gauss and errors.** Around 1809 Gauss used the curve as the law of errors in astronomical measurements. He showed that if the average of measurements is the most likely value for the true quantity, then the error law is this curve. Laplace independently contributed to the theory around the same time. For that reason the curve is also called Gaussian.

**The name.** The word "normal" for this curve was popularised in the late 1800s, notably by Karl Pearson, who later noted that the word could mislead into thinking other curves are abnormal. Earlier writers, including Galton, used related terms; the exact first use is debated.

**The area is 1.** The total area under $e^{-x^2/2}$ is $\sqrt{2\pi}$. This is shown by squaring the integral and switching to polar coordinates. We do not prove the three percentages of the 68–95–99.7 rule here; they are values of the integral above, found by tables or computer, to be about 0.6827, 0.9545 and 0.9973.

**Scope.** The lesson states de Moivre's limit and the rule without full proofs. It does not cover the central limit theorem in its general form, which is a later topic.
:::

## Quick check

1. Scores have mean 500 and standard deviation 100. What is the z-score of a score of 650? ||| $z = \tfrac{650 - 500}{100} = 1.5$.
2. For 400 fair coin flips, what are the mean and standard deviation of the number of heads? ||| Mean $= 200$. Standard deviation $= \tfrac{\sqrt{400}}{2} = 10$.
3. About what share of a normal bell lies within 2 standard deviations of the mean? ||| About 95%.
`,
  problems: [
    {
      id: "normal-distribution-zscore",
      kind: "numeric",
      level: 1,
      prompt: md`Heights have mean 170 cm and standard deviation 10 cm. What is the z-score of a person who is 185 cm tall?`,
      answer: 1.5,
      hints: ["Use $z = \\tfrac{x-\\mu}{\\sigma}$.", "$185 - 170 = 15$."],
      solution: md`$z = \tfrac{185 - 170}{10} = 1.5$.`,
    },
    {
      id: "normal-distribution-coin-sd",
      kind: "numeric",
      level: 2,
      prompt: md`A fair coin is flipped 400 times. By the bell-curve rule, 95% of the time the number of heads is within 2 standard deviations of the mean. What is the smallest head count in that range?`,
      answer: 180,
      hints: ["The mean is $\\tfrac n2$ and the standard deviation is $\\tfrac{\\sqrt n}{2}$.", "Mean 200, standard deviation 10."],
      solution: md`The mean is $200$ and $\sigma = \tfrac{\sqrt{400}}{2} = 10$. Two standard deviations below the mean is $200 - 20 = 180$.`,
    },
    {
      id: "normal-distribution-above-one-sd",
      kind: "choice",
      level: 2,
      prompt: md`For a normal bell, about what share of values lie more than 1 standard deviation ABOVE the mean?`,
      options: ["34%", "16%", "5%", "50%"],
      correct: 1,
      hints: ["About 68% lie within 1 standard deviation of the mean, on both sides.", "The rest, 32%, is split equally between the two sides."],
      solution: md`68% lie within one standard deviation. The remaining 32% is split evenly above and below, so about 16% lie above.`,
    },
    {
      id: "normal-distribution-density",
      kind: "symbolic",
      level: 3,
      prompt: md`Write the height $f(x)$ of the standard normal curve ($\mu = 0$, $\sigma = 1$) in terms of $x$.`,
      answer: "exp(-x^2/2)/sqrt(2*pi)",
      variables: ["x"],
      hints: ["Put $\\mu=0$ and $\\sigma=1$ in the general formula.", "$e^{y}$ can be written exp(y)."],
      solution: md`With $\mu = 0$ and $\sigma = 1$ the general formula becomes $f(x) = \tfrac{1}{\sqrt{2\pi}}e^{-x^2/2}$.`,
    },
    {
      id: "normal-distribution-peak",
      kind: "numeric",
      level: 3,
      prompt: md`What is the peak height of the standard normal curve, $\tfrac{1}{\sqrt{2\pi}}$? Round to 3 decimals.`,
      answer: 0.399,
      tolerance: 0.001,
      hints: ["At $x=0$ the power of $e$ is 0.", "$\\sqrt{2\\pi} \\approx 2.5066$."],
      solution: md`At $x = 0$, $e^{0} = 1$, so $f(0) = \tfrac{1}{\sqrt{2\pi}} = \tfrac{1}{2.5066} \approx 0.399$.`,
    },
    {
      id: "normal-distribution-everything",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the normal distribution is correct?`,
      options: [
        "Every kind of real-world data follows a bell curve",
        "It tends to appear when a value is the sum of many small independent effects",
        "It is lopsided, with a long tail on one side",
        "Its mean and its centre are always different",
      ],
      correct: 1,
      hints: ["Think about head counts, which are sums of many flips."],
      solution: md`Bell shapes arise from sums of many small independent parts, like head counts. Many data sets, such as incomes, are lopsided and not normal. The normal curve is symmetric, and its mean is its centre.`,
    },
  ],
  sheet: {
    formulas: [
      {
        name: "Normal density",
        tex: "f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}",
      },
      { name: "z-score", tex: "z=\\dfrac{x-\\mu}{\\sigma}" },
      {
        name: "Coin flips: mean and standard deviation",
        tex: "\\mu=\\dfrac n2,\\quad \\sigma=\\dfrac{\\sqrt n}{2}",
        note: "For n fair flips, counting heads.",
      },
      { name: "Empirical rule", tex: "68\\%,\\ 95\\%,\\ 99.7\\% \\text{ within } 1,\\,2,\\,3\\ \\sigma" },
    ],
    keyIdeas: [
      "Counts of many fair coin flips make a bell shape centred on n/2.",
      "The mean sets the centre and the standard deviation sets the width.",
      "A z-score counts standard deviations from the mean.",
      "About 68%, 95% and 99.7% of values lie within 1, 2 and 3 standard deviations.",
    ],
    pitfalls: [
      "Not all data is normal. Wealth and city sizes are lopsided.",
      "The 68–95–99.7 rule is approximate, and for coin flips it is best when n is large.",
      "The bell's height is a density, not a probability. Probabilities are areas under the curve.",
    ],
  },
  glossary: [
    {
      term: "bell curve",
      plain: "A smooth, symmetric hill-shaped graph with a high middle and low sides.",
      definition: "The graph of the normal density, symmetric about its mean, falling quickly on both sides.",
    },
    {
      term: "standard deviation",
      plain: "A number that tells how far values typically sit from the average.",
      definition: "The square root of the average squared distance from the mean. For a normal bell it sets the width.",
      etymology: "Deviation comes from Latin deviare, 'to turn from the way'.",
      origin: "The term 'standard deviation' was introduced by Karl Pearson in 1893; the symbol sigma came into use for it soon after.",
    },
    {
      term: "z-score",
      plain: "How many standard deviations a value is above or below the average.",
      definition: "The number $(x-\\mu)/\\sigma$ for a value x with mean $\\mu$ and standard deviation $\\sigma$.",
    },
    {
      term: "Gaussian curve",
      plain: "Another name for the bell curve, after Carl Friedrich Gauss.",
      definition: "The normal density, named for Gauss, who used it as a law of measurement errors around 1809.",
      origin: "Gauss published the error law in his 1809 work on the motion of heavenly bodies; de Moivre had found the curve earlier, in 1733.",
    },
  ],
});
