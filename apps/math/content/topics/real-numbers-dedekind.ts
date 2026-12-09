import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "real-numbers-dedekind",
  title: "Construction of the Real Numbers",
  strand: "analysis",
  era: "rigor",
  year: 1872,
  yearNote: "Cantor and Dedekind 1872; Weierstrass' constructions are from the 1860s.",
  origin: "Dedekind, Cantor, Weierstrass",
  prerequisites: ["irrational-numbers", "epsilon-delta"],
  difficulty: 4,
  summary: "Cuts and Cauchy sequences.",
  minutes: 30,
  objectives: [
    "Explain why the fractions have gaps and how a cut fills one.",
    "Compute with the cut for the square root of 2 and show its lower group has no biggest fraction.",
    "Use the least upper bound property to state what completeness of the real numbers means.",
  ],
  lesson: md`
> **In simple words.** Fractions leave holes on the number line, such as the spot where $\sqrt2$ should be. In 1872 Dedekind filled each hole by cutting the fractions into a lower group and an upper group. Cantor, in the same year, filled the holes with lists of fractions that crowd together.

## The ruler with tiny gaps

Think of the fractions as marks on a ruler. Between any two marks there are more marks, so it looks like there is no room for a gap. Yet there is one.

The Greeks proved that no fraction squares to 2. So on the line, the spot at distance $\sqrt2$ from zero has no fraction sitting on it. The fractions come as close as you like, but they never land there.

For two thousand years this did not matter much, because geometry supplied the missing points. In the 1800s, mathematicians tried to prove the facts of calculus without pictures. Then they had to ask what a number on the line really is, if it is not just a fraction.

## Dedekind's idea: cut the fractions in two

Dedekind's plan was to build the new numbers out of fractions alone. He sorted all fractions into two groups, a lower group $A$ and an upper group $B$. Every fraction in $A$ is smaller than every fraction in $B$.

Here is the cut for $\sqrt2$. Let $B$ hold every positive fraction $q$ with $q^2 > 2$. Let $A$ hold all the other fractions, which means zero, the negative fractions, and the positive ones with $q^2 < 2$. No fraction has $q^2 = 2$, so every fraction lands in exactly one group.

For example, $\tfrac75$ is in $A$ because $\tfrac{49}{25} = 1.96 < 2$. And $\tfrac32$ is in $B$ because $\tfrac94 = 2.25 > 2$.

The cut itself is the number. In Dedekind's construction, $\sqrt2$ is the lower group $A$, not a mysterious new point.

## Why the lower group has no top

A good cut leaves no fraction on the boundary. The lower group $A$ must have no biggest member. Here is how to see that for our cut.

Take any positive fraction $q$ in $A$, so $q^2 < 2$. Build a bigger fraction in $A$ with this rule:

$$q' = \frac{2q + 2}{q + 2}.$$

Start with $q = 1$. Then $q' = \tfrac43$, and $\tfrac{16}{9} = 1.78 < 2$, so $\tfrac43$ is still in $A$. Apply the rule again to get $\tfrac{14/3}{10/3} = \tfrac75$, and $\tfrac{49}{25} < 2$ again. The sequence $1, \tfrac43, \tfrac75, \dots$ keeps climbing inside $A$ and never stops.

> **Try it.** Apply the rule to $q = \tfrac75$. You should get $\tfrac{24/5}{17/5} = \tfrac{24}{17}$. Check that $\left(\tfrac{24}{17}\right)^2 = \tfrac{576}{289}$ is still less than 2.

## Doing arithmetic with cuts

A number system needs rules for adding and comparing. For cuts these are natural.

- **Order.** One cut is smaller than another when its lower group sits inside the other's lower group.
- **Addition.** To add two cuts, add every fraction of the first lower group to every fraction of the second. The set of all those sums is the lower group of the answer.
- **Fractions are included.** A fraction $r$ becomes the cut whose lower group is all fractions less than $r$.

Check addition on easy cuts. The cut for 2 has lower group "all fractions below 2". The cut for 3 has lower group "all fractions below 3". Adding a fraction below 2 to a fraction below 3 gives any fraction below 5, and every fraction below 5 can be made this way. So the sum is the cut for 5, as it should be.

## Cantor's idea: lists that crowd together

Cantor's route in 1872 used lists. Take the decimal approximations of $\sqrt2$ cut off after more and more digits:

$$1,\ 1.4,\ 1.41,\ 1.414,\ 1.4142,\ \dots$$

Every term is a fraction. Far along the list, the terms are all very close to each other. A list of fractions with this crowding property is called a **Cauchy sequence** (a list whose later terms get as close together as you please).

Cantor's real numbers are such lists, with two lists counted as the same number when the gap between their matching terms shrinks to zero. Babylonian averaging gives another list for $\sqrt2$: $1,\ \tfrac32,\ \tfrac{17}{12},\ \tfrac{577}{408},\ \dots$ In decimals these are $1,\ 1.5,\ 1.41667,\ 1.414216,\ \dots$ The two lists describe the same number.

## What "complete" means

Both constructions give a number line with no holes. The precise statement is the **least upper bound property**. Take any nonempty collection of real numbers that has some upper limit. Then there is a smallest number that is at least as big as every member.

The fractions fail this test. The collection of fractions with $q^2 < 2$ has an upper limit, for example 2. But no smallest upper limit exists among fractions, because $\sqrt2$ is not a fraction. In the real numbers, the smallest upper limit exists and is $\sqrt2$.

This property is what the calculus facts rest on. For instance, it is what lets a continuous function that is negative at one end and positive at the other cross zero somewhere in between.

:::detailed
### Precise statements and history

**Dedekind cuts, exactly.** A cut can be defined as a set $A \subset \mathbb Q$ with four properties: $A$ is nonempty, $A \ne \mathbb Q$, if $q \in A$ and $r < q$ then $r \in A$, and $A$ has no greatest element. The last condition makes each real number correspond to exactly one cut. The rational $r$ corresponds to $\{q : q < r\}$. Dedekind himself used pairs $(A, B)$; defining the cut by $A$ alone is a common modern simplification.

**The map for $\sqrt2$.** Check that $q' = \tfrac{2q+2}{q+2}$ works. We have $q' - q = \tfrac{2 - q^2}{q+2} > 0$, and $q'^2 - 2 = \tfrac{2(q^2 - 2)}{(q+2)^2} < 0$ whenever $q^2 < 2$. So $q'$ is bigger than $q$ and still in $A$.

**Operations.** For cuts $A, B$, define $A + B = \{a + b : a \in A,\ b \in B\}$. Multiplication is easiest for positive cuts: take all products $ab$ with $a, b$ positive in the two lower groups, then include every smaller fraction. Signs are handled by cases. One must then check the field axioms (the usual rules of arithmetic, plus division by nonzero numbers). This is routine but long, and it is not proved here.

**Completeness.** Let $S$ be a nonempty set of cuts bounded above by a cut. Then the union of the lower groups in $S$ is itself a cut, and it is the least upper bound of $S$. So the least upper bound property for cuts is nearly immediate.

**Cauchy sequences.** A sequence $(x_n)$ of fractions is Cauchy if for every $\varepsilon > 0$ there is $N$ with $|x_m - x_n| < \varepsilon$ for all $m, n \ge N$. Two Cauchy sequences are equivalent when $|x_n - y_n| \to 0$. The real numbers are the equivalence classes. In this model, a Cauchy sequence of real numbers also converges, which is another form of completeness.

**History and caveats.** Dedekind says he reached the idea of cuts in 1858, while teaching calculus, and published it in 1872 in his booklet on continuity and irrational numbers. Cantor published his construction in 1872 in a paper on trigonometric series. Weierstrass lectured on his own construction in the 1860s, using collections of fractions rather than cuts, and his work survives mainly through students' notes. Charles Méray published a construction with Cauchy sequences in 1869. Historians therefore speak of several near-simultaneous constructions rather than a single discovery.

**Unique up to isomorphism.** Any two complete ordered fields are isomorphic (they match perfectly, preserving addition, multiplication and order). That is why it does not matter which construction you use.
:::

## Quick check

1. Is $\tfrac{17}{12}$ in the lower group $A$ of the cut for $\sqrt2$? ||| No. $\left(\tfrac{17}{12}\right)^2 = \tfrac{289}{144} \approx 2.007 > 2$, so it belongs to the upper group.
2. The cut for 1 and the cut for 4 are added. Which fractions form the lower group of the answer? ||| All fractions less than 5.
3. Why can the set of fractions with $q^2 < 2$ have no smallest upper limit among fractions? ||| Its smallest upper limit would have to be $\sqrt2$, and $\sqrt2$ is not a fraction.
`,
  problems: [
    {
      id: "real-numbers-dedekind-next-fraction",
      kind: "numeric",
      level: 1,
      prompt: md`The lower group $A$ of the cut for $\sqrt2$ has this rule: from a fraction $q$ in $A$, the fraction $q' = \dfrac{2q+2}{q+2}$ is a bigger fraction still in $A$. Find $q'$ when $q = \tfrac43$ (as a decimal).`,
      answer: 1.4,
      hints: ["Put $q = 4/3$ into the top and the bottom separately.", "Top: $2\\cdot\\tfrac43 + 2 = \\tfrac{14}{3}$. Bottom: $\\tfrac43 + 2 = \\tfrac{10}{3}$."],
      solution: md`$q' = \dfrac{14/3}{10/3} = \dfrac{14}{10} = \tfrac75 = 1.4$. Check: $1.4^2 = 1.96 < 2$, and $1.4 > \tfrac43$.`,
    },
    {
      id: "real-numbers-dedekind-not-a-cut",
      kind: "choice",
      level: 2,
      prompt: md`Which lower group is NOT allowed in a Dedekind cut of the fractions?`,
      options: [
        "All fractions $q$ with $q < 3$",
        "All fractions $q$ with $q < 0$ or $q^2 < 2$",
        "All fractions $q$ with $q \\le 1$",
        "All fractions $q$ with $q < \\tfrac12$",
      ],
      correct: 2,
      hints: ["A lower group must have no greatest member.", "Which set has a biggest fraction?"],
      solution: md`The set $\{q : q \le 1\}$ has a greatest member, namely 1. A cut's lower group must have none. The other three sets have no greatest fraction, so they are cuts for 3, for $\sqrt2$, and for $\tfrac12$.`,
    },
    {
      id: "real-numbers-dedekind-sum-of-cuts",
      kind: "numeric",
      level: 1,
      prompt: md`Cut $X$ has lower group "all fractions below 2". Cut $Y$ has lower group "all fractions below 3". The lower group of $X + Y$ is "all fractions below $c$". Find $c$.`,
      answer: 5,
      hints: ["Add the largest possible values, taking the limit from below."],
      solution: md`A sum $a + b$ with $a < 2$ and $b < 3$ is always below 5. Every fraction below 5 can be reached by choosing $a$ and $b$ close enough to 2 and 3. So $c = 5$.`,
    },
    {
      id: "real-numbers-dedekind-step-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`In the cut for $\sqrt2$, the rule that turns a fraction $q$ of the lower group into a bigger one is $q' = \dfrac{2q+2}{q+2}$. Write $q'$ for the starting value $q$, using the letter $q$.`,
      answer: "(2q+2)/(q+2)",
      variables: ["q"],
      hints: ["The top is $2q + 2$ and the bottom is $q + 2$.", "Remember to use parentheses around both the top and the bottom."],
      solution: md`The rule is $q' = \dfrac{2q+2}{q+2}$. In the app's syntax this is (2q+2)/(q+2).`,
    },
    {
      id: "real-numbers-dedekind-completeness",
      kind: "choice",
      level: 3,
      prompt: md`Which statement is the least upper bound property, which fails for the fractions but holds for the real numbers?`,
      options: [
        "Every nonempty collection that has an upper limit has a smallest upper limit.",
        "Between any two numbers there is another number.",
        "Every number is a fraction of two whole numbers.",
        "Every collection of numbers has a largest member.",
      ],
      correct: 0,
      hints: ["Between any two numbers there is another number is true for fractions too.", "Think about the fractions with $q^2 < 2$."],
      solution: md`The first statement is the least upper bound property. It fails for the fractions, because the fractions with $q^2 < 2$ have upper limits but no smallest one. The second statement is true for fractions already. The third is false for the real numbers. The fourth is false even for the whole numbers.`,
    },
    {
      id: "real-numbers-dedekind-babylonian",
      kind: "numeric",
      level: 2,
      prompt: md`Start with $x_0 = 1$ and use $x_{k+1} = \tfrac12\left(x_k + \tfrac{2}{x_k}\right)$. This list of fractions is Cauchy and describes $\sqrt2$. Find $x_3$, rounded to 4 decimals.`,
      answer: 1.4142,
      tolerance: 0.0001,
      hints: ["$x_1 = 1.5$ and $x_2 = \\tfrac{17}{12}$.", "$x_3 = \\tfrac12\\left(\\tfrac{17}{12} + \\tfrac{24}{17}\\right)$."],
      solution: md`$x_1 = \tfrac32$, $x_2 = \tfrac{17}{12}$, and $x_3 = \tfrac12\left(\tfrac{17}{12} + \tfrac{24}{17}\right) = \tfrac{577}{408} \approx 1.414216$. To 4 decimals this is 1.4142.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Dedekind cut for √2 (lower group)", tex: "A = \\{q\\in\\mathbb Q : q<0 \\text{ or } q^2<2\\}" },
      { name: "Bigger fraction inside the cut", tex: "q' = \\dfrac{2q+2}{q+2}" },
      { name: "Sum of two cuts", tex: "A+B = \\{a+b : a\\in A,\\ b\\in B\\}" },
      { name: "Cauchy condition", tex: "\\forall \\varepsilon>0\\ \\exists N:\\ m,n\\ge N \\Rightarrow |x_m-x_n|<\\varepsilon" },
    ],
    keyIdeas: [
      "The fractions have gaps; the real numbers are built from fractions so that no gaps remain.",
      "A Dedekind cut is a lower group of fractions with no greatest member; the cut is the number.",
      "A real number can also be a Cauchy sequence of fractions, with equivalent sequences counted as equal.",
      "Completeness means every nonempty collection with an upper limit has a least upper limit.",
    ],
    pitfalls: [
      "A cut's lower group must have no greatest member, otherwise one rational would have two descriptions.",
      "The gap at √2 is real: no fraction squares to 2. It is not a drawing error.",
      "Different Cauchy sequences can give the same real number; the number is the whole equivalence class.",
    ],
  },
  glossary: [
    { term: "Cut of the rational numbers", plain: "A way of splitting all fractions into a lower group and an upper group so that each lower fraction is smaller than each upper one.", definition: "A nonempty proper subset of the rationals that is closed downward and has no greatest element; it defines a real number.", etymology: "English cut, from a Germanic root; Dedekind's German word was Schnitt, 'cut'.", origin: "Introduced by Richard Dedekind, who published it in 1872, saying he first conceived it in 1858." },
    { term: "Least upper bound property", plain: "The rule that any collection of numbers with an upper limit has a smallest upper limit.", definition: "Every nonempty subset of the reals that is bounded above has a supremum, the least of its upper bounds.", etymology: "Supremum is Latin for 'highest', from superus, 'above'." },
    { term: "Completeness of the real numbers", plain: "The fact that the number line has no holes, so every crowding list of numbers lands on a number.", definition: "The property that every Cauchy sequence of real numbers converges, equivalent to the least upper bound property for ordered fields.", etymology: "Latin completus, 'filled up', from complere, 'to fill'." },
    { term: "Equivalent Cauchy sequences", plain: "Two crowding lists of fractions that describe the same real number because their gap shrinks to zero.", definition: "Cauchy sequences $(x_n)$ and $(y_n)$ with $|x_n - y_n| \\to 0$; a real number is a class of such sequences.", origin: "Used in constructions of the reals by Cantor and Méray around 1869 to 1872." },
  ],
});
