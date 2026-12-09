import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "matrices-linear-algebra",
  title: "Matrices",
  strand: "algebra",
  era: "rigor",
  year: 1858,
  yearNote: "Cayley, A memoir on the theory of matrices, 1858.",
  origin: "Arthur Cayley",
  prerequisites: ["linear-systems-determinants"],
  difficulty: 3,
  summary: "Arrays as algebraic objects.",
  minutes: 30,
  objectives: [
    "Explain how a grid of numbers can stand for a set of equations or for an action on points.",
    "Compute sums and products of 2 by 2 grids and a 2 by 2 determinant.",
    "Use a grid and its inverse to solve two equations in two unknowns.",
  ],
  lesson: md`
> **In simple words.** A matrix (a rectangular grid of numbers) is treated as one object that you can add and multiply. A grid can stand for a set of equations, or for an action such as turning a picture. Multiplying two grids gives the grid for doing one action after the other.

## A grid for equations

Look at these two equations about two unknown numbers $x$ and $y$:

$$2x + y = 5, \qquad x + 3y = 10.$$

All the information is in the numbers. So we can write them in a grid and keep the unknowns in a column:

$$\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ 10 \end{pmatrix}.$$

To multiply a grid by a column, take each row in turn. Multiply it along with the column, entry by entry, and add. The top row gives $2x + y$ and the bottom row gives $x + 3y$. So the grid equation says exactly the two equations above, in one short line.

## A grid as an action

A grid can also be a recipe card for moving points. The point $(x, y)$ goes in as a column and comes out as a new column. For example,

$$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$

sends $(x, y)$ to $(-y, x)$. The point $(1, 0)$ goes to $(0, 1)$, and $(0, 1)$ goes to $(-1, 0)$. This is a quarter turn counter-clockwise around the origin. Another grid,

$$S = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix},$$

sends $(x, y)$ to $(2x, y)$. It stretches everything to twice its width.

## Multiplying two grids

What if we do $S$ first and then $R$? The point $(1, 0)$ goes to $(2, 0)$ and then to $(0, 2)$. The single grid that does both steps is the product $RS$. Its entries come from one rule. For row $i$ and column $j$, take row $i$ of the left grid and column $j$ of the right grid. Multiply them entry by entry and add.

Let us do an example with numbers. Take

$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix}.$$

Then the top-left entry of $AB$ is $1\cdot5 + 2\cdot7 = 19$. The top-right is $1\cdot 6 + 2\cdot 8 = 22$. The bottom row gives $3\cdot5 + 4\cdot7 = 43$ and $3\cdot6 + 4\cdot8 = 50$. So

$$AB = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}.$$

If we multiply the other way, we get $BA = \begin{pmatrix} 23 & 34 \\ 31 & 46 \end{pmatrix}$. This is different! Grids do not multiply like ordinary numbers: the order matters. The same happens with actions. Stretching and then turning is not the same as turning and then stretching. Try the point $(1, 0)$ both ways to see it.

## Undoing: the determinant and the inverse

For a 2 by 2 grid $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, the number $ad - bc$ is called the **determinant** (a number that tells whether the grid can be undone). If the determinant is not zero, the grid has an undo grid, called its **inverse**:

$$\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.$$

For our equations the determinant is $2\cdot3 - 1\cdot1 = 5$. The inverse is $\tfrac15\begin{pmatrix} 3 & -1 \\ -1 & 2 \end{pmatrix}$. Multiply it by $(5, 10)$:

$$x = \frac{3\cdot5 - 1\cdot10}{5} = 1, \qquad y = \frac{-1\cdot5 + 2\cdot10}{5} = 3.$$

Check: $2\cdot1 + 3 = 5$ and $1 + 3\cdot3 = 10$. Both equations hold.

## A short history

Tables of numbers for solving equations are very old. The Chinese book *Nine Chapters on the Mathematical Art* arranged the numbers of a system of equations in rows and columns on a counting board. Historians date its material to roughly the last centuries BCE and the first centuries CE. The word "matrix" was coined by James Joseph Sylvester in 1850. In 1858 Arthur Cayley published a memoir on the theory of matrices, which are grids of numbers. He treated a grid as one thing with its own sum, product and inverse. Before that, people had worked with tables, but not with an algebra of them.

> **Try it.** Let $T = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. Work out $T\cdot T$ and guess what $T$ multiplied by itself $n$ times looks like.

:::detailed
### Definitions

An $m\times n$ matrix has $m$ rows and $n$ columns. Sums are entrywise (same sizes needed). If $A$ is $m\times n$ and $B$ is $n\times p$, the product $AB$ is $m\times p$ with

$$(AB)_{ij} = \sum_{k=1}^{n} a_{ik}\,b_{kj}.$$

The product is associative, $(AB)C = A(BC)$, and distributes over sums, but it is not commutative. Unlike numbers, it also has "zero divisors": $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2 = 0$ although the matrix is not 0.

### Why the product rule is what it is

An $m\times n$ matrix $A$ gives a linear map $x\mapsto Ax$ from columns of length $n$ to columns of length $m$. Writing out $A(Bx)$ in coordinates gives exactly the entries of $(AB)x$. So matrix multiplication is the unique rule that makes "multiply matrices" mean "compose the maps". That is also why $AB$ means "do $B$ first, then $A$".

### Determinant and inverse

A square matrix is invertible exactly when its determinant is not zero. For $2\times2$ matrices, $\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad-bc$. The determinant is multiplicative: $\det(AB) = \det A\,\det B$. In the plane, $|\det|$ is the factor by which the map scales areas, and a negative sign means orientation is flipped. For $R$ above, $\det R = 1$; for $S$, $\det S = 2$.

Check with the example: $\det A = -2$, $\det B = -2$, and $\det(AB) = 19\cdot50 - 22\cdot43 = 950 - 946 = 4 = (-2)(-2)$.

### Cayley–Hamilton

In the 1858 memoir Cayley stated that a square matrix satisfies its own characteristic equation. For $2\times2$ matrices, $A^2 - (a+d)A + (ad-bc)I = 0$. Cayley verified this for $2\times2$ and, by his own account, for $3\times3$ matrices, but did not give a general proof. The general theorem is named for Cayley and Hamilton (who had found a version for quaternions in 1853). Frobenius is usually credited with a general proof in 1878.

### Scope

This lesson treats only small matrices over the real numbers. We have not proved the product rule in higher sizes or the determinant formula for $3\times3$ and larger. Those are in the later study of vector spaces and eigenvalues.
:::

## Quick check

1. For $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B = \begin{pmatrix}5&6\\7&8\end{pmatrix}$, what is the bottom-left entry of $AB$? ||| Row 2 of $A$ with column 1 of $B$: $3\cdot5 + 4\cdot7 = 43$.
2. What is the determinant of $\begin{pmatrix}3&5\\2&4\end{pmatrix}$? ||| $3\cdot4 - 5\cdot2 = 12 - 10 = 2$.
3. Is $AB$ always equal to $BA$ for grids? ||| No. For example above $AB$ has top-left entry 19 but $BA$ has 23. The order matters.
`,
  problems: [
    {
      id: "matrices-linear-algebra-entry",
      kind: "numeric",
      level: 1,
      prompt: md`Let $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B = \begin{pmatrix}5&6\\7&8\end{pmatrix}$. What is the entry in row 2, column 1 of $AB$?`,
      answer: 43,
      hints: ["Use row 2 of $A$ and column 1 of $B$.", "Multiply along and add: $3\\cdot5 + 4\\cdot 7$."],
      solution: md`$3\cdot5 + 4\cdot7 = 15 + 28 = 43$.`,
    },
    {
      id: "matrices-linear-algebra-det",
      kind: "numeric",
      level: 1,
      prompt: md`Find the determinant of $\begin{pmatrix}3&5\\2&4\end{pmatrix}$.`,
      answer: 2,
      hints: ["Use $ad - bc$."],
      solution: md`$ad - bc = 3\cdot4 - 5\cdot2 = 12 - 10 = 2$.`,
    },
    {
      id: "matrices-linear-algebra-system",
      kind: "numeric",
      level: 2,
      prompt: md`Solve $2x + y = 5$ and $x + 3y = 10$. What is $x$?`,
      answer: 1,
      hints: ["The determinant is $2\\cdot3 - 1\\cdot1 = 5$.", "Use the inverse $\\tfrac15\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}$ on $(5,10)$."],
      solution: md`The determinant is 5. Then $x = \tfrac15(3\cdot5 - 1\cdot10) = 1$ and $y = \tfrac15(-1\cdot5 + 2\cdot10) = 3$. Check: $2 + 3 = 5$ and $1 + 9 = 10$.`,
    },
    {
      id: "matrices-linear-algebra-rotate",
      kind: "numeric",
      level: 2,
      prompt: md`Let $R = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Apply $R$ to the point $(3, 1)$ written as a column. What is the first coordinate of the result?`,
      answer: -1,
      hints: ["The first row of $R$ is $(0, -1)$.", "Compute $0\\cdot3 + (-1)\\cdot1$."],
      solution: md`The result is $(0\cdot3 - 1\cdot1,\ 1\cdot3 + 0\cdot1) = (-1, 3)$. The first coordinate is $-1$.`,
    },
    {
      id: "matrices-linear-algebra-square",
      kind: "symbolic",
      level: 3,
      prompt: md`For $M = \begin{pmatrix}a&b\\c&d\end{pmatrix}$, write the top-left entry of $M\cdot M$ in terms of $a$, $b$ and $c$.`,
      answer: "a^2+b*c",
      variables: ["a", "b", "c"],
      hints: ["Use row 1 of $M$, which is $(a, b)$, and column 1 of $M$, which is $(a, c)$."],
      solution: md`Row 1 is $(a, b)$ and column 1 is $(a, c)^T$. The entry is $a\cdot a + b\cdot c = a^2 + bc$.`,
    },
    {
      id: "matrices-linear-algebra-det-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the determinant of $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ in terms of $a$, $b$, $c$ and $d$.`,
      answer: "a*d-b*c",
      variables: ["a", "b", "c", "d"],
      hints: ["Multiply the diagonal entries, then subtract the product of the other two."],
      solution: md`The determinant is $ad - bc$.`,
    },
    {
      id: "matrices-linear-algebra-size",
      kind: "choice",
      level: 2,
      prompt: md`Matrix $A$ has 2 rows and 3 columns. Matrix $B$ has 3 rows and 4 columns. What is the size of $AB$?`,
      options: ["$3\\times3$", "$2\\times4$", "$4\\times2$", "It is not defined."],
      correct: 1,
      hints: ["The inner numbers (3 and 3) must match.", "The result keeps the outer numbers."],
      solution: md`The inner sizes match (3 and 3), so $AB$ is defined. It has $A$'s 2 rows and $B$'s 4 columns, so it is $2\times4$.`,
    },
    {
      id: "matrices-linear-algebra-commute",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about multiplying matrices $A$ and $B$ is true?`,
      options: [
        "$AB = BA$ always.",
        "$AB$ is the matrix for doing $B$ first and then $A$.",
        "$AB$ is found by multiplying matching entries.",
        "If $AB = 0$ then $A = 0$ or $B = 0$.",
      ],
      correct: 1,
      hints: ["Think of matrices as actions.", "Test the last claim with $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ squared."],
      solution: md`The product is the grid for doing $B$ first, then $A$. The order generally matters, so the first option is false. The rule uses rows times columns, not matching entries. And $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ squared is 0, though the matrix is not 0, so the last option is false.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Product rule", tex: "(AB)_{ij} = \\sum_k a_{ik} b_{kj}" },
      { name: "2 by 2 determinant", tex: "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix} = ad - bc" },
      { name: "2 by 2 inverse", tex: "\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}" },
      { name: "Determinant of a product", tex: "\\det(AB) = \\det A\\,\\det B" },
    ],
    keyIdeas: [
      "A grid can stand for a set of equations or for an action on points.",
      "Multiplying grids means doing one action after the other (right-hand grid first).",
      "A square grid can be undone exactly when its determinant is not zero.",
    ],
    pitfalls: [
      "$AB$ is usually not equal to $BA$.",
      "Multiply rows by columns, not matching entries.",
      "The product is only defined when the inner sizes match.",
    ],
  },
  glossary: [
    { term: "matrix product", plain: "The grid you get by multiplying rows of one grid along the columns of another and adding.", definition: "For A of size m by n and B of size n by p, the m by p grid with entries the sum over k of a_ik times b_kj.", origin: "Rule set out by Cayley in his 1858 memoir; it corresponds to composing the actions of the two grids." },
    { term: "identity matrix", plain: "The grid that leaves every point where it is, like multiplying by 1.", definition: "The square matrix with 1 on the diagonal and 0 elsewhere; IA = AI = A.", etymology: "Latin idem, 'the same'." },
    { term: "matrix inverse", plain: "The grid that undoes another grid.", definition: "For a square matrix A, a matrix A^{-1} with A A^{-1} = A^{-1} A = I; it exists exactly when det A is not zero." },
    { term: "matrix determinant", plain: "A single number from a square grid that tells you whether the grid can be undone.", definition: "For 2 by 2, ad − bc; it multiplies areas under the action and is zero exactly for non-invertible grids.", origin: "Determinants of systems were studied by Seki and Leibniz in the late 1600s; the name 'determinant' is usually traced to Gauss (1801) and, in the modern sense, to Cauchy (1812)." },
  ],
});
