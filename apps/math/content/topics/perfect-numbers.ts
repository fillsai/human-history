import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "perfect-numbers",
  title: "Perfect Numbers",
  strand: "discrete",
  era: "greece",
  year: -300,
  yearNote: "Euclid, Elements IX.36, c. 300 BCE; Euler proved the converse for even perfect numbers in the 18th century.",
  origin: "Euclid (Elements IX)",
  prerequisites: ["prime-numbers"],
  difficulty: 3,
  summary: "Numbers equal to the sum of their proper divisors and their link to Mersenne primes.",
  minutes: 30,
  objectives: [
    "Explain what a perfect number is and test small numbers by hand.",
    "Compute perfect numbers from Euclid's recipe with a Mersenne prime.",
    "Use the sum of divisors to prove that Euclid's recipe always works.",
  ],
  lesson: md`
> **In simple words.** A perfect number equals the sum of the numbers that divide it, not counting itself. The smallest is 6, because $1 + 2 + 3 = 6$. Euclid found a recipe that builds even perfect numbers from certain primes, and Euler later showed it builds all of them.

## Divisors and the idea of "perfect"

A **divisor** of a number is a whole number that divides it with nothing left over. The divisors of 12 are 1, 2, 3, 4, 6 and 12.

A **proper divisor** is a divisor that is smaller than the number itself. So the proper divisors of 12 are 1, 2, 3, 4 and 6. Add them: $1 + 2 + 3 + 4 + 6 = 16$.

Compare that total with 12. It is bigger, so 12 has "too much". Greek number lovers sorted numbers into three kinds:

- **Deficient:** the proper divisors add up to *less* than the number. Example: 8 has $1 + 2 + 4 = 7$.
- **Abundant:** they add up to *more*. Example: 12.
- **Perfect:** they add up to *exactly* the number.

## The first perfect numbers

Check 6. Its proper divisors are 1, 2 and 3, and $1 + 2 + 3 = 6$. So 6 is perfect.

Check 28. Its proper divisors are 1, 2, 4, 7 and 14, and $1 + 2 + 4 + 7 + 14 = 28$. So 28 is perfect too.

Numbers between 6 and 28, such as 12 or 20, fail. The next two perfect numbers are 496 and 8128. After that the gap is huge. The fifth is 33,550,336. Perfect numbers are very rare.

Greek writers gave perfect numbers a special place. Nicomachus, around 100 CE, wrote about the first four and treated them as signs of order. His claims about patterns in them, such as that they alternate in their last digit, were guesses that later turned out wrong.

## Euclid's recipe

Look at what the first four have in common.

$$6 = 2 \times 3,\qquad 28 = 4 \times 7,\qquad 496 = 16 \times 31,\qquad 8128 = 64 \times 127.$$

The first factor is a power of 2: $2, 4, 16, 64$. The second factor is one less than the next power of 2: $3 = 4 - 1$, $7 = 8 - 1$, $31 = 32 - 1$, $127 = 128 - 1$. And each of 3, 7, 31 and 127 is a prime (a number bigger than 1 with no divisors except 1 and itself).

Euclid, around 300 BCE, proved the general rule in Book IX of the *Elements*. It says: if $2^p - 1$ is a prime, then

$$2^{p-1}\,(2^p - 1)$$

is perfect. Here $2^p$ means 2 multiplied by itself $p$ times, and $p$ is called the exponent (the small raised number).

Worked example with $p = 3$. Then $2^3 - 1 = 7$, which is prime. The perfect number is $2^2 \times 7 = 4 \times 7 = 28$.

## When does the recipe work?

A prime of the form $2^p - 1$ is called a **Mersenne prime**. Not every exponent works. For $p = 2, 3, 5, 7$ we get the primes 3, 7, 31 and 127. For $p = 11$ we get $2^{11} - 1 = 2047$, which is *not* prime, because $2047 = 23 \times 89$. So $p = 11$ gives no perfect number.

For $2^p - 1$ to be prime, $p$ itself has to be prime. But that is not enough, as 11 shows. Next, $p = 13$ does work, since $8191$ is prime, and it gives $2^{12} \times 8191 = 33{,}550{,}336$.

> **Try it.** List the proper divisors of 496 and add them. Do you get 496? The proper divisors are $1, 2, 4, 8, 16, 31, 62, 124, 248$.

## Open questions

No one has ever found an *odd* perfect number. No one has proved that none exists either. Computer searches have ruled out all odd numbers up to very large sizes, but that is not a proof. It is also unknown whether there are infinitely many perfect numbers, because it is unknown whether there are infinitely many Mersenne primes.

:::detailed
### Why Euclid's recipe works

Let $p$ be such that $q = 2^p - 1$ is prime, and let $N = 2^{p-1}q$. We show that the sum of *all* divisors of $N$, including $N$, equals $2N$. Then the proper divisors add up to $2N - N = N$.

Since $q$ is an odd prime, every divisor of $N$ has the form $2^i$ or $2^i q$ with $0 \le i \le p-1$. The first kind adds up to

$$1 + 2 + 4 + \dots + 2^{p-1} = 2^p - 1 = q.$$

The second kind adds up to $q(1 + 2 + \dots + 2^{p-1}) = q \cdot q$. Hence the total over all divisors is $q + q^2 = q(1 + q) = q \cdot 2^p$. And $2N = 2 \cdot 2^{p-1} q = 2^p q$. They match, so $N$ is perfect. Euclid argued this with geometric series in the language of his time, not with this notation.

### The converse (Euler)

Euler showed that *every even* perfect number has this form. His argument, published after his death, writes an even perfect number as $2^{k-1}m$ with $m$ odd and uses the fact that the sum of divisors multiplies over coprime parts. The sum of all divisors must equal $2^k m$, which forces $m = 2^k - 1$ and $m$ prime. So even perfect numbers correspond exactly to Mersenne primes.

### What is known and not known

Only a small number of Mersenne primes are known. The count is a little over fifty, found mostly by computer search, and the list grows slowly, so check a current source for the latest. Each new one gives a new even perfect number. The odd case is open. It is known that an odd perfect number would have to be extremely large and have many prime factors, but no proof of impossibility exists.

The name comes from Marin Mersenne, a French friar who in 1644 published a list of exponents for which he claimed $2^p - 1$ is prime. His list contained a few errors, which were corrected over the following centuries.
:::

## Quick check

1. Is 20 perfect, deficient or abundant? ||| Its proper divisors are 1, 2, 4, 5, 10, with total 22. That is more than 20, so it is abundant.
2. Use Euclid's recipe with $p = 5$ to find a perfect number. ||| $2^5 - 1 = 31$ is prime, so $2^4 \times 31 = 16 \times 31 = 496$.
3. Why does $p = 11$ give no perfect number? ||| $2^{11} - 1 = 2047 = 23 \times 89$ is not a prime, so Euclid's recipe does not apply.
`,
  problems: [
    {
      id: "perfect-numbers-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Add the proper divisors of 28 (all divisors except 28 itself). What is the total?`,
      answer: 28,
      hints: ["The proper divisors are 1, 2, 4, 7, 14."],
      solution: md`$1 + 2 + 4 + 7 + 14 = 28$. So 28 is perfect.`,
    },
    {
      id: "perfect-numbers-twelve",
      kind: "numeric",
      level: 1,
      prompt: md`What is the sum of the proper divisors of 12?`,
      answer: 16,
      hints: ["List 1, 2, 3, 4, 6 and add."],
      solution: md`$1 + 2 + 3 + 4 + 6 = 16$. It is more than 12, so 12 is abundant.`,
    },
    {
      id: "perfect-numbers-recipe",
      kind: "numeric",
      level: 2,
      prompt: md`Use Euclid's recipe $2^{p-1}(2^p - 1)$ with $p = 7$. What perfect number do you get?`,
      answer: 8128,
      hints: ["Check that $2^7 - 1 = 127$ is prime.", "Compute $2^6 \\times 127$."],
      solution: md`$2^7 - 1 = 127$ is prime. Then $2^6 \times 127 = 64 \times 127 = 8128$.`,
    },
    {
      id: "perfect-numbers-fifth",
      kind: "numeric",
      level: 3,
      prompt: md`The fifth perfect number comes from $p = 13$, where $2^{13} - 1 = 8191$ is prime. Compute $2^{12} \times 8191$.`,
      answer: 33550336,
      hints: ["$2^{12} = 4096$."],
      solution: md`$4096 \times 8191 = 4096 \times 8192 - 4096 = 33{,}554{,}432 - 4096 = 33{,}550{,}336$.`,
    },
    {
      id: "perfect-numbers-which",
      kind: "choice",
      level: 2,
      prompt: md`For which exponent is $2^p - 1$ **not** a prime?`,
      options: ["$p = 3$", "$p = 5$", "$p = 7$", "$p = 11$"],
      correct: 3,
      hints: ["Compute $2^{11} - 1$ and try dividing by 23."],
      solution: md`$2^3 - 1 = 7$, $2^5 - 1 = 31$ and $2^7 - 1 = 127$ are prime, but $2^{11} - 1 = 2047 = 23 \times 89$.`,
    },
    {
      id: "perfect-numbers-odd",
      kind: "choice",
      level: 2,
      prompt: md`What is the current status of odd perfect numbers?`,
      options: [
        "Euclid proved none exist.",
        "Euler found the smallest one.",
        "None is known, and it is not proved that none exists.",
        "Exactly one is known: 8128.",
      ],
      correct: 2,
      hints: ["Is 8128 odd?"],
      solution: md`No odd perfect number has ever been found, and nobody has proved there is none. Euclid's recipe gives only even numbers, and Euler showed it gives every even one.`,
    },
    {
      id: "perfect-numbers-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`Write Euclid's perfect number as an expression in $p$, assuming $2^p - 1$ is prime.`,
      answer: "2^(p-1)*(2^p-1)",
      variables: ["p"],
      hints: ["It is a power of 2 times the Mersenne prime."],
      solution: md`The number is $2^{p-1}(2^p - 1)$. For $p = 2$ it gives $2 \times 3 = 6$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Perfect number test", tex: "\\sum_{d \\mid n,\\ d<n} d = n" },
      { name: "Euclid's recipe", tex: "N = 2^{p-1}\\,(2^p - 1),\\ \\text{with } 2^p - 1 \\text{ prime}" },
      { name: "Sum of powers of 2", tex: "1 + 2 + 4 + \\dots + 2^{p-1} = 2^p - 1" },
    ],
    keyIdeas: [
      "A perfect number equals the sum of its proper divisors.",
      "Euclid: if $2^p - 1$ is prime, then $2^{p-1}(2^p-1)$ is perfect.",
      "Euler: every even perfect number is of that form.",
      "Odd perfect numbers: none known, none ruled out.",
    ],
    pitfalls: [
      "Proper divisors exclude the number itself.",
      "If $p$ is prime, $2^p - 1$ need not be prime: $2^{11} - 1 = 23 \\times 89$.",
      "The first four perfect numbers are not a pattern that predicts the fifth.",
    ],
  },
  glossary: [
    { term: "perfect number", plain: "A number that equals the sum of its divisors, not counting itself.", definition: "A positive integer n whose proper divisors add up to exactly n.", etymology: "Latin perfectus, 'completed'; Greek teleios, 'complete, finished'.", origin: "Studied by the Pythagoreans and by Euclid, Elements IX.36." },
    { term: "proper divisor", plain: "A number that divides another evenly and is smaller than it.", definition: "A divisor of n other than n itself.", etymology: "Latin dividere, 'to divide'; 'proper' from Latin proprius, 'one's own'." },
    { term: "Mersenne prime", plain: "A prime number that is one less than a power of 2.", definition: "A prime of the form 2^p - 1, where p is itself prime.", origin: "Named for Marin Mersenne, who studied them in the 17th century." },
    { term: "abundant number", plain: "A number whose proper divisors add up to more than the number.", definition: "A positive integer n whose proper divisors sum to more than n; 12 is the smallest.", etymology: "Latin abundare, 'to overflow'." },
  ],
});
