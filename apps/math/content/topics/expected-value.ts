import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "expected-value",
  title: "Expected Value",
  strand: "probability",
  era: "calculus",
  year: 1657,
  yearNote: "Huygens, De ratiociniis in ludo aleae, 1657.",
  origin: "Christiaan Huygens",
  prerequisites: ["probability-pascal-fermat"],
  difficulty: 3,
  summary: "Fair price and averages of random outcomes.",
  minutes: 25,
  objectives: [
    "Explain expected value as a long-run average and as a fair price.",
    "Compute the expected value of a game by multiplying each outcome by its probability and adding.",
    "Use expected value to compare choices and to check whether a bet is fair.",
  ],
  lesson: md`
> **In simple words.** Expected value is the average result you would get if you could repeat a chancy situation again and again. You multiply each possible result by its chance and add the products. Huygens used this idea in 1657 to say what a fair price for a game would be.

## From a fair split to a fair price

In 1654 Pascal and Fermat showed how to share a stopped game by chances. A few years later the Dutch scientist Christiaan Huygens heard about their work. He wrote a short book on it, published in 1657 under the Latin title *De ratiociniis in ludo aleae* ("On reasoning in games of chance").

Huygens asked a clean question. A game gives you different prizes with different chances. What is it worth to take part? His answer was a kind of average, weighted by the chances.

## A first example: one die

Roll a fair die and win as many coins as the number shown. The results 1 to 6 each have chance $\tfrac16$. What is the average prize?

$$\tfrac16\cdot 1 + \tfrac16\cdot 2 + \tfrac16\cdot 3 + \tfrac16\cdot 4 + \tfrac16\cdot 5 + \tfrac16\cdot 6 = \tfrac{21}{6} = 3.5.$$

This number 3.5 is the **expected value**. You can never roll 3.5. But if you play 6000 times, your total will be close to $6000 \times 3.5 = 21000$ coins. So 3.5 coins per play is the fair price: pay less and you win in the long run, pay more and you lose.

## The recipe

Suppose the possible prizes are $x_1, x_2, \dots, x_k$ and their chances are $p_1, p_2, \dots, p_k$. The chances add up to 1. Then

$$E = p_1 x_1 + p_2 x_2 + \cdots + p_k x_k.$$

Each outcome counts in proportion to how likely it is. A very large prize with a tiny chance may add little. A modest prize that is very likely may add a lot.

## A game with a loss: roulette

An American roulette wheel has 38 pockets. Bet 1 coin on one number. If the ball lands there (chance $\tfrac1{38}$) the casino pays 35 coins and you keep your stake, so you gain 35. Otherwise (chance $\tfrac{37}{38}$) you lose 1 coin, a gain of $-1$.

$$E = \tfrac1{38}\cdot 35 + \tfrac{37}{38}\cdot(-1) = \tfrac{35 - 37}{38} = -\tfrac{2}{38} \approx -0.0526.$$

On average you lose about 5 cents per dollar bet. A game is called **fair** when its expected gain is 0. Here the game favours the casino, and the casino's edge is its profit.

> **Try it.** A raffle ticket costs 2 coins. There is one prize of 100 coins, and 500 tickets are sold. Your chance of winning is $\tfrac1{500}$. Your expected prize is $\tfrac1{500}\cdot 100 = 0.20$ coins. The ticket costs 2, so the expected gain is $0.20 - 2 = -1.80$ coins.

## Expected value as a balance point

Picture a seesaw with a weight at each outcome, and each weight equal to that outcome's chance. The expected value is where the seesaw balances. Heavy weights far from the middle pull the balance point toward them.

For the die, the weights are all equal, so the balance point is the middle of 1 and 6, which is 3.5.

## Adding games together

Expected values add. If you play two games, the expected total is the sum of the two expected values. For two dice, the expected sum is $3.5 + 3.5 = 7$.

This works even when the games are connected in some way. That makes it very handy. You do not need to list all 36 outcomes of two dice to find the average sum.

## Limits of the idea

Expected value is an average over many plays. For a one-time choice it does not say everything. A 1 in 1000 chance of winning 1000 coins has the same expected value as a sure 1 coin. Many people prefer the sure coin, or the gamble, for good reasons.

Also, the expected value need not be a possible result, as the die showed.

:::detailed
**Definition.** For a random quantity $X$ taking finitely many values $x_i$ with probabilities $p_i$, the expected value is $E[X] = \sum_i p_i x_i$. For infinitely many values it is the sum of an infinite series, and it may fail to exist.

**Linearity.** For any random quantities $X$ and $Y$ and numbers $a, b$,
$$E[aX + bY] = aE[X] + bE[Y].$$
No independence is needed. Proof sketch: the sum over all joint outcomes splits into two sums, and each one collapses to $E[X]$ or $E[Y]$. For two dice, write the total as $X + Y$, so $E = 3.5 + 3.5 = 7$.

**Link to the long-run average.** The law of large numbers (Bernoulli, published 1713) says that the average of many independent plays gets close to $E[X]$ with high probability. This is the exact meaning of "long-run average".

**What Huygens did.** Huygens's 1657 treatise states its basic principle as the value of a "chance" or "expectation": a situation that gives you $a$ or $b$ with equal chance is worth $\tfrac{a+b}{2}$. He then solves a list of problems about dice and the problem of points, and ends with some problems to be solved by the reader. He did not use the modern symbol $E$ or the word "probability" in the modern way. His approach is based on the fair price of a bet, not on a probability function.

**A paradox.** Suppose a coin is tossed until the first head, and the prize is $2^k$ coins if the first head is on toss $k$. The expected prize is $\sum_k \tfrac1{2^k}\cdot 2^k = 1 + 1 + 1 + \cdots$, which is infinite, yet nobody would pay a large amount to play. This is the St Petersburg problem, proposed by Nicolaus Bernoulli in a 1713 letter. Daniel Bernoulli's 1738 paper discussed it and suggested that the worth of money grows more slowly than the amount, leading to the idea of utility.

**Scope.** This lesson does not prove the law of large numbers. It also does not treat continuous quantities, where the sum becomes an integral.
:::

## Quick check

1. What is the expected value of a game that pays 4 coins with chance $\tfrac12$ and 0 coins otherwise? ||| $\tfrac12\cdot 4 + \tfrac12\cdot 0 = 2$ coins.
2. A fair die is rolled once. Can you roll the expected value? ||| No. The expected value is 3.5, which is not a face of the die. It is a long-run average.
3. A ticket costs 3 coins and pays 10 coins with chance $\tfrac14$. Is it fair? ||| The expected prize is $\tfrac14\cdot 10 = 2.5$ coins. That is less than 3, so the ticket is not fair; it costs you 0.5 coins on average.
`,
  problems: [
    {
      id: "expected-value-die",
      kind: "numeric",
      level: 1,
      prompt: md`A fair six-sided die is rolled. What is the expected value of the number shown?`,
      answer: 3.5,
      hints: ["Each face has chance $\\tfrac16$.", "Add $1+2+3+4+5+6$ and divide by 6."],
      solution: md`$E = \tfrac16(1+2+3+4+5+6) = \tfrac{21}{6} = 3.5$.`,
    },
    {
      id: "expected-value-simple-game",
      kind: "numeric",
      level: 2,
      prompt: md`You win 10 coins with probability $\tfrac15$ and otherwise lose 2 coins. What is your expected gain per play, in coins?`,
      answer: 0.4,
      hints: [
        "Write the loss as a negative gain, $-2$.",
        "The chance of losing is $1 - \\tfrac15 = \\tfrac45$.",
      ],
      solution: md`$E = \tfrac15\cdot 10 + \tfrac45\cdot(-2) = 2 - 1.6 = 0.4$ coins. The game favours the player.`,
    },
    {
      id: "expected-value-roulette",
      kind: "numeric",
      level: 3,
      prompt: md`On a wheel with 38 pockets, you bet 1 coin on one number. A win gains 35 coins; a loss costs 1 coin. Find the expected gain per bet, rounded to 3 decimals.`,
      answer: -0.053,
      tolerance: 0.001,
      hints: [
        "You win with chance $\\tfrac1{38}$ and lose with chance $\\tfrac{37}{38}$.",
        "Compute $\\tfrac{35}{38} - \\tfrac{37}{38}$.",
      ],
      solution: md`$E = \tfrac{35}{38} - \tfrac{37}{38} = -\tfrac{2}{38} \approx -0.0526$, so about $-0.053$ coins per bet.`,
    },
    {
      id: "expected-value-fair-price",
      kind: "choice",
      level: 2,
      prompt: md`A ticket pays 100 coins with probability 0.03 and nothing otherwise. What is its fair price?`,
      options: ["30 coins", "97 coins", "3 coins", "0.03 coins"],
      correct: 2,
      hints: ["A fair price equals the expected prize.", "Compute $0.03 \\times 100$."],
      solution: md`The expected prize is $0.03 \times 100 = 3$ coins, so the fair price is 3 coins. The option 30 forgets that the chance is 3%, not 30%.`,
    },
    {
      id: "expected-value-two-dice",
      kind: "numeric",
      level: 2,
      prompt: md`Two fair dice are rolled. What is the expected value of the sum of the two numbers?`,
      answer: 7,
      hints: ["Expected values add, even without listing outcomes."],
      solution: md`Each die has expected value 3.5, and expected values add. So the expected sum is $3.5 + 3.5 = 7$.`,
    },
    {
      id: "expected-value-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`A game wins $w$ coins with probability $p$ and loses $c$ coins otherwise. Write the expected gain in terms of $w$, $p$ and $c$.`,
      answer: "w*p-c*(1-p)",
      variables: ["w", "p", "c"],
      hints: ["The chance of losing is $1-p$.", "Multiply each gain (or loss, as a negative number) by its chance."],
      solution: md`$E = p\cdot w + (1-p)\cdot(-c) = wp - c(1-p)$.`,
    },
    {
      id: "expected-value-meaning",
      kind: "choice",
      level: 1,
      prompt: md`A game has expected value 3.5 coins per play. Which statement is true?`,
      options: [
        "You will win exactly 3.5 coins on every play",
        "Over many plays, your average gain per play will be close to 3.5",
        "You will win 3.5 coins on your next play",
        "You must win at least 3.5 coins in the first ten plays",
      ],
      correct: 1,
      hints: ["Expected value is a long-run average."],
      solution: md`Expected value describes the long-run average. It need not be a possible single outcome, and it promises nothing about any one play or any short run.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Expected value", tex: "E = \\sum_i p_i x_i", note: "The probabilities p_i add up to 1." },
      { name: "Fair price", tex: "\\text{price} = E", note: "Expected gain is then 0." },
      { name: "Expected gain of a ticket", tex: "E = (\\text{prize})\\cdot P(\\text{win}) - \\text{price}" },
      { name: "Adding games", tex: "E[X+Y] = E[X] + E[Y]" },
    ],
    keyIdeas: [
      "Expected value is a probability-weighted average of the outcomes.",
      "It is the fair price of a game and the long-run average per play.",
      "Expected values add, even when the games are linked.",
    ],
    pitfalls: [
      "The expected value need not be a possible outcome (a die never shows 3.5).",
      "Forgetting the loss: a loss counts as a negative gain.",
      "Expected value says little about one play. A rare big prize and a sure small one can have equal expected value.",
    ],
  },
  glossary: [
    {
      term: "expected value",
      plain: "The average result you would get if you repeated a chancy situation many times.",
      definition: "The sum of each possible outcome multiplied by its probability.",
      etymology: "Huygens's Latin text, in the 1657 edition, uses the word expectatio, from Latin exspectare, 'to look out for, to await'.",
      origin: "Huygens, 1657. The modern term 'expected value' came later; the older word 'expectation' is still used.",
    },
    {
      term: "fair game",
      plain: "A game where nobody gains or loses anything on average.",
      definition: "A game whose expected gain for each player is zero.",
    },
    {
      term: "fair price",
      plain: "The price of a chancy prize that equals its expected value.",
      definition: "The amount a player can pay to enter a game so that the expected gain is zero.",
      origin: "This is the idea Huygens used to value games of chance in 1657.",
    },
    {
      term: "linearity of expectation",
      plain: "The average of a sum is the sum of the averages, even when the parts are connected.",
      definition: "For any random quantities X and Y, E[X + Y] = E[X] + E[Y].",
    },
  ],
});
