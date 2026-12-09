import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "eigenvalues-diagonalization",
  title: "Eigenvalues and Diagonalization",
  strand: "algebra",
  era: "rigor",
  year: 1870,
  yearNote: "Characteristic equation (Cauchy 1829); Jordan canonical form 1870.",
  origin: "Cauchy, Jordan, Hilbert",
  prerequisites: ["matrices-linear-algebra"],
  difficulty: 4,
  summary: "Directions a matrix only stretches.",
  minutes: 35,
  objectives: [
    "Explain eigenvectors and eigenvalues as directions a matrix only stretches.",
    "Compute eigenvalues and eigenvectors of a 2 by 2 matrix.",
    "Use diagonalization to compute powers of a matrix.",
  ],
  lesson: md`
> **In simple words.** A grid of numbers can turn, stretch and slant a picture all at once. For many grids there are special directions where the action is only a stretch. The stretch factor is called an eigenvalue. Knowing these directions breaks a complicated action into simple stretches.

## A matrix is an action

A **matrix** is a grid of numbers, such as

$$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}.$$

You can think of it as a machine. Feed it an arrow (a pair of numbers, called a vector) and it gives back a new arrow. For $v = (x, y)$ the machine gives

$$Av = (4x + y,\ 2x + 3y).$$

Most arrows get both stretched and turned. Try $v = (1, 0)$. Then $Av = (4, 2)$. The arrow now points in a different direction.

## Special directions

Now try $v = (1, 1)$. Then $Av = (4+1,\ 2+3) = (5, 5) = 5\,(1,1)$. The arrow did not turn at all. It only became 5 times longer.

A nonzero arrow $v$ with $Av = \lambda v$ for some number $\lambda$ is called an **eigenvector** of $A$. The number $\lambda$ is called its **eigenvalue**. The German word *eigen* means "own" or "characteristic". So here $v = (1,1)$ is an eigenvector with eigenvalue 5.

Picture a rubber sheet pulled from the sides. Most lines on it tilt as the sheet stretches. But the lines along the pull stay pointing the same way and only get longer. Those are the eigen-directions.

## Finding them

We want all $\lambda$ for which $Av = \lambda v$ has a nonzero solution $v$. Move everything to one side: $(A - \lambda I)v = 0$, where $I$ is the identity matrix (the grid with 1s on the diagonal and 0s elsewhere).

A nonzero solution exists only if the **determinant** (a single number computed from the grid) of $A - \lambda I$ is zero. The determinant of a 2 by 2 grid $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ is $ad - bc$. It is a single number that tells when the matrix squashes some arrow to zero.

For our $A$,

$$\det\begin{pmatrix} 4-\lambda & 1 \\ 2 & 3-\lambda \end{pmatrix} = (4-\lambda)(3-\lambda) - 2 = \lambda^2 - 7\lambda + 10.$$

This is a polynomial (a sum of powers of $\lambda$) called the **characteristic polynomial**. Setting it to zero gives $(\lambda - 5)(\lambda - 2) = 0$. So the eigenvalues are 5 and 2.

Notice that $5 + 2 = 7$ is the sum of the diagonal entries $4 + 3$, and $5 \cdot 2 = 10$ is the determinant $4\cdot 3 - 1 \cdot 2$. This always holds for 2 by 2 grids.

**Eigenvector for 2.** Solve $(A - 2I)v = 0$, which is $\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix} v = 0$. We need $2x + y = 0$, so $y = -2x$. Take $v = (1, -2)$. Check: $Av = (4 - 2,\ 2 - 6) = (2, -4) = 2\,(1,-2)$. It works.

> **Try it.** Pick $v = (2, -4)$ and check it is also an eigenvector for 2. Any nonzero multiple of an eigenvector is an eigenvector with the same eigenvalue.

## Diagonalization

Put the two eigenvectors into the columns of a matrix $P$, and the eigenvalues on the diagonal of a matrix $D$:

$$P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \qquad D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}.$$

Then $A = P D P^{-1}$. This is called **diagonalizing** $A$, because $D$ is a diagonal matrix (all zeros off the main diagonal). In plain words: switch to the eigen-directions, stretch by 5 and by 2 along them, then switch back.

Why bother? Multiplying $A$ by itself many times is hard. But diagonal matrices are easy to repeat: you just raise each diagonal entry to the power. Because the $P^{-1}P$ in the middle cancels,

$$A^n = P D^n P^{-1}, \qquad D^n = \begin{pmatrix} 5^n & 0 \\ 0 & 2^n \end{pmatrix}.$$

**Worked example.** What is $A^3 (1,1)$? Since $(1,1)$ is an eigenvector for 5, each use of $A$ multiplies it by 5. So $A^3 (1,1) = 5^3 (1,1) = (125, 125)$.

For the full matrix, the same method gives $A^3 = \begin{pmatrix} 86 & 39 \\ 78 & 47 \end{pmatrix}$. You can check this by multiplying $A$ by itself three times.

This explains why eigenvalues show up whenever a system repeats the same step many times. After $n$ steps, the largest eigenvalue, here 5, usually dominates.

## When it fails

Not every matrix has enough eigen-directions.

- A rotation by 90 degrees turns every arrow, so no real arrow keeps its direction. Its eigenvalues are the complex numbers $i$ and $-i$ (where $i \cdot i = -1$).
- The shear $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ has only one eigenvalue, 1, and only one eigen-direction, the first axis. There are not enough directions to diagonalize it.

So it is not true that every direction must be special. Only a few are, and finding them is the work. When a matrix cannot be diagonalized, Jordan's work of 1870 gives the next best form.

:::detailed
### More precise statements

**Definition.** For a square matrix $A$ over the real or complex numbers, a scalar $\lambda$ is an eigenvalue if $Av = \lambda v$ for some nonzero vector $v$. Equivalently $\det(A - \lambda I) = 0$. The polynomial $p(\lambda) = \det(\lambda I - A)$ has degree $n$ for an $n \times n$ matrix, and for $n=2$ equals $\lambda^2 - (\operatorname{tr} A)\lambda + \det A$. The sum of the eigenvalues, counted with multiplicity over the complex numbers, equals the trace. Their product equals the determinant.

**Diagonalizable matrices.** An $n\times n$ matrix is diagonalizable exactly when it has $n$ linearly independent eigenvectors. This holds if the $n$ eigenvalues are all different. Eigenvectors for different eigenvalues are always linearly independent. If an eigenvalue is repeated, there can be too few independent eigenvectors, as with the shear above. The shear has eigenvalue 1 repeated twice but only one independent eigenvector.

**Spectral theorem.** A real symmetric matrix has only real eigenvalues, and has an orthonormal basis of eigenvectors. So it can be diagonalized as $A = Q D Q^{T}$ with $Q$ orthogonal. Cauchy proved in 1829 that the roots of the characteristic equation of a symmetric matrix are real, in work on quadratic forms and on the "secular" perturbations of planetary orbits. The infinite-dimensional version is part of Hilbert's work on integral equations around 1904, where the word *Eigenwert* became standard.

**Jordan form.** Jordan's Traité des substitutions (1870) shows that over the complex numbers every square matrix is similar to a block matrix. Each block has an eigenvalue on the diagonal and 1s directly above it. The shear is a single such block of size 2. The matrix is diagonalizable exactly when all blocks have size 1. The statement is given here without proof.

**Closed form for $A^n$.** For the example, $A^n = \tfrac13\begin{pmatrix} 2\cdot5^n + 2^n & 5^n - 2^n \\ 2\cdot5^n - 2\cdot2^n & 5^n + 2\cdot 2^n \end{pmatrix}$. At $n=2$ this gives $\begin{pmatrix}18&7\\14&11\end{pmatrix}$, which matches direct multiplication.

**Application: Fibonacci numbers.** The matrix $\begin{pmatrix}1&1\\1&0\end{pmatrix}$ steps the pair of consecutive Fibonacci numbers forward. Its characteristic polynomial is $\lambda^2 - \lambda - 1$, with roots $\varphi = \tfrac{1+\sqrt5}{2}$ and $\tfrac{1-\sqrt5}{2}$. Diagonalizing gives Binet's formula and shows why consecutive Fibonacci ratios approach $\varphi$.

**Credit.** The idea grew over several decades, with contributions from Euler, Lagrange, Cauchy, Jacobi, Jordan and others. The names above mark the main steps, not single inventors.
:::

## Quick check

1. Eigenvalues of $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$? ||| The characteristic polynomial is $(2-\lambda)^2 - 1 = \lambda^2 - 4\lambda + 3 = (\lambda-3)(\lambda-1)$, so the eigenvalues are 3 and 1.
2. If $Av = 5v$, what is $A^2 v$? ||| $A(Av) = A(5v) = 5\,Av = 25\,v$.
3. Can every 2 by 2 matrix be diagonalized with real eigenvectors? ||| No. A 90-degree rotation has no real eigenvector, and the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has too few.
`,
  problems: [
    {
      id: "eigenvalues-diagonalization-largest",
      kind: "numeric",
      level: 1,
      prompt: md`Find the larger eigenvalue of $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.`,
      answer: 3,
      hints: ["Solve $\\det(A - \\lambda I) = 0$.", "$(2-\\lambda)^2 - 1 = 0$."],
      solution: md`$(2-\lambda)^2 = 1$, so $2 - \lambda = \pm 1$ and $\lambda = 1$ or $3$. The larger one is 3. (Eigenvector $(1,1)$: $A(1,1) = (3,3)$.)`,
    },
    {
      id: "eigenvalues-diagonalization-trace",
      kind: "numeric",
      level: 1,
      prompt: md`Without solving for them, what is the sum of the two eigenvalues of $\begin{pmatrix} 6 & 2 \\ 1 & 3 \end{pmatrix}$?`,
      answer: 9,
      hints: ["The sum of the eigenvalues equals the trace, the sum of the diagonal entries."],
      solution: md`The sum of the eigenvalues is the trace, $6 + 3 = 9$. (The characteristic polynomial is $\lambda^2 - 9\lambda + 16$.)`,
    },
    {
      id: "eigenvalues-diagonalization-det",
      kind: "numeric",
      level: 2,
      prompt: md`Find the product of the eigenvalues of $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$.`,
      answer: 10,
      hints: ["The product of the eigenvalues equals the determinant.", "$\\det = ad - bc$."],
      solution: md`$\det A = 4\cdot 3 - 1\cdot 2 = 10$. This matches the eigenvalues $5$ and $2$, since $5 \cdot 2 = 10$.`,
    },
    {
      id: "eigenvalues-diagonalization-power",
      kind: "numeric",
      level: 2,
      prompt: md`For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, the vector $v = (1,1)$ has $Av = 5v$. What is the first entry of $A^3 v$?`,
      answer: 125,
      hints: ["Each use of $A$ multiplies $v$ by 5.", "$A^3 v = 5^3 v$."],
      solution: md`$A^3 v = 5^3 v = 125\,(1,1) = (125, 125)$. The first entry is 125.`,
    },
    {
      id: "eigenvalues-diagonalization-defective",
      kind: "choice",
      level: 3,
      prompt: md`Why can the matrix $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ not be diagonalized?`,
      options: [
        "Its determinant is zero",
        "It has no eigenvalues at all",
        "It has eigenvalue 1 repeated, but only one independent eigenvector",
        "Its entries are not all different",
      ],
      correct: 2,
      hints: ["Find its eigenvalues, then solve $(A - I)v = 0$.", "$A - I = \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$."],
      solution: md`The characteristic polynomial is $(1-\lambda)^2$, so $\lambda = 1$ twice. But $(A - I)v = 0$ forces $y = 0$, so every eigenvector is a multiple of $(1,0)$. There is only one independent eigen-direction, and we need two. Its determinant is 1, not 0.`,
    },
    {
      id: "eigenvalues-diagonalization-diag",
      kind: "choice",
      level: 2,
      prompt: md`$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ has eigenvector $(1,1)$ with eigenvalue 5 and eigenvector $(1,-2)$ with eigenvalue 2. With $P$ having these as columns in this order, what is $D$ in $A = PDP^{-1}$?`,
      options: [
        "$\\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}$",
        "$\\begin{pmatrix}4&0\\\\0&3\\end{pmatrix}$",
        "$\\begin{pmatrix}5&2\\\\0&0\\end{pmatrix}$",
        "$\\begin{pmatrix}5&0\\\\0&2\\end{pmatrix}$",
      ],
      correct: 3,
      hints: ["The eigenvalues go on the diagonal in the same order as their eigenvectors in $P$."],
      solution: md`The first column of $P$ goes with 5, and the second with 2. So $D = \begin{pmatrix}5&0\\0&2\end{pmatrix}$.`,
    },
    {
      id: "eigenvalues-diagonalization-charpoly",
      kind: "symbolic",
      level: 3,
      prompt: md`For $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, write the characteristic polynomial $\det(A - xI)$ as an expression in $x, a, b, c, d$ (use $x$ for the eigenvalue).`,
      answer: "x^2-(a+d)*x+a*d-b*c",
      variables: ["a", "b", "c", "d", "x"],
      hints: ["Compute $(a - x)(d - x) - bc$."],
      solution: md`$\det\begin{pmatrix}a-x & b\\ c & d-x\end{pmatrix} = (a-x)(d-x) - bc = x^2 - (a+d)x + ad - bc$. The middle coefficient is minus the trace and the constant is the determinant.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Eigenvalue equation", tex: "Av=\\lambda v,\\quad v\\neq 0" },
      { name: "Characteristic polynomial (2 by 2)", tex: "\\det(A-\\lambda I)=\\lambda^2-(\\operatorname{tr}A)\\lambda+\\det A" },
      { name: "Diagonalization", tex: "A=PDP^{-1},\\qquad A^n=PD^nP^{-1}" },
      { name: "Trace and determinant", tex: "\\lambda_1+\\lambda_2=\\operatorname{tr}A,\\qquad \\lambda_1\\lambda_2=\\det A" },
    ],
    keyIdeas: [
      "An eigenvector keeps its direction under the matrix and is only stretched by its eigenvalue.",
      "Eigenvalues are the roots of det(A − λI) = 0.",
      "If A has enough independent eigenvectors, A = PDP⁻¹ and A^n = PD^nP⁻¹ is easy to compute.",
      "Real symmetric matrices always diagonalize with real eigenvalues.",
    ],
    pitfalls: [
      "Only a few directions are special; most arrows change direction.",
      "A matrix with a repeated eigenvalue may still fail to diagonalize, like the shear.",
      "Keep the eigenvalues in D in the same order as their eigenvectors in P.",
    ],
  },
  glossary: [
    { term: "eigenvalue", plain: "The number by which a matrix stretches one of its special directions.", definition: "A scalar λ such that Av = λv for some nonzero vector v.", etymology: "Part German: eigen means 'own, characteristic', plus English 'value'.", origin: "The 'eigen' terminology became standard after Hilbert's work on integral equations, around 1904." },
    { term: "eigenvector", plain: "A direction that a matrix only stretches, without turning it.", definition: "A nonzero vector v such that Av is a scalar multiple of v.", etymology: "Part German: eigen means 'own, characteristic', plus English 'vector'." },
    { term: "characteristic polynomial", plain: "The polynomial whose roots are the eigenvalues of a matrix.", definition: "For a square matrix A, the polynomial det(A − λI) in λ.", origin: "Cauchy studied this 'characteristic equation' in 1829." },
    { term: "diagonalization", plain: "Rewriting a matrix in the eigen-directions, where it acts as simple stretches.", definition: "Writing A = PDP⁻¹ with D a diagonal matrix of eigenvalues and P the matrix of eigenvectors.", etymology: "Greek dia, 'across' + gonia, 'angle'; a diagonal joins opposite corners." },
    { term: "Jordan canonical form", plain: "The simplest standard shape that any square matrix can be rewritten into, even when it cannot be diagonalized.", definition: "A block matrix with eigenvalues on the diagonal and 1s directly above them, to which every complex square matrix is similar.", origin: "Camille Jordan, 1870." },
  ],
});
