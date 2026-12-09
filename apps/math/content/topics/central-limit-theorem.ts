import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "central-limit-theorem",
  title: "The Central Limit Theorem",
  strand: "probability",
  era: "enlightenment",
  year: 1810,
  yearNote: "Laplace, 1810; de Moivre-Laplace special case 1733-1812; the modern proofs are by Lyapunov (1901).",
  origin: "Laplace",
  prerequisites: ["normal-distribution", "bayes-theorem"],
  difficulty: 4,
  summary: "Why sums of random variables look normal.",
  minutes: 30,
  objectives: [
    "Explain why sums and averages of many random pieces follow a bell shape.",
    "Compute the mean and spread of a sum or average of independent pieces.",
    "Use the theorem to estimate a probability and state when it does not apply.",
  ],
  lesson: md`
> **In simple words.** Roll one die and every face is equally likely. Roll many dice and add them up, and the total follows a bell-shaped curve. The same happens for averages of almost any random thing, if you take enough of them. This rule is called the central limit theorem (a statement that has been proved).

## One die, then two

One die is flat: each of 1 to 6 has chance $1/6$. There is no bell in sight.

Now roll two dice and add. The total 2 can happen only one way ($1+1$), but the total 7 can happen six ways ($1+6$, $2+5$, and so on). So 7 is the most likely total, and the chances fall off on both sides like a tent.

Roll three dice and the tent starts to round off. With ten dice the shape is already very close to a smooth bell. Each die alone is flat, yet the sum is not.

## What is the bell, exactly?

The bell is the **normal curve**, with two numbers that fix it. The **mean** is the centre (the average value). The **standard deviation** says how wide the bell is. About 68 percent of the probability sits within one standard deviation of the mean, and about 95 percent within two.

For one die the mean is $3.5$. Its spread is measured by the **variance** (the average squared distance from the mean). For a die this is $35/12 \approx 2.92$, and the standard deviation is the square root, about $1.71$.

## The key rules for sums

Suppose you add $n$ independent rolls, meaning one roll does not affect another. Then

- the mean of the sum is $n$ times the mean of one roll,
- the variances add, so the variance of the sum is $n$ times the variance of one roll,
- the standard deviation of the sum is $\sqrt{n}$ times that of one roll.

The square root is the heart of it. Spread grows with $\sqrt{n}$, while the mean grows with $n$. So the bell gets relatively narrower as you add more rolls.

## A worked example: 100 dice

Roll 100 dice and add them.

The mean of the sum is $100 \times 3.5 = 350$. The variance is $100 \times \frac{35}{12} \approx 291.7$, so the standard deviation is $\sqrt{291.7} \approx 17.1$.

The theorem says the total is close to a bell centred at 350 with width 17.1. So about 68 percent of the time the total lands between $350 - 17.1 \approx 333$ and $350 + 17.1 \approx 367$. About 95 percent of the time it lands within $2 \times 17.1 \approx 34$ of 350, between about 316 and 384.

The sum could in principle be anywhere from 100 to 600. Yet it almost always lands within 40 or so of 350. That is the power of the theorem.

> **Try it.** Roll a die 10 times, add the results, and write down the total. Do this 20 times. The totals should cluster near 35, with most within about 5 of it. Sketch a bar chart of your 20 totals and look for the bell.

## Averages and trust

An **average** of $n$ measurements is the sum divided by $n$. Its mean is the same as one measurement's mean, but its spread is smaller. The standard deviation of the average is $\sigma/\sqrt{n}$, where $\sigma$ is the standard deviation of one measurement. This is called the **standard error**.

To make the average twice as precise, you need four times as many measurements. This is why scientists in the 1700s and 1800s found it useful to combine many noisy readings: they could say how far to trust the result.

## When it works and when it fails

The theorem needs the pieces to be independent and to have finite spread. The pieces need not be bell-shaped. But if the pieces have extremely heavy tails, the theorem can fail. The **Cauchy distribution** is a famous example. The average of many Cauchy values is no better than a single one, and never settles into a bell.

Also, "enough" depends on the shape. A fair die is nearly bell-shaped after ten rolls, but a very lopsided coin (heads with chance 1 in 1000) needs thousands of flips.

## A bit of history

Abraham de Moivre showed in 1733 that the number of heads in many fair coin flips follows a bell shape. Laplace proved a much wider version in 1810, and the bell shape is also tied to Gauss's work on measurement errors. A careful general proof came much later, by Lyapunov in 1901. The word "central" is usually credited to George Polya in 1920, meaning that this theorem is central to probability.

:::detailed
### Precise statement

Let $X_1, X_2, \dots$ be independent, identically distributed random variables with mean $\mu$ and finite variance $\sigma^2 > 0$. Let $S_n = X_1 + \cdots + X_n$. Then for every real $z$,

$$P\!\left(\frac{S_n - n\mu}{\sigma\sqrt{n}} \le z\right) \longrightarrow \Phi(z) = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{z} e^{-t^2/2}\,dt \quad (n \to \infty).$$

This is convergence in distribution. It says nothing about any single run being exactly normal, and it does not mean the average converges to a bell: the average converges to $\mu$ (the law of large numbers), and the CLT describes the size and shape of the fluctuations on the scale $\sigma/\sqrt{n}$.

### Idea of a proof (sketch only)

Use the characteristic function $\varphi(t) = E[e^{itX}]$. For independent variables, characteristic functions multiply. If $X$ is standardised (mean 0, variance 1), then $\varphi(t) = 1 - \tfrac{t^2}{2} + o(t^2)$, so the standardised sum has characteristic function

$$\varphi\!\left(\tfrac{t}{\sqrt{n}}\right)^{n} = \left(1 - \frac{t^2}{2n} + o\!\left(\tfrac1n\right)\right)^{n} \to e^{-t^2/2},$$

which is the characteristic function of the standard normal. Lévy's continuity theorem turns convergence of characteristic functions into convergence in distribution. We have not proved the continuity theorem here.

### Rate and generalisations

If the third absolute moment $\rho = E|X-\mu|^3$ is finite, the Berry-Esseen theorem (1941-42) bounds the error: $\sup_z |P(\cdot \le z) - \Phi(z)| \le C\rho/(\sigma^3\sqrt n)$ with an absolute constant $C$ below $0.5$. So the approximation error is of order $1/\sqrt n$, which explains the lopsided-coin slowness: heavy skew makes $\rho/\sigma^3$ large.

Lindeberg (1922) and Feller (1935) gave the sharp condition for independent but not identical variables: under the Lindeberg condition the CLT holds, and under a natural smallness condition it is also necessary. Lyapunov's 1901 version assumed a $2+\delta$ moment. There are also versions for weakly dependent sequences.

### Failure for heavy tails

If $X$ has the Cauchy density $\frac{1}{\pi(1+x^2)}$, the average of $n$ independent copies has exactly the same Cauchy distribution as one copy. No mean exists, so the theorem's hypotheses fail. Some variables with infinite variance obey a generalised version with stable laws instead of the normal curve.

### Credit

The de Moivre-Laplace theorem covers sums of independent yes-no trials. Laplace's 1810 memoir and his 1812 book give the general idea, but his arguments were not rigorous by modern standards. Lyapunov's 1901 proof is usually seen as the first fully rigorous general version.
:::

## Quick check

1. A die has mean $3.5$. What is the mean of the sum of 40 rolls? ||| $40 \times 3.5 = 140$.
2. By what factor must you multiply the number of measurements to halve the standard error of the average? ||| By 4, since the standard error is $\sigma/\sqrt{n}$ and $\sqrt{4}=2$.
3. Does the theorem require each individual piece to be bell-shaped? ||| No. A single die is flat; only the sum (or average) becomes bell-shaped.
`,
  problems: [
    {
      id: "central-limit-theorem-mean-of-sum",
      kind: "numeric",
      level: 1,
      prompt: md`A fair die has mean $3.5$. What is the mean of the sum of $100$ independent rolls?`,
      answer: 350,
      hints: ["The mean of a sum is the sum of the means."],
      solution: md`$100 \times 3.5 = 350$.`,
    },
    {
      id: "central-limit-theorem-sd-36-dice",
      kind: "numeric",
      level: 2,
      prompt: md`One fair die has variance $35/12$. Find the standard deviation of the sum of $36$ independent rolls. Round to 2 decimals.`,
      answer: 10.25,
      tolerance: 0.01,
      hints: ["Variances add: the variance of the sum is $36 \\cdot 35/12$.", "Take the square root at the end."],
      solution: md`Variance of the sum: $36 \cdot \frac{35}{12} = 105$. Standard deviation: $\sqrt{105} \approx 10.25$.`,
    },
    {
      id: "central-limit-theorem-standard-error",
      kind: "symbolic",
      level: 2,
      prompt: md`Each of $n$ independent measurements has standard deviation $s$. Write the standard deviation of their average in terms of $s$ and $n$.`,
      answer: "s/sqrt(n)",
      variables: ["s", "n"],
      hints: ["The variance of the sum is $n s^2$.", "Dividing a quantity by $n$ divides its standard deviation by $n$."],
      solution: md`The sum has standard deviation $s\sqrt{n}$. Dividing by $n$ gives $\dfrac{s\sqrt{n}}{n} = \dfrac{s}{\sqrt{n}}$.`,
    },
    {
      id: "central-limit-theorem-need-bell",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the central limit theorem is correct?`,
      options: [
        "The individual pieces must already be bell-shaped.",
        "Sums or averages of many independent pieces with finite spread become close to bell-shaped, even if the pieces are not.",
        "A single die roll becomes bell-shaped if you roll it hard enough.",
        "It guarantees that the average of any random numbers is exactly normal.",
      ],
      correct: 1,
      hints: ["Remember the dice example: one die is flat."],
      solution: md`The theorem is about sums and averages, and it does not need bell-shaped pieces. It gives an approximation that gets better as $n$ grows, not exact normality.`,
    },
    {
      id: "central-limit-theorem-interval-95",
      kind: "numeric",
      level: 3,
      prompt: md`An average of $64$ independent measurements is taken, each with standard deviation $16$. Using the normal approximation, an interval of about $\pm 1.96$ standard errors around the true mean captures about $95\%$ of averages. What is the half-width $1.96\,\sigma/\sqrt{n}$ of that interval? Round to 2 decimals.`,
      answer: 3.92,
      tolerance: 0.01,
      hints: ["First find the standard error $16/\\sqrt{64}$.", "Multiply it by $1.96$."],
      solution: md`The standard error is $16/8 = 2$. The half-width is $1.96 \times 2 = 3.92$.`,
    },
    {
      id: "central-limit-theorem-cauchy",
      kind: "choice",
      level: 3,
      prompt: md`Why does the central limit theorem fail for averages of independent Cauchy random variables?`,
      options: [
        "Cauchy variables are not independent.",
        "The Cauchy distribution is too bell-shaped already.",
        "The Cauchy distribution has no finite mean or variance, so the hypotheses fail.",
        "The averages become exactly constant.",
      ],
      correct: 2,
      hints: ["Which hypothesis of the theorem is about spread?"],
      solution: md`The theorem needs a finite variance. A Cauchy variable has none (and no mean either), and the average of $n$ Cauchy copies has the same distribution as a single one, so there is no narrowing and no limit bell.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Central limit theorem", tex: "\\frac{S_n-n\\mu}{\\sigma\\sqrt n}\\;\\xrightarrow{d}\\;N(0,1)", note: "i.i.d., finite variance σ²" },
      { name: "Sum of n independent pieces", tex: "E[S_n]=n\\mu,\\quad \\mathrm{Var}(S_n)=n\\sigma^2" },
      { name: "Standard error of the average", tex: "\\mathrm{SD}(\\bar X)=\\frac{\\sigma}{\\sqrt n}" },
      { name: "One fair die", tex: "\\mu=3.5,\\quad \\sigma^2=\\frac{35}{12}" },
    ],
    keyIdeas: [
      "Sums and averages of many independent pieces look normal, even if each piece does not.",
      "The mean of a sum grows like n, but the spread grows only like the square root of n.",
      "The standard error σ/√n shows why more data helps, but with diminishing returns.",
    ],
    pitfalls: [
      "The data itself need not become normal; only sums and averages do.",
      "Heavy-tailed pieces with no finite variance (such as Cauchy) break the theorem.",
    ],
  },
  glossary: [
    { term: "central limit theorem", plain: "The rule that sums or averages of many independent random pieces look bell-shaped.", definition: "For independent, identically distributed variables with finite variance, the standardised sum converges in distribution to the standard normal.", origin: "Special case by de Moivre in 1733, a wider form by Laplace in 1810, and the name usually credited to George Polya (1920)." },
    { term: "normal approximation to a sum", plain: "Treating the total of many random pieces as if it followed a bell curve with the right centre and width.", definition: "Replacing the distribution of S_n by a normal distribution with mean nμ and variance nσ², justified by the central limit theorem." },
    { term: "standard error", plain: "How much an average typically wobbles from one batch of data to the next.", definition: "The standard deviation of a statistic; for the mean of n independent measurements it is σ/√n.", etymology: "Error from Latin errare, 'to wander'." },
    { term: "Cauchy distribution", plain: "A very heavy-tailed random law with no average value, where the central limit theorem fails.", definition: "The distribution with density 1/(π(1+x²)); it has no finite mean or variance.", origin: "Named for Augustin-Louis Cauchy; physicists also call it the Lorentz distribution." },
  ],
});
