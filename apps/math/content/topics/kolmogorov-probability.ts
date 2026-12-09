import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "kolmogorov-probability",
  title: "Measure-Theoretic Probability",
  strand: "probability",
  era: "modern",
  year: 1933,
  yearNote: "Kolmogorov, Grundbegriffe der Wahrscheinlichkeitsrechnung, 1933.",
  origin: "Andrey Kolmogorov",
  prerequisites: ["lebesgue-measure","bayes-theorem"],
  difficulty: 5,
  summary: "Probability as measure.",
  minutes: 35,
  objectives: [
    "Explain the three axioms of probability and why events are treated like pieces of a pie of total size 1.",
    "Compute probabilities of unions and complements from the axioms, and use length to find chances on an interval.",
    "Use countable additivity to evaluate a probability that is a sum of infinitely many disjoint pieces.",
  ],
  lesson: md`
> **In simple words.** In 1933 Andrey Kolmogorov put probability on a firm footing with three short rules. Every event gets a number from 0 to 1, the whole space gets 1, and chances of events that cannot overlap add up. Chance then behaves like size, such as area or length.

## Probability as a pie

Picture a pie of total size 1. Every possible outcome of an experiment is somewhere in the pie. An **event** is a slice: a collection of outcomes you care about, such as "the die shows an even number".

The probability of an event is the size of its slice. Nothing more is needed to start. The whole game is to say which rules the slice sizes must obey.

Before 1933, probability was often taught case by case: dice, cards, coins, and then separate tricks for continuous quantities like a waiting time. Some arguments were vague about what "random" meant. Kolmogorov's rules gave one shared base for all of them.

## The three rules

Call the set of all outcomes $\Omega$ (the Greek letter omega), and write $P(A)$ for the probability of an event $A$. The rules are:

1. **Never negative.** $P(A) \ge 0$ for every event $A$.
2. **Total is one.** $P(\Omega) = 1$. Something always happens.
3. **Disjoint pieces add.** If events $A_1, A_2, A_3, \ldots$ can never happen together, then $P(A_1 \cup A_2 \cup A_3 \cup \cdots) = P(A_1) + P(A_2) + P(A_3) + \cdots$. This holds even for a never-ending list.

Here $\cup$ means "or" (the pieces put together). Events that cannot happen together are called **disjoint**. The third rule for a never-ending list is called countable additivity. "Countable" means you can number the events 1, 2, 3, and so on.

Everything else comes from these rules. For example, an event and its opposite never overlap, and together they make the whole pie. So $P(A) + P(\text{not } A) = 1$, which gives $P(\text{not } A) = 1 - P(A)$.

## A worked example with a die

Roll one fair die. Then $\Omega = \{1,2,3,4,5,6\}$, and each outcome gets size $\tfrac16$. The size of an event is the number of outcomes in it divided by 6.

Let $A$ be "even", so $A = \{2,4,6\}$. Let $B$ be "bigger than 4", so $B = \{5,6\}$. What is the chance of "even or bigger than 4"?

The two events overlap at the outcome 6, so rule 3 does not apply directly. List the combined event: $A \cup B = \{2,4,5,6\}$. It has 4 outcomes, so $P(A \cup B) = \tfrac46 = \tfrac23$.

Check with a general fact that follows from the rules: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Here $\tfrac36 + \tfrac26 - \tfrac16 = \tfrac46$. The symbol $\cap$ means "and". We subtract the overlap because it was counted twice.

> **Try it.** Roll two fair dice. There are 36 equally likely pairs. How many pairs add to 7? Count them, then divide by 36. You should get $\tfrac16$.

## When there are infinitely many outcomes

Now pick a number at random from the interval from 0 to 1, with every part treated fairly. A natural rule is that the chance of landing in the stretch from $a$ to $b$ equals its length, $b - a$. So the chance of landing between 0.2 and 0.5 is $0.3$.

What is the chance of hitting exactly 0.5? A single point has length 0, so the chance is 0. That sounds odd, because something must be hit. The rules explain it: if each point had a chance above 0, then enough points would add up to more than 1, which breaks rule 2.

So an event with chance 0 can still happen. It is just not expected to. This is why the theory talks about "almost surely" rather than "surely".

Countable additivity gives a surprise. The whole numbers and the fractions can each be listed one by one. Rule 3 then says the chance of landing on any fraction is the sum of infinitely many zeros, which is 0. A random number from 0 to 1 is almost surely not a fraction.

## An infinite sum that works out

Flip a fair coin until the first head. The chance that the first head comes on flip $n$ is $\tfrac1{2^n}$. These events are disjoint, so rule 3 lets us add them.

What is the chance that the first head comes on an even flip? Add the chances for flips 2, 4, 6, and so on: $\tfrac14 + \tfrac1{16} + \tfrac1{64} + \cdots$. Each term is one quarter of the one before. The sum of such a list is the first term divided by 1 minus the ratio.

That gives $\dfrac{1/4}{1 - 1/4} = \dfrac{1/4}{3/4} = \dfrac13$. Odd flips get the remaining $\tfrac23$, which makes sense because the odd flips start earlier.

## What this did not change

Kolmogorov's rules do not tell you what the numbers mean. You may picture long-run frequencies, or degrees of belief, or fair shares of a pie. The rules are the same in every picture.

The rules also do not tell you which numbers to choose for a real coin or a real die. That comes from the problem you are modelling.

:::detailed
### A closer look

**The precise setup.** A probability space is a triple $(\Omega, \mathcal F, P)$. Here $\Omega$ is a set. The collection $\mathcal F$ is a $\sigma$-algebra on $\Omega$: it contains $\Omega$, it is closed under complements, and it is closed under countable unions. The map $P : \mathcal F \to [0,1]$ satisfies $P(\Omega) = 1$ and countable additivity on pairwise disjoint sets in $\mathcal F$. Non-negativity is built into the codomain $[0,1]$.

**Why not all subsets.** One would like $P$ to be defined on every subset of $[0,1]$ and to be unchanged by sliding. With the axiom of choice, Vitali's construction (1905) shows no such countably additive function exists. So only certain "measurable" events get a probability, and $\mathcal F$ says which. For the interval, one takes the Borel sets (the smallest $\sigma$-algebra containing all intervals) or their Lebesgue completion, and $P$ is Lebesgue measure. This is why the prerequisite on Lebesgue measure matters.

**Random variables and expectation.** A random variable is a measurable function $X : \Omega \to \mathbb R$, meaning $\{X \le t\} \in \mathcal F$ for every real $t$. Its expectation is the Lebesgue integral $E[X] = \int_\Omega X \, dP$. The same formula covers dice (a finite sum) and continuous quantities (an integral against a density), so both cases are one theory.

**Conditional probability.** For $P(B) > 0$ one defines $P(A \mid B) = P(A \cap B)/P(B)$. This is the fraction of the slice $B$ that lies in $A$, and it is what Bayes' theorem rearranges. Kolmogorov also defined conditional expectation in general using the Radon–Nikodym theorem, which handles conditioning on events of probability 0.

**Derived facts.** From the axioms: $P(\emptyset) = 0$ (take all $A_i$ empty and $P(\emptyset) = \sum P(\emptyset)$ forces 0), monotonicity ($A \subseteq B \Rightarrow P(A) \le P(B)$), and inclusion–exclusion. Countable additivity is equivalent, given finite additivity, to continuity of $P$ along increasing sequences of events.

**History and caveats.** Hilbert's sixth problem (1900) asked for an axiomatic treatment of probability. Borel and Lebesgue had developed measure theory, and Fréchet and others had begun linking it to probability before 1933. Kolmogorov's book unified these ideas and added the extension and consistency results needed to build processes with infinitely many random quantities. His treatment was not universally adopted overnight, and some authors, such as de Finetti, rejected countable additivity on philosophical grounds. Treat the phrase "Kolmogorov invented the axioms from nothing" as too simple.

**Not covered here.** Independence for infinite families, the Borel–Cantelli lemmas, the law of large numbers and the construction of Brownian motion all rest on this framework but are not proved here.
:::

## Quick check

1. A fair die is rolled. What is $P(\text{not } 3)$? ||| $1 - \tfrac16 = \tfrac56$, using $P(\text{not } A) = 1 - P(A)$.
2. A number is chosen uniformly from 0 to 1. What is the chance it lies between 0.25 and 0.7? ||| The length is $0.7 - 0.25 = 0.45$, so the chance is $0.45$.
3. Why does a single point of the interval have chance 0? ||| If each of infinitely many points had a chance above 0, the total would exceed 1, which breaks the rule that the whole space has probability 1.
`,
  problems: [
    {
      id: "kolmogorov-probability-die-union",
      kind: "numeric",
      level: 1,
      prompt: md`A fair six-sided die is rolled. What is the probability that the result is prime or even? Give a fraction or a decimal rounded to 3 places. (Count 2 as both prime and even.)`,
      answer: 0.833333,
      tolerance: 0.001,
      hints: ["List the primes up to 6, then the even numbers, then combine without double counting."],
      solution: md`Primes: $\{2,3,5\}$. Evens: $\{2,4,6\}$. The union is $\{2,3,4,5,6\}$ with 5 outcomes, so the probability is $\tfrac56 \approx 0.833$.`,
    },
    {
      id: "kolmogorov-probability-bad-assignment",
      kind: "choice",
      level: 1,
      prompt: md`An experiment has three outcomes $a$, $b$, $c$. Which assignment of probabilities to the single outcomes breaks one of Kolmogorov's rules?`,
      options: [
        "$P(a) = 0.5,\\ P(b) = 0.25,\\ P(c) = 0.25$",
        "$P(a) = 1,\\ P(b) = 0,\\ P(c) = 0$",
        "$P(a) = 0.5,\\ P(b) = 0.3,\\ P(c) = 0.3$",
        "$P(a) = 0.2,\\ P(b) = 0.3,\\ P(c) = 0.5$",
      ],
      correct: 2,
      hints: ["Add up the three numbers. The whole space must get probability 1."],
      solution: md`The sums are $1$, $1$, $1.1$ and $1$. Only the third one gives the whole space $P(\Omega) = 1.1 \ne 1$.`,
    },
    {
      id: "kolmogorov-probability-union-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Events $A$ and $B$ have $P(A) = x$, $P(B) = y$ and $P(A \cap B) = z$. Write $P(A \cup B)$ in terms of $x$, $y$, $z$.`,
      answer: "x+y-z",
      variables: ["x", "y", "z"],
      hints: ["Adding $P(A)$ and $P(B)$ counts the overlap twice."],
      solution: md`$P(A \cup B) = P(A) + P(B) - P(A \cap B) = x + y - z$.`,
    },
    {
      id: "kolmogorov-probability-interval",
      kind: "numeric",
      level: 2,
      prompt: md`A number is chosen uniformly (every part treated fairly) from the interval $[0,4]$. What is the probability that it lies in $[1, 2.5]$? Give a decimal.`,
      answer: 0.375,
      tolerance: 0.001,
      hints: ["The chance of a stretch is its length divided by the total length."],
      solution: md`The stretch has length $2.5 - 1 = 1.5$ and the interval has length 4, so the probability is $\tfrac{1.5}{4} = 0.375$.`,
    },
    {
      id: "kolmogorov-probability-rationals",
      kind: "choice",
      level: 3,
      prompt: md`A number is chosen uniformly from $[0,1]$. What is the probability that it is a fraction of two whole numbers?`,
      options: ["1", "$\\tfrac12$", "It cannot be defined", "0"],
      correct: 3,
      hints: ["Each single point has probability 0, and the fractions can be listed one by one."],
      solution: md`The rational numbers in $[0,1]$ form a countable list $q_1, q_2, \ldots$. By countable additivity, $P = \sum_n P(\{q_n\}) = \sum_n 0 = 0$.`,
    },
    {
      id: "kolmogorov-probability-even-flip",
      kind: "numeric",
      level: 3,
      prompt: md`A fair coin is flipped until the first head appears. The chance that the first head is on flip $n$ is $2^{-n}$. What is the probability that the first head is on an even-numbered flip? Give a decimal rounded to 3 places.`,
      answer: 0.333333,
      tolerance: 0.001,
      hints: ["Add the chances for $n = 2, 4, 6, \\ldots$.", "The terms form a list where each is $\\tfrac14$ of the previous one."],
      solution: md`$\sum_{k\ge1} 4^{-k} = \dfrac{1/4}{1 - 1/4} = \tfrac13 \approx 0.333$. Countable additivity justifies adding the infinitely many disjoint events.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Kolmogorov's axioms", tex: "P(A)\\ge 0,\\quad P(\\Omega)=1,\\quad P\\Big(\\bigcup_{i} A_i\\Big)=\\sum_i P(A_i)\\ \\text{for disjoint } A_i", note: "The union and sum run over a finite or countably infinite list." },
      { name: "Complement", tex: "P(A^c)=1-P(A)" },
      { name: "Union of two events", tex: "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)" },
      { name: "Conditional probability", tex: "P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)},\\quad P(B)>0" },
    ],
    keyIdeas: [
      "A probability is the size of an event inside a space of total size 1.",
      "Countable additivity lets you add infinitely many disjoint pieces.",
      "Single points can have probability 0 while the whole interval has probability 1.",
      "Only measurable events get probabilities; the sigma-algebra lists them.",
    ],
    pitfalls: [
      "Probability 0 does not mean impossible, and probability 1 does not mean certain, when there are infinitely many outcomes.",
      "Do not add chances of events that overlap without subtracting the overlap.",
      "The axioms do not say which numbers fit a real situation; that is modelling.",
    ],
  },
  glossary: [
    { term: "probability space", plain: "A set of outcomes together with a list of allowed events and a rule giving each event a chance.", definition: "A triple $(\\Omega, \\mathcal F, P)$ with $\\mathcal F$ a $\\sigma$-algebra on $\\Omega$ and $P$ a countably additive function with $P(\\Omega)=1$.", etymology: "Probability comes from Latin probabilis, 'provable' or 'credible', from probare, 'to test'.", origin: "The triple formulation is due to Kolmogorov's 1933 book." },
    { term: "sigma-algebra", plain: "The list of events that are allowed to have a probability.", definition: "A collection of subsets of $\\Omega$ containing $\\Omega$ and closed under complements and countable unions.", origin: "The sigma stands for countable unions (sums); the idea comes from measure theory of Borel and Lebesgue." },
    { term: "countable additivity", plain: "The chance of a never-ending list of non-overlapping events is the sum of their separate chances.", definition: "For pairwise disjoint events $A_1, A_2, \\ldots$ in $\\mathcal F$, $P(\\bigcup A_i) = \\sum P(A_i)$." },
    { term: "random variable", plain: "A number that depends on the outcome of a chance experiment.", definition: "A measurable function from $\\Omega$ to the real numbers.", origin: "Used throughout early twentieth century probability; Kolmogorov's book gave the measurable-function definition." },
  ],
});
