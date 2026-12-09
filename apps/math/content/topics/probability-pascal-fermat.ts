import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "probability-pascal-fermat",
  title: "The Pascal–Fermat Correspondence",
  strand: "probability",
  era: "calculus",
  year: 1654,
  yearNote: "Letters between Pascal and Fermat, 1654.",
  origin: "Pascal and Fermat",
  prerequisites: ["probability-games", "pascals-triangle"],
  difficulty: 3,
  summary: "The problem of points and the birth of mathematical probability.",
  minutes: 30,
  objectives: [
    "Explain why a stopped game must be divided by the chances of winning from now on, not by the current score.",
    "Compute a fair division using Fermat's method of counting equally likely outcomes.",
    "Use Pascal's step-by-step method, and Pascal's triangle, to check a fair division.",
  ],
  lesson: md`
> **In simple words.** In 1654 Pascal and Fermat wrote letters about a game that was stopped early. How should the prize be shared? They agreed: share it by each player's chance of winning from that moment on. This is often called the start of mathematical probability.

## The puzzle of the unfinished game

Two players, A and B, play rounds of a fair game. Each round is won by one of them, and each has a 50% chance. They put equal money into a pot. The first to win 3 rounds takes the whole pot.

The game is interrupted. Say A has won 2 rounds and B has won 1. Nobody can finish the game. How should the pot be divided?

This is called the **problem of points**. Similar puzzles appear in Italian books of the 1400s and 1500s, so the question was not new. In 1654 the question reached Pascal, traditionally through the gambler Chevalier de Méré. Pascal wrote to Fermat, and the two worked out a method. Historians note that the letters that survive are only part of the exchange.

## The tempting wrong answers

One idea is to split by rounds won so far. A has 2 of the 3 rounds played, so A gets $\tfrac23$ of the pot. Another idea is to give everything to the leader.

Both ideas look only at the past. But the players have not agreed to stop because of the past. The fair split must say how likely each player was to win if the game had gone on. So we must look at the future.

## Fermat's method: count the possible futures

Here A needs 1 more round and B needs 2 more. The game would last at most 2 more rounds. Fermat's trick is to imagine that both rounds are played, even if the first one would end the game. That makes every future the same length, so all futures are equally likely.

Write the winner of each round in order. There are 4 futures:

| Future | Who wins the game |
|---|---|
| A, A | A (A wins the first round) |
| A, B | A (A wins the first round) |
| B, A | A (A wins the second round) |
| B, B | B (B wins both) |

A wins in 3 of the 4 equally likely futures. B wins in only 1. So A has a $\tfrac34$ chance and B has a $\tfrac14$ chance.

If the pot is 64 coins, the fair shares are $\tfrac34 \cdot 64 = 48$ for A and $\tfrac14 \cdot 64 = 16$ for B. Splitting by rounds won would have given A only $42\tfrac23$ coins. That is not fair to A.

> **Try it.** Change the story: A needs 2 more rounds and B needs 3 more. The game lasts at most 4 more rounds, so there are $2^4 = 16$ equally likely futures. Count the futures where A wins at least 2 of the 4 rounds. You should find 11, so A gets $\tfrac{11}{16}$ of the pot.

## Pascal's method: work backwards

Pascal used another way. Let a state be the pair (rounds A needs, rounds B needs). Look at what happens in one more round. Each player wins it with chance $\tfrac12$.

The value of a state is the average of the values of the two states that can come next. The end states are easy: if A needs 0 rounds, A has won and A's share is the whole pot.

Take state (1, 2). After one round, either A wins and the state becomes (0, 2), where A gets everything, or B wins and it becomes (1, 1). In state (1, 1), the next round decides: A gets everything with chance $\tfrac12$, so A's share is $\tfrac12$. Therefore A's share in (1, 2) is

$$\tfrac12 \cdot 1 + \tfrac12 \cdot \tfrac12 = \tfrac34.$$

This agrees with Fermat's count. Two quite different methods gave the same answer. Pascal and Fermat took that as strong evidence that the method was right.

## Where Pascal's triangle comes in

Fermat's counting can be done with the triangle. Suppose A needs $a$ rounds and B needs $b$ rounds. Imagine playing exactly $n = a + b - 1$ rounds. The row of Pascal's triangle for $n$ tells how many futures have each number of A wins.

For $n = 4$ the row is 1, 4, 6, 4, 1. Entry $k$ counts futures with exactly $k$ wins for A. A needs 2 wins, so we add the entries for 2, 3 and 4 wins: $6 + 4 + 1 = 11$. The total is $1 + 4 + 6 + 4 + 1 = 16$. So A's chance is $\tfrac{11}{16}$, as in the "Try it" box.

## What the letters taught

The key lesson is simple. A fair share depends on what could still happen. It does not depend on what has already happened, except through what it changes about the future.

Notice that the answer also does not need a record of who was "unlucky". The pot is divided by chances. Later Huygens built on this idea in a book on games of chance, and it leads to the idea of expected value.

:::detailed
**General formula.** If every round is won by A with probability $\tfrac12$, A needs $a$ more rounds and B needs $b$ more, then play $n = a + b - 1$ rounds in all. The game is decided by then, whether or not the extra rounds are needed. A wins the game exactly when A wins at least $a$ of those $n$ rounds. So

$$P(\text{A wins}) = \frac{1}{2^{n}} \sum_{k=a}^{n} \binom{n}{k}.$$

Check with $a = 1$, $b = 2$: $n = 2$ and the sum is $\binom21 + \binom22 = 3$, giving $\tfrac34$.

**Why the extra rounds are harmless.** Any game that would end early can be continued by playing on. The winner is already fixed, so continuing does not change it. Each of the $2^n$ strings of round winners is equally likely, so counting strings counts probability. Pascal's recursive method avoids this step altogether.

**Pascal's recursion.** Let $V(a, b)$ be A's fair share of the pot when A needs $a$ and B needs $b$. For fair rounds,

$$V(a, b) = \tfrac12 V(a-1, b) + \tfrac12 V(a, b-1), \qquad V(0, b) = 1,\quad V(a, 0) = 0.$$

This is the same addition rule as in Pascal's triangle, which is why the two methods agree.

**Unfair rounds.** If A wins each round with probability $p$ and B with $q = 1 - p$, the same reasoning gives $P(\text{A wins}) = \sum_{k=a}^{n}\binom nk p^k q^{n-k}$ with $n = a+b-1$. Fermat's equal-likelihood counting then needs weights, and this is the step to the binomial formula.

**History caveats.** The problem of points predates 1654; it appears in Luca Pacioli's 1494 book, and Tartaglia and Cardano discussed it. Their proposed answers were not correct. The surviving 1654 letters are not a complete record, and the exact order of ideas is partly reconstructed. Pascal and Fermat did not publish a full treatment at the time. Pascal's examples in the letters use more players and other stakes than the two-player case here; the version above is a simplified modern restatement.

**Scope.** This lesson assumes each round is fair and rounds are independent. It proves the two-player formulas only by counting, not by a general theory of probability, which was developed later.
:::

## Quick check

1. A needs 1 round and B needs 3 rounds, with fair rounds. How many equally likely futures does Fermat count, and what is A's chance? ||| At most 3 rounds, so $2^3 = 8$ futures. B wins only when B takes all 3, which is 1 future. So A's chance is $\tfrac78$.
2. Why is it wrong to split the pot by rounds already won? ||| It ignores how many rounds each player still needs. The fair split depends on the chances of winning from now on.
3. In the 64-coin game where A needs 1 round and B needs 2, what does B get? ||| B has a $\tfrac14$ chance, so B gets $\tfrac14 \cdot 64 = 16$ coins.
`,
  problems: [
    {
      id: "probability-pascal-fermat-needs-2-3",
      kind: "numeric",
      level: 2,
      prompt: md`Two players play fair rounds. A needs 2 more round wins and B needs 3 more. The pot is 160 coins. How many coins is A's fair share?`,
      answer: 110,
      hints: [
        "At most $2 + 3 - 1 = 4$ more rounds are needed. Imagine all 4 are played.",
        "A wins the game exactly when A wins at least 2 of those 4 rounds. Count with the row 1, 4, 6, 4, 1.",
      ],
      solution: md`Play 4 imagined rounds, giving $2^4 = 16$ equally likely futures. A wins if A takes at least 2 of them: $6 + 4 + 1 = 11$ futures. So A's chance is $\tfrac{11}{16}$ and A's share is $\tfrac{11}{16}\cdot 160 = 110$ coins.`,
    },
    {
      id: "probability-pascal-fermat-needs-1-3",
      kind: "numeric",
      level: 1,
      prompt: md`Fair rounds. A needs 1 more win and B needs 3 more wins. What is the probability that A wins the game? Give a decimal.`,
      answer: 0.875,
      tolerance: 0.001,
      hints: [
        "B wins only if B takes every one of the next rounds that could be played.",
        "At most 3 rounds are needed, so there are 8 equally likely futures.",
      ],
      solution: md`Imagine 3 rounds are played. B wins the game only with B, B, B, which is 1 of $2^3 = 8$ futures. So A wins with probability $1 - \tfrac18 = \tfrac78 = 0.875$.`,
    },
    {
      id: "probability-pascal-fermat-share-choice",
      kind: "choice",
      level: 2,
      prompt: md`First to 3 round wins takes a 64-coin pot. The game stops when A has 2 wins and B has 1 win. Rounds are fair. Which division is fair?`,
      options: [
        "A gets 64, B gets 0, because A is ahead",
        "A gets 48, B gets 16",
        "A gets about 42.67, B gets about 21.33, matching the rounds won",
        "A gets 32, B gets 32, because the rounds are fair",
      ],
      correct: 1,
      hints: [
        "A needs 1 more win and B needs 2 more. Count the possible futures.",
        "A wins in 3 of the 4 equally likely futures.",
      ],
      solution: md`A wins the game in 3 of the 4 equally likely futures, so A's chance is $\tfrac34$. The fair division is $\tfrac34 \cdot 64 = 48$ for A and 16 for B. Splitting by the current score or equally ignores what each player still needs.`,
    },
    {
      id: "probability-pascal-fermat-recursion",
      kind: "numeric",
      level: 2,
      prompt: md`Use Pascal's step-by-step method with fair rounds. A needs 2 more wins and B needs 1 more win. What is the probability that A wins the game? Give a decimal.`,
      answer: 0.25,
      hints: [
        "In the next round, B wins with chance $\\tfrac12$ and the game is over.",
        "If A wins the next round, the state becomes A needs 1, B needs 1. What is A's chance then?",
      ],
      solution: md`If B wins the next round (chance $\tfrac12$), A loses. If A wins it, the state is (1, 1), where A wins with chance $\tfrac12$. So $V(2,1) = \tfrac12\cdot 0 + \tfrac12\cdot\tfrac12 = \tfrac14 = 0.25$.`,
    },
    {
      id: "probability-pascal-fermat-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Fair rounds. A needs 1 more win and B needs $n$ more wins. Write A's probability of winning the game as an expression in $n$.`,
      answer: "1-1/2^n",
      variables: ["n"],
      hints: [
        "Imagine $n$ rounds are played. When does B win the game?",
        "B wins only by taking all $n$ of them, which has probability $\\left(\\tfrac12\\right)^n$.",
      ],
      solution: md`At most $n$ rounds are needed. B wins only if B wins all $n$, with probability $\tfrac{1}{2^n}$. So A wins with probability $1 - \tfrac{1}{2^n}$. For $n = 2$ this gives $\tfrac34$, matching the lesson.`,
    },
    {
      id: "probability-pascal-fermat-why-extra",
      kind: "choice",
      level: 1,
      prompt: md`Why does Fermat imagine that extra rounds are played even when the game would already be over?`,
      options: [
        "Because the players must always play the full number of rounds",
        "Because it makes the winning chance of each player larger",
        "Because every future then has the same length, so all futures are equally likely and can be counted",
        "Because Pascal's triangle only works for even numbers of rounds",
      ],
      correct: 2,
      hints: ["Think about whether short futures and long futures are equally likely."],
      solution: md`Continuing a finished game cannot change who won it. With all futures the same length, each is equally likely, so counting them gives the probabilities. The other options are not true.`,
    },
  ],
  sheet: {
    formulas: [
      {
        name: "Fermat's count (fair rounds)",
        tex: "P(\\text{A wins}) = \\frac{1}{2^{n}}\\sum_{k=a}^{n}\\binom{n}{k},\\quad n=a+b-1",
        note: "A needs a more wins, B needs b more.",
      },
      {
        name: "Pascal's recursion",
        tex: "V(a,b)=\\tfrac12 V(a-1,b)+\\tfrac12 V(a,b-1)",
        note: "V(0,b)=1 and V(a,0)=0.",
      },
      { name: "Fair share of the pot", tex: "\\text{share}=P(\\text{win})\\times \\text{pot}" },
    ],
    keyIdeas: [
      "A stopped game is split by each player's chance of winning from now on.",
      "Fermat: pretend all remaining rounds are played, then count equally likely futures.",
      "Pascal: the value of a state is the average of the two states that can follow it.",
      "Both methods agree, and Pascal's triangle gives the counts.",
    ],
    pitfalls: [
      "Splitting by the rounds already won ignores how many each player still needs.",
      "Counting only the futures that stop early gives unequal chances, so they cannot just be counted as equal.",
      "The formula above assumes fair rounds. Unfair rounds need weights $p^k q^{n-k}$.",
    ],
  },
  glossary: [
    {
      term: "problem of points",
      plain: "A puzzle about how to share the prize fairly when a game of chance is stopped before it ends.",
      definition: "Given the score of an interrupted game and the number of points each player still needs, find the fair division of the stakes. It was solved correctly in 1654 by Pascal and Fermat.",
      etymology: "Here 'points' means the scoring units that a player must collect to win the game.",
      origin: "Posed in Italian arithmetic books by the late 1400s; Pacioli (1494) gave a version. The Pascal–Fermat letters of 1654 gave the first widely accepted solution.",
    },
    {
      term: "Fermat's counting method",
      plain: "Pretend every remaining round is played, then count the equally likely futures in which each player wins.",
      definition: "Extend the interrupted game to a fixed number of rounds so that all outcomes are equally likely. A player's chance is the share of those outcomes in which that player wins.",
      origin: "Described by Pierre de Fermat in his 1654 letters to Pascal.",
    },
    {
      term: "Pascal's step-by-step method",
      plain: "Work backwards: a game's fair value is the average of the values after one more round.",
      definition: "A recursion over states (points still needed by each player). Each state's value is the average of the two states reached after the next round, starting from the finished states.",
      origin: "Used by Blaise Pascal in his 1654 letters to Fermat; he also linked the counts to his arithmetical triangle.",
    },
    {
      term: "fair division of stakes",
      plain: "Sharing the pot so that each player gets what their chance of winning is worth.",
      definition: "A division in which each player's share equals the probability of winning times the total pot.",
    },
  ],
});
