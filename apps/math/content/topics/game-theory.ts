import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "game-theory",
  title: "Game Theory",
  strand: "discrete",
  era: "modern",
  year: 1944,
  yearNote: "von Neumann's minimax theorem, 1928; Theory of Games and Economic Behavior, 1944; Nash equilibrium, 1950.",
  origin: "von Neumann, Morgenstern, Nash",
  prerequisites: ["expected-value","matrices-linear-algebra"],
  difficulty: 4,
  summary: "Strategy and equilibrium.",
  minutes: 35,
  objectives: [
    "Explain what a Nash equilibrium is and why it need not be the best result for the players.",
    "Compute the best replies and the equilibria of a small two-player payoff table.",
    "Use expected value to find the mixed strategy that makes an opponent indifferent.",
  ],
  lesson: md`
> **In simple words.** Game theory studies choices when your result depends on what others choose too. A Nash equilibrium is a pair of choices where nobody gains by changing their own choice alone. Von Neumann proved a key result for two-player contests in 1928, and Nash widened the idea in 1950.

## Games as tables

A **game** here has players, a list of choices for each player (called **strategies**), and a **payoff** for each player at every combination of choices. A payoff is a number that says how good the result is for that player.

For two players with two choices each, we write the payoffs in a table. Each cell holds two numbers: first the row player's payoff, then the column player's.

The famous example is the **prisoner's dilemma**. Two suspects are questioned in separate rooms. Each can stay silent or betray the other. The payoffs below are minus the years in prison.

| | Column silent | Column betrays |
|---|---|---|
| **Row silent** | $(-1,\,-1)$ | $(-3,\,0)$ |
| **Row betrays** | $(0,\,-3)$ | $(-2,\,-2)$ |

If both stay silent, each serves 1 year. If one betrays alone, the betrayer goes free and the other serves 3 years. If both betray, each serves 2 years.

## Best replies

Suppose you are the row player. Ask: what is my best choice if I knew what the column player does?

If the column player stays silent, silence gives you $-1$ and betrayal gives you $0$. Betrayal is better. If the column player betrays, silence gives $-3$ and betrayal gives $-2$. Betrayal is better again.

So betraying is the best reply to everything the other can do. A choice like this is called a **dominant strategy**. The table is symmetric, so the column player reasons the same way.

## Nash equilibrium

Both players betray, and each gets $-2$. Check that nobody wants to change alone. If the row player switches to silence, her payoff moves from $-2$ to $-3$, which is worse. The same holds for the column player.

A pair of choices where each choice is a best reply to the other is called a **Nash equilibrium**. John Nash defined and studied it in 1950. Here the only equilibrium is (betray, betray).

Notice the catch. Both would be better off with (silent, silent), where each gets $-1$. An equilibrium is steady, not necessarily best. This clash between single-minded and shared benefit is the heart of the dilemma. Merrill Flood and Melvin Dresher at the RAND Corporation devised the game around 1950, and Albert Tucker gave it the prison story.

## When no choice is safe: mixing

Consider a game with no pair of steady pure choices, such as matching pennies. Each player shows heads or tails. If the coins match the row player wins 1 from the column player, and otherwise she loses 1. Whatever you pick, the other can respond to beat you.

The cure is to choose at random with fixed chances. This is a **mixed strategy**. In matching pennies, each player should pick heads half the time. Then the expected payoff is 0 whatever the opponent does.

## A worked example: finding the mix

Take a contest where whatever the row player wins, the column player loses. The row player's payoffs are

$$\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix},$$

a **matrix** (a grid of numbers). Row 1 against column 1 gives 3, and so on. No single row is safe: if she always picks row 1, the column player picks column 2 and she loses 1. So mixing is needed.

Let the row player pick row 1 with chance $p$ and row 2 with chance $1-p$. If the column player picks column 1, the expected payoff is $3p - 2(1-p) = 5p - 2$. If the column player picks column 2, it is $-p + (1-p) = 1 - 2p$.

The row player wants the two values equal, so that the opponent cannot exploit her. Set $5p - 2 = 1 - 2p$. Then $7p = 3$ and $p = \tfrac37$. The expected payoff is $5\cdot\tfrac37 - 2 = \tfrac17$.

So with the chances $\tfrac37$ and $\tfrac47$, she can expect to win $\tfrac17$ on average, whatever the other player does. The column player can also hold her to $\tfrac17$ by picking column 1 with chance $\tfrac27$.

> **Try it.** Two drivers meet at a crossing. Each can go or wait. If both go, each gets $-10$ (a crash). If one goes and the other waits, the goer gets 2 and the waiter 0. If both wait, each gets 0. Find the two pairs of choices where neither driver wants to change alone. Then find the chance of "go" that makes the other driver indifferent. The answers are (go, wait) and (wait, go), and a chance of $\tfrac16$.

:::detailed
### Precise statements

A finite two-player game in **normal form** has strategy sets $S_1, S_2$ and payoff functions $u_1, u_2$ on $S_1 \times S_2$. A pair $(s_1^*, s_2^*)$ is a **pure Nash equilibrium** if $u_1(s_1^*, s_2^*) \ge u_1(s_1, s_2^*)$ for all $s_1$ and $u_2(s_1^*, s_2^*) \ge u_2(s_1^*, s_2)$ for all $s_2$.

A **mixed strategy** is a probability vector $x$ over $S_1$ (and $y$ over $S_2$). For a payoff matrix $A$ for the row player, the expected payoff is $x^{T} A y$, which uses the expected-value rule from earlier.

**Minimax theorem (von Neumann, 1928).** For a zero-sum game with matrix $A$,
$$\max_x \min_y\, x^{T}Ay = \min_y \max_x\, x^{T}Ay,$$
where $x, y$ range over mixed strategies. The common value is the **value** of the game. The equality can fail if only pure strategies are allowed. In the example above, the best the row player can guarantee with pure choices is $-1$, and the column player can hold her to $1$ at best, so there is a gap that mixing closes to $\tfrac17$.

**Nash's theorem (1950).** Every finite game has at least one equilibrium in mixed strategies. Nash's 1950 note and his 1951 paper prove this by fixed-point arguments (Kakutani's theorem and Brouwer's theorem; I am not certain which was used in which). Earlier, Cournot (1838) had analysed an equilibrium concept for firms choosing quantities.

**The worked example, in general.** For the payoff matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with no saddle point, the row player's equalising chance is
$$p = \frac{d - c}{a - b - c + d}, \qquad \text{value} = \frac{ad - bc}{a - b - c + d}.$$
With $a=3,b=-1,c=-2,d=1$: $p = \tfrac{3}{7}$ and the value is $\tfrac{3 - 2}{7} = \tfrac17$. This formula needs $a-b-c+d \ne 0$.

**Indifference principle.** In a mixed equilibrium, each player's mix makes the opponent indifferent among the pure strategies the opponent actually uses. For the crossing game, the opponent goes with chance $q$: "go" gives $-10q + 2(1-q) = 2 - 12q$ and "wait" gives 0, so $q = \tfrac16$.

**Scope and caveats.** This lesson does not prove the minimax or Nash theorems. A game can have several equilibria, and some are better for the players than others. Finding Nash equilibria in large games is believed to be hard; this is known to be complete for a class called PPAD (results of the mid-2000s). The words "payoff" and "equilibrium" here assume players who care only about their own number.

**History.** Von Neumann proved the minimax theorem in 1928. His 1944 book with Oskar Morgenstern, Theory of Games and Economic Behavior, built the field and introduced a basis for expected-utility reasoning.
:::

## Quick check

1. In the prisoner's dilemma table above, what is the row player's best reply if the column player betrays? ||| Betray. It gives $-2$, which beats the $-3$ she gets by staying silent.
2. Is the Nash equilibrium of the prisoner's dilemma the best outcome for the two players together? ||| No. Both betraying gives $(-2,-2)$, while both staying silent would give $(-1,-1)$.
3. In matching pennies, what chance of heads should a player use? ||| One half. Then the expected payoff is 0 whatever the opponent does.
`,
  problems: [
    {
      id: "game-theory-best-reply",
      kind: "choice",
      level: 1,
      prompt: md`In the prisoner's dilemma table of the lesson, the column player stays silent. What is the row player's best reply?`,
      options: [
        "Stay silent, for a payoff of $-1$",
        "Betray, for a payoff of $0$",
        "Betray, for a payoff of $-2$",
        "Stay silent, for a payoff of $-3$",
      ],
      correct: 1,
      hints: ["Look at the column labelled Column silent.", "Compare the row player's first numbers in the two cells."],
      solution: md`If the column player is silent, the row player gets $-1$ by staying silent and $0$ by betraying. Betraying is the best reply.`,
    },
    {
      id: "game-theory-count-equilibria",
      kind: "numeric",
      level: 2,
      prompt: md`Two drivers each choose go or wait. Both go: $(-10,-10)$. One goes, one waits: the goer gets 2, the waiter 0. Both wait: $(0,0)$. How many pairs of pure choices are Nash equilibria?`,
      answer: 2,
      hints: ["Check each of the four pairs: can either driver gain by changing alone?", "At (wait, wait), would going alone give 2?"],
      solution: md`At (go, wait) the goer has 2, and switching to wait gives 0; the waiter has 0, and switching to go gives $-10$. So it is an equilibrium, and so is (wait, go). At (go, go) either driver gains by waiting ($-10 \to 0$). At (wait, wait) either gains by going ($0 \to 2$). Total: 2.`,
    },
    {
      id: "game-theory-mix-probability",
      kind: "numeric",
      level: 2,
      prompt: md`The row player's payoffs are $\begin{pmatrix} 3 & -1 \\ -2 & 1 \end{pmatrix}$. She picks row 1 with chance $p$ so that her expected payoff is the same against either column. Find $p$, rounded to 3 decimals.`,
      answer: 0.429,
      tolerance: 0.001,
      hints: ["Against column 1 the expected payoff is $3p - 2(1-p)$.", "Against column 2 it is $-p + (1-p)$. Set them equal."],
      solution: md`$5p - 2 = 1 - 2p$ gives $7p = 3$, so $p = \tfrac37 \approx 0.429$.`,
    },
    {
      id: "game-theory-crossing-mix",
      kind: "numeric",
      level: 3,
      prompt: md`In the crossing game, the other driver goes with chance $q$. Your payoff for waiting is 0. Your payoff for going is $-10$ if they go and $2$ if they wait. Find the $q$ that makes you indifferent, rounded to 3 decimals.`,
      answer: 0.167,
      tolerance: 0.001,
      hints: ["Your expected payoff for going is $-10q + 2(1-q)$.", "Set it equal to 0."],
      solution: md`$-10q + 2 - 2q = 0$ gives $12q = 2$, so $q = \tfrac16 \approx 0.167$.`,
    },
    {
      id: "game-theory-expected-payoff",
      kind: "symbolic",
      level: 2,
      prompt: md`The row player's payoffs in column 1 are $a$ (row 1) and $c$ (row 2). She picks row 1 with chance $p$ and row 2 with chance $1-p$. Write her expected payoff against column 1.`,
      answer: "a*p+c*(1-p)",
      variables: ["a", "c", "p"],
      hints: ["Use the expected value rule: chance times payoff, added.", "The chance of row 2 is $1-p$."],
      solution: md`The expected payoff is $p\cdot a + (1-p)\cdot c$.`,
    },
    {
      id: "game-theory-equilibrium-meaning",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about the Nash equilibrium of the prisoner's dilemma is correct?`,
      options: [
        "It gives the best total result for the two players.",
        "No player can gain by changing alone, yet both would prefer another outcome.",
        "It never exists.",
        "It happens only when the players talk to each other first.",
      ],
      correct: 1,
      hints: ["Compare $(-2,-2)$ with $(-1,-1)$.", "Recall the definition of an equilibrium."],
      solution: md`At (betray, betray) a lone switch hurts the switcher, so it is an equilibrium. But both players get $-2$ there, worse than $-1$ each at (silent, silent). An equilibrium is steady, not necessarily best.`,
    },
    {
      id: "game-theory-minimax",
      kind: "choice",
      level: 3,
      prompt: md`Which statement is the content of von Neumann's minimax theorem of 1928?`,
      options: [
        "Every game has a dominant strategy.",
        "In every two-player game, both players can do equally well.",
        "In a finite two-player zero-sum game, mixed strategies make the best guaranteed payoff of one player equal to the best the other can hold her to.",
        "Players should always betray.",
      ],
      correct: 2,
      hints: ["The theorem is about games where one player's gain is the other's loss.", "It says two guarantee levels meet."],
      solution: md`For finite zero-sum games, $\max_x \min_y x^{T}Ay = \min_y \max_x x^{T}Ay$ with mixed strategies. The other statements are false: many games have no dominant strategy, and players' payoffs can differ.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Expected payoff of a mix", tex: "E = p\\,a + (1-p)\\,c", note: "Row player mixes with chance p against one column with payoffs a and c." },
      { name: "Indifference condition", tex: "p\\,a + (1-p)\\,c = p\\,b + (1-p)\\,d" },
      { name: "Equalising chance (2 by 2 zero-sum)", tex: "p = \\dfrac{d-c}{a-b-c+d}", note: "Needs a - b - c + d not equal to 0 and no saddle point." },
      { name: "Minimax theorem", tex: "\\max_x \\min_y x^{T}Ay = \\min_y \\max_x x^{T}Ay" },
    ],
    keyIdeas: [
      "A game is players, choices and payoffs; each result depends on everyone's choices.",
      "A Nash equilibrium is a set of choices where each is a best reply to the others.",
      "Mixed strategies use chances, and the expected-value rule finds the right mix.",
      "Von Neumann's minimax theorem (1928) settles two-player zero-sum games.",
    ],
    pitfalls: [
      "An equilibrium is not always best for the players, as the prisoner's dilemma shows.",
      "Forgetting that a loss counts as a negative payoff when finding expected values.",
      "Assuming every game has a pure equilibrium; some need mixing.",
    ],
  },
  glossary: [
    { term: "Nash equilibrium", plain: "A set of choices where nobody can do better by changing only their own choice.", definition: "A strategy for each player such that each strategy is a best reply to the others' strategies.", origin: "John Nash, 1950." },
    { term: "dominant strategy", plain: "A choice that is at least as good as any other, whatever the others do.", definition: "A strategy whose payoff is at least as large as that of every alternative against every choice of the opponents." },
    { term: "mixed strategy", plain: "Choosing among options at random with fixed chances.", definition: "A probability distribution over a player's pure strategies." },
    { term: "prisoner's dilemma", plain: "A game where each player's best choice leaves both worse off than if they had cooperated.", definition: "A two-player game with a dominant strategy for each player whose result is worse for both than the cooperative outcome.", origin: "Devised by Flood and Dresher around 1950; the prison story is credited to Albert Tucker." },
    { term: "minimax theorem", plain: "In a two-player zero-sum game, the best result one can guarantee equals the best the other can hold them to.", definition: "For a finite zero-sum game with payoff matrix A, max over mixed x of min over mixed y of x^T A y equals the min-max.", origin: "John von Neumann, 1928." },
  ],
});
