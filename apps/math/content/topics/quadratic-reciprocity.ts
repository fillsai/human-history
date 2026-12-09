import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "quadratic-reciprocity",
  title: "Quadratic Reciprocity",
  strand: "discrete",
  era: "enlightenment",
  year: 1801,
  yearNote: "Conjectured by Euler (1744) and Legendre; first proved by Gauss in 1796, published in 1801.",
  origin: "Gauss",
  prerequisites: ["modular-arithmetic"],
  difficulty: 5,
  summary: "The 'golden theorem' about squares modulo primes.",
  minutes: 35,
  objectives: [
    "Explain what it means for a number to be a square modulo a prime.",
    "Compute the list of squares modulo a small prime and count them.",
    "Use quadratic reciprocity to flip a question about two primes and decide it with less work.",
  ],
  lesson: md`
> **In simple words.** Pick a prime number $p$ and ask whether a number is a perfect square once you keep only remainders after dividing by $p$. This theorem (a statement that has been proved) ties together the answers for two different odd primes. Learn one answer and you get the other almost for free.

## Squares on a clock

Think of a clock with $p$ hours, numbered $0, 1, \dots, p-1$. After $p$ comes $0$ again. You met this in modular arithmetic: we only care about the remainder after dividing by $p$.

Now square the hours. For $p = 7$:

$$1^2 = 1,\quad 2^2 = 4,\quad 3^2 = 9 \to 2,\quad 4^2 = 16 \to 2,\quad 5^2 = 25 \to 4,\quad 6^2 = 36 \to 1.$$

The arrow means "keep the remainder after dividing by 7". The squares we can reach are $1, 2, 4$. The others, $3, 5, 6$, are never a square on this clock.

We say $a$ is a **square mod $p$** if some whole number $x$ has $x^2$ leaving the same remainder as $a$. The word **quadratic** (to do with squares) in the title comes from this.

## Half of the clock

Look at the list for $p = 7$. The squares are $1, 2, 4$: three of the six nonzero hours. This is no accident.

The numbers $x$ and $p - x$ always give the same square, because $(p-x)^2 = p^2 - 2px + x^2$ leaves the same remainder as $x^2$. So the nonzero hours pair up. For an odd prime, exactly half of the nonzero remainders are squares, which is $(p-1)/2$ of them.

Here are a few more lists, found by squaring and keeping the remainder:

- Mod 5: squares are $1, 4$.
- Mod 11: squares are $1, 3, 4, 5, 9$.
- Mod 13: squares are $1, 3, 4, 9, 10, 12$.
- Mod 19: squares are $1, 4, 5, 6, 7, 9, 11, 16, 17$.

Building such a list for a big prime is slow. Reciprocity is a shortcut.

## The golden rule

Take two different odd primes $p$ and $q$. We ask two questions: is $p$ a square mod $q$, and is $q$ a square mod $p$? The rule says the answers are linked.

- If at least one of $p$ and $q$ leaves remainder 1 when divided by 4, the two answers are the same. Both yes, or both no.
- If both $p$ and $q$ leave remainder 3 when divided by 4, the answers are opposite. Exactly one is yes.

Gauss called this the "golden theorem". Euler had guessed the pattern, and Legendre had tried to prove it, but Gauss gave the first complete proof.

## A worked example

Is 7 a square mod 19?

Both 7 and 19 leave remainder 3 when divided by 4. So the answers are opposite. The question flips to: is 19 a square mod 7? Since $19 = 2 \cdot 7 + 5$, that is the same as asking about 5 mod 7. The squares mod 7 are $1, 2, 4$, and 5 is not among them. So 19 is not a square mod 7.

The answers are opposite, so 7 **is** a square mod 19. Check with the list above: 7 is there, and indeed $8^2 = 64 = 3 \cdot 19 + 7$.

A second example, where one prime leaves remainder 1. Is 5 a square mod 11? The prime 5 leaves remainder 1 when divided by 4, so the answers match. We can ask instead whether 11 is a square mod 5. Since $11 = 2 \cdot 5 + 1$, that is a question about 1, and 1 is always a square. So the answer is yes. Check: $4^2 = 16 = 11 + 5$.

> **Try it.** Is 3 a square mod 13? The prime 13 leaves remainder 1 when divided by 4. Decide which rule applies, flip the question to 13 mod 3, and then check with the mod 13 list.

## A little history

Mathematicians such as Fermat and Euler noticed patterns in which primes can be written as $x^2 + n y^2$. Euler stated results equivalent to reciprocity in the 1740s but without a proof. Legendre stated it in a modern form in 1785 and gave an incomplete proof.

Gauss, still a teenager, found his first proof in 1796 and published it in his book *Disquisitiones Arithmeticae* in 1801. He kept returning to the theorem and gave several more proofs over his life. Historians commonly count eight.

:::detailed
### Precise statement

For an odd prime $p$ and an integer $a$, the **Legendre symbol** is

$$\left(\frac{a}{p}\right) = \begin{cases} 0 & p \mid a,\\ 1 & a \text{ is a nonzero square mod } p,\\ -1 & \text{otherwise.}\end{cases}$$

Quadratic reciprocity says that for distinct odd primes $p, q$,

$$\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.$$

The exponent is odd exactly when both $\frac{p-1}{2}$ and $\frac{q-1}{2}$ are odd, which means $p \equiv q \equiv 3 \pmod 4$. That gives the two cases in the lesson.

Two supplements are needed to handle the numbers $-1$ and $2$:

$$\left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}},\qquad \left(\frac{2}{p}\right) = (-1)^{\frac{p^2-1}{8}}.$$

So $-1$ is a square mod $p$ iff $p \equiv 1 \pmod 4$, and $2$ is a square mod $p$ iff $p \equiv \pm 1 \pmod 8$.

Together with the facts that $\left(\frac{a}{p}\right)$ depends only on $a \bmod p$ and is multiplicative in $a$, this gives a fast algorithm: factor, flip, reduce, repeat. The Jacobi symbol extends it to odd bottoms that are not prime, so no factoring is needed in practice.

### Euler's criterion

For an odd prime $p$ not dividing $a$,

$$\left(\frac{a}{p}\right) \equiv a^{(p-1)/2} \pmod p.$$

It follows because the nonzero residues form a cyclic group under multiplication (a fact about primitive roots). Euler's criterion is a test, but it does not by itself relate two different primes.

### Idea of a proof (not a full proof)

Gauss's lemma says $\left(\frac{a}{p}\right) = (-1)^{\mu}$, where $\mu$ counts how many of the numbers $a, 2a, \dots, \frac{p-1}{2}a$ have a least positive remainder larger than $p/2$. Eisenstein's proof then counts lattice points in a rectangle of size $\frac{p}{2} \times \frac{q}{2}$ below and above a diagonal. Adding the two counts gives $\frac{p-1}{2}\cdot\frac{q-1}{2}$, and the parity of that count is the exponent in the formula. We have not proved Gauss's lemma here.

### Caveats on credit

Which statements count as "the" conjecture depends on how you read Euler's papers, which were phrased in terms of divisors of numbers like $x^2 - n$ rather than Legendre symbols. Legendre's 1785 proof assumed, without proof, that certain primes exist in arithmetic progressions (later proved by Dirichlet in 1837). Gauss's first proof by induction is the first complete one.

### What it led to

Reciprocity is the first case of a pattern that grew into class field theory and the Artin reciprocity law. Gauss also studied cubic and biquadratic reciprocity, which led him to the Gaussian integers. This is the doorway to algebraic number theory.
:::

## Quick check

1. List the nonzero squares mod 7. ||| $1^2=1$, $2^2=4$, $3^2=9\equiv 2$; the squares mod 7 are $1, 2, 4$.
2. Both 7 and 11 leave remainder 3 when divided by 4. You know 11 is a square mod 7, since $11 \equiv 4$. Is 7 a square mod 11? ||| No. Both primes are 3 mod 4, so the answers are opposite. The squares mod 11 are $1, 3, 4, 5, 9$, and 7 is not there.
3. How many nonzero squares are there mod 13? ||| Half of the 12 nonzero remainders, so $6$.
`,
  problems: [
    {
      id: "quadratic-reciprocity-count-squares",
      kind: "numeric",
      level: 1,
      prompt: md`How many different nonzero remainders are squares modulo the prime $13$?`,
      answer: 6,
      hints: ["$x$ and $13 - x$ give the same square.", "The 12 nonzero remainders pair up."],
      solution: md`Each square is reached by exactly two nonzero values, $x$ and $13-x$. So there are $12/2 = 6$ squares: $1, 3, 4, 9, 10, 12$.`,
    },
    {
      id: "quadratic-reciprocity-which-square",
      kind: "choice",
      level: 1,
      prompt: md`Which of these numbers is a square modulo $11$?`,
      options: ["$2$", "$6$", "$3$", "$7$"],
      correct: 2,
      hints: ["List $x^2 \\bmod 11$ for $x = 1, \\dots, 5$.", "The squares mod 11 are the remainders of $1, 4, 9, 16, 25$."],
      solution: md`$1, 4, 9, 16 \to 5, 25 \to 3$. So the squares mod 11 are $1, 3, 4, 5, 9$. Of the options only $3$ appears ($5^2 = 25 = 2\cdot 11 + 3$).`,
    },
    {
      id: "quadratic-reciprocity-flip-three-mod-four",
      kind: "choice",
      level: 2,
      prompt: md`Both $7$ and $11$ leave remainder $3$ when divided by $4$. You are told that $11$ is a square mod $7$. What does reciprocity say about $7$ mod $11$?`,
      options: [
        "$7$ is not a square mod $11$, because the answers are opposite.",
        "$7$ is a square mod $11$, because the answers are the same.",
        "Reciprocity says nothing when both primes are $3$ mod $4$.",
        "$7$ is a square mod $11$ only if $11$ is a square mod $7$ twice.",
      ],
      correct: 0,
      hints: ["Check the remainders of 7 and 11 mod 4 first.", "When both are 3 mod 4, exactly one of the two questions has answer yes."],
      solution: md`Both primes are $3 \bmod 4$, so exactly one of "7 is a square mod 11" and "11 is a square mod 7" is true. Since $11 \equiv 4 = 2^2 \pmod 7$, the second is true, so the first is false. Check: the squares mod 11 are $1,3,4,5,9$ and 7 is not there.`,
    },
    {
      id: "quadratic-reciprocity-root-mod-19",
      kind: "numeric",
      level: 2,
      prompt: md`Find the smallest positive whole number $x$ with $x^2 \equiv 7 \pmod{19}$.`,
      answer: 8,
      hints: ["Reciprocity says a solution exists. Now search.", "Try $x = 1, 2, 3, \\dots$ and keep remainders mod 19."],
      solution: md`$1,4,9,16,25\to 6,36\to 17,49\to 11,64\to 7$. The first hit is $x=8$, since $64 = 3\cdot 19 + 7$.`,
    },
    {
      id: "quadratic-reciprocity-exponent",
      kind: "symbolic",
      level: 2,
      prompt: md`Reciprocity says $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^N$ for distinct odd primes $p, q$. Write $N$ in terms of $p$ and $q$.`,
      answer: "(p-1)*(q-1)/4",
      variables: ["p", "q"],
      hints: ["The exponent is the product of two halves.", "It is $\\frac{p-1}{2}$ times $\\frac{q-1}{2}$."],
      solution: md`$N = \dfrac{p-1}{2}\cdot\dfrac{q-1}{2} = \dfrac{(p-1)(q-1)}{4}$. It is odd exactly when $p \equiv q \equiv 3 \pmod 4$.`,
    },
    {
      id: "quadratic-reciprocity-solutions-mod-29",
      kind: "numeric",
      level: 3,
      prompt: md`The number $5$ leaves remainder $1$ when divided by $4$, and $29 \equiv 4 \pmod 5$. How many solutions $x$ with $0 \le x < 29$ does $x^2 \equiv 5 \pmod{29}$ have?`,
      answer: 2,
      hints: ["Use reciprocity to decide whether 5 is a square mod 29.", "If a nonzero number is a square, its two roots are $x$ and $29 - x$."],
      solution: md`Since $5 \equiv 1 \pmod 4$, "5 is a square mod 29" has the same answer as "29 is a square mod 5". Now $29 \equiv 4 = 2^2 \pmod 5$, so yes. Hence 5 is a square mod 29 (indeed $11^2 = 121 = 4\cdot 29 + 5$), with exactly two roots, $11$ and $18$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Quadratic reciprocity", tex: "\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right)=(-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}", note: "p, q distinct odd primes" },
      { name: "Supplement for -1", tex: "\\left(\\frac{-1}{p}\\right)=(-1)^{\\frac{p-1}{2}}" },
      { name: "Supplement for 2", tex: "\\left(\\frac{2}{p}\\right)=(-1)^{\\frac{p^2-1}{8}}" },
      { name: "Euler's criterion", tex: "\\left(\\frac{a}{p}\\right)\\equiv a^{(p-1)/2}\\pmod p" },
    ],
    keyIdeas: [
      "Mod an odd prime p, exactly (p-1)/2 nonzero remainders are squares.",
      "If p or q is 1 mod 4, the two questions have the same answer.",
      "If both are 3 mod 4, the two questions have opposite answers.",
    ],
    pitfalls: [
      "Reduce the number mod the prime before asking whether it is a square; reciprocity needs both numbers to be odd primes.",
      "Reciprocity decides whether a square root exists. It does not find the root.",
    ],
  },
  glossary: [
    { term: "quadratic residue", plain: "A nonzero remainder that is the square of some number when you work mod a prime.", definition: "An integer a not divisible by p such that x^2 ≡ a (mod p) has a solution.", etymology: "Latin residuum, 'what is left over', from residere, 'to sit back'; quadratic from Latin quadratus, 'squared'." },
    { term: "Legendre symbol", plain: "A short way to write whether a number is a square mod a prime: 1 for yes, -1 for no, 0 if divisible.", definition: "For an odd prime p, (a/p) is 0 if p divides a, 1 if a is a nonzero square mod p, and -1 otherwise.", origin: "Introduced by Adrien-Marie Legendre in his work on number theory in 1798." },
    { term: "quadratic reciprocity", plain: "The rule that links whether p is a square mod q with whether q is a square mod p.", definition: "For distinct odd primes p and q, (p/q)(q/p) = (-1)^((p-1)/2 · (q-1)/2).", etymology: "Reciprocity from Latin reciprocus, 'moving back and forth'.", origin: "Proved first by Gauss in 1796 and published in 1801, who called it the 'fundamental theorem' and the 'golden theorem'." },
    { term: "Euler's criterion", plain: "A test that tells you if a number is a square mod a prime by raising it to a big power.", definition: "For an odd prime p not dividing a, a^((p-1)/2) is congruent to 1 mod p if a is a square and to -1 if it is not." },
  ],
});
