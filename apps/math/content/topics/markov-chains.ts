import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "markov-chains",
  title: "Markov Chains",
  strand: "probability",
  era: "rigor",
  year: 1906,
  yearNote: "Markov, 1906.",
  origin: "Andrey Markov",
  prerequisites: ["matrices-linear-algebra", "expected-value"],
  difficulty: 4,
  summary: "Memoryless random processes.",
  minutes: 30,
  objectives: [
    "Explain the Markov property and read a table of transition chances.",
    "Compute multi-step chances by multiplying the table with itself.",
    "Use the long-run balance equations to find steady proportions, and state when they exist.",
  ],
  lesson: md`
> **In simple words.** A Markov chain moves between states, and the next state depends only on the present one. You write the chances of each move in a table. Multiplying that table with itself gives the chances after many steps. Over time such a chain often settles into steady long-run proportions.

## A board game with no memory

In a board game with dice, where you land next depends on your square now and the roll. It does not depend on how you reached that square. A process with this "no memory of the path" rule is called a **Markov chain**.

Here is a small example, a very simple weather model. Each day is either Sunny (S) or Rainy (R).

- After a sunny day, the next day is sunny with chance 0.8 and rainy with chance 0.2.
- After a rainy day, the next day is sunny with chance 0.4 and rainy with chance 0.6.

The weather two days ago does not matter once you know today. That is the **Markov property**.

## The table of chances

Put these chances in a grid, with one row for each current state:

$$P=\begin{pmatrix}0.8&0.2\\0.4&0.6\end{pmatrix}.$$

This grid is a matrix (a rectangular table of numbers). Row 1 says what happens after S, and row 2 says what happens after R. Each row adds up to 1, because something must happen tomorrow. A matrix like this, with non-negative entries and rows adding to 1, is called a **transition matrix**.

## Two days ahead

Suppose today is sunny. What is the chance that the day after tomorrow is sunny? Tomorrow is either sunny or rainy, so add the two routes:

- S then S then S: $0.8\times0.8=0.64$.
- S then R then S: $0.2\times0.4=0.08$.

The total is $0.64+0.08=0.72$. For rain two days later, the routes S,S,R and S,R,R give $0.8\times0.2+0.2\times0.6=0.16+0.12=0.28$. The two answers add to 1, as they should.

These sums are exactly what matrix multiplication does. Multiply $P$ by itself:

$$P^2=\begin{pmatrix}0.72&0.28\\0.56&0.44\end{pmatrix}.$$

Row 1 of $P^2$ is the chance of each state two days after a sunny day. In general, $P^n$ gives the chances $n$ days ahead.

## Where it settles

Look at $P^n$ for large $n$. Both rows of $P^n$ get closer and closer to the same pair of numbers. The weather forgets today, and the long-run share of sunny days stops depending on where you began.

To find that share, call it $\pi_S$, ask for a split that does not change after one more day. Sunny days next come from sunny days (80 percent) and rainy days (40 percent):

$$\pi_S=0.8\,\pi_S+0.4\,\pi_R,\qquad \pi_S+\pi_R=1.$$

The first equation gives $0.2\,\pi_S=0.4\,\pi_R$, so $\pi_S=2\pi_R$. With the sum 1, we get $\pi_S=\tfrac23$ and $\pi_R=\tfrac13$. In the long run about two days in three are sunny. A chain with no memory still has a pattern.

## How long does a sunny spell last?

After each sunny day, the spell ends with chance 0.2. The expected length of a spell (its average) is the expected number of tries until a 0.2 chance first succeeds, which is $\tfrac1{0.2}=5$ days.

> **Try it.** After a sunny day, the next day is sunny 80 percent of the time. After a rainy day, it is sunny 40 percent. Starting from rain today, find the chance that tomorrow and the next day are both sunny. Multiply $0.4\times0.8$.

:::detailed
### Precise statements and history

**Definition.** A sequence of random variables $X_0,X_1,\ldots$ taking values in a finite set of states is a (time-homogeneous) Markov chain if $\Pr(X_{n+1}=j\mid X_n=i,X_{n-1},\ldots,X_0)=P_{ij}$ depends only on $i$ and $j$. The matrix $P$ is row-stochastic: $P_{ij}\ge0$ and $\sum_jP_{ij}=1$. The Chapman–Kolmogorov relation says $P^{(m+n)}=P^{(m)}P^{(n)}$, and so $n$-step chances are entries of $P^n$.

**Stationary distribution.** A row vector $\pi$ with $\pi P=\pi$ and $\sum\pi_i=1$ is a stationary distribution. For the weather chain, $\pi=(\tfrac23,\tfrac13)$: indeed $\tfrac23\cdot0.8+\tfrac13\cdot0.4=\tfrac{1.6+0.4}{3}=\tfrac23$.

**When does it settle?** For a finite chain that is irreducible (every state can reach every other) and aperiodic (no fixed cycle length), $P^n$ converges to a matrix with every row equal to the unique stationary $\pi$. This is a form of the Perron–Frobenius theorem plus the ergodic theorem for chains, stated here without proof. The hypotheses matter. The chain $A\to B\to A\to B\ldots$ with $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ has $\pi=(\tfrac12,\tfrac12)$, but $P^n$ alternates between $P$ and the identity and never converges. A chain with two states that never connect has more than one stationary distribution.

**Mean spell length.** The time to leave a state with exit chance $q$ is geometric with mean $1/q$, which is the expected-value calculation used above.

**History caveat.** Markov introduced these chains in a paper of 1906. The motivation traditionally given is a dispute with Pavel Nekrasov, who had argued that independence was needed for the law of large numbers. Markov showed that averages can still settle down for dependent trials. In 1913 Markov applied the idea to the first 20,000 letters of Pushkin's Eugene Onegin, counting vowels and consonants. Details of the dispute are told in different ways, so treat the story as the usual account rather than a certainty.
:::

## Quick check

1. Each row of a transition matrix adds to what? ||| 1, because the chain must move to some state (possibly the same one).
2. With the weather chain, today is rainy. What is the chance tomorrow is sunny? ||| $0.4$, read straight from row 2 of $P$.
3. Does the chain forget its past completely? ||| It forgets everything except the present state, and over many steps even the starting state fades from the long-run proportions.
`,
  problems: [
    {
      id: "markov-chains-two-step",
      kind: "numeric",
      level: 1,
      prompt: md`Use the weather chain ($S\to S$ with chance 0.8, $R\to S$ with chance 0.4). Today is sunny. What is the chance that the day after tomorrow is rainy?`,
      answer: 0.28,
      tolerance: 0.001,
      hints: ["There are two routes: S,S,R and S,R,R.", "$0.8\\times0.2+0.2\\times0.6$."],
      solution: md`$0.8\cdot0.2+0.2\cdot0.6=0.16+0.12=0.28$. It also equals $1-0.72$.`,
    },
    {
      id: "markov-chains-stationary",
      kind: "numeric",
      level: 2,
      prompt: md`For the weather chain, find the long-run fraction of sunny days. Give a decimal rounded to 2 places.`,
      answer: 0.67,
      tolerance: 0.01,
      hints: ["Solve $\\pi_S=0.8\\pi_S+0.4\\pi_R$ with $\\pi_S+\\pi_R=1$."],
      solution: md`$0.2\pi_S=0.4\pi_R$ gives $\pi_S=2\pi_R$. With $\pi_S+\pi_R=1$ we get $\pi_S=\tfrac23\approx0.67$.`,
    },
    {
      id: "markov-chains-spell",
      kind: "numeric",
      level: 2,
      prompt: md`After each sunny day the spell of sun ends with chance 0.2. What is the expected length of a sunny spell, in days (counting the first sunny day)?`,
      answer: 5,
      hints: ["The length is the number of tries until a 0.2 event first happens."],
      solution: md`The expected number of tries until a success of chance $p=0.2$ is $1/p=5$ days.`,
    },
    {
      id: "markov-chains-property",
      kind: "choice",
      level: 1,
      prompt: md`What does the Markov property say?`,
      options: [
        "All days have the same chance of sun",
        "The next state depends on the whole history equally",
        "The next state depends only on the present state",
        "The chain never changes state",
      ],
      correct: 2,
      hints: ["Think of the board game with dice."],
      solution: md`Given the present state, the earlier history gives no extra information about the next step.`,
    },
    {
      id: "markov-chains-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`A chain has states S and R. From S it stays in S with chance $p$. From R it moves to S with chance $q$. Starting at S, write the chance of being in S two steps later in terms of $p$ and $q$.`,
      answer: "p^2+(1-p)*q",
      variables: ["p", "q"],
      hints: ["Route 1: S,S,S. Route 2: S,R,S.", "From S, the chance of moving to R is $1-p$."],
      solution: md`Route S,S,S has chance $p\cdot p$. Route S,R,S has chance $(1-p)\cdot q$. The total is $p^2+(1-p)q$.`,
    },
    {
      id: "markov-chains-periodic",
      kind: "choice",
      level: 3,
      prompt: md`A chain alternates $A\to B\to A\to B\cdots$ with certainty. Which statement is true?`,
      options: [
        "$P^n$ converges to a matrix with equal rows",
        "It has no stationary distribution",
        "Its stationary distribution is $(\\tfrac12,\\tfrac12)$, but $P^n$ does not converge",
        "It is not a Markov chain because it is not random",
      ],
      correct: 2,
      hints: ["Check whether $(\\tfrac12,\\tfrac12)P=(\\tfrac12,\\tfrac12)$.", "What does $P^2$ look like?"],
      solution: md`With $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ we get $(\tfrac12,\tfrac12)P=(\tfrac12,\tfrac12)$. But $P^2$ is the identity, so $P^n$ alternates and never converges. A deterministic chain is still a Markov chain.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Markov property", tex: "\\Pr(X_{n+1}=j\\mid X_n=i,\\ X_{n-1},\\ldots,X_0)=P_{ij}" },
      { name: "n-step chances", tex: "\\Pr(X_n=j\\mid X_0=i)=(P^n)_{ij}" },
      { name: "Stationary distribution", tex: "\\pi P=\\pi,\\qquad \\sum_i\\pi_i=1" },
      { name: "Mean time to leave a state", tex: "\\mathbb E[\\text{spell}]=\\frac1q" },
    ],
    keyIdeas: [
      "The next state depends only on the present state.",
      "Rows of the transition matrix add to 1; $P^n$ gives $n$-step chances.",
      "Under conditions (irreducible, aperiodic), long-run proportions are steady and do not depend on the start.",
    ],
    pitfalls: [
      "No memory does not mean no pattern: the long-run proportions can be very regular.",
      "A stationary distribution can exist without $P^n$ converging, if the chain is periodic.",
    ],
  },
  glossary: [
    { term: "Markov chain", plain: "A random process that hops between states, where the next hop depends only on where you are now.", definition: "A sequence of random states satisfying the Markov property.", origin: "Studied by Andrey Markov from 1906." },
    { term: "transition matrix", plain: "A table giving the chance of moving from each state to each other state in one step.", definition: "A square matrix with non-negative entries whose rows each sum to 1.", etymology: "Latin transitio, 'a going across'." },
    { term: "stationary distribution", plain: "A split of chances over the states that stays the same after one more step.", definition: "A probability vector $\\pi$ with $\\pi P=\\pi$.", etymology: "Latin stare, 'to stand'." },
    { term: "Markov property", plain: "Knowing the present state, the past gives no extra help in guessing the next state.", definition: "Conditional on the current state, the future is independent of the past." },
  ],
});
