import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "pell-equation",
  title: "Pell's Equation",
  strand: "discrete",
  era: "transmission",
  year: 1150,
  yearNote: "Brahmagupta (628) gave the composition method; Bhaskara II's chakravala method (c. 1150) is the complete solution. The equation is named for Pell by mistake.",
  origin: "Brahmagupta, Bhaskara II (chakravala)",
  prerequisites: ["brahmagupta-quadratic", "diophantus-equations"],
  difficulty: 4,
  summary: "The cyclic method for x² − Ny² = 1.",
  minutes: 30,
  objectives: [
    "Explain what Pell's equation asks and why its smallest answer can be huge.",
    "Compute new solutions from old ones with Brahmagupta's composition rule.",
    "Use the cyclic method (chakravala) to find a solution for a small value of N.",
  ],
  lesson: md`
> **In simple words.** Pell's equation asks for whole numbers $x$ and $y$ with $x^2 - Ny^2 = 1$ for a chosen number $N$. The smallest answer can be enormous. Indian mathematicians found a way to combine answers into new ones, and a cyclic method that finds a first answer step by step.

## The puzzle

Pick a whole number $N$ that is not a perfect square, say $N = 2$. We want whole numbers $x$ and $y$ (not zero) with

$$x^2 - 2y^2 = 1.$$

Try $x = 3$ and $y = 2$. Then $9 - 2\cdot 4 = 9 - 8 = 1$. It works.

Now try $N = 3$. The pair $x = 2$, $y = 1$ gives $4 - 3 = 1$. For $N = 7$ the pair $x = 8$, $y = 3$ gives $64 - 63 = 1$.

Such puzzles, where only whole-number answers count, are called Diophantine problems (after Diophantus, who studied them). They look like they should be easy. They are not.

## The smallest answer can be huge

Take $N = 61$. The smallest solution with $y > 0$ is

$$x = 1\,766\,319\,049, \qquad y = 226\,153\,980.$$

Guessing could never find this. You would have to test hundreds of millions of values of $y$. Yet Indian mathematicians were solving cases like this about nine hundred years ago, by hand.

Even a smaller case is hard to find by guessing. Brahmagupta (628 CE) posed $N = 92$, and its smallest solution is $x = 1151$, $y = 120$. Check: $1151^2 = 1\,324\,801$ and $92\cdot 120^2 = 1\,324\,800$. The difference is $1$.

## Making new answers from old ones

Brahmagupta noticed a way to combine two solutions to get a third. His method is called *bhavana*, which means "composition".

Say $(x, y)$ is a solution for $N$. Then a new solution is

$$(x', y') = (x^2 + Ny^2,\; 2xy).$$

For $N = 2$ and $(3, 2)$, we get $x' = 9 + 2\cdot 4 = 17$ and $y' = 2\cdot 3\cdot 2 = 12$. Check: $17^2 - 2\cdot 12^2 = 289 - 288 = 1$.

You can repeat this forever. One solution gives infinitely many. The hard part is to find the first solution.

> **Try it.** Put $N = 2$, $x = 3$ and $y = 2$ into $x^2 - 2y^2$. You get $9 - 8 = 1$. Now check the pair $(17, 12)$: you get $289 - 288 = 1$ again.

## The cyclic method

Bhaskara II (around 1150) described the *chakravala*, or "cyclic method". It was known earlier in some form, and historians credit Jayadeva (before Bhaskara) too, so the exact credit is shared. The idea is a loop that keeps improving a guess.

Start with a pair $(a, b)$ whose value $a^2 - Nb^2$ is small but not $1$. At each step, pick a helper number $m$ by a simple rule, and use it to build a better pair. After a number of steps, the small value becomes $1$.

The method never needs to try huge numbers. It is like a map that leads you towards the needle in the haystack with every step.

:::detailed
### The algorithm, with a full example

**Brahmagupta's composition.** If $a^2 - Nb^2 = k_1$ and $c^2 - Nd^2 = k_2$, then
$$(ac + Nbd)^2 - N(ad + bc)^2 = k_1 k_2.$$
This is an identity, so it is easy to verify by expanding. With $k_1 = k_2 = 1$ it shows solutions multiply. Putting $(c, d) = (a, b)$ gives $(a^2 + Nb^2, 2ab)$ as used above.

**Chakravala step.** Keep a triple $(a, b, k)$ with $a^2 - Nb^2 = k$. Choose an integer $m$ such that $b m + a$ is divisible by $|k|$ and $|m^2 - N|$ is as small as possible. Then
$$a' = \frac{am + Nb}{|k|},\quad b' = \frac{a + bm}{|k|},\quad k' = \frac{m^2 - N}{k}.$$
The new triple still satisfies $a'^2 - Nb'^2 = k'$. Repeat until $k = 1$. We do not prove here that this always stops. The medieval texts gave no such proof, and the first complete proof that a solution exists for every non-square $N$ is due to Lagrange (1768).

**Example, $N = 13$.** Start with $(a, b, k) = (4, 1, 3)$, since $4^2 - 13 = 3$.

| step | $m$ | $(a, b, k)$ |
|---|---|---|
| start | | $(4, 1, 3)$ |
| 1 | 2 | $(7, 2, -3)$ |
| 2 | 4 | $(18, 5, -1)$ |
| 3 | 4 | $(137, 38, -3)$ |
| 4 | 2 | $(256, 71, 3)$ |
| 5 | 4 | $(649, 180, 1)$ |

At the end, $649^2 - 13\cdot 180^2 = 421\,201 - 421\,200 = 1$. So $(649, 180)$ solves the equation for $N = 13$.

**Example, $N = 7$.** Start with $(3, 1, 2)$, since $9 - 7 = 2$. With $m = 3$ we get $a' = \frac{9 + 7}{2} = 8$, $b' = \frac{3 + 3}{2} = 3$ and $k' = \frac{9 - 7}{2} = 1$. So $(8, 3)$ solves $x^2 - 7y^2 = 1$.

**Structure of all solutions.** If $N$ is not a perfect square, every positive solution comes from the smallest one $(x_1, y_1)$ through $x_n + y_n\sqrt N = (x_1 + y_1\sqrt N)^n$. This is a standard fact, not proved here.

**The name.** In the 1600s John Pell worked in England. Euler seems to have mixed up Pell with William Brouncker, who gave a method for the equation in reply to a challenge by Fermat (1657). The name stuck. Pell had little to do with the equation, and Indian mathematicians had studied it much earlier.
:::

## Quick check

1. Is $(3, 2)$ a solution of $x^2 - 2y^2 = 1$? ||| Yes: $9 - 8 = 1$.
2. For $N = 2$, what pair does $(x^2 + Ny^2, 2xy)$ give from $(3, 2)$? ||| $(17, 12)$.
3. Why is the equation named after Pell? ||| By a mistake. Pell had little to do with it, and Indian mathematicians solved it much earlier.
`,
  problems: [
    {
      id: "pell-equation-find-x",
      kind: "numeric",
      level: 1,
      prompt: md`For $N = 10$ and $y = 6$, find the positive whole number $x$ with $x^2 - 10y^2 = 1$.`,
      answer: 19,
      hints: ["Compute $10\\cdot 6^2 = 360$.", "Then $x^2 = 361$."],
      solution: md`$x^2 = 1 + 10\cdot 36 = 361$, so $x = 19$. Check: $19^2 - 360 = 361 - 360 = 1$.`,
    },
    {
      id: "pell-equation-which-pair",
      kind: "choice",
      level: 1,
      prompt: md`Which pair $(x, y)$ solves $x^2 - 7y^2 = 1$?`,
      options: ["(3, 1)", "(5, 2)", "(6, 2)", "(8, 3)"],
      correct: 3,
      hints: ["Compute $x^2 - 7y^2$ for each pair."],
      solution: md`$(3,1)$ gives $2$, $(5,2)$ gives $-3$, $(6,2)$ gives $8$, and $(8,3)$ gives $64 - 63 = 1$.`,
    },
    {
      id: "pell-equation-compose-x",
      kind: "numeric",
      level: 2,
      prompt: md`Start with the solution $(x, y) = (3, 2)$ of $x^2 - 2y^2 = 1$. Brahmagupta's rule gives a new solution $(x^2 + 2y^2,\, 2xy)$. What is the new $x$?`,
      answer: 17,
      hints: ["Compute $3^2 + 2\\cdot 2^2$."],
      solution: md`$x' = 9 + 2\cdot 4 = 17$, and $y' = 2\cdot 3\cdot 2 = 12$. Check: $289 - 288 = 1$.`,
    },
    {
      id: "pell-equation-name",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about the history of Pell's equation is best supported?`,
      options: ["John Pell found the first general method in the 1600s", "Indian mathematicians had methods for it centuries before Pell", "Fermat solved it in ancient Greece", "It was first studied after computers were invented"],
      correct: 1,
      hints: ["Recall Brahmagupta and Bhaskara II."],
      solution: md`Brahmagupta (628) and Bhaskara II (around 1150) gave methods long before the 1600s. The name "Pell" is a historical mix-up.`,
    },
    {
      id: "pell-equation-compose-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`If $x^2 - ny^2 = 1$, Brahmagupta's rule gives a new solution with $y' = 2xy$. Write the new $x'$ in terms of $x$, $y$ and $n$.`,
      answer: "x^2+n*y^2",
      variables: ["x", "y", "n"],
      hints: ["Compose the pair $(x, y)$ with itself.", "The formula is $(ac + nbd)$ with $(a,b) = (c,d) = (x,y)$."],
      solution: md`With $(a, b) = (c, d) = (x, y)$ the rule gives $x' = x\cdot x + n\cdot y\cdot y = x^2 + ny^2$.`,
    },
    {
      id: "pell-equation-third-solution",
      kind: "numeric",
      level: 3,
      prompt: md`For $N = 2$, compose $(3, 2)$ with $(17, 12)$ using $(ac + 2bd,\; ad + bc)$. What is the new $y$-value?`,
      answer: 70,
      hints: ["Here $(a, b) = (3, 2)$ and $(c, d) = (17, 12)$.", "The new $y$ is $ad + bc$."],
      solution: md`$y' = 3\cdot 12 + 2\cdot 17 = 36 + 34 = 70$, and $x' = 3\cdot 17 + 2\cdot 2\cdot 12 = 99$. Check: $99^2 - 2\cdot 70^2 = 9801 - 9800 = 1$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Pell equation", tex: "x^2 - Ny^2 = 1" },
      { name: "Doubling rule", tex: "(x, y) \\mapsto (x^2 + Ny^2,\\; 2xy)" },
      { name: "Composition", tex: "(ac + Nbd)^2 - N(ad + bc)^2 = (a^2 - Nb^2)(c^2 - Nd^2)" },
      { name: "Chakravala step", tex: "a' = \\frac{am + Nb}{|k|},\\; b' = \\frac{a + bm}{|k|},\\; k' = \\frac{m^2 - N}{k}" },
    ],
    keyIdeas: [
      "Pell's equation asks for whole-number solutions, and the smallest can be very large.",
      "Brahmagupta's composition turns one solution into infinitely many.",
      "The cyclic method (chakravala) finds a first solution without trying huge numbers.",
    ],
    pitfalls: [
      "If $N$ is a perfect square there are no solutions with $y \\ne 0$.",
      "The name 'Pell' is a historical mistake; the equation was studied in India long before.",
    ],
  },
  glossary: [
    { term: "Pell equation", plain: "The puzzle of finding whole numbers x and y with x squared minus N times y squared equal to 1.", definition: "The Diophantine equation $x^2 - Ny^2 = 1$ for a non-square positive integer $N$.", origin: "Named for John Pell, probably by a mistake of Euler; studied in India from Brahmagupta (628 CE)." },
    { term: "chakravala", plain: "The Indian cyclic method that finds a solution of Pell's equation step by step.", definition: "An iterative method that repeatedly updates a triple $(a, b, k)$ with $a^2 - Nb^2 = k$ until $k = 1$.", etymology: "Sanskrit cakravala, from cakra, 'wheel' or 'circle'.", origin: "Credited to Jayadeva and Bhaskara II, c. 1150 CE." },
    { term: "bhavana", plain: "Brahmagupta's rule for combining two solutions into a new one.", definition: "The composition identity $(ac + Nbd)^2 - N(ad + bc)^2 = (a^2 - Nb^2)(c^2 - Nd^2)$.", etymology: "Sanskrit bhavana, roughly 'making' or 'bringing into being'.", origin: "Brahmagupta, 628 CE." },
  ],
});
