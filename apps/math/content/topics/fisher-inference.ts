import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fisher-inference",
  title: "Statistical Inference",
  strand: "probability",
  era: "rigor",
  year: 1925,
  yearNote: "Fisher, Statistical Methods for Research Workers, 1925.",
  origin: "Ronald Fisher",
  prerequisites: ["central-limit-theorem","regression-correlation"],
  difficulty: 4,
  summary: "Estimation and significance.",
  minutes: 30,
  objectives: [
    "Explain what an estimate, a standard error and a p-value are.",
    "Compute an exact p-value for a small experiment and a 95% interval for a mean.",
    "Use a p-value correctly, and avoid the common mistakes in reading it.",
  ],
  lesson: md`
> **In simple words.** Statistical inference means learning about a whole group from a small sample. You make a best guess, called an estimate, and say how far off it could be. You also ask how surprising your result would be if nothing special were going on. A very small chance is evidence that something real is there.

## From a spoonful to the whole pot

Taste one spoonful of a well-stirred pot of soup and you learn about the whole pot. The spoonful is the **sample**. The pot is the **population**. Statistical inference is the careful version of tasting.

Two questions come up again and again:

- **Estimation.** What is the best guess for the true value, and how far off might it be?
- **Significance.** Could the pattern I see have happened by luck alone?

In the early 1900s, farm and laboratory results were noisy. Workers needed fair rules for deciding what counted as a real effect. Ronald Fisher, a British statistician, supplied practical recipes. His book *Statistical Methods for Research Workers* (1925) taught them to working scientists.

## Estimation and the standard error

Suppose you measure the height of $n = 25$ people. The **sample mean** (the average of your numbers) is $\bar x = 52$ (in whatever unit you used). The true average of the whole population is unknown. The sample mean is your estimate of it.

A different sample would give a slightly different average. How much do averages jump around? If single measurements vary with a typical spread $\sigma$ (the standard deviation, a measure of typical distance from the average), then averages of $n$ measurements vary by

$$\text{SE} = \frac{\sigma}{\sqrt n},$$

called the **standard error**. More data means a smaller standard error, but slowly: to cut it in half you need four times as many measurements.

The central limit theorem (the result that averages are close to bell-shaped) says about 95 in 100 sample means land within $1.96$ standard errors of the true mean. So a rough 95% range for the true mean is $\bar x \pm 1.96\,\text{SE}$.

**Worked example.** Say $\sigma = 10$, $n = 25$ and $\bar x = 52$. Then $\text{SE} = 10/\sqrt{25} = 2$. The range is $52 \pm 1.96\cdot 2 = 52 \pm 3.92$, which is $48.08$ to $55.92$. Is the true mean exactly 50? Our data are not surprised by it, since 50 is inside the range.

## Significance and the p-value

Now the second question. Start with a boring claim: "nothing special is going on". Statisticians call it the **null hypothesis** (a hypothesis is a claim to be tested). Then ask: if the boring claim were true, how likely is a result at least as extreme as the one I saw? That chance is the **p-value**.

**Worked example: the tea-tasting lady.** A woman says she can tell whether milk or tea was poured first into a cup. You prepare 8 cups: 4 milk-first and 4 tea-first, in random order, and tell her there are 4 of each. She picks 4 cups as milk-first. Suppose she is just guessing. There are $\binom{8}{4} = 70$ equally likely ways to choose 4 cups out of 8, and only one of them is entirely right. So

$$p = \frac{1}{70} \approx 0.0143.$$

If she picks 3 of the 4 correctly, the result "3 or better" can happen in $4\cdot 4 + 1 = 17$ ways, so $p = 17/70 \approx 0.243$. That is not rare at all. Getting 3 of 4 is no strong evidence of skill.

This experiment is a famous example of Fisher's thinking. He described it in his later book *The Design of Experiments* (1935), based on a story that is traditionally set in the 1920s.

## The 1-in-20 bar

Fisher suggested that a p-value below $0.05$ (1 chance in 20) is a convenient point at which to say a result is **significant**. It is a rule of thumb, not a law of nature. The number 0.05 is close to the "about 2 standard errors" rule above. Many fields adopted it, and some now argue it is used too rigidly.

> **Try it.** Flip a fair coin 10 times and get 10 heads. If the coin is fair, the chance of all heads is $\left(\tfrac12\right)^{10} = \tfrac{1}{1024} \approx 0.001$. That is far below $0.05$, so you would doubt that the coin is fair. Now try 7 heads in 10. Is that rare for a fair coin? Not really.

## What a p-value does NOT say

A small p-value does **not** say the claim you care about is surely true. It says only that the result would be unusual if the boring claim were true. A large p-value does **not** prove the boring claim. It only says your data do not rule it out.

Also, a p-value is not the chance that the boring claim is true. That would need extra information, such as the prior chances of each claim, which is the territory of Bayes' theorem.

:::detailed
### Details, precision and history

**Estimators and likelihood.** An estimator is a rule that turns data into a number. Fisher developed the method of **maximum likelihood** in work from about 1912 to 1922: choose the parameter value that makes the observed data most probable. For $n$ independent normal measurements with known $\sigma$, the maximum likelihood estimate of the mean is the sample mean $\bar x$. Fisher also introduced the terms and ideas of consistency, efficiency and sufficiency in the early 1920s, and the analysis of variance (ANOVA).

**Precise p-value.** For a test statistic $T$ and observed value $t$, the one-sided p-value is $P(T \ge t \mid H_0)$, computed assuming the null hypothesis $H_0$. For the tea example, $T$ is the number of correct milk-first picks. Under $H_0$, $T$ follows a hypergeometric distribution: $P(T=k) = \binom{4}{k}\binom{4}{4-k}/\binom{8}{4}$. This gives $P(T=4) = 1/70$ and $P(T=3) = 16/70$.

**Normal approximation.** The 95% range above uses the normal distribution and a known $\sigma$. In practice $\sigma$ is estimated by the sample standard deviation $s$, and the multiplier $1.96$ is replaced by a value from Student's $t$ distribution with $n-1$ degrees of freedom. W. S. Gosset ("Student") introduced the $t$ distribution in 1908; Fisher gave it a rigorous footing and put it into wide use.

**Confidence intervals.** A "95% confidence interval" has a frequentist meaning: if you repeated the whole procedure many times, about 95% of the intervals built this way would cover the true mean. It does not mean there is a 95% chance that this one interval contains it. Jerzy Neyman introduced confidence intervals in 1934; Fisher had a different idea called fiducial inference that most statisticians no longer use.

**Fisher versus Neyman and Pearson.** Fisher treated the p-value as a measure of evidence against a single null hypothesis. In 1933 Neyman and Egon Pearson built a different framework with a rejection rule, a fixed error rate, and a named alternative hypothesis. Textbooks later blended the two, and the two men disagreed bitterly about it. The current mix is not exactly what either of them proposed.

**Cautions.** Testing many hypotheses and reporting only the significant ones ("p-hacking") makes small p-values meaningless. A tiny p-value with a huge sample can come from an effect too small to matter. The American Statistical Association issued a statement on p-values in 2016 warning against these misreadings.

**What we did not prove.** We used the central limit theorem and the 1.96 multiplier without proof. We also treated $\sigma$ as known, which is rarely true in real data.
:::

## Quick check

1. A sample of 36 has standard deviation 12. What is the standard error of the mean? ||| $12/\sqrt{36} = 2$.
2. In the tea experiment, why is the p-value for getting all 4 right equal to $1/70$? ||| If she guesses, all $\binom84 = 70$ choices of 4 cups are equally likely, and exactly one is fully right.
3. A p-value is $0.03$. Is there a 3% chance that the boring claim is true? ||| No. It means a result this extreme would happen about 3% of the time if the boring claim were true.
`,
  problems: [
    {
      id: "fisher-inference-tea",
      kind: "numeric",
      level: 2,
      prompt: md`In the tea-tasting experiment there are 8 cups, 4 of each kind, and she must pick the 4 milk-first cups. If she guesses, what is the probability she gets all four right? Give a decimal rounded to 4 places.`,
      answer: 0.0143,
      tolerance: 0.0002,
      hints: ["Count how many ways there are to choose 4 cups out of 8.", "Only one choice is completely right."],
      solution: md`There are $\binom84 = 70$ equally likely choices, and exactly one is correct. So the probability is $1/70 \approx 0.0143$.`,
    },
    {
      id: "fisher-inference-se",
      kind: "numeric",
      level: 1,
      prompt: md`A population has standard deviation $\sigma = 12$. You take a sample of $n = 36$. What is the standard error of the sample mean?`,
      answer: 2,
      hints: ["Use $\\sigma/\\sqrt n$."],
      solution: md`$\text{SE} = 12/\sqrt{36} = 12/6 = 2$.`,
    },
    {
      id: "fisher-inference-interval",
      kind: "numeric",
      level: 2,
      prompt: md`A sample mean is $52$ with standard error $2$. Using the rough rule $\bar x \pm 1.96\,\text{SE}$, find the upper end of the 95% range. Round to 2 decimals.`,
      answer: 55.92,
      hints: ["Compute $1.96 \\times 2$ first."],
      solution: md`$1.96 \times 2 = 3.92$, so the upper end is $52 + 3.92 = 55.92$. The lower end is $48.08$.`,
    },
    {
      id: "fisher-inference-allheads",
      kind: "numeric",
      level: 3,
      prompt: md`A coin is flipped 10 times and lands heads every time. If the coin is fair, what is the probability of this? Give a decimal rounded to 4 places.`,
      answer: 0.000977,
      tolerance: 0.0001,
      hints: ["Each flip is heads with probability $1/2$, independently.", "Multiply 10 times."],
      solution: md`$(1/2)^{10} = 1/1024 \approx 0.000977$, which rounds to $0.0010$.`,
    },
    {
      id: "fisher-inference-sesym",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the standard error of a sample mean in terms of the standard deviation $s$ and the sample size $n$.`,
      answer: "s/sqrt(n)",
      variables: ["s", "n"],
      hints: ["Averages vary less than single values; the spread shrinks with the square root of $n$."],
      solution: md`$\text{SE} = \dfrac{s}{\sqrt n}$.`,
    },
    {
      id: "fisher-inference-pvalue",
      kind: "choice",
      level: 2,
      prompt: md`A study reports $p = 0.03$. Which reading is correct?`,
      options: [
        "There is a 3% chance that the null hypothesis is true.",
        "If the null hypothesis were true, a result at least this extreme would occur about 3% of the time.",
        "The effect is real with 97% certainty.",
        "The effect is large.",
      ],
      correct: 1,
      hints: ["A p-value is computed assuming the null hypothesis is true."],
      solution: md`The p-value is the chance of a result at least this extreme, computed assuming the null hypothesis. It is not the chance the null is true, not a certainty level, and says nothing about the size of the effect.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Standard error of the mean", tex: "\\mathrm{SE}=\\frac{\\sigma}{\\sqrt n}" },
      { name: "Rough 95% range for a mean", tex: "\\bar x \\pm 1.96\\,\\mathrm{SE}" },
      { name: "p-value (one-sided)", tex: "p = P(T\\ge t \\mid H_0)" },
    ],
    keyIdeas: [
      "An estimate comes from a sample, and the standard error says how much it would vary.",
      "A p-value is the chance of a result at least this extreme if the null hypothesis were true.",
      "A bar of 0.05 (1 in 20) became common after Fisher's 1925 book, but it is a convention.",
    ],
    pitfalls: [
      "A p-value is not the probability that the null hypothesis is true.",
      "A large p-value does not prove the null hypothesis; it means the data do not rule it out.",
      "A 95% interval does not mean a 95% chance that this one interval contains the true value.",
    ],
  },
  glossary: [
    { term: "null hypothesis", plain: "The boring claim that nothing special is going on, which a test tries to challenge.", definition: "The default claim, such as no effect or no difference, that a significance test assesses.", etymology: "Latin nullus, 'none', and Greek hypothesis, 'a base or supposition'.", origin: "The term 'null hypothesis' is associated with Fisher's 1935 The Design of Experiments." },
    { term: "standard error of the mean", plain: "How much a sample average would typically change from one sample to another.", definition: "The standard deviation of the sampling distribution of an estimator; for a mean it is sigma over square root of n." },
    { term: "maximum likelihood", plain: "Picking the value of the unknown that makes the data you saw most probable.", definition: "An estimation method that chooses the parameter value maximising the likelihood of the observed data.", origin: "Developed and promoted by Fisher between about 1912 and 1922." },
  ],
});
