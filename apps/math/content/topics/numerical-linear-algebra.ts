import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "numerical-linear-algebra",
  title: "Numerical Linear Algebra",
  strand: "computation",
  era: "modern",
  year: 1947,
  yearNote: "von Neumann and Goldstine, 1947; Turing's LU analysis, 1948.",
  origin: "von Neumann, Turing",
  prerequisites: ["matrices-linear-algebra","algorithm-concept"],
  difficulty: 4,
  summary: "Solving matrix problems stably.",
  minutes: 30,
  objectives: [
    "Explain why rounding errors can ruin elimination and how swapping rows (pivoting) prevents it.",
    "Compute an LU factorisation and a solution of a small system by hand.",
    "Use the condition number to bound how much an input error can grow.",
  ],
  lesson: md`
> **In simple words.** Computers keep only a limited number of digits, so every arithmetic step adds a tiny rounding error. Numerical linear algebra asks which ways of solving systems of equations keep those errors small. A careless method can turn tiny slips into nonsense, at any speed.

## Rounding is everywhere

A computer cannot store most numbers exactly. It keeps a fixed number of **significant digits** (the digits that carry the size of a number, counted from the first non-zero one). A real machine keeps about 16 of them. To see what goes wrong, imagine a calculator that keeps only 3.

Such a calculator stores $1000.4$ as $1000$, so the $0.4$ is lost. It stores $1 + 0.0004$ as $1.00$, so the $0.0004$ vanishes. One slip like this is harmless. The danger is a method that makes a slip and then multiplies it by a huge number.

## A system that goes wrong

Solve these two equations for $x$ and $y$:

$$0.0001x + y = 1,\qquad x + y = 2.$$

Subtract the equations and you get $0.9999x = 1$. So $x = 1/0.9999 \approx 1.0001$ and $y = 2 - x \approx 0.9999$. The true answer is very close to $x = 1,\ y = 1$.

Now solve it by elimination (the school method of subtracting a multiple of one equation from another) on the 3-digit calculator. Use the first equation to wipe out $x$ from the second. The multiplier is $1/0.0001 = 10\,000$.

Second equation minus $10\,000$ times the first gives $(1 - 10\,000)y = 2 - 10\,000$, that is $-9999y = -9998$. The calculator keeps 3 digits, so it stores $-9999$ as $-10\,000$ and $-9998$ as $-10\,000$. It finds $y = 1.00$.

Back in the first equation, $0.0001x = 1 - 1.00 = 0$. So the calculator says $x = 0$. The right answer is about 1. The $x$ value is completely wrong, though $y$ looks fine.

## The cure: swap the equations

Do the same job in a better order. Put the equation $x + y = 2$ first. Now the multiplier is only $0.0001$.

Second equation minus $0.0001$ times the first gives $(1 - 0.0001)y = 1 - 0.0002$, so $0.9999y = 0.9998$. Rounded to 3 digits this is $1.00y = 1.00$, so $y = 1.00$. Then $x = 2 - y = 1.00$.

That answer is right to 3 digits. This trick is called **pivoting** (choosing which row to use as the pivot, the equation that does the wiping out). Pick the row that gives the smallest multipliers. Then no step makes a small error large.

> **Try it.** A calculator keeps 3 significant digits. What does it store for $1 + 0.0004$? Now say why dividing by a tiny number is risky after such a rounding.

## Two different troubles

Sometimes the **method** is the problem, as above. A method that magnifies small errors is called **unstable**. Changing to a better method fixes it.

Sometimes the **question** itself is touchy. Take

$$x + y = 2,\qquad x + 1.0001\,y = 2.0001.$$

The answer is $x = 1,\ y = 1$. Now change the last number from $2.0001$ to $2.0002$. That is a change of 0.0001 in the input. The equations now give $y = 2$ and $x = 0$. A tiny change in the data moved the answer a long way. No method can avoid this, because the question is **ill-conditioned**.

A single number tells you how touchy a question is. It is the **condition number**, written $\kappa$. For this example $\kappa$ is about $40\,000$. Roughly, an input error can be magnified up to $\kappa$ times in the answer.

:::detailed
### The floating-point model

Computers use floating-point numbers. In the standard model each basic operation satisfies $\mathrm{fl}(a\circ b)=(a\circ b)(1+\delta)$ with $|\delta|\le u$, where $u$ is the unit roundoff. For IEEE double precision, $u=2^{-53}\approx1.1\times10^{-16}$. All error analysis starts from this one line.

### LU factorisation

Gaussian elimination is the same as writing $A=LU$ with $L$ unit lower triangular and $U$ upper triangular. For $A=\begin{pmatrix}2&1\\6&5\end{pmatrix}$, the multiplier is $\ell_{21}=6/2=3$ and $u_{22}=5-3\cdot1=2$:

$$\begin{pmatrix}2&1\\6&5\end{pmatrix}=\begin{pmatrix}1&0\\3&1\end{pmatrix}\begin{pmatrix}2&1\\0&2\end{pmatrix}.$$

To solve $Ax=b$, solve $Ly=b$ by forward substitution and then $Ux=y$ by back substitution. With pivoting one factors $PA=LU$ for a permutation matrix $P$. The factorisation costs about $\tfrac23n^3$ operations, while each later solve costs about $2n^2$. That is why one factors once and reuses it.

### Condition number

For an invertible $A$ and a matrix norm, $\kappa(A)=\|A\|\,\|A^{-1}\|$. If $Ax=b$ and $A(x+\delta x)=b+\delta b$, then

$$\frac{\|\delta x\|}{\|x\|}\le\kappa(A)\,\frac{\|\delta b\|}{\|b\|}.$$

In the 2-norm, $\kappa$ is the ratio of the largest to the smallest singular value. For $A=\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$, which is symmetric with trace $2.0001$ and determinant $10^{-4}$, the eigenvalues are about $2.00005$ and $5.0\times10^{-5}$, so $\kappa\approx 40\,002$. A common rule of thumb says you lose about $\log_{10}\kappa$ digits of accuracy.

### Backward stability

A method is **backward stable** if the computed answer $\hat x$ is the exact answer to a slightly perturbed problem, $(A+E)\hat x=b$ with $\|E\|/\|A\|$ a modest multiple of $u$. Combined with the bound above, this gives forward error roughly $\kappa u$. Gaussian elimination with partial pivoting is backward stable up to a growth factor that can in theory reach $2^{n-1}$, but examples that come close are contrived and almost never arise in practice. Elimination without pivoting has no such guarantee, as the lesson example shows.

### History and credit

John von Neumann and Herman Goldstine published an analysis of rounding errors in elimination for large matrices in 1947. Their error bounds were pessimistic, and later work showed that the practical behaviour is far better. Alan Turing's 1948 paper on rounding errors in matrix processes treated elimination as an LU factorisation and introduced measures of how ill-conditioned a matrix is; his work is often cited as the origin of the condition number. James Wilkinson developed the modern backward error analysis in the following decades. Attributions for specific ideas differ between sources, so treat the dates as the standard textbook account.
:::

## Quick check

1. A calculator keeps 3 significant digits. What does it store for $1000.4$? ||| It stores $1000$. The $0.4$ is lost.
2. In the example, why did swapping the two equations help? ||| It made the multiplier $0.0001$ instead of $10\,000$, so rounding errors were not multiplied by a huge number.
3. What does a large condition number tell you? ||| The question is touchy. Small changes in the data can cause large changes in the answer, whatever method you use.
`,
  problems: [
    {
      id: "numerical-linear-algebra-condition-diagonal",
      kind: "numeric",
      level: 1,
      prompt: md`For the diagonal matrix with entries $1$ and $0.01$, the condition number (in the 2-norm) is the ratio of the largest to the smallest entry. What is it?`,
      answer: 100,
      hints: ["Divide the larger diagonal entry by the smaller."],
      solution: md`$\kappa = 1/0.01 = 100$.`,
    },
    {
      id: "numerical-linear-algebra-multiplier",
      kind: "numeric",
      level: 1,
      prompt: md`In elimination on $A=\begin{pmatrix}2&1\\6&5\end{pmatrix}$, what multiplier $\ell_{21}$ of row 1 is subtracted from row 2 to clear the entry below the first pivot?`,
      answer: 3,
      hints: ["Divide the entry to clear by the pivot."],
      solution: md`$\ell_{21} = 6/2 = 3$.`,
    },
    {
      id: "numerical-linear-algebra-multiplier-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ with $a\ne0$, write the elimination multiplier $\ell_{21}$ in terms of $a$ and $c$.`,
      answer: "c/a",
      variables: ["a", "c"],
      hints: ["The multiplier makes row 2 minus $\\ell_{21}$ times row 1 have 0 in the first column."],
      solution: md`We need $c - \ell_{21}a = 0$, so $\ell_{21} = c/a$.`,
    },
    {
      id: "numerical-linear-algebra-solve-lu",
      kind: "numeric",
      level: 2,
      prompt: md`Solve $2x + y = 5$ and $6x + 5y = 17$ using elimination. What is $x$?`,
      answer: 2,
      hints: ["Subtract 3 times the first equation from the second.", "Find $y$ first, then back-substitute."],
      solution: md`Row 2 minus 3 times row 1 gives $(5-3)y = 17 - 15$, so $2y = 2$ and $y = 1$. Then $2x + 1 = 5$, so $x = 2$. Check: $6\cdot2 + 5\cdot1 = 17$.`,
    },
    {
      id: "numerical-linear-algebra-why-pivot",
      kind: "choice",
      level: 2,
      prompt: md`Why do we swap rows so that the pivot is large (partial pivoting)?`,
      options: [
        "To make the answer exactly correct",
        "To keep the multipliers small so rounding errors are not magnified",
        "To make the matrix smaller",
        "To avoid ever using subtraction",
      ],
      correct: 1,
      hints: ["Recall what went wrong when the multiplier was $10\\,000$."],
      solution: md`A tiny pivot gives a huge multiplier, and a huge multiplier magnifies earlier rounding errors. Choosing a large pivot keeps multipliers at most 1 in size. It does not make the answer exact; it only keeps the errors under control.`,
    },
    {
      id: "numerical-linear-algebra-error-bound",
      kind: "numeric",
      level: 3,
      prompt: md`A system has condition number $\kappa = 1000$, and the right-hand side has a relative error of $10^{-6}$. Using $\|\delta x\|/\|x\| \le \kappa\,\|\delta b\|/\|b\|$, what is the largest possible relative error in the answer, as a percent?`,
      answer: 0.1,
      unit: "%",
      hints: ["Multiply $1000$ by $10^{-6}$.", "To change a fraction to a percent, multiply by 100."],
      solution: md`The bound is $1000 \times 10^{-6} = 10^{-3}$, which is $0.1\%$.`,
    },
    {
      id: "numerical-linear-algebra-fast-computer",
      kind: "choice",
      level: 3,
      prompt: md`A method magnifies small rounding errors until the answer is garbage. Will a computer that is 1000 times faster fix this?`,
      options: [
        "Yes, because it can do more steps per second",
        "Yes, because faster computers store more digits automatically",
        "No, because the errors are magnified by the method no matter how fast it runs",
        "No, because faster computers make more rounding errors",
      ],
      correct: 2,
      hints: ["Speed changes how long the steps take, not what each step does."],
      solution: md`Speed changes the time per operation, not the size of each rounding error or the way the method magnifies it. A better method, or higher precision, is needed.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "LU factorisation", tex: "PA=LU", note: "P swaps rows (pivoting); L is lower triangular with 1s on the diagonal; U is upper triangular." },
      { name: "Elimination multiplier", tex: "\\ell_{ik}=\\frac{a_{ik}}{a_{kk}}" },
      { name: "Condition number", tex: "\\kappa(A)=\\|A\\|\\,\\|A^{-1}\\|" },
      { name: "Error bound", tex: "\\frac{\\|\\delta x\\|}{\\|x\\|}\\le\\kappa(A)\\,\\frac{\\|\\delta b\\|}{\\|b\\|}" },
    ],
    keyIdeas: [
      "Every operation on a computer rounds, so what matters is how a method magnifies tiny errors.",
      "Swapping rows to get a large pivot keeps multipliers small and elimination reliable.",
      "The condition number measures how touchy the question is, whatever method you use.",
    ],
    pitfalls: [
      "A faster computer does not make an unstable method safe.",
      "A small residual does not always mean a small error if the matrix is ill-conditioned.",
    ],
  },
  glossary: [
    { term: "rounding error", plain: "The tiny mistake made when a computer keeps only a limited number of digits.", definition: "The difference between an exact number and the nearest value a computer can store.", etymology: "Round, from Latin rotundus, 'wheel-shaped'." },
    { term: "pivoting", plain: "Swapping rows so the number you divide by is large, not tiny.", definition: "Choosing the pivot (the entry used to clear a column) from among the available rows, usually the entry of largest size, to keep elimination stable.", etymology: "Pivot is from French, 'hinge or central point'." },
    { term: "condition number", plain: "A single number that says how much a small change in the data can change the answer.", definition: "For an invertible matrix A, kappa(A) equals the norm of A times the norm of its inverse; it bounds the magnification of relative input errors.", origin: "Often credited to Alan Turing's 1948 paper on rounding errors in matrix processes." },
    { term: "LU factorisation", plain: "Writing a grid of numbers as a product of a lower triangle and an upper triangle, which records the steps of elimination.", definition: "A decomposition A = LU, with L lower triangular and U upper triangular, equivalent to Gaussian elimination.", origin: "Viewed as a matrix factorisation in Turing's 1948 analysis; the elimination method itself is much older." },
  ],
});
