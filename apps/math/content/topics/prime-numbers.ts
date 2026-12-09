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
> **In simple words.** A prime number is a number bigger than 1 that only divides evenly by 1 and itself. Every bigger number can be built from primes in exactly one way. Euclid proved the list of primes never ends, and a clever sieve helps you find them.

## The building blocks of numbers

A **prime number** is a whole number greater than 1 whose only divisors are 1 and itself. The first few are $2, 3, 5, 7, 11, 13, \dots$ A whole number greater than 1 that is not prime is called **composite**. For example, 12 is composite because $12 = 3 \cdot 4$.

The number 1 is neither prime nor composite. If we counted 1 as prime, factoring would stop giving one single answer, as you will see next.

Every whole number greater than 1 is a product of primes, and the product is the same every time, except for order. This is known as the fundamental theorem of arithmetic (a statement that has been proved). For example,

$$360 = 2^3 \cdot 3^2 \cdot 5.$$

The little raised numbers say how many times a prime appears. So $2^3 = 2 \cdot 2 \cdot 2$.

## How to factor a number

Divide by the smallest prime that works. Keep going until nothing is left. Here is $84$:

$$84 = 2 \cdot 42 = 2 \cdot 2 \cdot 21 = 2 \cdot 2 \cdot 3 \cdot 7.$$

You only need to test primes up to the square root of your number. A composite number always has a factor no bigger than its square root. To test 97, check 2, 3, 5 and 7, since $10^2 = 100$ is already above 97. None of them divides 97, so 97 is prime.

## The sieve of Eratosthenes

A sieve is a tool that lets small things through and catches big ones. Eratosthenes (about 240 BCE) made a number sieve for finding primes.

1. Write the numbers from 2 up to $N$.
2. Take the first number that is not crossed out. It is prime.
3. Cross out all its bigger multiples.
4. Repeat from step 2.

You can stop once $p^2$ is bigger than $N$. Every composite number up to $N$ has already been crossed out by a smaller prime by then. To sieve up to 100, you only need the primes 2, 3, 5 and 7.

The primes below 30 are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$. That is ten of them.

## There is no largest prime

Euclid proved that the primes never run out. The idea is a proof by contradiction.

Suppose the primes were only $p_1, p_2, \dots, p_k$. Multiply them all together and add 1:

$$N = p_1 p_2 \cdots p_k + 1.$$

Divide $N$ by any prime on the list. The remainder is always 1, so none of them divides $N$. But $N$ must still have a prime factor, because every number bigger than 1 does. That prime factor is not on the list. So the list was not complete.

> **Try it.** Take the primes 2, 3, 5. Then $N = 2 \cdot 3 \cdot 5 + 1 = 31$, which is a new prime. Now take 2, 3, 5, 7, 11, 13. Then $N = 30031$. It is not prime, since $30031 = 59 \cdot 509$, but 59 and 509 are new primes.

So $N$ itself does not have to be prime. The proof only says $N$ has a prime factor that is not on the list.

## Why primes still matter

Primes sit at the heart of number theory, the study of whole numbers. They also protect your online payments. The RSA code works because multiplying two huge primes is easy, but splitting the answer back into them is very hard.

:::detailed
### A closer look

**Counting divisors.** Write $n = p_1^{e_1} p_2^{e_2} \cdots p_k^{e_k}$. Each divisor picks an exponent from 0 up to $e_i$ for each prime, which gives $e_i + 1$ choices. So the number of divisors is $(e_1+1)(e_2+1)\cdots(e_k+1)$. For $360 = 2^3 \cdot 3^2 \cdot 5$ that is $4 \cdot 3 \cdot 2 = 24$.

**Why 1 is not prime.** If 1 counted, then $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$, and the factorisation would no longer be unique.

**History of the factoring fact.** The idea is already in Euclid's Book VII. Gauss stated it precisely in 1801.

**How many primes?** The count of primes below $x$ grows roughly like $x$ divided by the natural log of $x$. This was proved in 1896 and is called the prime number theorem.

**Where it leads.** Fermat's little theorem, Euler's totient, the Riemann hypothesis and RSA all build on these ideas.
:::

## Quick check

1. Is 51 prime? ||| No. $51 = 3 \cdot 17$.
2. Write 84 as a product of primes. ||| $84 = 2 \cdot 2 \cdot 3 \cdot 7 = 2^2 \cdot 3 \cdot 7$.
3. How many primes are less than 20? ||| Eight: $2, 3, 5, 7, 11, 13, 17, 19$.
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
    { term: "prime", plain: "A number bigger than 1 that only divides evenly by 1 and itself.", definition: "An integer greater than 1 with no divisors except 1 and itself.", etymology: "Latin primus, 'first'; Greek prōtos arithmos, 'first number'.", origin: "Euclid defines 'prime number' in Elements VII." },
    { term: "composite", plain: "A number bigger than 1 that is not prime, so it can be split into smaller factors.", definition: "An integer greater than 1 that is not prime.", etymology: "Latin compositus, 'put together'." },
    { term: "sieve", plain: "A tool that lets small things fall through and keeps the big ones back.", definition: "A device that separates fine from coarse; here, a way to separate primes from composites.", etymology: "Old English sife.", origin: "'Sieve of Eratosthenes' appears in Nicomachus' Introduction to Arithmetic (c. 100 CE)." },
  ],
});
