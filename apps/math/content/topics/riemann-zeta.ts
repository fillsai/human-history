import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "riemann-zeta",
  title: "The Riemann Zeta Function",
  strand: "discrete",
  era: "rigor",
  year: 1859,
  yearNote: "Riemann, On the Number of Primes Less Than a Given Magnitude, 1859.",
  origin: "Bernhard Riemann",
  prerequisites: ["complex-analysis-cauchy", "euler-number-theory"],
  difficulty: 5,
  summary: "Primes and the zeros of a complex function.",
  minutes: 35,
  objectives: [
    "Explain how the zeta function is built from the whole numbers and rewritten with primes.",
    "Compute partial sums and partial Euler products of the zeta function.",
    "Use the statement of the Riemann hypothesis to say what is known and what is open.",
  ],
  lesson: md`
> **In simple words.** Add 1, plus 1/2 to a power, plus 1/3 to the same power, and so on forever. The total depends on the power you pick, and that rule is the zeta function. Euler showed it can be rewritten using only primes. Riemann extended it to stranger powers and tied its zeros to how primes are spread out.

## A sum with a dial

Pick a number $s$ bigger than 1. Add up all the terms

$$\zeta(s) = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \frac{1}{4^s} + \cdots$$

The Greek letter $\zeta$ is called zeta. The number $s$ is the dial: it is the power (also called the exponent) that every whole number is raised to.

For $s = 2$ the terms are $1, \tfrac14, \tfrac19, \tfrac1{16}, \dots$ They shrink fast enough that the total settles near a fixed value. Adding the first million terms gives $1.644933\ldots$ In 1735 Euler showed the exact total is $\tfrac{\pi^2}{6}$. That is a surprise, since the sum has no circles in it.

For $s = 3$ the total is about $1.2020569$. Nobody knows a neat closed form for it. Roger Apéry proved in 1978 that it is irrational (it cannot be written as a fraction).

For $s = 1$ you get $1 + \tfrac12 + \tfrac13 + \cdots$, the harmonic series. It grows without bound. So the sum only makes sense for $s > 1$, at least so far.

## The secret link to primes

A **prime** is a whole number bigger than 1 whose only factors are 1 and itself, such as 2, 3, 5, 7. Every whole number is a product of primes in exactly one way, apart from the order.

Euler noticed in 1737 that this one-way rule lets us rewrite the zeta sum as a product over primes only:

$$\zeta(s) = \prod_{p \text{ prime}} \frac{1}{1 - p^{-s}}.$$

Why? Look at one prime, 2. The fraction $\tfrac{1}{1-2^{-s}}$ is a geometric series (a sum where each term is a fixed multiple of the one before):

$$\frac{1}{1-2^{-s}} = 1 + \frac{1}{2^s} + \frac{1}{4^s} + \frac{1}{8^s} + \cdots$$

Do the same for 3, 5, 7 and so on. Now multiply all these lists together. Each term you get is $\tfrac{1}{(2^a 3^b 5^c \cdots)^s}$. Since every whole number $n$ factors into primes in exactly one way, each $\tfrac{1}{n^s}$ appears exactly once. That is the zeta sum.

**Worked example.** Take $s = 2$ and use only the primes 2 and 3. The factor for 2 is $\tfrac{1}{1-1/4} = \tfrac43$. The factor for 3 is $\tfrac{1}{1-1/9} = \tfrac98$. Their product is $\tfrac43 \cdot \tfrac98 = \tfrac32 = 1.5$. Adding the primes 5, 7, 11 and 13 as well gives about $1.6179$. The true value is $1.6449\ldots$, and each new prime closes part of the gap.

> **Try it.** Use $s = 2$. Multiply your product so far by the factor for 5, which is $\tfrac{1}{1-1/25} = \tfrac{25}{24}$. You should go from $1.5$ to $1.5625$.

One quick use: if there were only finitely many primes, the product would be a fixed finite number even as $s$ gets close to 1. But the sum grows without bound as $s$ gets close to 1. So there must be infinitely many primes. This is a new proof of an old fact.

## Riemann's big step

Bernhard Riemann wrote a short paper in 1859 about how many primes lie below a given size. He let $s$ be a **complex number**. This is a number of the form $a + bi$, where $i \cdot i = -1$. He then used ideas from Cauchy's complex analysis (the study of smooth functions of complex numbers).

The sum $\sum n^{-s}$ only works when the real part $a$ of $s$ is bigger than 1. For other values it blows up. But there is exactly one smooth way to continue the function to nearly every complex number, with just one exception at $s = 1$. This is called **analytic continuation**. Riemann did this and found a mirror rule linking values at $s$ and at $1-s$.

The continued function takes surprising values. For example $\zeta(0) = -\tfrac12$ and $\zeta(-1) = -\tfrac1{12}$. These values do not come from adding up the original sum, which diverges there. They come from the continuation.

## Where the function is zero

A **zero** of the function is an input $s$ where $\zeta(s) = 0$. There are two kinds.

- The *trivial zeros* at $s = -2, -4, -6, \dots$ These come from the mirror rule and are well understood.
- The *non-trivial zeros*. All known ones sit in the "critical strip", which is the set of $s$ with real part between 0 and 1. The first has $s \approx \tfrac12 + 14.1347\,i$.

Riemann guessed that every non-trivial zero has real part exactly $\tfrac12$. This guess is the **Riemann hypothesis**. It is not the function itself. It is a claim about where the zeros lie.

## Why zeros count primes

Riemann found a formula, which von Mangoldt proved in 1895, that counts primes using the zeros. Think of the primes as hidden notes in a chord. The zeros are the places where the chord goes silent, and they tell you how the notes are arranged.

Each zero adds a small wave to the count of primes below $x$. If every zero lies on the line with real part $\tfrac12$, the waves stay as small as possible. Then the count of primes is as regular as it could be.

Computers have checked many trillions of zeros, and all of them lie on that line. That is strong evidence, but it is not a proof. The Clay Mathematics Institute listed the problem as one of its seven Millennium Problems in 2000, with a prize of one million US dollars.

:::detailed
### More precise statements

**Definition and convergence.** For a complex number $s = \sigma + it$ with $\sigma > 1$, the series $\sum_{n\ge1} n^{-s}$ converges absolutely, because $|n^{-s}| = n^{-\sigma}$. It defines a holomorphic function there. The Euler product $\prod_p (1-p^{-s})^{-1}$ converges absolutely in the same region, and equals the series by unique prime factorisation. In particular $\zeta(s) \ne 0$ for $\sigma > 1$, since a convergent product of nonzero factors with absolutely summable terms is nonzero.

**Continuation.** Using the alternating series $\eta(s) = \sum (-1)^{n-1} n^{-s} = (1 - 2^{1-s})\,\zeta(s)$, which converges for $\sigma > 0$, one gets $\zeta$ on the strip $0 < \sigma < 1$ (where $s \ne 1$). The full continuation is a meromorphic function on the whole plane with a single simple pole at $s = 1$, of residue 1. For example $\zeta(\tfrac12) \approx -1.4603545$.

**Functional equation.** Riemann's 1859 paper shows

$$\zeta(s) = 2^s \pi^{s-1} \sin\!\left(\tfrac{\pi s}{2}\right) \Gamma(1-s)\,\zeta(1-s).$$

The factor $\sin(\pi s/2)$ vanishes at $s = -2,-4,\dots$, giving the trivial zeros, since $\zeta(1-s)$ and $\Gamma(1-s)$ are finite there. The non-trivial zeros are symmetric about $\sigma = \tfrac12$ and also about the real axis.

**What the Riemann hypothesis says.** Every zero with $0 < \sigma < 1$ has $\sigma = \tfrac12$. It is equivalent to a bound on how well $\operatorname{Li}(x)$ approximates the number of primes $\pi(x)$ up to $x$: roughly $|\pi(x) - \operatorname{Li}(x)| = O(\sqrt{x}\,\ln x)$ (a form due to von Koch, 1901).

**What is proved.** Hadamard and de la Vallée Poussin independently proved in 1896 that $\zeta(1+it) \ne 0$ for all real $t$. This gives the prime number theorem, $\pi(x) \sim x/\ln x$. Hardy proved in 1914 that infinitely many zeros lie on the line $\sigma=\tfrac12$. It is known that a positive proportion of zeros lie on it (Selberg, 1942). Large computations have checked the hypothesis for a very large initial segment of zeros, but this is not a proof.

**A caution about $-\tfrac1{12}$.** The statement $1+2+3+\cdots = -\tfrac1{12}$ is a loose way of saying $\zeta(-1) = -\tfrac1{12}$. The sum itself diverges. The value belongs to the analytic continuation.

**History.** Euler's work on $\zeta$ at integers goes back to the 1730s, and he treated real $s$ only. The name "zeta" and the symbol $\zeta(s)$ are Riemann's. The 1859 paper is short, and it states several claims without full proof. Most were proved later, and the hypothesis remains open.
:::

## Quick check

1. Why does the sum $1 + \tfrac12 + \tfrac13 + \cdots$ not give a finite value for $\zeta(1)$? ||| It is the harmonic series, which grows without bound, so the original sum only works for $s > 1$.
2. What is the Euler factor for the prime 3 when $s = 2$? ||| $\tfrac{1}{1 - 1/9} = \tfrac98$.
3. What does the Riemann hypothesis claim? ||| Every non-trivial zero of $\zeta$ has real part exactly $\tfrac12$. It is unproved.
`,
  problems: [
    {
      id: "riemann-zeta-partial-product",
      kind: "numeric",
      level: 1,
      prompt: md`Use the Euler product for $\zeta(2)$ with only the primes 2 and 3. What is $\dfrac{1}{1-2^{-2}}\cdot\dfrac{1}{1-3^{-2}}$?`,
      answer: 1.5,
      hints: ["Compute each factor on its own.", "$1 - \\tfrac14 = \\tfrac34$ and $1-\\tfrac19 = \\tfrac89$."],
      solution: md`The factors are $\tfrac43$ and $\tfrac98$. Their product is $\tfrac{4\cdot 9}{3\cdot 8} = \tfrac{36}{24} = \tfrac32 = 1.5$.`,
    },
    {
      id: "riemann-zeta-diverge",
      kind: "choice",
      level: 1,
      prompt: md`For which of these values of $s$ does the sum $1 + 2^{-s} + 3^{-s} + \cdots$ fail to settle on a finite value?`,
      options: ["$s = 2$", "$s = 3$", "$s = 1$", "$s = 10$"],
      correct: 2,
      hints: ["One of these gives the harmonic series."],
      solution: md`At $s=1$ the sum is $1 + \tfrac12 + \tfrac13 + \cdots$, the harmonic series, which grows without bound. For $s = 2, 3, 10$ the sum is finite.`,
    },
    {
      id: "riemann-zeta-factor",
      kind: "numeric",
      level: 2,
      prompt: md`Find the Euler factor $\dfrac{1}{1-p^{-s}}$ for the prime $p = 2$ at $s = 3$. Round to 3 decimals.`,
      answer: 1.143,
      tolerance: 0.001,
      hints: ["$2^{-3} = \\tfrac18$.", "$1 - \\tfrac18 = \\tfrac78$."],
      solution: md`$\dfrac{1}{1 - 1/8} = \dfrac{1}{7/8} = \dfrac87 \approx 1.143$.`,
    },
    {
      id: "riemann-zeta-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the Euler factor of a prime $p$ at $s = 2$, namely $\dfrac{1}{1 - p^{-2}}$, as an expression in $p$.`,
      answer: "1/(1-p^(-2))",
      variables: ["p"],
      hints: ["Substitute $s = 2$ into $\\tfrac{1}{1-p^{-s}}$.", "An equivalent form is $\\dfrac{p^2}{p^2-1}$."],
      solution: md`Putting $s = 2$ into $\tfrac{1}{1-p^{-s}}$ gives $\dfrac{1}{1-p^{-2}}$, which equals $\dfrac{p^2}{p^2-1}$.`,
    },
    {
      id: "riemann-zeta-basel",
      kind: "numeric",
      level: 2,
      prompt: md`Euler showed that $\zeta(2) = \dfrac{\pi^2}{6}$. Compute this value, rounded to 3 decimals.`,
      answer: 1.645,
      tolerance: 0.001,
      hints: ["$\\pi^2 \\approx 9.8696$."],
      solution: md`$\pi^2 \approx 9.8696$, and $9.8696 / 6 \approx 1.6449$, which rounds to $1.645$. This matches the sum of the first million terms, $1.644933\ldots$`,
    },
    {
      id: "riemann-zeta-trivial",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about the continued zeta function is correct?`,
      options: [
        "$\\zeta(-2) = -\\tfrac1{12}$",
        "$\\zeta(-2) = 0$, one of the trivial zeros",
        "$\\zeta(-2) = 1$",
        "$\\zeta$ has no zeros at all",
      ],
      correct: 1,
      hints: ["Recall which points are called trivial zeros.", "The value $-\\tfrac1{12}$ belongs to a different input."],
      solution: md`The trivial zeros are at $s = -2, -4, -6, \dots$, so $\zeta(-2) = 0$. The value $-\tfrac1{12}$ is $\zeta(-1)$.`,
    },
    {
      id: "riemann-zeta-rh",
      kind: "choice",
      level: 3,
      prompt: md`The Riemann hypothesis says that every non-trivial zero $s$ of $\zeta$ has:`,
      options: [
        "real part exactly 1",
        "imaginary part exactly $\\tfrac12$",
        "real part exactly $\\tfrac12$",
        "real part equal to a prime number",
      ],
      correct: 2,
      hints: ["The first known zero is near $\\tfrac12 + 14.13i$."],
      solution: md`The hypothesis says every non-trivial zero lies on the critical line, where the real part is $\tfrac12$. The first zero, near $\tfrac12 + 14.1347i$, fits. The claim is still unproved.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Zeta function (for s > 1)", tex: "\\zeta(s)=\\sum_{n=1}^{\\infty}\\frac{1}{n^{s}}" },
      { name: "Euler product", tex: "\\zeta(s)=\\prod_{p\\ \\text{prime}}\\frac{1}{1-p^{-s}}" },
      { name: "Euler's value", tex: "\\zeta(2)=\\frac{\\pi^2}{6},\\qquad \\zeta(4)=\\frac{\\pi^4}{90}" },
      { name: "Functional equation", tex: "\\zeta(s)=2^{s}\\pi^{s-1}\\sin\\!\\left(\\tfrac{\\pi s}{2}\\right)\\Gamma(1-s)\\,\\zeta(1-s)", note: "Riemann, 1859; valid for all s by continuation." },
    ],
    keyIdeas: [
      "The zeta sum works for real s greater than 1; Riemann extended it to complex s, except for a pole at s = 1.",
      "Unique prime factorisation turns the sum over all n into a product over primes.",
      "Non-trivial zeros lie in the strip 0 < Re(s) < 1; the Riemann hypothesis says they all have Re(s) = 1/2.",
      "Zeros control the fine detail of how many primes lie below x.",
    ],
    pitfalls: [
      "The Riemann hypothesis is a claim about the zeros, not the definition of zeta.",
      "1 + 2 + 3 + … does not equal −1/12; only the continued value ζ(−1) does.",
      "Checking many zeros by computer is evidence, not a proof.",
    ],
  },
  glossary: [
    { term: "Riemann zeta function", plain: "The function that adds up one over every whole number raised to a power, then continues to complex powers.", definition: "ζ(s) = Σ n^(−s) for Re(s) > 1, extended by analytic continuation to all complex s except s = 1.", etymology: "Zeta is the sixth letter of the Greek alphabet.", origin: "The notation ζ(s) was introduced by Riemann in 1859; Euler studied the real case in the 1730s." },
    { term: "Riemann hypothesis", plain: "The unproved guess that all the interesting zeros of the zeta function lie on one straight line.", definition: "Every non-trivial zero of ζ(s) has real part exactly 1/2.", origin: "Stated by Riemann in 1859 as a likely guess; still open, and listed as a Millennium Problem in 2000." },
    { term: "analytic continuation", plain: "The one smooth way of stretching a function to inputs where its first formula stops working.", definition: "The unique extension of a holomorphic function to a larger domain, when one exists.", etymology: "Analytic from Greek analysis, 'a loosening up'; continuation from Latin continuare, 'to join together'." },
    { term: "critical strip", plain: "The band of complex numbers whose real part lies between 0 and 1, where the interesting zeros of zeta live.", definition: "The set of complex s with 0 < Re(s) < 1; all non-trivial zeros of ζ lie in it." },
  ],
});
