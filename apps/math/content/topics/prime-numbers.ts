import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "prime-numbers",
  title: "Prime Numbers, Factorisation and the Sieve",
  strand: "discrete",
  era: "greece",
  year: -300,
  yearNote: "Euclid's proof (Elements IX.20) c. 300 BCE; Eratosthenes' sieve c. 240 BCE.",
  origin: "Euclid; Eratosthenes of Cyrene",
  prerequisites: ["euclid-elements"],
  difficulty: 2,
  summary: "Primes are the atoms of the integers. There are infinitely many, every integer factors into them in one way, and a sieve finds them.",
  minutes: 25,
  objectives: [
    "Define prime and composite numbers and factor integers into primes.",
    "Use the sieve of Eratosthenes.",
    "Prove that there are infinitely many primes.",
  ],
  lesson: md`
## Atoms of arithmetic

A **prime number** is an integer greater than 1 whose only positive divisors are 1 and itself: $2, 3, 5, 7, 11, 13, \dots$. An integer greater than 1 that is not prime is **composite**. The number 1 is neither: counting it as prime would break the uniqueness theorem below.

**Fundamental theorem of arithmetic** (implicit in Euclid VII, stated precisely by Gauss in 1801): every integer greater than 1 is a product of primes, in exactly one way apart from order. For example

$$360 = 2^3 \cdot 3^2 \cdot 5.$$

To factor $n$, divide by the smallest prime that works until nothing is left. You only need to test primes up to $\sqrt n$, because a composite number has a factor no larger than its square root.

**Counting divisors.** If $n = p_1^{e_1}\cdots p_k^{e_k}$ then the number of positive divisors is $(e_1+1)(e_2+1)\cdots(e_k+1)$. For $360 = 2^3 3^2 5^1$ that is $4\cdot 3 \cdot 2 = 24$.

## The sieve of Eratosthenes

Write the numbers from 2 to $N$. Take the first unmarked number $p$ (it is prime), cross out all its multiples beyond $p$, and repeat. Stop when $p^2 > N$, since every composite number up to $N$ already has a smaller prime factor. For $N=100$ you only sieve with $2, 3, 5, 7$.

The primes below 30 are $2,3,5,7,11,13,17,19,23,29$, ten of them. The count of primes below $x$ grows roughly like $x/\ln x$, which the prime number theorem (1896) proves.

## Infinitely many primes

**Theorem (Euclid).** There is no largest prime.

*Proof.* Suppose $p_1, \dots, p_k$ were all the primes. Form $N = p_1 p_2 \cdots p_k + 1$. Dividing $N$ by any $p_i$ leaves remainder 1, so no $p_i$ divides $N$. But $N > 1$ has some prime factor (it is either prime itself or composite and so has smaller prime factors). That prime is not on the list, a contradiction. $\blacksquare$

A common misreading is that $N$ is itself prime. Not always: $2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 30031 = 59 \cdot 509$. The argument only says $N$ has a prime factor *outside* the list.

## What came next

Primes remain the heart of number theory: Fermat's little theorem, Euler's totient, Riemann's zeta function and the Riemann hypothesis, and the RSA cryptosystem that secures online payments all build on this topic.
`,
  problems: [
    {
      id: "prime-count30",
      kind: "numeric",
      level: 1,
      prompt: md`How many primes are less than 30?`,
      answer: 10,
      hints: ["List 2, 3, 5, 7, and continue; cross out multiples."],
      solution: md`The primes are $2,3,5,7,11,13,17,19,23,29$: ten primes.`,
    },
    {
      id: "prime-factor391",
      kind: "numeric",
      level: 2,
      prompt: md`Find the smallest prime factor of $391$.`,
      answer: 17,
      hints: ["You only need to test primes up to $\\sqrt{391} \\approx 19.8$."],
      solution: md`391 is not divisible by 2, 3, 5, 7, 11 or 13. Then $391 = 17 \times 23$, so the smallest prime factor is 17.`,
    },
    {
      id: "prime-divisors360",
      kind: "numeric",
      level: 2,
      prompt: md`How many positive divisors does $360 = 2^3\cdot 3^2\cdot 5$ have?`,
      answer: 24,
      hints: ["Add one to each exponent and multiply."],
      solution: md`$(3+1)(2+1)(1+1) = 4\cdot3\cdot2 = 24$.`,
    },
    {
      id: "prime-euclid",
      kind: "choice",
      level: 3,
      prompt: md`Euclid's argument applied to the primes $2,3,5,7,11,13$ gives $N = 30031 = 59\cdot 509$. What does this show about the proof?`,
      options: [
        "$N$ must always be prime.",
        "$N$ can be composite, but it still has a prime factor not in the list.",
        "The proof is wrong.",
        "There are only six primes.",
      ],
      correct: 1,
      hints: ["Does 59 or 509 appear in the original list?"],
      solution: md`$N$ is composite here, but its prime factors 59 and 509 are not among $2,\dots,13$. The proof only needs a new prime factor, not that $N$ is prime.`,
    },
    {
      id: "prime-sieve-limit",
      kind: "numeric",
      level: 2,
      prompt: md`In the sieve of Eratosthenes for numbers up to 100, what is the largest prime whose multiples you must cross out?`,
      answer: 7,
      hints: ["You need primes $p$ with $p^2 \\le 100$."],
      solution: md`Stop when $p^2 > 100$. $7^2 = 49 \le 100$ but $11^2 = 121 > 100$, so the largest sieving prime is 7.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Prime factorisation", tex: "n = p_1^{e_1}p_2^{e_2}\\cdots p_k^{e_k}" },
      { name: "Number of divisors", tex: "d(n) = \\prod (e_i+1)" },
      { name: "Sieve bound", tex: "\\text{only sieve with } p \\le \\sqrt N" },
      { name: "Prime counting (approx.)", tex: "\\pi(x) \\sim \\frac{x}{\\ln x}" },
    ],
    keyIdeas: [
      "Every integer > 1 factors uniquely into primes.",
      "There are infinitely many primes (Euclid): N = product + 1 has a new prime factor.",
      "Test divisors only up to √n.",
    ],
    pitfalls: ["1 is not prime.", "2 is the only even prime.", "Euclid's N need not be prime."],
  },
  glossary: [
    { term: "prime", definition: "An integer greater than 1 with no divisors except 1 and itself.", etymology: "Latin primus, 'first'; Greek prōtos arithmos, 'first number'.", origin: "Euclid defines 'prime number' in Elements VII." },
    { term: "composite", definition: "An integer greater than 1 that is not prime.", etymology: "Latin compositus, 'put together'." },
    { term: "sieve", definition: "A device that separates fine from coarse; here, a way to separate primes from composites.", etymology: "Old English sife.", origin: "'Sieve of Eratosthenes' appears in Nicomachus' Introduction to Arithmetic (c. 100 CE)." },
  ],
});
