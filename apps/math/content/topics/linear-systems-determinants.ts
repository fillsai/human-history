import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "linear-systems-determinants",
  title: "Determinants and Linear Systems",
  strand: "algebra",
  era: "enlightenment",
  year: 1750,
  yearNote: "Seki (1683) and Leibniz (1693) found determinants; Cramer's rule was published in 1750.",
  origin: "Cramer, Leibniz, Seki",
  prerequisites: ["nine-chapters", "symbolic-algebra"],
  difficulty: 3,
  summary: "Solving simultaneous equations in general.",
  minutes: 30,
  objectives: [
    "Explain what a system of linear equations is and when it has exactly one answer.",
    "Compute a two-by-two and a three-by-three determinant.",
    "Use Cramer's rule to solve a system, and say when it fails.",
  ],
  lesson: md`
> **In simple words.** Sometimes you have several unknown numbers and several clues tying them together. A determinant is one number, worked out from the grid of numbers in the clues. If it is not zero, the clues pin down exactly one answer. Cramer's rule then writes that answer as a fraction.

## Several clues at once

Suppose two shop receipts list baskets of the same two fruits. Receipt A says 3 apples and 2 pears cost 12 coins. Receipt B says 1 apple and 4 pears cost 14 coins. What does each fruit cost?

Let $x$ be the price of an apple and $y$ the price of a pear. The clues are
$$3x + 2y = 12, \qquad x + 4y = 14.$$
Equations like these are called **linear** because $x$ and $y$ only appear to the first power, with no products of $x$ and $y$. A set of them to be solved together is a **system**.

The Chinese text called the *Nine Chapters* already solved such systems by subtracting multiples of one row from another. This lesson looks at a general formula instead.

## The two-by-two determinant

Write the numbers in front of $x$ and $y$ as a grid with two rows and two columns:
$$\begin{pmatrix} a & b \\ c & d \end{pmatrix}.$$
The **determinant** (one number worked out from such a grid) is
$$\det = ad - bc.$$
Multiply along the main diagonal, then subtract the product along the other diagonal.

For the fruit problem the grid is $\begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$. The determinant is $3 \cdot 4 - 2 \cdot 1 = 10$.

## Cramer's rule

For a system $ax + by = e$ and $cx + dy = f$, with determinant $D = ad - bc$ not zero, there is exactly one answer:
$$x = \frac{ed - bf}{D}, \qquad y = \frac{af - ec}{D}.$$
The top of each fraction is again a determinant. To get the top for $x$, replace the $x$-column of the grid by the right-hand numbers $e, f$. For $y$, replace the $y$-column.

Fruit problem: $e = 12$ and $f = 14$.
- Top for $x$: $12 \cdot 4 - 2 \cdot 14 = 48 - 28 = 20$, so $x = \tfrac{20}{10} = 2$.
- Top for $y$: $3 \cdot 14 - 12 \cdot 1 = 42 - 12 = 30$, so $y = \tfrac{30}{10} = 3$.

Check with the receipts: $3(2) + 2(3) = 12$ and $2 + 4(3) = 14$. An apple costs 2 coins and a pear costs 3.

## When the determinant is zero

Try $x + 2y = 3$ and $2x + 4y = 6$. The second clue is just the first one doubled. The determinant is $1 \cdot 4 - 2 \cdot 2 = 0$. Every pair with $x + 2y = 3$ works, so there are infinitely many answers.

Now try $x + 2y = 3$ and $2x + 4y = 7$. The determinant is again 0, but now the clues clash, so there is no answer at all.

So $D = 0$ means the receipts are not different enough, and Cramer's rule would divide by zero. Then the clues need a closer look.

## A picture

Each clue $ax + by = e$ is a straight line on a graph. Two lines usually cross at one point, and that point is the answer. The determinant is zero exactly when the two lines have the same slope, so they are parallel or lie on top of each other.

There is another picture. The numbers $(a, c)$ and $(b, d)$ are two arrows from the origin. They span a slanted box (a parallelogram) whose area is the size of $ad - bc$ with its sign dropped. Zero area means the arrows lie along one line.

> **Try it.** Change the first receipt to $3x + 2y = 12$ and the second to $6x + 4y = 24$. Work out the determinant. What does it say about the two receipts?

:::detailed
### A closer look

**Three unknowns.** For a three-by-three grid,
$$\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33}\end{pmatrix} = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31}).$$
This is expansion along the first row. Each small bracket is a two-by-two determinant, with alternating signs.

**Worked example.** Solve $x + y + z = 6$, $2y + 5z = -4$, $2x + 5y - z = 27$. The grid has rows $(1,1,1)$, $(0,2,5)$, $(2,5,-1)$. Then
$$D = 1(2\cdot(-1) - 5\cdot 5) - 1(0\cdot(-1) - 5\cdot 2) + 1(0\cdot 5 - 2\cdot 2) = -27 + 10 - 4 = -21.$$
Replacing the first column by $(6,-4,27)$ gives $D_x = -105$, the second gives $D_y = -63$, the third gives $D_z = 42$. Cramer's rule gives $x = \tfrac{-105}{-21} = 5$, $y = \tfrac{-63}{-21} = 3$, $z = \tfrac{42}{-21} = -2$. Check: $5 + 3 - 2 = 6$.

**General statement.** For $n$ equations in $n$ unknowns, $A\mathbf x = \mathbf b$ with $\det A \neq 0$ has the unique solution $x_i = \det A_i / \det A$, where $A_i$ is $A$ with its $i$-th column replaced by $\mathbf b$. If $\det A = 0$ the system has either no solution or infinitely many.

**The general formula.** The determinant of an $n \times n$ grid is the signed sum, over all $n!$ permutations $\sigma$ of the columns, of $\operatorname{sgn}(\sigma)\, a_{1\sigma(1)} \cdots a_{n\sigma(n)}$. This is the Leibniz formula. Its link to permutations is the same counting idea that Lagrange used on roots.

**Cost.** Cramer's rule is a neat formula but a poor way to compute with large systems. Gaussian elimination, which is the *Nine Chapters* method, needs far fewer operations.

**History and caveats.** The Japanese mathematician Seki Takakazu is credited with a determinant-like elimination in 1683, and Leibniz wrote about one in a 1693 letter, apparently independently. Colin Maclaurin had rules for small systems in a treatise published in 1748. Gabriel Cramer published the general rule in 1750, in an appendix to a book on algebraic curves. The word "determinant" is older than its modern meaning (Gauss used it for something related); Cauchy's use in 1812 is the one usually cited. Historians disagree on exact priorities, so treat the dates as traditional.
:::

## Quick check

1. Find the determinant of $\begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}$. ||| $2\cdot 3 - 5\cdot 1 = 1$.
2. A system has determinant 0. Can it have exactly one answer? ||| No. It has either no answer or infinitely many.
3. Solve $x + y = 5$ and $x - y = 1$ with Cramer's rule. ||| $D = -2$, $D_x = -6$, $D_y = -4$, so $x = 3$ and $y = 2$.
`,
  problems: [
    {
      id: "linear-systems-determinants-det2",
      kind: "numeric",
      level: 1,
      prompt: md`Find the determinant of $\begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$.`,
      answer: 10,
      hints: ["Use $ad - bc$.", "Here $a=3$, $b=2$, $c=1$, $d=4$."],
      solution: md`$3\cdot 4 - 2\cdot 1 = 12 - 2 = 10$.`,
    },
    {
      id: "linear-systems-determinants-cramer-y",
      kind: "numeric",
      level: 2,
      prompt: md`Use Cramer's rule on $3x + 2y = 12$ and $x + 4y = 14$. Find $y$.`,
      answer: 3,
      hints: ["The determinant of the coefficients is 10.", "Replace the $y$-column by $(12, 14)$ and compute $3\\cdot 14 - 12\\cdot 1$."],
      solution: md`$D = 3\cdot 4 - 2\cdot 1 = 10$. $D_y = 3\cdot 14 - 12\cdot 1 = 30$. So $y = 30/10 = 3$. (Then $x = 2$.)`,
    },
    {
      id: "linear-systems-determinants-zero-meaning",
      kind: "choice",
      level: 1,
      prompt: md`A system of two linear equations in $x$ and $y$ has determinant $0$. Which statement is true?`,
      options: [
        "It always has exactly one solution.",
        "It never has a solution of any kind.",
        "It has either no solution or infinitely many.",
        "It must have $x = 0$ and $y = 0$.",
      ],
      correct: 2,
      hints: ["Think of the two lines on a graph."],
      solution: md`Determinant 0 means the two lines have the same slope. They are either parallel and different (no solution) or the same line (infinitely many). Exactly one solution needs $D\neq 0$.`,
    },
    {
      id: "linear-systems-determinants-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Find the determinant of $\begin{pmatrix} a & 2 \\ 3 & b \end{pmatrix}$ as an expression in $a$ and $b$.`,
      answer: "a*b-6",
      variables: ["a", "b"],
      hints: ["Multiply along the main diagonal, then subtract the other diagonal."],
      solution: md`$ab - 2\cdot 3 = ab - 6$.`,
    },
    {
      id: "linear-systems-determinants-det3",
      kind: "numeric",
      level: 3,
      prompt: md`Find the determinant of the grid with rows $(1, 2, 3)$, $(0, 1, 4)$ and $(5, 6, 0)$.`,
      answer: 1,
      hints: ["Expand along the first row: $1(\\cdot) - 2(\\cdot) + 3(\\cdot)$.", "The brackets are $(0 - 24)$, $(0 - 20)$ and $(0 - 5)$."],
      solution: md`$1(1\cdot 0 - 4\cdot 6) - 2(0\cdot 0 - 4\cdot 5) + 3(0\cdot 6 - 1\cdot 5) = -24 + 40 - 15 = 1$.`,
    },
    {
      id: "linear-systems-determinants-singular-k",
      kind: "numeric",
      level: 3,
      prompt: md`For which value of $k$ does the system $2x + ky = 5$, $3x + 6y = 7$ fail to have exactly one solution?`,
      answer: 4,
      hints: ["The determinant must be zero.", "Solve $2\\cdot 6 - 3k = 0$."],
      solution: md`$D = 2\cdot 6 - k\cdot 3 = 12 - 3k$. This is zero when $k = 4$. (For $k=4$ the left sides are proportional but the right sides $5$ and $7$ are not in the same ratio, so there is no solution.)`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Two-by-two determinant", tex: "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc" },
      { name: "Cramer's rule (two unknowns)", tex: "x = \\frac{ed - bf}{ad - bc},\\quad y = \\frac{af - ec}{ad - bc}", note: "For ax+by=e and cx+dy=f, with ad-bc not zero." },
      { name: "Cramer's rule (general)", tex: "x_i = \\frac{\\det A_i}{\\det A}", note: "A_i is A with column i replaced by the right-hand side." },
    ],
    keyIdeas: [
      "A nonzero determinant means exactly one solution for a square linear system.",
      "Cramer's rule gives each unknown as a ratio of two determinants.",
      "The determinant is zero when the lines (or planes) are parallel or coincide.",
    ],
    pitfalls: [
      "Determinant zero does not mean no solution; it can also mean infinitely many.",
      "Cramer's rule is correct but slow for big systems; elimination is faster.",
      "The sign in $ad - bc$ matters: the order of subtraction is fixed.",
    ],
  },
  glossary: [
    { term: "determinant", plain: "One number, worked out from a grid of numbers, that tells you if a system has a single answer.", definition: "For a square grid, a signed sum of products with one entry from each row and column; $ad-bc$ for two by two.", etymology: "Latin determinare, 'to set bounds to, decide'.", origin: "Gauss used the word in 1801 for a related quantity; Cauchy's 1812 use is closer to the modern one." },
    { term: "Cramer's rule", plain: "A formula that writes each unknown as a fraction of two determinants.", definition: "For $A\\mathbf x=\\mathbf b$ with $\\det A\\neq0$, $x_i=\\det A_i/\\det A$.", origin: "Published by Gabriel Cramer in 1750; Maclaurin had given small cases a few years earlier." },
    { term: "linear system", plain: "Several straight-line equations that must all be true together.", definition: "A finite set of equations, each of first degree in the unknowns.", etymology: "Linear from Latin linea, 'line'." },
  ],
});
