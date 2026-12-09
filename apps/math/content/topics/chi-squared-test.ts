import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "chi-squared-test",
  title: "Hypothesis Testing: χ²",
  strand: "probability",
  era: "rigor",
  year: 1900,
  yearNote: "Pearson, 1900.",
  origin: "Karl Pearson",
  prerequisites: ["normal-distribution"],
  difficulty: 3,
  summary: "Is it chance?",
  minutes: 30,
  objectives: [
    "Explain what the chi-squared score measures and why a large score is surprising.",
    "Compute the chi-squared score for observed and expected counts.",
    "Use a table value to decide whether data are consistent with chance.",
  ],
  lesson: md`
> **In simple words.** Pearson's test of 1900 asks whether data look like what chance would produce. You compare the counts you saw with the counts you expected. For each group, square the gap, divide by the expected count and add everything up. A small total fits chance, and a large total suggests something else is going on.

## The question

Suppose you roll a die $60$ times. If the die is fair, you expect each face about $10$ times. You will almost never get exactly $10$ of each, because chance wobbles. So what counts as "too far from $10$"?

Before 1900 nobody had a good way to answer. Scientists had tables of counts from experiments and surveys, and they could only say that the numbers "looked" close or far. Karl Pearson, an English mathematician working in London, gave a single score to judge by.

## The score

Write $O$ for an **observed** count (what you saw) and $E$ for an **expected** count (what chance predicts). For each group, find the gap $O - E$, square it, and divide by $E$. Then add the results for all groups:

$$\chi^2 = \sum \frac{(O - E)^2}{E}.$$

The symbol $\chi$ is the Greek letter chi (say "ky"), so this is read "chi-squared". The sum sign $\sum$ just means "add up over all groups".

Why square the gap? A gap of $+3$ and a gap of $-3$ are equally odd, and squaring makes both positive so they cannot cancel. Why divide by $E$? Being $5$ away from an expected $10$ is a big miss, but being $5$ away from an expected $1000$ is tiny.

## A coin

Flip a coin $100$ times and get $60$ heads and $40$ tails. A fair coin gives $E = 50$ for each side.

- Heads: $\dfrac{(60-50)^2}{50} = \dfrac{100}{50} = 2$.
- Tails: $\dfrac{(40-50)^2}{50} = 2$.

The score is $\chi^2 = 2 + 2 = 4$.

Is $4$ big? We need something to compare it with. That is the next step.

## Reading the score

If the coin really is fair, the score still varies from experiment to experiment. Pearson worked out how it varies. The scores follow a known curve called the **chi-squared distribution** (the pattern of how often each score turns up when chance alone is at work). The curve depends on one number, called the **degrees of freedom**. For a test with $k$ groups where the expected counts were fixed in advance, it is $k - 1$. The "$-1$" is there because the counts must add up to the total you rolled or flipped, so once $k-1$ are known the last one is fixed.

A common cut-off is the value that chance alone beats only $5\%$ of the time. Here are two values from standard tables.

| Degrees of freedom | Cut-off at $5\%$ |
| --- | --- |
| $1$ | $3.84$ |
| $5$ | $11.07$ |

The coin has $2$ groups, so $1$ degree of freedom. Our score $4$ is just above $3.84$. A fair coin would give a score this large or larger about $4.6\%$ of the time. It is slightly unusual, but not shocking.

## A die

Roll a die $60$ times and record the counts of faces $1$ to $6$: $5, 8, 9, 8, 10, 20$. Each expected count is $10$.

The gaps $O - E$ are $-5, -2, -1, -2, 0, +10$. Squared they are $25, 4, 1, 4, 0, 100$. Divide each by $10$ and add:

$$\chi^2 = \frac{25 + 4 + 1 + 4 + 0 + 100}{10} = \frac{134}{10} = 13.4.$$

There are $6$ groups, so $5$ degrees of freedom, and the cut-off is $11.07$. Our score is above it. A fair die would score this high only about $2\%$ of the time. We say the data are **not consistent with chance** at the $5\%$ level. The $20$ sixes did most of the damage.

> **Try it.** Flip a coin $20$ times, or use a random number tool. Write down heads and tails, then compute $\chi^2$ with $E = 10$ for each. Compare with $3.84$. Repeat a few times. About one run in twenty should score above the cut-off even though the coin is fair.

## What the test does not say

A large score does not prove a particular cause. It only says the data would be unlikely if pure chance were at work. Maybe the die is loaded, or maybe the rolls were not independent, or maybe the counts were recorded badly.

Also, a small score does not prove the die is fair. It only says that you found no strong evidence against fairness. And a rule of thumb says the test works well only when every expected count is at least about $5$.

:::detailed
### A closer look

**Pearson's setup.** Take $n$ independent trials, each landing in one of $k$ groups with fixed probabilities $p_1,\dots,p_k$. Let $O_i$ be the count in group $i$ and $E_i = n p_i$. Pearson (1900, in the *Philosophical Magazine*, "On the criterion that a given system of deviations from the probable in the case of a correlated system of variables is such that it can be reasonably supposed to have arisen from random sampling") showed that for large $n$ the statistic $X^2 = \sum_i (O_i - E_i)^2 / E_i$ has approximately a chi-squared distribution with $k-1$ degrees of freedom.

**Where the distribution comes from.** If $Z_1,\dots,Z_\nu$ are independent standard normal variables, then $Z_1^2 + \dots + Z_\nu^2$ has the chi-squared distribution with $\nu$ degrees of freedom. Its mean is $\nu$. For the coin, $X^2 = \dfrac{(O_H - n/2)^2}{n/2} + \dfrac{(O_T - n/2)^2}{n/2} = \dfrac{(2 O_H - n)^2}{n}$, and by the central limit theorem $\dfrac{2O_H - n}{\sqrt n}$ is approximately standard normal. So $X^2$ is approximately the square of one standard normal variable, which is chi-squared with $1$ degree of freedom. That is why one degree of freedom is lost.

**Exact statement and caveat.** The chi-squared law is only an approximation for large $n$. It is exact in the limit $n \to \infty$ with $k$ and the $p_i$ fixed. This is why the rule of thumb on expected counts exists.

**Estimated parameters.** If you estimate $m$ parameters from the same data to compute the expected counts (for example the mean of a fitted distribution), the degrees of freedom drop to $k - 1 - m$ (when estimated by the appropriate method). Using the wrong number is a known source of error. Ronald Fisher pointed out in 1922 that Pearson had used the wrong degrees of freedom for some tests of association in tables, and this led to a long public quarrel between the two men.

**Tables of counts.** For an $r \times c$ table testing independence of rows and columns, the expected count in a cell is (row total times column total) divided by the grand total, and the degrees of freedom are $(r-1)(c-1)$.

**Cut-offs and p-values.** The $5\%$ cut-off is a convention, not a law of nature. The $p$-value is the chance, if only chance is acting, of a score at least as large as the one seen. For $\chi^2 = 4$ with $1$ degree of freedom, $p = \operatorname{erfc}(\sqrt{2}) \approx 0.0455$. For $\chi^2 = 13.4$ with $5$ degrees of freedom, $p$ is between $0.01$ and $0.025$.
:::

## Quick check

1. A fair coin is flipped $100$ times and gives $55$ heads. What is $\chi^2$? ||| Each expected count is $50$. The score is $\frac{25}{50} + \frac{25}{50} = 1$.
2. Why do we divide each squared gap by $E$? ||| Because a gap matters more when the expected count is small. A miss of $5$ out of $10$ is big, while a miss of $5$ out of $1000$ is small.
3. Does a large $\chi^2$ prove the die is loaded? ||| No. It shows the data are unlikely under pure chance, but it does not say why.
`,
  problems: [
    {
      id: "chi-squared-test-coin-60",
      kind: "numeric",
      level: 1,
      prompt: md`A fair coin is flipped $100$ times and gives $60$ heads and $40$ tails. Compute $\chi^2$.`,
      answer: 4,
      hints: ["The expected count for each side is $50$.", "Each side contributes $(10)^2/50$."],
      solution: md`Heads: $\frac{(60-50)^2}{50} = 2$. Tails: $\frac{(40-50)^2}{50} = 2$. The total is $\chi^2 = 4$.`,
    },
    {
      id: "chi-squared-test-die-df",
      kind: "choice",
      level: 1,
      prompt: md`A die is rolled many times and the counts of the $6$ faces are compared with equal expected counts. How many degrees of freedom does the test have?`,
      options: ["6", "1", "5", "12"],
      correct: 2,
      hints: ["The rule is $k - 1$ for $k$ groups.", "The counts must add up to the total number of rolls."],
      solution: md`With $k = 6$ groups and expected counts fixed in advance, the degrees of freedom are $k - 1 = 5$.`,
    },
    {
      id: "chi-squared-test-die-score",
      kind: "numeric",
      level: 2,
      prompt: md`A die is rolled $60$ times. The counts for faces $1$ to $6$ are $8, 12, 9, 11, 10, 10$. Compute $\chi^2$ against a fair die. `,
      answer: 1,
      hints: ["Each expected count is $10$.", "The gaps are $-2, 2, -1, 1, 0, 0$."],
      solution: md`The squared gaps are $4, 4, 1, 1, 0, 0$, which add to $10$. Dividing by $E = 10$ gives $\chi^2 = 1$.`,
    },
    {
      id: "chi-squared-test-coin-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`A coin is flipped $n$ times and shows $h$ heads. Write $\chi^2$ against a fair coin in terms of $h$ and $n$.`,
      answer: "(2*h-n)^2/n",
      variables: ["h", "n"],
      hints: ["The expected count for each side is $n/2$.", "The tails count is $n-h$, and its gap is the negative of the heads gap."],
      solution: md`The heads gap is $h - \tfrac n2$ and the tails gap is $(n-h) - \tfrac n2 = -(h - \tfrac n2)$. So $\chi^2 = 2\cdot\dfrac{(h-n/2)^2}{n/2} = \dfrac{4(h-n/2)^2}{n} = \dfrac{(2h-n)^2}{n}$.`,
    },
    {
      id: "chi-squared-test-expected-cell",
      kind: "numeric",
      level: 2,
      prompt: md`In a survey of $100$ people, $40$ are in a row group and $30$ are in a column group. If rows and columns are independent, what is the expected count in the cell where they overlap?`,
      answer: 12,
      hints: ["Expected count is (row total times column total) divided by the grand total."],
      solution: md`$E = \dfrac{40 \cdot 30}{100} = 12$.`,
    },
    {
      id: "chi-squared-test-meaning",
      kind: "choice",
      level: 3,
      prompt: md`A die gives $\chi^2 = 13.4$ with $5$ degrees of freedom, above the $5\%$ cut-off of $11.07$. What is the correct conclusion?`,
      options: [
        "The die is certainly loaded, and the sixes caused it.",
        "The die is proven fair.",
        "The test is invalid because the score is not a whole number.",
        "The data would be unusual for a fair die, so there is evidence against fairness, but not a proof.",
      ],
      correct: 3,
      hints: ["The test only compares the data with what chance predicts."],
      solution: md`A score above the cut-off means a fair die would rarely give data this far from expected. That is evidence against fairness, but it does not prove it, and it does not identify the cause.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Pearson's chi-squared score", tex: "\\chi^2 = \\sum \\frac{(O - E)^2}{E}" },
      { name: "Degrees of freedom (k groups, fixed expected counts)", tex: "\\nu = k - 1" },
      { name: "Expected cell count in a table", tex: "E = \\frac{(\\text{row total})(\\text{column total})}{\\text{grand total}}" },
    ],
    keyIdeas: [
      "Compare observed counts with the counts chance predicts, then add up squared gaps scaled by the expected count.",
      "A score is judged against the chi-squared distribution with the right degrees of freedom.",
      "At the 5% level the cut-offs are 3.84 for 1 degree of freedom and 11.07 for 5.",
      "A large score shows the data are unlikely under chance. It does not show why.",
    ],
    pitfalls: [
      "Do not count degrees of freedom as the number of groups. For fixed expected counts it is one fewer.",
      "Use counts, not percentages, in the formula.",
      "The test is an approximation and works poorly when expected counts are very small.",
    ],
  },
  glossary: [
    { term: "chi-squared statistic", plain: "A single number that adds up how far observed counts are from expected counts.", definition: "The quantity $\\sum (O-E)^2/E$, summed over all groups.", etymology: "Chi is the Greek letter $\\chi$.", origin: "Karl Pearson, 1900." },
    { term: "degrees of freedom", plain: "The number of counts that can change freely once the total is fixed.", definition: "The parameter of the chi-squared distribution. For $k$ groups with fixed expected counts it equals $k-1$." },
    { term: "expected count", plain: "The count that chance alone predicts for a group.", definition: "The total number of trials times the probability of the group under the chance model." },
    { term: "p-value", plain: "The chance, if only luck is acting, of seeing a result at least this extreme.", definition: "The probability, computed assuming the null model is true, of a test score at least as large as the one observed." },
  ],
});
