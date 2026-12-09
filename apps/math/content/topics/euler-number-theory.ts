import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "euler-number-theory",
  title: "Euler's Totient and Number Theory",
  strand: "discrete",
  era: "enlightenment",
  year: 1763,
  yearNote: "Euler's totient function and generalisation of Fermat's theorem, 1763.",
  origin: "Leonhard Euler",
  prerequisites: ["fermat-number-theory"],
  difficulty: 4,
  summary: "φ(n), Euler's theorem and the zeta product.",
  minutes: 30,
  objectives: [
    "Explain what the totient φ(n) counts and why φ(p) = p − 1 for a prime p.",
    "Compute φ(n) from the prime factors of n.",
    "Use Euler's theorem to find remainders of large powers.",
  ],
  lesson: md`
> **In simple words.** Euler invented a counting tool called the totient, written $\varphi(n)$. It counts the numbers from 1 up to $n$ that share no factor with $n$ except 1. With it he extended Fermat's little rule about remainders to every whole number, not only primes.

## Numbers that share no factor

Two whole numbers are called **coprime** if the only whole number that divides both is 1. For example, 8 and 15 are coprime. The numbers 8 and 12 are not, because 4 divides both.

The **totient** $\varphi(n)$ counts how many numbers from 1 to $n$ are coprime to $n$. Let us find $\varphi(12)$. List 1 to 12 and cross out any number that shares a factor with 12.

- 1 is coprime to 12. Keep it.
- 2, 3, 4, 6, 8, 9, 10 and 12 share a factor with 12. Cross them out.
- 5, 7 and 11 are coprime to 12. Keep them.

The survivors are 1, 5, 7 and 11. So $\varphi(12) = 4$. By the same method, $\varphi(10) = 4$ (the survivors are 1, 3, 7, 9) and $\varphi(1) = 1$.

## Easy cases

If $p$ is a prime (a number whose only factors are 1 and itself), then every number from 1 to $p - 1$ is coprime to $p$. Only $p$ itself is not. So

$$\varphi(p) = p - 1.$$

For example $\varphi(7) = 6$ and $\varphi(13) = 12$.

For a power of a prime, say $p^2$, the only numbers that fail are the multiples of $p$. There are $p$ of them up to $p^2$. So $\varphi(p^2) = p^2 - p$. For instance $\varphi(9) = 9 - 3 = 6$. More generally $\varphi(p^k) = p^k - p^{k-1}$.

## A shortcut for any number

If $m$ and $n$ are coprime, then $\varphi(mn) = \varphi(m)\,\varphi(n)$. Together with the prime-power rule, this lets you compute $\varphi$ from the prime factors.

Example: $\varphi(100)$. Since $100 = 4 \times 25$ and 4 and 25 are coprime,

$$\varphi(100) = \varphi(4)\,\varphi(25) = (4 - 2)(25 - 5) = 2 \times 20 = 40.$$

There is also a one-line version. If $p, q, \dots$ are the different primes dividing $n$, then

$$\varphi(n) = n\left(1 - \tfrac1p\right)\left(1 - \tfrac1q\right)\cdots$$

Check with $n = 12$, whose primes are 2 and 3: $12 \cdot \tfrac12 \cdot \tfrac23 = 4$. That matches the count above.

## Euler's rule about remainders

Fermat had shown that if $p$ is prime and $a$ is not a multiple of $p$, then $a^{p-1}$ leaves remainder 1 when divided by $p$. Euler's version works for any $n$.

**Euler's theorem** (a theorem is a statement that has been proved) says: if $a$ and $n$ are coprime, then $a^{\varphi(n)}$ leaves remainder 1 when divided by $n$.

Test it with $n = 10$ and $a = 3$. Here $\varphi(10) = 4$, and $3^4 = 81$. Dividing 81 by 10 leaves remainder 1. It works.

Test it with $n = 12$ and $a = 5$. Here $\varphi(12) = 4$, and $5^4 = 625 = 52 \times 12 + 1$. The remainder is 1 again.

The word "coprime" matters. For $n = 10$ and $a = 4$, the number $4^4 = 256$ leaves remainder 6, not 1, because 4 and 10 share the factor 2.

## Using it on big powers

What is the last digit of $7^{222}$? The last digit is the remainder on division by 10. Since 7 and 10 are coprime and $\varphi(10) = 4$, we know $7^4$ leaves remainder 1.

Now $222 = 4 \times 55 + 2$. So $7^{222} = (7^4)^{55} \cdot 7^2$. The first part leaves remainder 1, so only $7^2 = 49$ matters. The last digit is 9.

> **Try it.** Find the last digit of $3^{101}$. Use $\varphi(10) = 4$ and write $101 = 4 \times 25 + 1$. The answer is the last digit of $3^1$, which is 3.

## Why the totient is a good idea

Euler wanted one tool that said how long the pattern of remainders of powers must take to come back to 1. The totient gives a number of steps that always works, though a shorter cycle may exist. For $n = 12$ and $a = 5$, the cycle length is 2 ($5^2 = 25$ leaves remainder 1), which divides $\varphi(12) = 4$.

Two centuries later, this tool became the base of a family of public-key codes. Those codes pick a number $n$ that is the product of two big primes, so that $\varphi(n)$ is known to the code's owner but hard for others to find.

:::detailed
### Proof sketch of Euler's theorem

Let $n \ge 2$ and let $a$ be coprime to $n$. Let $r_1, \dots, r_k$ with $k = \varphi(n)$ be the numbers from 1 to $n$ coprime to $n$. Multiply each by $a$ and take remainders on division by $n$. Two facts hold.

1. Each product $a r_i$ is still coprime to $n$, since $a$ and $r_i$ are.
2. The remainders are all different. If $a r_i \equiv a r_j \pmod n$ then $n$ divides $a(r_i - r_j)$, and because $\gcd(a, n) = 1$ this forces $n \mid r_i - r_j$, so $r_i = r_j$.

So the remainders are the same set $\{r_1, \dots, r_k\}$ in another order. Multiplying them all gives $a^k \prod r_i \equiv \prod r_i \pmod n$. Since $\prod r_i$ is coprime to $n$, we can cancel it to get $a^{\varphi(n)} \equiv 1 \pmod n$. This is the same argument as the usual proof of Fermat's little theorem with $n = p$ prime.

### Multiplicativity and the divisor-sum identity

The rule $\varphi(mn) = \varphi(m)\varphi(n)$ for coprime $m, n$ follows from the Chinese remainder theorem. A remainder pair (mod $m$, mod $n$) is coprime to $mn$ exactly when each part is coprime to its modulus.

A further identity, $\sum_{d \mid n} \varphi(d) = n$, holds for every $n \ge 1$. For $n = 12$: the divisors are 1, 2, 3, 4, 6, 12 with totients 1, 1, 2, 2, 2, 4, and $1 + 1 + 2 + 2 + 2 + 4 = 12$.

### The zeta product

Euler's 1737 work on infinite series produced the product formula

$$\sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p \text{ prime}} \frac{1}{1 - p^{-s}} \qquad (s > 1).$$

It follows by expanding each factor as a geometric series and using that every positive integer factors uniquely into primes. The left side is the zeta function $\zeta(s)$. Euler's product links the primes to a series about all whole numbers, and it is the seed of analytic number theory. The totient appears in the same circle of ideas through the related Dirichlet series $\sum \varphi(n)/n^s = \zeta(s-1)/\zeta(s)$, a later formulation.

### History caveats

The theorem on powers appeared in Euler's work of the early 1760s; the date 1763 is the one usually given for its publication. The notation $\varphi(n)$ is usually credited to Gauss (1801); Euler used a different symbol. The word "totient" is generally credited to J. J. Sylvester in the nineteenth century. This lesson does not prove the product formula for $\varphi$ in full, nor the zeta product in analytic detail.
:::

## Quick check

1. What is $\varphi(15)$? ||| $15 = 3 \times 5$, so $\varphi(15) = (3-1)(5-1) = 8$. The survivors are 1, 2, 4, 7, 8, 11, 13, 14.
2. What is the remainder when $3^{8}$ is divided by 10? ||| $3$ and $10$ are coprime and $\varphi(10) = 4$, so $3^8 = (3^4)^2$ leaves remainder 1. (Directly, $3^8 = 6561$.)
3. Does Euler's theorem tell us anything about $6^{\varphi(9)}$ divided by 9? ||| No. 6 and 9 share the factor 3, so they are not coprime, and the theorem does not apply.
`,
  problems: [
    {
      id: "euler-number-theory-phi-30",
      kind: "numeric",
      level: 1,
      prompt: md`Find $\varphi(30)$.`,
      answer: 8,
      hints: ["Factor $30 = 2 \\times 3 \\times 5$.", "Use $\\varphi(n) = n(1-\\tfrac12)(1-\\tfrac13)(1-\\tfrac15)$."],
      solution: md`$\varphi(30) = 30 \cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 8$. The survivors are 1, 7, 11, 13, 17, 19, 23, 29.`,
    },
    {
      id: "euler-number-theory-phi-360",
      kind: "numeric",
      level: 2,
      prompt: md`Find $\varphi(360)$.`,
      answer: 96,
      hints: ["$360 = 2^3 \\cdot 3^2 \\cdot 5$.", "The different primes are 2, 3 and 5."],
      solution: md`$\varphi(360) = 360 \cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 96$. Equivalently $\varphi(8)\varphi(9)\varphi(5) = 4 \cdot 6 \cdot 4 = 96$.`,
    },
    {
      id: "euler-number-theory-prime",
      kind: "choice",
      level: 1,
      prompt: md`For a prime number $p$, what is $\varphi(p)$?`,
      options: ["$p$", "$p - 1$", "$p + 1$", "$p/2$"],
      correct: 1,
      hints: ["Which numbers from 1 to $p$ share a factor with $p$?"],
      solution: md`Only $p$ itself shares a factor with $p$, so the other $p - 1$ numbers are coprime to it. Hence $\varphi(p) = p - 1$.`,
    },
    {
      id: "euler-number-theory-last-digit",
      kind: "numeric",
      level: 3,
      prompt: md`Find the last digit of $7^{222}$. (That is, the remainder when $7^{222}$ is divided by 10.)`,
      answer: 9,
      hints: ["$\\varphi(10) = 4$, so $7^4$ leaves remainder 1.", "Write $222 = 4 \\times 55 + 2$."],
      solution: md`$7^{222} = (7^4)^{55} \cdot 7^2$. The first factor leaves remainder 1 by Euler's theorem, so the remainder is that of $7^2 = 49$, which is 9.`,
    },
    {
      id: "euler-number-theory-pq",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $p$ and $q$ be two different primes. Write $\varphi(pq)$ as an expression in $p$ and $q$.`,
      answer: "(p-1)*(q-1)",
      variables: ["p", "q"],
      hints: ["$p$ and $q$ are coprime, so $\\varphi$ multiplies."],
      solution: md`Since $p$ and $q$ are coprime, $\varphi(pq) = \varphi(p)\varphi(q) = (p-1)(q-1)$.`,
    },
    {
      id: "euler-number-theory-not-coprime",
      kind: "choice",
      level: 2,
      prompt: md`For which value of $a$ does Euler's theorem say nothing about $a^{\varphi(10)}$ modulo 10?`,
      options: ["$a = 3$", "$a = 7$", "$a = 9$", "$a = 5$"],
      correct: 3,
      hints: ["The theorem needs $a$ and 10 to be coprime."],
      solution: md`$\gcd(5, 10) = 5$, so 5 is not coprime to 10 and the theorem does not apply. The numbers 3, 7 and 9 are coprime to 10.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Totient of a prime", tex: "\\varphi(p) = p - 1" },
      { name: "Totient of a prime power", tex: "\\varphi(p^k) = p^k - p^{k-1}" },
      { name: "Totient product formula", tex: "\\varphi(n) = n\\prod_{p \\mid n}\\left(1 - \\tfrac1p\\right)" },
      { name: "Euler's theorem", tex: "\\gcd(a,n)=1 \\;\\Rightarrow\\; a^{\\varphi(n)} \\equiv 1 \\pmod n", note: "Reduces to Fermat's little theorem when n is prime." },
    ],
    keyIdeas: [
      "φ(n) counts the numbers from 1 to n that are coprime to n.",
      "φ is multiplicative on coprime inputs, so it is found from prime factors.",
      "Euler's theorem extends Fermat's little theorem to any modulus.",
      "Exponents can be reduced modulo φ(n) when the base is coprime to n.",
    ],
    pitfalls: [
      "Euler's theorem needs gcd(a, n) = 1; it can fail otherwise.",
      "φ(mn) = φ(m)φ(n) only when m and n are coprime (φ(4) is not φ(2)φ(2)).",
      "φ(n) is a number of steps that always works, not always the shortest cycle.",
    ],
  },
  glossary: [
    { term: "Euler's totient", plain: "The count of numbers from 1 to n that share no factor with n except 1.", definition: "The function $\\varphi(n)$ equal to the number of integers $1 \\le k \\le n$ with $\\gcd(k, n) = 1$.", etymology: "Totient is a modern coinage built on Latin tot, 'so many'.", origin: "The word is generally credited to J. J. Sylvester in the 1800s; Euler studied the function in the 1700s." },
    { term: "coprime numbers", plain: "Two whole numbers that have no factor in common except 1.", definition: "Integers $a$ and $b$ with $\\gcd(a, b) = 1$, also called relatively prime.", etymology: "Latin co-, 'together' + prime." },
    { term: "Euler's theorem", plain: "If a and n share no factor, then a raised to the power φ(n) leaves remainder 1 on division by n.", definition: "For $\\gcd(a, n) = 1$, $a^{\\varphi(n)} \\equiv 1 \\pmod n$.", origin: "Proved by Euler in the 1700s, with 1763 the date usually given; it generalises Fermat's little theorem." },
    { term: "Euler product", plain: "A formula that writes a sum over all whole numbers as a product over the primes.", definition: "For $s > 1$, $\\sum_{n \\ge 1} n^{-s} = \\prod_{p} (1 - p^{-s})^{-1}$, the product taken over all primes $p$.", origin: "Found by Euler in his work of 1737." },
  ],
});
