import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "probability-games",
  title: "Early Probability: Games of Chance",
  strand: "probability",
  era: "renaissance",
  year: 1564,
  yearNote: "Cardano's Liber de ludo aleae was written c. 1564 and printed only in 1663.",
  origin: "Cardano",
  prerequisites: ["arithmetic-basics", "pascals-triangle"],
  difficulty: 2,
  summary: "Counting outcomes in dice and cards.",
  minutes: 20,
  objectives: [
    "Explain probability as favourable outcomes divided by all equally likely outcomes.",
    "Compute chances for dice and coins by listing or counting outcomes.",
    "Use the multiplication rule and the complement trick for repeated tries.",
  ],
  lesson: md`
> **In simple words.** To find the chance of something, count the ways it can happen. Then divide by the count of all the ways anything can happen. Cardano wrote this idea down for gamblers in the 1500s. It only works when every outcome is equally likely.

## A gambler who counted

Gerolamo Cardano (1501 to 1576) was a doctor and mathematician in Italy. By his own account he was also a keen gambler. Around 1564 he wrote a short book on games of chance, *Liber de ludo aleae* ("Book on the game of dice"). It was not printed until 1663, long after his death. Because of that, historians doubt that it guided Pascal and Fermat when they took up the subject in 1654.

His key idea was simple. List all the equally likely results. Then count how many of them are the ones you want. In his book the whole list of results is called the "circuit". Compare the two counts.

## The counting rule

If every outcome is equally likely, then

$$\text{chance} = \frac{\text{number of outcomes you want}}{\text{number of all outcomes}}.$$

The answer is a fraction between 0 (impossible) and 1 (certain). You can also write it as a percentage.

**One die.** A fair die has 6 faces. The chance of rolling a 5 is $\tfrac16$. The chance of an even number is $\tfrac36 = \tfrac12$, because 2, 4 and 6 are three of the six faces.

**Two dice.** Each die has 6 results, so a pair has $6 \times 6 = 36$ results. Treat the dice as different, say one red and one blue. Then (red 1, blue 2) and (red 2, blue 1) are different outcomes.

| Total | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

A total of 7 can happen 6 ways: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1. So its chance is $\tfrac{6}{36} = \tfrac16$. A total of 2 can happen only as 1+1, so its chance is $\tfrac1{36}$. A gambler who bets on 7 wins far more often than one who bets on 12.

**Coins.** Toss a coin 3 times. There are $2\times2\times2 = 8$ outcomes. Exactly two heads happens in 3 of them (HHT, HTH, THH). The chance is $\tfrac38$. The numbers 1, 3, 3, 1 are row 3 of Pascal's triangle, and they count the outcomes with 0, 1, 2 and 3 heads.

## Two rules for repeated tries

**The multiplication rule.** If two events do not affect each other, multiply their chances. The chance of two sixes in a row is $\tfrac16 \times \tfrac16 = \tfrac1{36}$.

**The "at least one" trick.** To find the chance of at least one six in two rolls, count the opposite. The chance of no six on one roll is $\tfrac56$. For two rolls it is $\tfrac56\times\tfrac56 = \tfrac{25}{36}$. So the chance of at least one six is $1 - \tfrac{25}{36} = \tfrac{11}{36}$. With three rolls it is $1 - \left(\tfrac56\right)^3 = \tfrac{91}{216}$, still less than one half.

> **Try it.** You roll two dice. In how many of the 36 outcomes do the dice add up to 7? Then check your count against the table above.

## The coin has no memory

Suppose a fair coin lands heads five times in a row. Many people think tails is now "due". It is not. The next toss is a new event with the same chance of $\tfrac12$ each way. The chance of six heads in a row is small, $\tfrac1{64}$, but that is before you start. After five heads, the coin does not remember. This mistake is called the gambler's fallacy.

:::detailed
### The assumption behind the rule

The counting rule needs the outcomes to be **equally likely**. That is a modelling assumption about fair dice, well-shuffled cards and so on. Counting the totals 2 to 12 as eleven equally likely outcomes is wrong, because they are not equally likely. The 36 ordered pairs are.

A precise statement: if a finite sample space $S$ has $N$ equally likely outcomes and an event $E$ contains $k$ of them, then $P(E) = k/N$. For independent events $A$ and $B$, $P(A \text{ and } B) = P(A)P(B)$. The chance of the opposite event is $P(\text{not } E) = 1 - P(E)$.

### Three dice

Galileo, in a short note usually dated to the early 1600s, explained why a total of 10 appears more often than 9 with three dice. Both can be written as six unordered triples. But 10 has 27 ordered outcomes and 9 has 25, out of $6^3 = 216$. So $P(10) = \tfrac{27}{216} = \tfrac18$ and $P(9) = \tfrac{25}{216}$. This is the same lesson as with two dice: count ordered outcomes.

### What Cardano did and did not do

Cardano understood the ratio of favourable to total outcomes for fair dice, and he used it with multiplication for repeated throws. Historians note that he also made mistakes in places, and that his book mixes mathematics with practical advice, including about cheating. Because it was unpublished until 1663, historians usually credit the later correspondence between Pascal and Fermat (1654) as the start of a lasting theory. The precise extent of Cardano's influence is debated.

### The law of large numbers (not covered here)

Why does a chance of $\tfrac16$ match what happens in the long run? Jacob Bernoulli proved a precise form of this in the early 1700s. That proof is outside this lesson.
:::

## Quick check

1. What is the chance of rolling a total of 8 with two dice? ||| 5 of the 36 outcomes make 8, so the chance is $\tfrac5{36}$.
2. A fair coin has landed heads 4 times. What is the chance of heads on the next toss? ||| $\tfrac12$. Past tosses do not change it.
3. Find the chance of at least one six in two rolls of a die. ||| $1 - \tfrac{25}{36} = \tfrac{11}{36}$.
`,
  problems: [
    {
      id: "probability-games-ten",
      kind: "numeric",
      level: 1,
      prompt: md`Two fair dice are rolled. In how many of the 36 outcomes is the total 10?`,
      answer: 3,
      hints: ["List the pairs: the first die is 4, 5 or 6."],
      solution: md`The pairs are (4,6), (5,5) and (6,4). That is 3 outcomes.`,
    },
    {
      id: "probability-games-eight",
      kind: "numeric",
      level: 2,
      prompt: md`Two fair dice are rolled. Find the chance that the total is 8. Give a decimal rounded to 3 places.`,
      answer: 0.139,
      tolerance: 0.001,
      hints: ["Count the pairs that total 8: (2,6), (3,5), ...", "There are 36 outcomes in all."],
      solution: md`The pairs are (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes. $\tfrac5{36} \approx 0.139$.`,
    },
    {
      id: "probability-games-fallacy",
      kind: "choice",
      level: 1,
      prompt: md`A fair coin has just landed heads 5 times in a row. What is the chance that the next toss is tails?`,
      options: ["Greater than $\\tfrac12$, because tails is due", "Exactly $\\tfrac12$", "Less than $\\tfrac12$, because the coin favours heads", "$\\tfrac1{32}$"],
      correct: 1,
      hints: ["Does the coin remember the earlier tosses?"],
      solution: md`The tosses are independent, so the next toss has chance $\tfrac12$ of tails. The value $\tfrac1{32}$ is the chance of five heads before tossing.`,
    },
    {
      id: "probability-games-coins",
      kind: "numeric",
      level: 2,
      prompt: md`A fair coin is tossed 3 times. Find the chance of exactly 2 heads.`,
      answer: 0.375,
      tolerance: 0.001,
      hints: ["There are 8 outcomes.", "Row 3 of Pascal's triangle is 1, 3, 3, 1."],
      solution: md`HHT, HTH and THH give exactly two heads: 3 of 8 outcomes. $\tfrac38 = 0.375$.`,
    },
    {
      id: "probability-games-atleast",
      kind: "symbolic",
      level: 3,
      prompt: md`A fair die is rolled $n$ times. Write the chance of at least one six as an expression in $n$.`,
      variables: ["n"],
      answer: "1-(5/6)^n",
      hints: ["Find the chance of no six at all.", "Subtract it from 1."],
      solution: md`No six in $n$ rolls has chance $\left(\tfrac56\right)^n$. So the answer is $1 - \left(\tfrac56\right)^n$.`,
    },
    {
      id: "probability-games-three-dice",
      kind: "numeric",
      level: 3,
      prompt: md`Three fair dice are rolled. In how many of the $216$ ordered outcomes is the total 10?`,
      answer: 27,
      hints: ["Group by unordered triples: 1+3+6, 1+4+5, 2+2+6, 2+3+5, 2+4+4, 3+3+4.", "Count the orderings of each triple."],
      solution: md`Triples with all different numbers give 6 orderings each: 1+3+6, 1+4+5, 2+3+5, giving 18. Triples with two equal numbers give 3 orderings each: 2+2+6, 2+4+4, 3+3+4, giving 9. Total $18 + 9 = 27$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Equally likely outcomes", tex: "P(E) = \\dfrac{\\text{outcomes in }E}{\\text{all outcomes}}" },
      { name: "Independent events", tex: "P(A \\text{ and } B) = P(A)\\,P(B)" },
      { name: "Complement", tex: "P(\\text{not }E) = 1 - P(E)" },
      { name: "At least one in n tries", tex: "1 - (1-p)^n" },
    ],
    keyIdeas: [
      "Chance means favourable outcomes divided by all equally likely outcomes.",
      "For two dice use the 36 ordered pairs, not the 11 totals.",
      "The opposite event is often easier to count: \"at least one\" is 1 minus \"none\".",
    ],
    pitfalls: [
      "Totals of two dice are not equally likely, so you cannot divide by 11.",
      "A run of heads does not make tails more likely; this is the gambler's fallacy.",
    ],
  },
  glossary: [
    { term: "Liber de ludo aleae", plain: "Cardano's book on dice and card games, written around 1564 and printed in 1663.", definition: "Cardano's Latin treatise on games of chance, one of the earliest to count outcomes for fair dice.", etymology: "Latin, 'Book on the game of dice'; alea means 'die' or 'chance'." },
    { term: "gambler's fallacy", plain: "The wrong belief that a long run of one result makes the opposite result more likely next time.", definition: "Treating independent events as if past results change the chance of the next one." },
    { term: "sample space", plain: "The full list of all outcomes that could happen in one trial.", definition: "The set of all possible outcomes of an experiment; for two dice it has 36 ordered pairs.", origin: "The modern term and formal setting come from the 20th century." },
    { term: "equally likely outcomes", plain: "Results that each have the same chance, like the six faces of a fair die.", definition: "The assumption that makes the counting rule $P(E) = k/N$ valid." },
  ],
});
