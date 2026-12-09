import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "bayes-theorem",
  title: "Bayes' Theorem",
  strand: "probability",
  era: "enlightenment",
  year: 1763,
  yearNote: "Bayes' essay was published posthumously in 1763; Laplace gave the general form in 1774.",
  origin: "Thomas Bayes, Laplace",
  prerequisites: ["expected-value"],
  difficulty: 3,
  summary: "Updating belief with evidence.",
  minutes: 30,
  objectives: [
    "Explain how evidence changes a starting probability into an updated one.",
    "Compute an updated probability from a base rate and two test error rates.",
    "Use natural frequencies and Bayes' formula to avoid the base-rate mistake.",
  ],
  lesson: md`
> **In simple words.** Bayes' rule tells you how to change your mind when new evidence arrives. You start with a first guess. Then you ask how well the evidence fits each possibility. The rule blends the two into a better guess.

## A detective and a muddy footprint

A detective has a hunch that the gardener did it. Then she finds a muddy footprint. Muddy boots fit the gardener well, but they also fit many other people. So her suspicion should rise, but by how much?

The answer depends on two things. One is how strong the first hunch was. The other is how much more likely the footprint is for the guilty person than for an innocent one. A strong hunch needs strong evidence to move.

Bayes' rule turns this into arithmetic. It works with probabilities, which are numbers from 0 (impossible) to 1 (certain). People often write them as percentages, so 0.25 means 25%.

## Two ways to read "if"

We write $P(A \mid B)$ for the chance of $A$ **given** that $B$ is already known to be true. The bar means "given".

These two numbers are different. The chance that a person is a mother, given that she has a child at home, is high. The chance that a person has a child at home, given that she is a mother, is also high, but they are not the same number in general. Mixing them up is the most common mistake in this topic.

Bayes' rule is the bridge between the two directions. It converts $P(B \mid A)$ into $P(A \mid B)$.

## The rule

For two events $A$ and $B$ with $P(B) > 0$:

$$P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)}.$$

Read it like this.

- $P(A)$ is the **prior**, your first guess before the evidence.
- $P(B \mid A)$ says how likely the evidence is if $A$ is true.
- $P(B)$ is how likely the evidence is overall, from all causes.
- $P(A \mid B)$ is the **posterior**, your updated guess after the evidence.

## A worked example: a medical test

Suppose a disease affects 1 person in 100. A test says "positive" for 90% of sick people. It also says "positive" by mistake for 9% of healthy people. You test positive. How likely is it that you are sick?

Most people guess about 90%. Let us count instead. Imagine 10,000 people.

1. Sick people: $1\%$ of 10,000 is 100.
2. Of those 100, the test catches $90\%$, which is 90 people.
3. Healthy people: $10{,}000 - 100 = 9{,}900$.
4. Of those, $9\%$ get a false alarm, which is $0.09 \times 9{,}900 = 891$ people.

Everyone with a positive test is either one of the 90 sick people or one of the 891 false alarms. That is $90 + 891 = 981$ positive tests in all. So

$$P(\text{sick} \mid \text{positive}) = \frac{90}{981} \approx 0.092.$$

That is only about 9%, not 90%. The disease is rare, so the healthy people who get false alarms far outnumber the sick people who get caught. The starting rate in the population is called the **base rate**. Ignoring it is called the base-rate mistake.

Now check the same answer with the formula. Here $P(\text{sick}) = 0.01$ and $P(\text{pos} \mid \text{sick}) = 0.9$. The overall chance of a positive is $0.01 \times 0.9 + 0.99 \times 0.09 = 0.009 + 0.0891 = 0.0981$. So

$$P(\text{sick} \mid \text{pos}) = \frac{0.9 \times 0.01}{0.0981} \approx 0.092.$$

> **Try it.** Change the base rate in the story to 1 person in 10. Count again with 1,000 people: 100 sick, 90 caught, 900 healthy, 81 false alarms. Now $90 / (90 + 81) \approx 0.53$. The same test now means much more.

## A second look: updating again

Evidence can arrive in steps. After one positive test your new belief of 9% becomes the starting point for the next piece of evidence. A second independent positive test would raise it again. Each update uses the previous posterior as the new prior.

This is why the rule is a model of learning. Strong starting beliefs move slowly, and weak ones move fast. Enough good evidence moves almost any belief.

## A little history

Thomas Bayes was an English minister who also studied mathematics. He died in 1761. His friend Richard Price edited an essay of his on chances and had it published in 1763, after his death. The essay solved a problem about working backward from observed results to the chance behind them.

Pierre-Simon Laplace, working on his own, stated the general form in 1774 and used it widely, for example in astronomy. The name Bayes' theorem (a theorem is a statement that has been proved) came later.

:::detailed
### Where the formula comes from

The definition of conditional probability is $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ for $P(B) > 0$. Applying it in both directions gives $P(A \cap B) = P(A \mid B)P(B) = P(B \mid A)P(A)$. Dividing by $P(B)$ gives Bayes' theorem. It is a short consequence of the definition and needs no new assumption.

**The law of total probability.** If $A_1, \dots, A_k$ are mutually exclusive events that together cover every possibility, then $P(B) = \sum_i P(B \mid A_i)P(A_i)$. So the general form is

$$P(A_j \mid B) = \frac{P(B \mid A_j)P(A_j)}{\sum_{i} P(B \mid A_i)P(A_i)}.$$

In the medical example, the two cases were "sick" and "healthy", and the denominator was $0.009 + 0.0891$.

**Odds form.** With odds $O(A) = P(A)/P(\neg A)$, the rule becomes: posterior odds equal prior odds times the likelihood ratio $\dfrac{P(B \mid A)}{P(B \mid \neg A)}$. In the example, the likelihood ratio is $0.9/0.09 = 10$ and the prior odds are $1/99$, so the posterior odds are $10/99$. That gives probability $10/109 = 90/981$, matching the count above. Independent pieces of evidence multiply their likelihood ratios.

**What is and is not claimed.** The theorem itself is pure arithmetic about probabilities and is not controversial. What is debated is how to choose priors when no frequency data exist, and whether probability can describe degrees of belief. Those are questions of interpretation and are not settled by the formula.

**History caveats.** The 1763 essay appeared in the Philosophical Transactions of the Royal Society. Bayes' own argument used a specific setup with a uniform prior on an unknown chance. The general rule in the modern form with the denominator written out is usually credited to Laplace's later work. Historians also note that the modern name was attached long after both men died.
:::

## Quick check

1. A test is positive. Besides the test's catch rate and false-alarm rate, which number do you need to find the chance you are sick? ||| The base rate (how common the disease is). Without it the answer cannot be found.
2. Among 1,000 people, 20 are sick and the test catches 95% of them. List how many sick people test positive. ||| $0.95 \times 20 = 19$ people.
3. Why is $P(\text{sick} \mid \text{positive})$ usually not equal to $P(\text{positive} \mid \text{sick})$? ||| They answer different questions. The first depends on how rare the disease is, so false alarms from healthy people can outnumber real cases.
`,
  problems: [
    {
      id: "bayes-theorem-natural-freq",
      kind: "numeric",
      level: 1,
      prompt: md`In a town of 1,000 people, 2% are sick. A test catches 95% of sick people and gives a false alarm to 10% of healthy people. A person tests positive. What is the chance they are sick? Give a decimal rounded to 3 places.`,
      answer: 0.162,
      tolerance: 0.001,
      hints: ["Count the sick people first: 2% of 1,000.", "Count how many sick people test positive and how many healthy people test positive."],
      solution: md`Sick: $20$. Sick and positive: $0.95 \times 20 = 19$. Healthy: $980$. False alarms: $0.10 \times 980 = 98$. All positives: $19 + 98 = 117$. So the chance is $19/117 \approx 0.162$.`,
    },
    {
      id: "bayes-theorem-urns",
      kind: "numeric",
      level: 2,
      prompt: md`Urn A has 3 red and 1 blue ball. Urn B has 1 red and 3 blue balls. One urn is chosen at random (each with probability $\tfrac12$) and a ball is drawn. It is red. What is the probability the urn was A?`,
      answer: 0.75,
      hints: ["Find $P(\\text{red})$ by adding the two cases.", "Then use $P(A \\mid \\text{red}) = P(\\text{red} \\mid A)P(A)/P(\\text{red})$."],
      solution: md`$P(\text{red} \mid A) = \tfrac34$ and $P(\text{red} \mid B) = \tfrac14$. So $P(\text{red}) = \tfrac12 \cdot \tfrac34 + \tfrac12 \cdot \tfrac14 = \tfrac12$. Then $P(A \mid \text{red}) = \dfrac{\tfrac34 \cdot \tfrac12}{\tfrac12} = \tfrac34 = 0.75$.`,
    },
    {
      id: "bayes-theorem-formula-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which expression equals $P(A \mid B)$?`,
      options: [
        "$\\dfrac{P(A)\\,P(B)}{P(B \\mid A)}$",
        "$\\dfrac{P(B \\mid A)\\,P(B)}{P(A)}$",
        "$\\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$",
        "$P(B \\mid A) + P(A) - P(B)$",
      ],
      correct: 2,
      hints: ["The two forms of $P(A \\cap B)$ must agree."],
      solution: md`Since $P(A \cap B) = P(A \mid B)P(B) = P(B \mid A)P(A)$, dividing by $P(B)$ gives $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$.`,
    },
    {
      id: "bayes-theorem-base-rate",
      kind: "choice",
      level: 3,
      prompt: md`A condition affects 1 person in 10,000. A test catches 99% of people who have it and gives a false alarm to 1% of people who do not. Roughly how likely is it that a person with a positive test has the condition?`,
      options: ["about 99%", "about 50%", "about 10%", "about 1%"],
      correct: 3,
      hints: ["Imagine 1,000,000 people and count the true positives and the false positives."],
      solution: md`Of 1,000,000 people, 100 have it and 99 test positive. Of the 999,900 others, $1\%$ is $9{,}999$ false alarms. The chance is $\dfrac{99}{99 + 9999} \approx 0.0098$, about 1%.`,
    },
    {
      id: "bayes-theorem-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A disease has base rate $p$ (a number between 0 and 1). A test catches 90% of sick people and gives a false alarm to 10% of healthy people. Write the probability of being sick given a positive test as an expression in $p$.`,
      answer: "0.9*p/(0.9*p+0.1*(1-p))",
      variables: ["p"],
      hints: ["The top is the chance of being sick and positive.", "The bottom is the chance of testing positive overall: sick-and-positive plus healthy-and-positive."],
      solution: md`$P(\text{pos}) = 0.9p + 0.1(1-p)$. So $P(\text{sick} \mid \text{pos}) = \dfrac{0.9p}{0.9p + 0.1(1-p)}$, which also equals $\dfrac{0.9p}{0.8p + 0.1}$.`,
    },
    {
      id: "bayes-theorem-two-tests",
      kind: "numeric",
      level: 3,
      prompt: md`Before testing, a person is equally likely to be sick or healthy (prior $0.5$). Two independent tests are both positive. Each catches 90% of sick people and gives a false alarm to 10% of healthy people. Assume the tests are independent given the person's true state. Find the probability the person is sick, as a decimal rounded to 3 places.`,
      answer: 0.988,
      tolerance: 0.001,
      hints: ["Each positive multiplies the odds by $0.9/0.1 = 9$.", "Start with odds 1 to 1, then convert odds back to a probability."],
      solution: md`Prior odds are $1$. Two positives multiply by $9 \times 9 = 81$, so the odds are $81:1$. The probability is $\dfrac{81}{82} \approx 0.988$. Check by counting: $0.5 \cdot 0.81 = 0.405$ for sick, $0.5 \cdot 0.01 = 0.005$ for healthy, and $0.405/0.41 \approx 0.988$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Bayes' theorem", tex: "P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}" },
      { name: "Total probability for the denominator", tex: "P(B) = P(B \\mid A)P(A) + P(B \\mid \\neg A)P(\\neg A)" },
      { name: "Odds form", tex: "\\text{posterior odds} = \\text{prior odds} \\times \\dfrac{P(B \\mid A)}{P(B \\mid \\neg A)}", note: "Independent pieces of evidence multiply their ratios." },
    ],
    keyIdeas: [
      "Bayes' rule converts P(evidence | cause) into P(cause | evidence).",
      "The base rate matters: rare things stay fairly unlikely after one positive test.",
      "Counting a concrete crowd (natural frequencies) is the easiest way to avoid mistakes.",
      "Each update's posterior becomes the next update's prior.",
    ],
    pitfalls: [
      "Confusing P(A | B) with P(B | A).",
      "Forgetting false alarms from the large healthy group when finding P(B).",
      "Multiplying likelihoods of two tests without checking that they are independent given the true state.",
    ],
  },
  glossary: [
    { term: "Bayes' theorem", plain: "A rule that turns the chance of evidence given a cause into the chance of the cause given the evidence.", definition: "For events with $P(B) > 0$: $P(A \\mid B) = P(B \\mid A)P(A)/P(B)$.", origin: "Named for Thomas Bayes, whose essay was published in 1763 after his death; Laplace stated the general form in 1774." },
    { term: "prior probability", plain: "How likely you think something is before you see the new evidence.", definition: "The probability assigned to an event before conditioning on the observed data.", etymology: "Latin prior, 'earlier, former'." },
    { term: "posterior probability", plain: "How likely you think something is after you have taken the new evidence into account.", definition: "The conditional probability of an event given the observed data, computed with Bayes' theorem.", etymology: "Latin posterior, 'coming later', from posterus, 'following'." },
    { term: "base rate", plain: "How common something is in the whole group before you look at any test result.", definition: "The overall frequency of a condition in a population, used as the prior in Bayes' theorem." },
  ],
});
