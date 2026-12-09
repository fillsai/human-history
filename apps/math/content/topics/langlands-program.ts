import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "langlands-program",
  title: "The Langlands Program",
  strand: "discrete",
  era: "modern",
  year: 1967,
  yearNote: "Langlands' letter to Weil, 1967.",
  origin: "Robert Langlands",
  prerequisites: ["galois-theory", "elliptic-curves", "lie-groups"],
  difficulty: 5,
  summary: "A grand unification of number theory and analysis.",
  minutes: 40,
  objectives: [
    "Explain the Langlands program as a web of conjectures linking equations to symmetric waves.",
    "Compute the count of solutions mod p of an equation and the number $a_p$ it defines.",
    "Use the class-field-theory example to predict how $x^2+1$ factors modulo a prime.",
  ],
  lesson: md`
> **In simple words.** The Langlands program is a web of conjectures (educated guesses that are not proved) linking two distant parts of mathematics. One part studies equations in whole numbers and remainders. The other studies waves with a lot of symmetry. It began in a 1967 letter from Robert Langlands to André Weil, and parts of it are proved while much is open.

## Two languages for one story

Imagine two languages that were thought to be unrelated. Then someone finds a dictionary: every word in one has a matching word in the other. The Langlands program is a search for a dictionary like that.

- **Side one: equations.** Pick an equation with whole-number coefficients. For each prime $p$, ask how the equation behaves when we only keep remainders on division by $p$. A prime is a number like 2, 3, 5 or 7, divisible only by 1 and itself. This is the world of number theory.
- **Side two: waves.** Some special functions repeat in a very regular way, a bit like waves on a circle. They have huge symmetry and are studied with tools from analysis (the mathematics of limits and smooth change).

The conjectures say that the data from side one match the data from side two, prime by prime. When that is proved in a case, hard facts about equations follow from facts about waves, and the other way around.

## The simplest dictionary entry

Take the equation $x^2 + 1 = 0$. Over the ordinary numbers it has no solution, but it has the two solutions $i$ and $-i$ if we allow complex numbers. Swapping $i$ and $-i$ is a symmetry of the situation. Galois theory (the study of the symmetries of the solutions of an equation) records exactly this.

Now work with remainders. For each odd prime $p$, ask: does $x^2 + 1$ have a root mod $p$? That means: is there a number $x$ with $x^2 + 1$ leaving remainder 0 when divided by $p$?

| Prime $p$ | Is there $x$ with $x^2 \equiv -1 \pmod p$? | $p \bmod 4$ |
|---|---|---|
| 3 | No | 3 |
| 5 | Yes, $x = 2$ since $4 + 1 = 5$ | 1 |
| 7 | No (squares mod 7 are 0, 1, 2, 4) | 3 |
| 13 | Yes, $x = 5$ since $25 + 1 = 26 = 2 \cdot 13$ | 1 |
| 17 | Yes, $x = 4$ since $16 + 1 = 17$ | 1 |

The pattern is that the answer is yes exactly when $p$ leaves remainder 1 on division by 4. This is a known theorem, going back to Fermat and Euler.

Look at what happened. The question on the equation side (does $x^2+1$ split mod $p$?) is answered by a very simple rule on the other side (what is $p$ mod 4?). The rule is a function that depends only on the remainder of $p$ mod 4. This is the first rung of the Langlands ladder, and it was known long before Langlands. It is called **class field theory**, and it generalises a famous law of Gauss about which numbers are squares modulo a prime.

> **Try it.** Is there a number $x$ with $x^2 + 1$ divisible by 29? Since $29 = 4 \cdot 7 + 1$, the rule says yes. Indeed $12^2 + 1 = 145 = 5 \cdot 29$.

## A deeper entry: elliptic curves and modular forms

An **elliptic curve** is a curve given by an equation like $y^2 + y = x^3 - x^2$. For each prime $p$, count the number $N_p$ of pairs $(x, y)$ of remainders mod $p$ that satisfy it. Then define the number

$$a_p = p - N_p.$$

(This is $p + 1$ minus the number of points, once we include one extra "point at infinity".)

Here are the first values for this curve.

| $p$ | $N_p$ | $a_p = p - N_p$ |
|---|---|---|
| 2 | 4 | $-2$ |
| 3 | 4 | $-1$ |
| 5 | 4 | $1$ |
| 7 | 9 | $-2$ |

**Worked example for $p = 2$.** The remainders are $0$ and $1$. For $x = 0$, the equation is $y^2 + y = 0$, true for $y = 0$ and $y = 1$ (since $1 + 1 = 2 \equiv 0$). For $x = 1$, we get $y^2 + y = 1 - 1 = 0$, again 2 solutions. So $N_2 = 4$ and $a_2 = 2 - 4 = -2$.

On the other side, take the infinite series $q \prod_{n \ge 1} (1 - q^n)^2 (1 - q^{11n})^2$. Multiplying it out gives $q - 2q^2 - q^3 + 2q^4 + q^5 + 2q^6 - 2q^7 + \cdots$. This is a **modular form** (a function with an extraordinary amount of symmetry, written as a power series in $q$). Its coefficients (the numbers in front of the powers of $q$) at the primes 2, 3, 5, 7 are exactly $-2, -1, 1, -2$. These match the numbers $a_p$ of the curve.

That is a dictionary entry: counting solutions of an equation mod $p$ gives the same numbers as reading coefficients of a symmetric wave. In general, every elliptic curve with rational coefficients has such a partner. This is the **modularity theorem** (a result that has been proved). Wiles, with Taylor, proved it for many curves in 1995, which gave Fermat's last theorem. Breuil, Conrad, Diamond and Taylor finished all cases in 2001.

## What the Langlands program says

In 1967 Langlands wrote a long letter to André Weil that set out a much broader pattern. Roughly:

- On the equation side sit **Galois representations**. These describe how the symmetries of the solutions of equations act, in the language of matrices (grids of numbers).
- On the wave side sit **automorphic forms**. These are generalisations of modular forms, with symmetry under a large group such as the matrices that act on $n$-dimensional space.

The conjecture is that they correspond, and that the correspondence matches associated "L-functions" (infinite products built from the data at each prime). The case of $n = 1$ is class field theory, as above. The case of elliptic curves is a piece of $n = 2$. Cases with larger $n$ are largely open over the rational numbers.

> It is important that the Langlands program is not a single claim waiting for a final proof. It is a large and growing family of statements, some proved, some open, and some still being formulated.

:::detailed
**Precise shape of the conjecture.** For a reductive group $G$ over a global field $F$, automorphic representations of $G(\mathbb A_F)$ are conjectured to be attached to homomorphisms from (a form of) the Weil group of $F$ into the Langlands dual group $\,^{L}G$. For $G = \mathrm{GL}_n$, the dual group is $\mathrm{GL}_n(\mathbb C)$, and the expected statement is that $n$-dimensional Galois representations correspond to cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_F)$, in a way that matches L-functions. This is also called *reciprocity*. There is a second part, *functoriality*, which predicts that homomorphisms between dual groups give maps between automorphic representations.

**Elliptic curves.** Let $E/\mathbb Q$ be an elliptic curve with good reduction at $p$. Then $a_p = p + 1 - \#E(\mathbb F_p)$, and the local factor of its L-function is $(1 - a_p p^{-s} + p^{1-2s})^{-1}$. The modularity theorem says that $L(E, s) = L(f, s)$ for a weight-2 newform $f$ whose level is the conductor of $E$. The curve above has conductor 11, and its form is $\eta(z)^2 \eta(11z)^2$. Wiles (with Taylor) proved semistable cases in 1995, which suffices for Fermat's last theorem when combined with Ribet's theorem (1986) and Frey's idea. Breuil, Conrad, Diamond and Taylor extended this to all elliptic curves over $\mathbb Q$ in 2001.

**Class field theory.** It is the case $n = 1$ of reciprocity: characters of the idele class group correspond to characters of the Galois group of the maximal abelian extension. For $F = \mathbb Q$ and the extension $\mathbb Q(i)$, the Galois character sends a prime $p \equiv 1 \pmod 4$ to $+1$ and a prime $p \equiv 3 \pmod 4$ to $-1$. This is the Dirichlet character mod 4.

**Known results beyond $n = 1$.** Drinfeld proved the correspondence for $\mathrm{GL}_2$ over function fields (1970s to 1980s), and Laurent Lafforgue proved it for all $n$ over function fields in 2002, work for which he received a Fields Medal. Ngô Bảo Châu proved the fundamental lemma in 2008 (Fields Medal 2010). Over number fields, $\mathrm{GL}_2$ is known in important cases, and there is major recent progress for $\mathrm{GL}_n$ over CM fields. For general $n$ over $\mathbb Q$ the conjecture is open.

**Geometric Langlands.** A geometric version, replacing automorphic functions with sheaves on moduli spaces of bundles on a curve, has been developed by Drinfeld, Beilinson, Laumon, Frenkel, Gaitsgory and others. A proof of the main conjecture in characteristic zero was announced in 2024 by a team including Gaitsgory and Raskin; check current sources for the status of the published papers.

**History caveat.** Langlands' 1967 letter was handwritten, and a typed version circulated among number theorists. Ideas were developed further in his work through the 1970s. The names *reciprocity* and *functoriality* came later.
:::

## Quick check

1. For which odd primes $p$ does $x^2 + 1$ have a root modulo $p$? ||| Exactly the primes with $p \equiv 1 \pmod 4$, such as 5, 13, 17 and 29.
2. For the curve $y^2 + y = x^3 - x^2$, mod 3 there are $N_3 = 4$ solutions. What is $a_3$? ||| $a_3 = 3 - 4 = -1$.
3. Is the Langlands program a single theorem? ||| No. It is a large web of conjectures. Parts have been proved and many are still open.
`,
  problems: [
    {
      id: "langlands-program-count-primes",
      kind: "numeric",
      level: 1,
      prompt: md`Among the odd primes less than 30 (that is 3, 5, 7, 11, 13, 17, 19, 23, 29), for how many does $x^2 + 1 \equiv 0 \pmod p$ have a solution? Use the rule from the lesson.`,
      answer: 4,
      hints: ["The rule depends on $p \\bmod 4$.", "Which of these primes leave remainder 1 on division by 4?"],
      solution: md`The primes with $p \equiv 1 \pmod 4$ are 5, 13, 17 and 29. So there are 4. For example $2^2+1 = 5$ and $5^2 + 1 = 26 = 2\cdot 13$.`,
    },
    {
      id: "langlands-program-ap-seven",
      kind: "numeric",
      level: 2,
      prompt: md`For $y^2 + y = x^3 - x^2$ there are $N_7 = 9$ pairs $(x,y)$ of remainders mod 7 that satisfy it. With $a_p = p - N_p$, find $a_7$.`,
      answer: -2,
      hints: ["Use the formula $a_p = p - N_p$."],
      solution: md`$a_7 = 7 - 9 = -2$. This matches the coefficient of $q^7$ in the modular form $q - 2q^2 - q^3 + 2q^4 + q^5 + 2q^6 - 2q^7 + \cdots$.`,
    },
    {
      id: "langlands-program-ap-five",
      kind: "numeric",
      level: 2,
      prompt: md`For $y^2 + y = x^3 - x^2$, count the pairs $(x, y)$ of remainders mod 5 with $y^2 + y \equiv x^3 - x^2 \pmod 5$. How many are there?`,
      answer: 4,
      hints: ["Compute $y^2 + y$ for $y = 0, 1, 2, 3, 4$ mod 5: you get $0, 2, 1, 2, 0$.", "Compute $x^3 - x^2$ for each $x$ mod 5, then match."],
      solution: md`Values of $y^2 + y \bmod 5$ for $y = 0,\dots,4$ are $0, 2, 1, 2, 0$ (since $y=2$ gives 6, and $y = 3$ gives 12). Values of $x^3 - x^2 \bmod 5$ for $x = 0,\dots,4$ are $0, 0, 4, 18 \equiv 3, 48 \equiv 3$. Value 0 appears for $y \in \{0, 4\}$, so $x = 0$ and $x = 1$ give $2 \cdot 2 = 4$ solutions. Value 4 does not occur on the $y$ side, and value 3 does not either. So $N_5 = 4$, and $a_5 = 1$.`,
    },
    {
      id: "langlands-program-nature-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which description of the Langlands program is most accurate?`,
      options: [
        "A single theorem proved by Wiles in 1995",
        "A large web of conjectures, partly proved, linking Galois symmetry to automorphic forms",
        "A computer algorithm for solving polynomial equations",
        "A proof that every equation has integer solutions",
      ],
      correct: 1,
      hints: ["Recall that it started as a letter proposing a pattern."],
      solution: md`The program is a family of conjectures and theorems relating Galois representations and automorphic forms. Wiles' work proved a piece of it (modularity of many elliptic curves), not all of it.`,
    },
    {
      id: "langlands-program-class-field-choice",
      kind: "choice",
      level: 2,
      prompt: md`Which known theory is the simplest case ($n = 1$) of the Langlands correspondence?`,
      options: ["The theory of matrices", "Probability theory", "Class field theory", "Euclidean geometry"],
      correct: 2,
      hints: ["It generalises quadratic reciprocity."],
      solution: md`Class field theory describes the abelian case, where the symmetries commute. It is the $n=1$ case of the correspondence.`,
    },
    {
      id: "langlands-program-ap-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`An elliptic curve has $m$ points modulo a prime $p$, including the point at infinity. The number $a_p$ is defined by $m = p + 1 - a_p$. Write $a_p$ as a formula in $p$ and $m$.`,
      answer: "p+1-m",
      variables: ["p", "m"],
      hints: ["Solve $m = p + 1 - a_p$ for $a_p$."],
      solution: md`Rearranging $m = p + 1 - a_p$ gives $a_p = p + 1 - m$. In the lesson, $m = N_p + 1$, so $a_p = p - N_p$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Trace of Frobenius", tex: "a_p = p + 1 - \\#E(\\mathbb F_p)", note: "For an elliptic curve with good reduction at p." },
      { name: "Local L-factor at a good prime", tex: "\\left(1 - a_p p^{-s} + p^{1-2s}\\right)^{-1}" },
      { name: "Modularity", tex: "a_p(E) = a_p(f)", note: "For each good prime, the curve E matches a weight-2 modular form f." },
      { name: "Splitting of x^2+1", tex: "x^2 \\equiv -1 \\pmod p \\text{ solvable} \\iff p \\equiv 1 \\pmod 4", note: "For odd primes p." },
    ],
    keyIdeas: [
      "The program links Galois (symmetry of equations) data to automorphic (symmetric wave) data, prime by prime.",
      "Class field theory is the simplest case; modularity of elliptic curves is a case with two dimensions.",
      "It is a web of conjectures, with parts proved and many parts open.",
    ],
    pitfalls: [
      "It is not one theorem. Fermat's last theorem used a piece of it, not the whole.",
      "The formula for $a_p$ holds at good primes; bad primes (like 11 here) need separate care.",
      "Matching a few coefficients is only an illustration, not a proof.",
    ],
  },
  glossary: [
    { term: "Langlands program", plain: "A web of conjectures linking equations and their symmetries to special symmetric functions.", definition: "A family of conjectures relating Galois representations to automorphic representations, and their L-functions.", origin: "Proposed by Robert Langlands in a 1967 letter to André Weil." },
    { term: "automorphic form", plain: "A function on a space of symmetries that is unchanged by a large family of moves.", definition: "A function on a group such as GL_n that is invariant under a discrete subgroup and satisfies growth and differential conditions; modular forms are a special case.", etymology: "Greek autos, 'self' + morphe, 'form': a form that maps to itself under symmetries.", origin: "The term grew out of work of Klein and Poincaré in the 1880s." },
    { term: "Galois representation", plain: "A way to see the symmetries of an equation's solutions as grids of numbers.", definition: "A homomorphism from a Galois group to a group of invertible matrices.", origin: "Named for Évariste Galois (1811 to 1832), whose work on symmetries of equations began the theory." },
    { term: "modularity theorem", plain: "Every elliptic curve with rational coefficients has a matching modular form with the same prime counts.", definition: "For every elliptic curve E over the rational numbers, L(E,s) equals the L-function of a weight-2 newform.", origin: "Proved by Wiles and Taylor in 1995 in the semistable case and completed by Breuil, Conrad, Diamond and Taylor in 2001." },
    { term: "class field theory", plain: "The theory that explains how simple equations split modulo primes by using remainders.", definition: "The description of abelian extensions of a number field in terms of the arithmetic of the field itself.", origin: "Developed from the late 1800s to the 1930s by Kronecker, Weber, Hilbert, Takagi, Artin and others." },
  ],
});
