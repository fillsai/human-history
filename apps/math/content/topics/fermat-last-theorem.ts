import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fermat-last-theorem",
  title: "Fermat's Last Theorem",
  strand: "discrete",
  era: "modern",
  year: 1995,
  yearNote: "Wiles announced in 1993, fixed with Taylor, published 1995.",
  origin: "Andrew Wiles",
  prerequisites: ["elliptic-curves", "algebraic-number-theory", "fermat-number-theory"],
  difficulty: 5,
  summary: "Solved after 358 years.",
  minutes: 35,
  objectives: [
    "Explain what Fermat's Last Theorem says and why n = 2 is different.",
    "Compute with small cases to check that sums of two cubes are not cubes.",
    "Use the outline of the proof to say how elliptic curves and modular forms enter.",
  ],
  lesson: md`
> **In simple words.** For squares, many whole-number sums work, like $3^2 + 4^2 = 5^2$. Fermat said that for cubes and all higher powers, no such sum exists. Nobody could prove it for 358 years. Andrew Wiles finally did, with help from Richard Taylor, using very deep modern mathematics.

## A pattern that works only once

Start with squares. Take 3, 4 and 5. Then $3^2 + 4^2 = 9 + 16 = 25 = 5^2$. There are infinitely many such triples of whole numbers, like $(5, 12, 13)$ and $(8, 15, 17)$.

Now try cubes. Does a cube plus a cube ever make a cube? Check a few cases. $1^3 + 2^3 = 9$, which is not a cube. $3^3 + 4^3 = 27 + 64 = 91$. The nearest cubes are $64$ and $125$, so 91 is not one. $6^3 + 8^3 = 216 + 512 = 728$. That is very close to $9^3 = 729$, but it misses by exactly 1.

You can keep searching forever and never find a hit. Fermat's claim is that you never will.

## The statement

Let $n$ be a whole number. Fermat's Last Theorem (a statement that has now been proved) says:

$$a^n + b^n = c^n$$

has no solution with $a$, $b$, $c$ positive whole numbers when $n$ is bigger than 2.

The words "positive whole numbers" matter. Zero gives boring solutions, such as $0^3 + 5^3 = 5^3$. So we ask for $a$, $b$ and $c$ all bigger than 0. Allowing fractions does not add anything new either. If $a$, $b$, $c$ were fractions, multiply them all by a common bottom number to get whole numbers.

## Fermat's margin

Pierre de Fermat was a French lawyer who did mathematics for pleasure. Around 1637 he was reading a Latin edition of the *Arithmetica*, an old book by the Greek writer Diophantus. Next to a problem about splitting a square into two squares, he wrote a note in the margin. He said that cubes and higher powers cannot be split like that. He added that he had a wonderful proof, but the margin was too small to hold it.

We know this note only because Fermat's son Samuel printed it in 1670, in a new edition of the book. The result was called a "last" theorem because it was the last of Fermat's many claims that nobody had settled.

Almost nobody thinks Fermat really had a complete proof. The method that Wiles used needs tools invented centuries later. Fermat may have believed he had a proof that was in fact flawed.

## A long chase

Mathematicians attacked one power at a time.

- Fermat himself proved the case $n = 4$ using a trick called infinite descent. Assume a solution exists, then show a smaller one exists, and a smaller one still, which cannot go on forever.
- Leonhard Euler gave a proof for $n = 3$ in the 1700s. His first version had a gap that was later repaired.
- Dirichlet and Legendre settled $n = 5$ in the 1820s. Gabriel Lamé did $n = 7$ in 1839.

You do not need every power. Suppose a solution existed for $n = 6$. Then $(a^2)^3 + (b^2)^3 = (c^2)^3$ would be a solution for $n = 3$. So it is enough to prove the claim for $n = 4$ and for odd prime numbers (numbers like 3, 5, 7, 11 that only divide by 1 and themselves). But there are infinitely many primes, so the case-by-case approach can never finish.

Sophie Germain found a general method in the early 1800s that covered many primes at once. Ernst Kummer in the 1840s invented new kinds of numbers to push much further. Computers later checked huge numbers of cases. None of this proved the claim for all $n$.

## The surprising bridge

The breakthrough came from a different direction. An **elliptic curve** (a smooth curve given by an equation like $y^2 = x^3 + ax + b$) is a shape that mathematicians can study with tools from many areas.

In the 1950s, Yutaka Taniyama and Goro Shimura suggested a deep link. They said every elliptic curve with rational coefficients is secretly tied to a special kind of very symmetric function called a modular form. This became known as the modularity conjecture, and nobody could prove it.

In 1984 Gerhard Frey noticed something strange. If Fermat's equation had a solution with $n = p$, one could build an elliptic curve from it, which is now called a Frey curve. It would be so unusual that it could not match any modular form. Jean-Pierre Serre made this precise, and in 1986 Kenneth Ribet proved the key step.

So the logic became:

1. If a solution to Fermat's equation exists, then a Frey curve exists.
2. A Frey curve cannot be tied to a modular form.
3. If the modularity conjecture were true for that curve, step 2 would be impossible.
4. So no solution exists.

Andrew Wiles, a British mathematician at Princeton, worked in secret for about seven years. He proved the modularity claim for a large family of elliptic curves, which is enough for every Frey curve. In June 1993 he announced the result at a conference in Cambridge. Reviewers then found a gap in the argument. In 1994 Wiles and his former student Richard Taylor repaired it. The paper appeared in 1995.

> **Try it.** Pick any two cubes from this list, add them, and check whether the sum is a cube. Cubes up to $10^3$ are 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000. You will never get a hit, in line with the theorem.

:::detailed
### Precise statements

**Fermat's Last Theorem.** For every integer $n \ge 3$ there are no positive integers $a, b, c$ with $a^n + b^n = c^n$.

**Reductions.** If $n$ has an odd prime factor $p$, write $n = pm$. A solution for $n$ gives the solution $(a^m, b^m, c^m)$ for $p$. If $n$ has no odd prime factor, then $n$ is a power of 2 and is divisible by 4 when $n \ge 4$, so it reduces to $n = 4$. So it suffices to treat $n = 4$ and odd primes $p$. We may also assume $\gcd(a,b,c) = 1$, and then the numbers are pairwise coprime.

**The case $n = 4$.** Fermat's descent actually shows the stronger statement that $x^4 + y^4 = z^2$ has no solution in positive integers. Given a solution with smallest $z$, one builds from it another with smaller $z$, a contradiction.

### The Frey curve

Suppose $a^p + b^p = c^p$ with $p \ge 5$ prime, and $a, b, c$ pairwise coprime positive integers. Frey considered the elliptic curve

$$E:\ y^2 = x\,(x - a^p)\,(x + b^p).$$

Its discriminant is $16\,(abc)^{2p}$, a perfect $2p$-th power up to a factor of 16. This makes the curve semistable (it has only the mildest kind of bad reduction) and very unusually ramified.

### Modularity and Ribet's theorem

An elliptic curve over the rational numbers is called **modular** if its counting data (how many points it has modulo each prime) match the Fourier coefficients of a weight-2 cusp form for some congruence subgroup $\Gamma_0(N)$. The Taniyama-Shimura-Weil conjecture says that every such curve is modular.

Ribet proved the epsilon conjecture of Serre, which implies that a Frey curve built from a solution of Fermat's equation could not be modular. So the modularity of semistable curves implies Fermat's Last Theorem.

### What Wiles proved

Wiles proved that every semistable elliptic curve over the rationals is modular. His method compares two kinds of Galois representations (ways that the symmetries of the rational numbers act on the points of the curve). He showed that a certain deformation ring equals a Hecke algebra, a result called an "R = T" theorem. The first 1993 proof had a gap in an Euler-system argument. Wiles and Taylor closed it in 1994 by replacing that step with a Hecke-algebra argument that Wiles had tried earlier.

The full modularity theorem, for all elliptic curves over the rationals, was completed in 2001 by Breuil, Conrad, Diamond and Taylor, building on Wiles's work.

### Counting the years

From 1637 (the approximate date of the margin note) to 1995 is 358 years. The note itself is undated, so the 1637 date is an estimate from when Fermat is thought to have read the book.
:::

## Quick check

1. Is $5^3 + 6^3$ a cube? ||| $125 + 216 = 341$. The nearest cubes are $343 = 7^3$ and $216$, so 341 is not a cube.
2. Why can a case like $n = 6$ be skipped? ||| A solution for $n = 6$ would give a solution for $n = 3$, by squaring each number: $(a^2)^3 + (b^2)^3 = (c^2)^3$. So proving $n = 3$ covers it.
3. Who finally proved the theorem, and when was it published? ||| Andrew Wiles, with Richard Taylor's help on the repair. It was published in 1995.
`,
  problems: [
    {
      id: "fermat-last-theorem-years",
      kind: "numeric",
      level: 1,
      prompt: md`Fermat's margin note is traditionally placed around 1637, and the proof by Wiles and Taylor was published in 1995. How many years is that?`,
      answer: 358,
      hints: ["Subtract the two years."],
      solution: md`$1995 - 1637 = 358$ years.`,
    },
    {
      id: "fermat-last-theorem-near-miss",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $9^3 - (6^3 + 8^3)$.`,
      answer: 1,
      hints: [
        "Find $6^3 = 216$ and $8^3 = 512$ first.",
        "Compute $9^3 = 729$.",
      ],
      solution: md`$6^3 = 216$, $8^3 = 512$, so the sum is $728$. And $9^3 = 729$. The difference is $729 - 728 = 1$. It is a near miss, not a solution.`,
    },
    {
      id: "fermat-last-theorem-square-triple",
      kind: "numeric",
      level: 1,
      prompt: md`For $n = 2$ there are solutions. Find the whole number $c$ with $5^2 + 12^2 = c^2$.`,
      answer: 13,
      hints: ["Compute $25 + 144$."],
      solution: md`$25 + 144 = 169 = 13^2$, so $c = 13$.`,
    },
    {
      id: "fermat-last-theorem-which-n",
      kind: "choice",
      level: 1,
      prompt: md`For which exponent does $a^n + b^n = c^n$ have solutions in positive whole numbers?`,
      options: ["$n = 3$", "$n = 4$", "$n = 2$", "$n = 5$"],
      correct: 2,
      hints: ["Think of $3, 4, 5$."],
      solution: md`$3^2 + 4^2 = 5^2$ works for $n = 2$. By Fermat's Last Theorem no solution exists for $n = 3, 4, 5, \ldots$`,
    },
    {
      id: "fermat-last-theorem-reduction",
      kind: "choice",
      level: 2,
      prompt: md`Why does it suffice to prove the theorem for $n = 4$ and for odd prime exponents $p$?`,
      options: [
        "Because every $n \\ge 3$ is a prime number itself",
        "Because $n = pm$ gives a solution for $p$ via $a^m, b^m, c^m$",
        "Because even exponents are always impossible",
        "Because larger exponents have more solutions",
      ],
      correct: 1,
      hints: ["Write $a^{pm} = (a^m)^p$."],
      solution: md`If $a^{pm} + b^{pm} = c^{pm}$, then $(a^m)^p + (b^m)^p = (c^m)^p$ is a solution for exponent $p$. Any $n \ge 3$ is divisible by 4 or by an odd prime, so those cases cover everything.`,
    },
    {
      id: "fermat-last-theorem-bridge",
      kind: "choice",
      level: 3,
      prompt: md`Which statement best describes the link used in the proof?`,
      options: [
        "A solution would give a non-modular elliptic curve, which Wiles ruled out",
        "A solution would give a circle with a rational radius that Wiles then constructed",
        "Computers checked every exponent one by one, all the way to infinity",
        "Euler's proof for $n=3$ extends to all $n$",
      ],
      correct: 0,
      hints: ["Recall the Frey curve and Ribet's theorem."],
      solution: md`The proof is by contradiction. A solution would give a Frey curve. Ribet showed it could not be modular. Wiles (with Taylor) proved enough modularity to rule that out.`,
    },
    {
      id: "fermat-last-theorem-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`If $a^3 + b^3 = c^3$ with $c > 0$, write $c$ in terms of $a$ and $b$ (as a real number, not necessarily whole).`,
      answer: "(a^3+b^3)^(1/3)",
      variables: ["a", "b"],
      hints: ["Take the cube root of both sides."],
      solution: md`$c^3 = a^3 + b^3$, so $c = (a^3 + b^3)^{1/3}$. For whole numbers $a$ and $b$ this value is never a whole number, by the $n = 3$ case.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Fermat's Last Theorem", tex: "a^n + b^n = c^n \\text{ has no solution in positive integers for } n \\ge 3" },
      { name: "Square case", tex: "3^2 + 4^2 = 5^2" },
      { name: "Frey curve", tex: "y^2 = x(x - a^p)(x + b^p)" },
      { name: "Reduction", tex: "a^{pm} + b^{pm} = c^{pm} \\Rightarrow (a^m)^p + (b^m)^p = (c^m)^p" },
    ],
    keyIdeas: [
      "n = 2 has infinitely many solutions; every n of 3 or more has none.",
      "Only n = 4 and odd primes need proving, because other cases reduce to them.",
      "The proof links a hypothetical solution to an elliptic curve that cannot be modular, and Wiles proved enough modularity to exclude it.",
    ],
    pitfalls: [
      "Fermat's margin note is not a proof we have. Nobody knows what he had in mind.",
      "A near miss like $6^3 + 8^3 = 729 - 1$ is not a solution.",
      "Wiles did not prove the theorem alone. The 1994 repair was joint work with Taylor.",
    ],
  },
  glossary: [
    { term: "Fermat equation", plain: "The equation with a power of one number plus a power of another equal to a power of a third.", definition: "The equation $a^n + b^n = c^n$ in positive integers, for a given exponent $n$." },
    { term: "Frey curve", plain: "A special elliptic curve built from a pretend solution of Fermat's equation.", definition: "For a hypothetical solution $a^p + b^p = c^p$, the curve $y^2 = x(x-a^p)(x+b^p)$.", origin: "Introduced by Gerhard Frey in 1984; the key property was proved by Ribet in 1986 after a conjecture of Serre." },
    { term: "modular form", plain: "A function with a huge amount of symmetry that shows up in number theory.", definition: "A holomorphic function on the upper half-plane that transforms in a fixed way under a group of fractional-linear maps.", etymology: "'Modular' from Latin modulus, 'small measure', via the modular group." },
    { term: "modularity conjecture", plain: "The claim that every elliptic curve with rational coefficients is tied to a modular form.", definition: "The Taniyama-Shimura-Weil conjecture: every elliptic curve over the rationals is modular.", origin: "Suggested by Taniyama and Shimura in the 1950s and made precise by Weil in the 1960s; proved in full in 2001." },
  ],
});
