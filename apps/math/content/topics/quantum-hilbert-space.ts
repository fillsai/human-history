import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "quantum-hilbert-space",
  title: "Mathematical Foundations of Quantum Mechanics",
  strand: "analysis",
  era: "modern",
  year: 1932,
  yearNote: "von Neumann, Mathematische Grundlagen der Quantenmechanik, 1932.",
  origin: "John von Neumann",
  prerequisites: ["hilbert-spaces"],
  difficulty: 5,
  summary: "States as vectors, observables as operators.",
  minutes: 35,
  objectives: [
    "Explain how a quantum state is an arrow of length 1 and how a measurable quantity is an operator.",
    "Compute the probabilities of two measurement results from a state and a basis.",
    "Use the expected-value formula to find the average result of a measurement.",
  ],
  lesson: md`
> **In simple words.** In von Neumann's 1932 book, the state of a quantum system is an arrow of length 1 in a special space. Each thing you can measure is an operation on such arrows. The squared size of a part of the arrow gives the chance of a particular result.

## The state is an arrow

Take the simplest quantum system: one that has only two possible results when you measure it. Physicists call it a two-level system, or a qubit. A spinning electron, measured along one direction, is a standard example, with results "up" and "down".

Its **state** is an arrow $\psi$ with two numbers, $\psi = (a, b)$, and it must have length 1:

$$a^2 + b^2 = 1.$$

(For real physics the numbers may be complex. We keep them real here to keep the arithmetic simple.) A quantum system with infinitely many results uses the same idea, but with infinitely long lists. That is why von Neumann used Hilbert spaces, the spaces of such lists with lengths, angles and no holes.

The arrows $e_1 = (1,0)$ and $e_2 = (0,1)$ stand for the two definite results. They are at right angles to each other, and each has length 1.

## Measuring: squares give chances

Take the state $\psi = (\tfrac35, \tfrac45)$. Check the length: $\tfrac{9}{25} + \tfrac{16}{25} = 1$. Good.

The rule for measurement is called the **Born rule**, after Max Born, who proposed it in 1926. It says: the chance of result $k$ is the square of the part of $\psi$ along $e_k$.

- Chance of "up": $(\tfrac35)^2 = \tfrac9{25} = 0.36$.
- Chance of "down": $(\tfrac45)^2 = \tfrac{16}{25} = 0.64$.

The two chances add to 1, as they must. Length 1 is exactly what makes this work.

The arrow is not a hidden direction that the electron secretly has. It is a short way to hold all the chances of all possible measurements.

## Observables are operators

A thing you can measure, such as spin, position or energy, is called an **observable**. Von Neumann described each observable as an **operator**: a rule that turns one arrow into another. For two results, an operator is a matrix (a table of numbers). Take

$$A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}.$$

It leaves $e_1$ alone and flips the sign of $e_2$. So the arrow $e_1$ is a special arrow with $Ae_1 = 1\cdot e_1$, and $e_2$ has $Ae_2 = -1\cdot e_2$. The numbers $+1$ and $-1$ are the **eigenvalues** (the allowed results of the measurement), and $e_1, e_2$ are the matching special arrows.

The **average result** over many repeated measurements of the same state is

$$\langle A\rangle = (+1)(0.36) + (-1)(0.64) = -0.28.$$

## Another measurement of the same state

Now measure a different quantity with the matrix $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Its special arrows are $u = \tfrac{1}{\sqrt2}(1,1)$ with result $+1$, and $w = \tfrac1{\sqrt2}(1,-1)$ with result $-1$. They are also at right angles and have length 1.

The part of $\psi$ along $u$ is $\tfrac{1}{\sqrt2}\left(\tfrac35 + \tfrac45\right) = \tfrac{7}{5\sqrt2}$. Its square is $\tfrac{49}{50} = 0.98$.

The part along $w$ is $\tfrac{1}{\sqrt2}\left(\tfrac35 - \tfrac45\right) = -\tfrac{1}{5\sqrt2}$. Its square is $\tfrac1{50} = 0.02$.

The chances add to 1. The average result is $0.98 - 0.02 = 0.96$. The same state gives sharp odds for $B$ but not for $A$. You cannot make both measurements sharp at once. That is the heart of quantum uncertainty.

> **Try it.** Use $\psi = (1, 0)$. Find the chances of $+1$ and $-1$ for the matrix $B$. Each should be $\tfrac12$. So a state that is certain for $A$ is a pure coin flip for $B$.

## Where this came from

In 1925 and 1926 Werner Heisenberg, Max Born and Pascual Jordan developed matrix mechanics, and Erwin Schrödinger developed wave mechanics. Paul Dirac's 1930 book gave a third, flexible account. These looked different, and some of the rules were loosely stated. John von Neumann, working at Göttingen with David Hilbert, put them in one frame in the late 1920s. His book *Mathematische Grundlagen der Quantenmechanik* (1932) used Hilbert space as the setting and operators as observables. The mathematical equivalence of Heisenberg's and Schrödinger's pictures had been argued earlier by Schrödinger himself and others, so the credit for the unification is shared.

:::detailed
### A closer look

**The postulates, in von Neumann's form.**
1. The states of a system are the unit vectors (up to a phase factor of modulus 1) of a complex separable Hilbert space $\mathcal H$. Equivalently, one may use density operators for mixed states.
2. Observables are self-adjoint operators $A$ on $\mathcal H$. Self-adjoint means $\langle Ax, y\rangle = \langle x, Ay\rangle$ and the domain of $A$ equals the domain of its adjoint; for a finite matrix this means $A = A^\dagger$, the conjugate transpose.
3. By the spectral theorem, $A$ has a spectral decomposition. In the finite case $A = \sum_k \lambda_k P_k$ with $P_k$ the orthogonal projection onto the eigenspace of $\lambda_k$. The possible results are the spectrum of $A$.
4. (Born rule) Measuring $A$ in the state $\psi$ gives $\lambda_k$ with probability $\|P_k\psi\|^2 = \langle\psi, P_k\psi\rangle$. The mean is $\langle\psi, A\psi\rangle$.
5. (Projection postulate) After the result $\lambda_k$, the state is $P_k\psi/\|P_k\psi\|$.
6. Between measurements the state evolves by $\psi(t) = e^{-iHt/\hbar}\psi(0)$ with a self-adjoint Hamiltonian $H$. Stone's theorem (1930) shows that such unitary groups correspond to self-adjoint generators.

**Check of the example.** For $A = \mathrm{diag}(1,-1)$ and $\psi = (\tfrac35,\tfrac45)$: $\langle\psi, A\psi\rangle = \tfrac9{25} - \tfrac{16}{25} = -\tfrac{7}{25} = -0.28$. For $B$ the mean is $\langle\psi, B\psi\rangle = 2\cdot\tfrac35\cdot\tfrac45 = \tfrac{24}{25} = 0.96$, which matches $0.98 - 0.02$.

**Why infinite dimensions.** Position $x$ and momentum $p$ satisfy $[x,p] = i\hbar$ ($xp - px = i\hbar$). No pair of finite matrices can satisfy this, since the trace of a commutator is zero but the trace of $i\hbar I$ is not. So the state space must be infinite-dimensional, for example $L^2(\mathbb R)$. There $x$ is multiplication by $x$ and $p = -i\hbar\, d/dx$. Both are unbounded, defined only on a dense domain, and care about domains of self-adjointness is a main contribution of von Neumann's operator theory. Both are not defined on all of $L^2$.

**Incompatible observables.** If $AB \ne BA$ the two cannot in general be sharp at once. The Robertson inequality $\Delta A\,\Delta B \ge \tfrac12 |\langle [A,B]\rangle|$ is a precise form.

**Hidden variables.** Von Neumann's book contains an argument that hidden-variable theories reproducing quantum predictions are impossible. John Bell argued in 1966 that one of its assumptions (additivity of expectation values for non-commuting observables) is too strong. Grete Hermann had raised a similar objection in 1935. How serious the flaw is, and whether von Neumann's argument was "wrong" or merely limited, is still debated by historians and physicists. This lesson does not take a side.

**What is not claimed.** Interpretation questions (what a measurement is, whether the state collapses) are not settled by this formalism. Only the mathematical frame is described. Relativistic quantum theory and quantum field theory need more structure.
:::

## Quick check

1. A state is $(\tfrac35, \tfrac45)$. What is the chance of the second result? ||| $(\tfrac45)^2 = \tfrac{16}{25} = 0.64$.
2. Why must a state arrow have length 1? ||| So that the squared parts, which are the chances of all the results, add up to 1.
3. In von Neumann's picture, what represents a measurable quantity such as energy? ||| An operator (a self-adjoint operator) acting on the state arrows, whose eigenvalues are the possible results.
`,
  problems: [
    {
      id: "quantum-hilbert-space-chance-up",
      kind: "numeric",
      level: 1,
      prompt: md`A two-result system is in the state $\psi = (\tfrac35, \tfrac45)$. Measure it in the basis $e_1=(1,0)$, $e_2=(0,1)$. What is the probability of the result belonging to $e_1$? Give a decimal.`,
      answer: 0.36,
      hints: ["The probability is the square of the component along $e_1$.", "The component is $\\tfrac35$."],
      solution: md`The component along $e_1$ is $\tfrac35$, and its square is $\tfrac9{25} = 0.36$.`,
    },
    {
      id: "quantum-hilbert-space-squared-part",
      kind: "choice",
      level: 1,
      prompt: md`In the Born rule, what gives the probability of a particular result?`,
      options: [
        "The length of the whole state arrow.",
        "The number of times you have measured.",
        "The size of the smallest component of the arrow.",
        "The squared size of the part of the state arrow along that result's special arrow.",
      ],
      correct: 3,
      hints: ["The whole state has length 1, and the chances must add to 1."],
      solution: md`The probability of a result is the square of the component of the state along the matching special arrow. The whole length is always 1, so it is not itself a chance.`,
    },
    {
      id: "quantum-hilbert-space-mean-result",
      kind: "numeric",
      level: 2,
      prompt: md`For $\psi = (\tfrac35, \tfrac45)$ and $A = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, the results are $+1$ with probability $0.36$ and $-1$ with probability $0.64$. Find the average result $\langle A\rangle$.`,
      answer: -0.28,
      tolerance: 0.005,
      hints: ["Multiply each result by its probability and add.", "$(+1)(0.36) + (-1)(0.64)$."],
      solution: md`$\langle A\rangle = 0.36 - 0.64 = -0.28$.`,
    },
    {
      id: "quantum-hilbert-space-normalise",
      kind: "numeric",
      level: 2,
      prompt: md`The arrow $(1, 2)$ is not of length 1. Rescale it to length 1, then find the probability of the result along $e_1 = (1,0)$. Give a decimal.`,
      answer: 0.2,
      hints: ["The length of $(1,2)$ is $\\sqrt{1^2+2^2}$.", "Divide each entry by the length, then square the first entry."],
      solution: md`The length is $\sqrt5$, so the unit arrow is $(\tfrac1{\sqrt5}, \tfrac2{\sqrt5})$. The probability along $e_1$ is $\left(\tfrac1{\sqrt5}\right)^2 = \tfrac15 = 0.2$.`,
    },
    {
      id: "quantum-hilbert-space-angle-state",
      kind: "symbolic",
      level: 2,
      prompt: md`A state is $\psi = (\cos x, \sin x)$. Write the probability of the result along $e_2 = (0,1)$ in terms of $x$.`,
      answer: "sin(x)^2",
      variables: ["x"],
      hints: ["The component along $e_2$ is $\\sin x$.", "The probability is its square."],
      solution: md`The component along $e_2$ is $\sin x$, so the probability is $\sin^2 x$. (The probability along $e_1$ is $\cos^2 x$, and $\cos^2x + \sin^2x = 1$.)`,
    },
    {
      id: "quantum-hilbert-space-which-observable",
      kind: "choice",
      level: 3,
      prompt: md`Observables are represented by self-adjoint operators. For real $2\times2$ matrices this means the matrix equals its transpose (it is symmetric). Which matrix can represent an observable?`,
      options: [
        "$\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$",
        "$\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$",
        "$\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$",
        "$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$",
      ],
      correct: 2,
      hints: ["Swap rows and columns of each matrix and compare with the original."],
      solution: md`Only $\begin{pmatrix}2&1\\1&3\end{pmatrix}$ equals its transpose. The others change when rows and columns are swapped.`,
    },
    {
      id: "quantum-hilbert-space-other-basis",
      kind: "numeric",
      level: 3,
      prompt: md`The state is $\psi = (\tfrac35, \tfrac45)$. Measure in the basis $u = \tfrac1{\sqrt2}(1,1)$, $w = \tfrac1{\sqrt2}(1,-1)$. What is the probability of the result belonging to $u$? Give a decimal.`,
      answer: 0.98,
      tolerance: 0.001,
      hints: ["The component along $u$ is the inner product $\\langle u,\\psi\\rangle$.", "$\\langle u,\\psi\\rangle = \\tfrac1{\\sqrt2}\\left(\\tfrac35+\\tfrac45\\right)$."],
      solution: md`$\langle u,\psi\rangle = \tfrac1{\sqrt2}\cdot\tfrac75 = \tfrac{7}{5\sqrt2}$. Squaring gives $\tfrac{49}{50} = 0.98$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "State of length 1", tex: "\\|\\psi\\|^2 = |a|^2+|b|^2 = 1" },
      { name: "Born rule", tex: "P(\\lambda_k) = |\\langle e_k,\\psi\\rangle|^2" },
      { name: "Average result", tex: "\\langle A\\rangle = \\langle\\psi, A\\psi\\rangle = \\sum_k \\lambda_k P(\\lambda_k)" },
      { name: "Position and momentum", tex: "xp - px = i\\hbar" },
    ],
    keyIdeas: [
      "A quantum state is a unit-length arrow in a Hilbert space.",
      "An observable is a self-adjoint operator, and its eigenvalues are the possible results.",
      "Squared parts of the state along the special arrows give the probabilities, which sum to 1.",
      "Different observables use different sets of special arrows, so the same state can be sharp for one and random for another.",
    ],
    pitfalls: [
      "The state arrow does not point to a hidden value; it encodes the chances of measurement results.",
      "Probabilities come from squares of components, not from the components themselves.",
      "A state must be rescaled to length 1 before you read off probabilities.",
    ],
  },
  glossary: [
    { term: "observable", plain: "A quantity that you can measure, such as position or energy.", definition: "A self-adjoint operator on the state space whose eigenvalues are the possible measured values.", etymology: "Latin observare, 'to watch, attend to'." },
    { term: "Born rule", plain: "The rule that the chance of a result is the square of the matching part of the state.", definition: "The probability of result k is the squared size of the projection of the state onto the eigenspace for k.", origin: "Proposed by Max Born in 1926." },
    { term: "self-adjoint operator", plain: "An operator that treats two arrows symmetrically, and so has real measurement results.", definition: "An operator A with <Ax,y> = <x,Ay> (and matching domains), whose eigenvalues are real numbers.", etymology: "'Adjoint' is from Latin adjungere, 'to join to'." },
    { term: "quantum state", plain: "An arrow of length 1 that holds all the chances for measurements on a system.", definition: "A unit vector (up to a phase) in a complex Hilbert space, or more generally a density operator." },
  ],
});
