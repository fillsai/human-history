import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "generating-functions",
  title: "Generating Functions",
  strand: "discrete",
  era: "calculus",
  year: 1730,
  yearNote: "de Moivre, c. 1730; Euler and Laplace developed the method.",
  origin: "Abraham de Moivre",
  prerequisites: ["binomial-series", "fibonacci-sequence"],
  difficulty: 4,
  summary: "Encoding sequences as power series.",
  minutes: 30,
  objectives: [
    "Explain how a list of numbers becomes the coefficients of a power series.",
    "Compute counts by multiplying generating functions and reading off a coefficient.",
    "Use the identity $1/(1-x) = 1 + x + x^2 + \\cdots$ to find a generating function for a simple list.",
  ],
  lesson: md`
> **In simple words.** A generating function packs a whole list of numbers into one expression. The number in position $n$ becomes the amount in front of $x^n$. Then ordinary algebra on the expression answers questions about the list, such as how many ways something can happen.

## A coat rack for numbers

Take a list $a_0, a_1, a_2, \ldots$ You can store it as a single expression:

$$A(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + \cdots$$

Think of a coat rack with numbered hooks. Hook $n$ holds the number $a_n$, and the power $x^n$ is only the label on the hook. You can move the whole rack at once.

Here $x$ is **not** a number you must plug in. It is a placeholder that keeps the list in order. Most of the time we never give it a value.

## First example: counting choices

Each of three coins is either skipped or counted. One coin gives the little expression $1 + x$: the 1 means "skipped" (zero counted) and the $x$ means "counted" (one counted).

For three coins we multiply:

$$(1 + x)(1 + x)(1 + x) = 1 + 3x + 3x^2 + x^3.$$

The number in front of $x^2$ is 3. That tells us there are exactly 3 ways to choose 2 coins out of 3. Multiplying expressions has done the counting for us. The numbers 1, 3, 3, 1 are a row of Pascal's triangle.

> **Try it.** Multiply $(1+x)(1+x)(1+x)(1+x)$ in your head or on paper. What is the number in front of $x^2$? It counts the ways to choose 2 items from 4. The answer is 6.

## Second example: two dice

One die shows 1 to 6. Its expression is $x + x^2 + x^3 + x^4 + x^5 + x^6$, one hook for each face.

For two dice we multiply this expression by itself. The number in front of $x^7$ counts the pairs that add to 7. These pairs are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), so the answer is 6.

For a total of 9 we get 4 pairs: (3,6), (4,5), (5,4), (6,3). The multiplication matches every pair at once. That is the power of the idea.

## An endless list in one fraction

What about the list 1, 1, 1, 1, ... that never stops? Its rack is

$$1 + x + x^2 + x^3 + \cdots = \frac{1}{1 - x}.$$

Why? Call the sum $S$. Then $xS = x + x^2 + x^3 + \cdots$, so $S - xS = 1$. That gives $S = 1/(1-x)$.

We use this as a rule of algebra on the list. We do not need to worry about whether the sum adds up to a number. For a fraction like $\tfrac{1}{1-2x}$ the same trick gives $1 + 2x + 4x^2 + 8x^3 + \cdots$, the powers of 2.

## The Fibonacci numbers in one fraction

The Fibonacci numbers are $0, 1, 1, 2, 3, 5, 8, 13, \ldots$ Each one is the sum of the two before it. That rule is called a **recurrence relation**. De Moivre's method turns it into algebra.

Let $F(x) = x + x^2 + 2x^3 + 3x^4 + 5x^5 + \cdots$. Shift the list one step and two steps:

$$F(x) - xF(x) - x^2F(x) = x.$$

Almost every term cancels because each Fibonacci number is the sum of the two before it. Only the first $x$ remains. So $F(x)(1 - x - x^2) = x$, and

$$F(x) = \frac{x}{1 - x - x^2}.$$

One short fraction holds every Fibonacci number. Expanding it, step by step, gives back 1, 1, 2, 3, 5, 8, ...

## A little history

The French-born mathematician Abraham de Moivre, working in England, used this method, from about 1730, to solve recurrence relations like the Fibonacci rule. Leonhard Euler used similar series in the 1740s to count the ways of splitting a number into parts. Pierre-Simon Laplace gave the method its name, *fonctions génératrices*, in his work on probability, beginning in the 1770s. Historians sometimes date the idea slightly differently, so we treat 1730 as a marker.

:::detailed
### A closer look

**Definition.** The ordinary generating function of a sequence $(a_n)_{n\ge 0}$ is the formal power series $A(x) = \sum_{n\ge0} a_n x^n$. "Formal" means we treat it as an algebraic object: addition and multiplication are defined coefficient by coefficient, with no question of convergence. Two series are equal exactly when all their coefficients are equal.

**Product rule.** If $A(x)B(x) = C(x)$, then $c_n = \sum_{k=0}^{n} a_k b_{n-k}$. This is why multiplying counts combinations: each pair of choices whose sizes add to $n$ contributes one term.

**Geometric series.** $(1-x)(1 + x + x^2 + \cdots) = 1$ as formal series, so $1/(1-x)$ is the inverse of $1 - x$. Replacing $x$ by $kx$ gives $1/(1-kx) = \sum k^n x^n$. Differentiating the geometric series gives $\dfrac{1}{(1-x)^2} = \sum_{n\ge0}(n+1)x^n$.

**The binomial theorem as a generating function.** $(1+x)^m = \sum_{k} \binom{m}{k}x^k$, so the coefficient of $x^k$ in $(1+x)^m$ is the number of $k$-element subsets of an $m$-element set. The binomial series extends this to $(1+x)^\alpha$ for other exponents.

**Fibonacci closed form.** Factor $1 - x - x^2 = (1-\varphi x)(1-\psi x)$ with $\varphi = \tfrac{1+\sqrt5}{2}$ and $\psi = \tfrac{1-\sqrt5}{2}$. Partial fractions give $\dfrac{x}{1-x-x^2} = \dfrac{1}{\sqrt5}\left(\dfrac{1}{1-\varphi x} - \dfrac{1}{1-\psi x}\right)$, so $F_n = \dfrac{\varphi^n - \psi^n}{\sqrt5}$, the formula usually named after Binet. The same formula appeared earlier in de Moivre's and Euler's work.

**Scope.** We have not proved when a generating function converges as a function. For counting problems the formal viewpoint is enough. Convergence matters when you plug in a number for $x$, for example in probability.

**Attribution.** De Moivre's treatment of recurrent series appears in his *Miscellanea Analytica* (1730). The name "generating function" is credited to Laplace; exact first-use dates vary between accounts.
:::

## Quick check

1. In $(1+x)^3 = 1 + 3x + 3x^2 + x^3$, how many ways are there to choose 1 coin from 3? ||| The coefficient of $x$ is $3$.
2. What list has generating function $\dfrac{1}{1-x}$? ||| The list $1, 1, 1, 1, \ldots$ (every term is 1).
3. What is the coefficient of $x^3$ in $\dfrac{1}{1-2x}$? ||| The series is $1 + 2x + 4x^2 + 8x^3 + \cdots$, so the coefficient is $8$.
`,
  problems: [
    {
      id: "generating-functions-choose-two",
      kind: "numeric",
      level: 1,
      prompt: md`What is the coefficient of $x^2$ in $(1+x)^5$? This is the number of ways to choose 2 items from 5.`,
      answer: 10,
      hints: ["Use the binomial coefficient $\\binom{5}{2}$.", "$\\binom{5}{2} = \\dfrac{5\\cdot 4}{2}$."],
      solution: md`The coefficient of $x^k$ in $(1+x)^5$ is $\binom{5}{k}$. So for $k = 2$ it is $\dfrac{5\cdot4}{2\cdot1} = 10$.`,
    },
    {
      id: "generating-functions-geometric-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which generating function belongs to the list $1, 1, 1, 1, \ldots$?`,
      options: [md`$\dfrac{1}{1-x}$`, md`$\dfrac{x}{1-x}$`, md`$\dfrac{1}{1+x}$`, md`$1 - x$`],
      correct: 0,
      hints: ["Expand each candidate for the first few terms.", "A list that starts with 1 needs a constant term 1."],
      solution: md`$\dfrac{1}{1-x} = 1 + x + x^2 + \cdots$, whose coefficients are all 1. The fraction $\dfrac{x}{1-x} = x + x^2 + \cdots$ starts at $x$, so its first entry is 0. And $\dfrac{1}{1+x} = 1 - x + x^2 - \cdots$ alternates.`,
    },
    {
      id: "generating-functions-two-dice-nine",
      kind: "numeric",
      level: 2,
      prompt: md`Two fair dice are rolled. In how many of the 36 ordered outcomes is the sum 9?`,
      answer: 4,
      hints: ["The count is the coefficient of $x^9$ in $(x + x^2 + \\cdots + x^6)^2$.", "List the pairs (a, b) with a + b = 9 and both between 1 and 6."],
      solution: md`The pairs are $(3,6), (4,5), (5,4), (6,3)$. A first die showing 1 or 2 would need a second die of 8 or 7, which is impossible. So the coefficient is $4$.`,
    },
    {
      id: "generating-functions-powers-of-three",
      kind: "symbolic",
      level: 2,
      prompt: md`Find a simple fraction in $x$ that generates the list $1, 3, 9, 27, 81, \ldots$ (powers of 3).`,
      answer: "1/(1-3*x)",
      variables: ["x"],
      hints: ["Start from $\\dfrac{1}{1-x} = 1 + x + x^2 + \\cdots$.", "Replace $x$ by $3x$."],
      solution: md`Replacing $x$ by $3x$ in $\dfrac{1}{1-x}$ gives $1 + 3x + 9x^2 + 27x^3 + \cdots = \dfrac{1}{1-3x}$.`,
    },
    {
      id: "generating-functions-fibonacci-ten",
      kind: "numeric",
      level: 2,
      prompt: md`The Fibonacci numbers have $F_1 = 1$, $F_2 = 1$ and $F_n = F_{n-1} + F_{n-2}$. They are the coefficients of $\dfrac{x}{1-x-x^2}$. Find $F_{10}$.`,
      answer: 55,
      hints: ["Write out the list term by term.", "1, 1, 2, 3, 5, 8, ..."],
      solution: md`The list is $1, 1, 2, 3, 5, 8, 13, 21, 34, 55$. So $F_{10} = 55$.`,
    },
    {
      id: "generating-functions-linear-weights",
      kind: "numeric",
      level: 3,
      prompt: md`Expand $\dfrac{1}{(1-x)^2} = \dfrac{1}{1-x}\cdot\dfrac{1}{1-x}$ as a power series. What is the coefficient of $x^4$?`,
      answer: 5,
      hints: ["Multiply $(1 + x + x^2 + \\cdots)$ by itself.", "The coefficient of $x^n$ counts pairs $(i,j)$ with $i + j = n$ and $i, j \\ge 0$."],
      solution: md`The pairs $(i, j)$ with $i + j = 4$ and $i, j \ge 0$ are $(0,4),(1,3),(2,2),(3,1),(4,0)$. That is 5 pairs, so the coefficient is $5 = 4 + 1$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Generating function", tex: "A(x) = \\sum_{n\\ge0} a_n x^n" },
      { name: "Geometric series", tex: "\\frac{1}{1-x} = 1 + x + x^2 + x^3 + \\cdots" },
      { name: "Binomial coefficients", tex: "(1+x)^m = \\sum_{k=0}^{m}\\binom{m}{k}x^k" },
      { name: "Fibonacci numbers", tex: "\\sum_{n\\ge1}F_n x^n = \\frac{x}{1-x-x^2}" },
    ],
    keyIdeas: [
      "A list of numbers becomes the coefficients of a power series; x only labels positions.",
      "Multiplying generating functions combines choices: coefficients add up over splits of the exponent.",
      "A recurrence turns into an algebra equation for the generating function.",
    ],
    pitfalls: [
      "$x$ is a placeholder; you usually never substitute a number.",
      "$\\frac{x}{1-x}$ and $\\frac{1}{1-x}$ differ by a shift of the list.",
      "Watch the indexing: with $F_1 = 1$, the coefficient of $x^1$ is $F_1$, and the coefficient of $x^0$ is 0.",
    ],
  },
  glossary: [
    { term: "generating function", plain: "One expression whose powers of x carry the numbers of a list as their amounts.", definition: "For a sequence $a_n$, the power series $\\sum a_n x^n$, treated as an algebraic object.", etymology: "French fonction génératrice, 'function that generates' the sequence.", origin: "Laplace named it from the 1770s; de Moivre used the method from about 1730." },
    { term: "recurrence relation", plain: "A rule that builds each number in a list from the ones before it.", definition: "An equation giving $a_n$ in terms of earlier terms, such as $F_n = F_{n-1} + F_{n-2}$.", etymology: "Latin recurrere, 'to run back'." },
    { term: "formal power series", plain: "A never-ending sum of powers of x that we handle with algebra alone.", definition: "An infinite sequence of coefficients written as $\\sum a_n x^n$, with sum and product defined termwise, ignoring convergence." },
  ],
});
