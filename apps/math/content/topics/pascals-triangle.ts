import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "pascals-triangle",
  title: "Pascal's Triangle and Binomial Coefficients",
  strand: "discrete",
  era: "transmission",
  year: 1050,
  yearNote: "Pingala (c. 200 BCE, combinatorics), al-Karaji (c. 1000), Jia Xian (c. 1050), Yang Hui (1261), Pascal (1654). 1050 marks the first clear tabulation.",
  origin: "Pingala, Jia Xian, Omar Khayyam; later Yang Hui and Pascal",
  prerequisites: ["al-karaji-induction"],
  difficulty: 2,
  summary: "The triangle of binomial coefficients and its patterns.",
  minutes: 25,
  objectives: [
    "Explain how each number in Pascal's triangle is built from the two above it.",
    "Compute the number of ways to choose k items from n using a row of the triangle.",
    "Use a row of the triangle to expand a power of a sum such as (a + b)^4.",
  ],
  lesson: md`
> **In simple words.** Start with a 1 at the top. Each number below is the sum of the two numbers above it. The rows count the ways to pick things from a group, and they also give the numbers you need to expand $(a+b)$ multiplied by itself many times.

## Building the triangle

Write a single $1$ at the top. Then build each new row like this: put a $1$ at each end, and fill the middle with sums of the two numbers just above.

$$\begin{array}{ccccccccccc} & & & & & 1 & & & & & \\ & & & & 1 & & 1 & & & & \\ & & & 1 & & 2 & & 1 & & & \\ & & 1 & & 3 & & 3 & & 1 & & \\ & 1 & & 4 & & 6 & & 4 & & 1 & \\ 1 & & 5 & & 10 & & 10 & & 5 & & 1 \end{array}$$

Call the top row "row 0". Then row 4 is $1, 4, 6, 4, 1$. The $6$ is $3 + 3$, and the first $4$ is $1 + 3$.

Look at the symmetry. Each row reads the same forwards and backwards. Look at the sums too. Row 0 adds to $1$, row 1 to $2$, row 2 to $4$, row 3 to $8$, row 4 to $16$, and row 5 to $32$. Row $n$ always adds to $2^n$.

## Counting ways to choose

Suppose you have 5 friends and can invite 2 of them. How many different pairs are there? Row 5 is $1, 5, 10, 10, 5, 1$. The entries count the ways to choose $0, 1, 2, 3, 4, 5$ friends. So there are $10$ pairs.

We write this as $\binom{5}{2} = 10$ and say "5 choose 2". In general $\binom{n}{k}$ is entry number $k$ in row $n$, counting from $0$. These numbers are called **binomial coefficients**.

Why does the adding rule work? Pick one special friend. A group of 2 from 5 either includes this friend or does not. If it does, you pick 1 more from the other 4, which is $\binom{4}{1} = 4$ ways. If it does not, you pick 2 from the other 4, which is $\binom{4}{2} = 6$ ways. So $\binom{5}{2} = 4 + 6 = 10$.

Think of a pinball board. At each peg the ball goes left or right. The number at a spot counts the different paths that lead there.

## Expanding powers of a sum

The triangle also gives the numbers in front of each term when you multiply $(a+b)$ by itself. These numbers are called **coefficients** (the numbers multiplying each term).

$$(a+b)^2 = a^2 + 2ab + b^2$$

$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$

$$(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$

The numbers $1, 4, 6, 4, 1$ are row 4. For $(x+2)^3$, use row 3 ($1, 3, 3, 1$) and the powers of $2$ ($1, 2, 4, 8$):

$$(x+2)^3 = x^3 + 3\cdot 2\,x^2 + 3\cdot 4\,x + 8 = x^3 + 6x^2 + 12x + 8.$$

> **Try it.** Write row 6 of the triangle by adding pairs from row 5. Then find the middle number. (It is $20$.)

## Who found it?

The triangle carries Pascal's name, but he did not discover it. He wrote a book about it in 1654, and it was printed after his death.

Much earlier, the Indian scholar **Pingala** (about 200 BCE, with the date uncertain) studied how many patterns short and long syllables can make. Later commentators drew the table as a staircase called the *Meru Prastara*. Chinese mathematicians such as **Jia Xian** (about 1050) used it to find roots, and **Yang Hui** printed it in 1261. Al-Karaji (about 1000) and Omar Khayyam also knew it in the Islamic world, though what survives of their work is partly known through later writers.

Because the triangle turned up in so many lands, it is better to call it by several names, or just "the arithmetic triangle".

:::detailed
### Precise statements and a proof

**Definition.** For whole numbers $0 \le k \le n$, the binomial coefficient is
$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!},$$
where $n! = n(n-1)\cdots 2\cdot 1$ and $0! = 1$. It counts the $k$-element subsets of an $n$-element set.

**Pascal's rule.** For $1 \le k \le n-1$,
$$\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}.$$
*Proof.* Fix one element $x$ of the set. Subsets of size $k$ that contain $x$ correspond to subsets of size $k-1$ of the other $n-1$ elements. Subsets that do not contain $x$ are subsets of size $k$ of the other $n-1$ elements. Adding the two cases gives the rule. $\square$

**Binomial theorem.** $(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$. Proof by induction on $n$ uses Pascal's rule: multiply $(a+b)^{n}$ by $(a+b)$ and collect the terms of each degree. A cleaner count: when you expand the product of $n$ copies of $(a+b)$, a term $a^{n-k}b^k$ arises by choosing $b$ from exactly $k$ of the $n$ brackets, and there are $\binom nk$ ways to do that.

**Row sums.** Put $a = b = 1$ to get $\sum_k \binom nk = 2^n$. Put $a = 1, b = -1$ to get $\sum_k (-1)^k\binom nk = 0$ for $n \ge 1$.

**Hockey-stick identity.** $\sum_{i=k}^{n}\binom{i}{k} = \binom{n+1}{k+1}$. For example, $\binom 22 + \binom 32 + \binom 42 + \binom 52 = 1 + 3 + 6 + 10 = 20 = \binom 63$.

**History, with caveats.** Pingala's *Chandahshastra* is traditionally dated to about 200 BCE, but the date is uncertain. The explicit triangle ("staircase of Mount Meru") appears in commentary by Halayudha, usually placed in the 10th century. Jia Xian's own work is lost, and his method is known from Yang Hui's quotation of it. Al-Karaji's work on this topic survives only through later citations, such as that of al-Samaw'al. Omar Khayyam is reported to have mentioned a general method for roots of higher order, but the surviving evidence is thin, so historians are cautious. Pascal's *Traité du triangle arithmétique* was written in 1654 and published in 1665. Pascal gave a careful proof by induction and applied the triangle to the problem of points in probability.
:::

## Quick check

1. What is row 4 of the triangle? ||| $1, 4, 6, 4, 1$.
2. What is $\binom{5}{2}$? ||| It is entry 2 of row 5, which is $10$.
3. What do the numbers in row 7 add up to? ||| Row $n$ adds to $2^n$, so $2^7 = 128$.
`,
  problems: [
    {
      id: "pascals-triangle-middle-row6",
      kind: "numeric",
      level: 1,
      prompt: md`What is the middle number of row 6 of Pascal's triangle (row 0 is the single $1$ at the top)?`,
      answer: 20,
      hints: ["Row 5 is $1, 5, 10, 10, 5, 1$.", "Row 6 begins $1, 6, 15, \\dots$. The middle entry is $10 + 10$."],
      solution: md`Row 6 is $1, 6, 15, 20, 15, 6, 1$. The middle is $10 + 10 = 20$, which equals $\binom{6}{3}$.`,
    },
    {
      id: "pascals-triangle-row-sum",
      kind: "numeric",
      level: 1,
      prompt: md`What is the sum of all the numbers in row 7?`,
      answer: 128,
      hints: ["Row $n$ adds to $2^n$."],
      solution: md`The sum of row $n$ is $2^n$, so row 7 adds to $2^7 = 128$.`,
    },
    {
      id: "pascals-triangle-choose-pairs",
      kind: "choice",
      level: 2,
      prompt: md`A club has 6 members. How many different pairs can be chosen to be a two-person team?`,
      options: ["12", "30", "15", "36"],
      correct: 2,
      hints: ["Use row 6 of the triangle, entry 2.", "Row 6 is $1, 6, 15, 20, 15, 6, 1$."],
      solution: md`The number of pairs is $\binom 62 = 15$, entry 2 of row 6. Check: $\frac{6\cdot 5}{2} = 15$, since each pair is counted twice when order matters.`,
    },
    {
      id: "pascals-triangle-expand-cube",
      kind: "symbolic",
      level: 2,
      prompt: md`Expand $(x+1)^3$.`,
      answer: "x^3+3*x^2+3*x+1",
      variables: ["x"],
      hints: ["Use row 3: $1, 3, 3, 1$.", "Every power of $1$ is just $1$."],
      solution: md`The row is $1, 3, 3, 1$, so $(x+1)^3 = x^3 + 3x^2 + 3x + 1$.`,
    },
    {
      id: "pascals-triangle-coefficient",
      kind: "numeric",
      level: 2,
      prompt: md`What is the coefficient of $x^2$ in the expansion of $(x+3)^4$?`,
      answer: 54,
      hints: ["Row 4 is $1, 4, 6, 4, 1$.", "The $x^2$ term is $6\\cdot x^2\\cdot 3^2$."],
      solution: md`The $x^2$ term is $\binom 42 x^2\cdot 3^2 = 6\cdot 9\,x^2 = 54x^2$. The coefficient is $54$.`,
    },
    {
      id: "pascals-triangle-choose-10-4",
      kind: "numeric",
      level: 3,
      prompt: md`In how many ways can you choose 4 items from 10? Use $\binom{10}{4} = \binom{9}{3} + \binom{9}{4}$ with $\binom93 = 84$ and $\binom94 = 126$.`,
      answer: 210,
      hints: ["Add the two numbers above entry 4 in row 10."],
      solution: md`$\binom{10}{4} = 84 + 126 = 210$. Check with the formula: $\frac{10\cdot 9\cdot 8\cdot 7}{4\cdot 3\cdot 2\cdot 1} = \frac{5040}{24} = 210$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Pascal's rule", tex: "\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}" },
      { name: "Choose formula", tex: "\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}" },
      { name: "Binomial theorem", tex: "(a+b)^n = \\sum_{k=0}^{n}\\binom{n}{k}a^{n-k}b^{k}" },
      { name: "Row sum", tex: "\\sum_{k=0}^{n}\\binom{n}{k} = 2^n" },
    ],
    keyIdeas: [
      "Each entry is the sum of the two entries above it.",
      "Entry k of row n counts the ways to choose k items from n.",
      "Row n gives the coefficients of $(a+b)^n$.",
      "The triangle was known in India, China and the Islamic world long before Pascal.",
    ],
    pitfalls: [
      "Rows and entries are counted from $0$, so $\\binom{5}{2}$ is entry 2 of row 5, which is the third number.",
      "$(a+b)^2$ is not $a^2 + b^2$; the middle term $2ab$ is missing in that mistake.",
    ],
  },
  glossary: [
    { term: "Pascal's triangle", plain: "A triangle of numbers where each one is the sum of the two above it.", definition: "The triangular array whose row n lists the binomial coefficients $\\binom{n}{0}, \\dots, \\binom{n}{n}$.", origin: "Named for Blaise Pascal, who wrote on it in 1654, though it was known earlier in India, China and the Islamic world." },
    { term: "binomial coefficient", plain: "The number of ways to choose k things from n, or the number in front of a term in a power of a sum.", definition: "The number $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ of $k$-element subsets of an $n$-element set.", etymology: "Binomial is Latin bi-, 'two', plus nomen, 'name' or 'term', since $a+b$ has two terms." },
    { term: "Meru Prastara", plain: "The Sanskrit name for the Indian form of the triangle, a staircase shape.", definition: "The Sanskrit name for the triangular table of combinations in commentaries on Pingala's work on metre.", etymology: "Sanskrit meru, the legendary Mount Meru, and prastara, roughly 'spread out' or 'layout'.", origin: "Described in commentary usually attributed to Halayudha, around the 10th century CE." },
  ],
});
