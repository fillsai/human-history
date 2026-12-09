import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "modular-arithmetic",
  title: "Modular Arithmetic",
  strand: "discrete",
  era: "enlightenment",
  year: 1801,
  yearNote: "Gauss, Disquisitiones Arithmeticae, 1801 (congruence notation).",
  origin: "Carl Friedrich Gauss",
  prerequisites: ["euler-number-theory", "euclid-elements"],
  difficulty: 3,
  summary: "Clock arithmetic and congruences.",
  minutes: 30,
  objectives: [
    "Explain what it means for two numbers to be congruent modulo n.",
    "Compute sums, products and powers by working only with remainders.",
    "Use inverses and Euler's theorem to solve simple remainder problems.",
  ],
  lesson: md`
> **In simple words.** Modular arithmetic is the maths of clocks. On a clock, 10 o'clock plus 5 hours is 3 o'clock, because you wrap around after 12. Two numbers count as the same if they leave the same remainder. With this you can handle huge numbers by tracking only their remainders.

## Clocks and weekdays

On a 12-hour clock, 10 plus 5 is 15, but the hand points to 3. We say that 15 and 3 are the same on this clock. The clock only cares about the remainder after dividing by 12.

Days of the week work the same way. After 7 days you are back to the same name. If today is Monday, what day is it in 100 days? Divide: $100 = 7 \times 14 + 2$, so the remainder is 2. Two days after Monday is Wednesday.

Calendars, music cycles and the sky had used this wrap-around counting for ages. Gauss, in his 1801 book, gave it a clean notation and made it a tool.

## The notation

Write $a \equiv b \pmod n$ and say "$a$ is congruent to $b$ modulo $n$". It means that $a$ and $b$ leave the same remainder when divided by $n$. A **congruence** is this "same remainder" relation. The number $n$ is called the **modulus**.

Examples with modulus 12:

- $15 \equiv 3 \pmod{12}$, since both leave remainder 3.
- $27 \equiv 3 \pmod{12}$, since $27 = 2 \times 12 + 3$.
- $-9 \equiv 3 \pmod{12}$, since $-9 = -1 \times 12 + 3$.

Another way to say it: $a \equiv b \pmod n$ when the difference $a - b$ is a multiple of $n$. Check: $27 - 3 = 24 = 2 \times 12$.

## Doing arithmetic with remainders

The key fact is that you may replace any number by one with the same remainder, at any step, when adding, subtracting or multiplying.

If $a \equiv a'$ and $b \equiv b' \pmod n$, then $a + b \equiv a' + b'$ and $ab \equiv a'b' \pmod n$.

**Example.** What is $17 \times 23$ modulo 12? Reduce first: $17 \equiv 5$ and $23 \equiv 11$. Then $5 \times 11 = 55$, and $55 = 4 \times 12 + 7$. So $17 \times 23 \equiv 7 \pmod{12}$. Check: $17 \times 23 = 391 = 32 \times 12 + 7$. It matches.

**The last digit.** The last digit of a whole number is its remainder modulo 10. So the last digit of $13 \times 27$ is the last digit of $3 \times 7 = 21$, which is 1. Indeed $13 \times 27 = 351$.

**Casting out nines.** Because $10 \equiv 1 \pmod 9$, a number leaves the same remainder modulo 9 as the sum of its digits. For 4,827 the digit sum is $4 + 8 + 2 + 7 = 21$, and $21 \equiv 3 \pmod 9$. So 4,827 leaves remainder 3 when divided by 9. Check: $4827 = 536 \times 9 + 3$.

> **Try it.** What is $2^{10}$ modulo 7? Start with $2^3 = 8 \equiv 1 \pmod 7$. Then $2^{10} = 2^9 \cdot 2 = (2^3)^3 \cdot 2 \equiv 1 \cdot 2 = 2$.

## Big powers

Suppose you want $3^{45}$ modulo 7. First find a power that is congruent to 1. We have $3^1 = 3$, $3^2 = 9 \equiv 2$, $3^3 \equiv 6$, $3^4 \equiv 18 \equiv 4$, $3^5 \equiv 12 \equiv 5$, $3^6 \equiv 15 \equiv 1$.

So $3^6 \equiv 1$. Now $45 = 6 \times 7 + 3$, so

$$3^{45} = (3^6)^7 \cdot 3^3 \equiv 1^7 \cdot 27 \equiv 6 \pmod 7.$$

This is no accident. It follows from Euler's theorem (a theorem is a statement that has been proved). If $a$ and $n$ share no factor, then $a^{\varphi(n)} \equiv 1 \pmod n$.

Here $\varphi(n)$ counts the numbers up to $n$ that share no factor with $n$. For the prime 7, $\varphi(7) = 6$.

## Division is trickier

You can add, subtract and multiply freely. Division needs care. For example, $6 \times 2 = 12 \equiv 0$ and $6 \times 4 = 24 \equiv 0$ modulo 12. Yet 2 and 4 are not congruent, so you cannot always cancel the 6.

A number $a$ has an **inverse** modulo $n$ if some $b$ gives $ab \equiv 1 \pmod n$. For example $3 \times 5 = 15 \equiv 1 \pmod 7$, so 5 is the inverse of 3 modulo 7. This lets us "divide by 3": to solve $3x \equiv 4 \pmod 7$, multiply both sides by 5. Then $x \equiv 20 \equiv 6 \pmod 7$. Check: $3 \times 6 = 18 = 2 \times 7 + 4$. 

An inverse exists exactly when $a$ and $n$ share no factor except 1. Modulo 12, the number 5 has an inverse ($5 \times 5 = 25 \equiv 1$), but 8 has none, because 8 and 12 share the factor 4.

## Why this matters

Hard questions about divisibility and remainders become short calculations. Many later results use this language. They include a famous law about which numbers are squares in remainder arithmetic, the study of groups and rings, and public-key codes. The next step beyond this lesson is to treat the remainders themselves as a number system with its own rules.

:::detailed
### Formal definition

For an integer $n \ge 1$, define $a \equiv b \pmod n$ to mean $n \mid (a - b)$. This is an equivalence relation: it is reflexive, symmetric and transitive. The equivalence classes are the residue classes modulo $n$, and there are exactly $n$ of them, represented by $0, 1, \dots, n-1$. The set of classes is written $\mathbb{Z}/n\mathbb{Z}$.

### Compatibility with + and ×

Suppose $a - a' = nk$ and $b - b' = nm$. Then $(a + b) - (a' + b') = n(k + m)$, and
$$ab - a'b' = a(b - b') + b'(a - a') = n(am + b'k).$$
So sums and products respect congruence, and $\mathbb{Z}/n\mathbb{Z}$ inherits a well-defined addition and multiplication. Together they make it a ring (a commutative ring with identity).

### When inverses exist

$a$ has an inverse modulo $n$ if and only if $\gcd(a, n) = 1$. If $\gcd(a, n) = 1$, Bézout's identity from the Euclidean algorithm gives integers $x, y$ with $ax + ny = 1$, so $ax \equiv 1$. Conversely if $ab \equiv 1$ then $ab - 1 = nk$, so any common divisor of $a$ and $n$ divides 1.

Example: the inverse of 4 modulo 9. Euclid: $9 = 2 \cdot 4 + 1$, so $1 = 9 - 2\cdot 4$, hence $4 \cdot (-2) \equiv 1$, and $-2 \equiv 7$. Indeed $4 \cdot 7 = 28 = 3 \cdot 9 + 1$.

When $n$ is prime, every nonzero class has an inverse, and $\mathbb{Z}/n\mathbb{Z}$ is a field.

### Powers

If $\gcd(a, n) = 1$, Euler's theorem gives $a^{\varphi(n)} \equiv 1$. The smallest positive $k$ with $a^k \equiv 1$ is the order of $a$ and always divides $\varphi(n)$. For $a = 3$ and $n = 7$ the order is 6, the full $\varphi(7)$. Fast computation of $a^e \bmod n$ uses repeated squaring, which needs only about $\log_2 e$ multiplications.

### History caveats

Gauss introduced the symbol $\equiv$ and a systematic treatment in the Disquisitiones Arithmeticae (1801); he was in his early twenties when he wrote it. The ideas are older. Euler and Fermat used the same reasoning without the notation, and the Chinese remainder problem is far older still. This lesson does not cover quadratic reciprocity, which Gauss also treated in that book.
:::

## Quick check

1. What is $100$ modulo $7$? ||| $100 = 14 \times 7 + 2$, so the remainder is 2.
2. Does 6 have an inverse modulo 9? ||| No. $\gcd(6, 9) = 3$, so there is no $b$ with $6b \equiv 1 \pmod 9$.
3. What is $2^{100}$ modulo 7? ||| $2^3 = 8 \equiv 1$, and $100 = 3 \times 33 + 1$, so $2^{100} \equiv 2$.
`,
  problems: [
    {
      id: "modular-arithmetic-reduce",
      kind: "numeric",
      level: 1,
      prompt: md`What is $123$ modulo $7$? (Give the remainder, a number from 0 to 6.)`,
      answer: 4,
      hints: ["Find the largest multiple of 7 that is at most 123."],
      solution: md`$7 \times 17 = 119$, and $123 - 119 = 4$. So $123 \equiv 4 \pmod 7$.`,
    },
    {
      id: "modular-arithmetic-product",
      kind: "numeric",
      level: 2,
      prompt: md`Find $17 \times 23$ modulo $12$. (Give a number from 0 to 11.)`,
      answer: 7,
      hints: ["Reduce 17 and 23 modulo 12 first."],
      solution: md`$17 \equiv 5$ and $23 \equiv 11$. Then $5 \times 11 = 55 = 4 \times 12 + 7$, so the answer is 7. Direct check: $391 = 32 \times 12 + 7$.`,
    },
    {
      id: "modular-arithmetic-inverse",
      kind: "numeric",
      level: 2,
      prompt: md`Find the inverse of $4$ modulo $9$. That is, find $b$ from 1 to 8 with $4b \equiv 1 \pmod 9$.`,
      answer: 7,
      hints: ["Try the multiples of 4: 4, 8, 12, 16, ...", "Look for one that is 1 more than a multiple of 9."],
      solution: md`$4 \times 7 = 28 = 3 \times 9 + 1$, so $4 \times 7 \equiv 1 \pmod 9$. The inverse is 7.`,
    },
    {
      id: "modular-arithmetic-no-inverse",
      kind: "choice",
      level: 2,
      prompt: md`Which of these numbers has NO inverse modulo 12?`,
      options: ["5", "7", "11", "8"],
      correct: 3,
      hints: ["An inverse exists exactly when the number and 12 share no factor except 1."],
      solution: md`$\gcd(8, 12) = 4$, so 8 has no inverse. The numbers 5, 7 and 11 are coprime to 12, so each has one ($5 \cdot 5$, $7 \cdot 7$ and $11 \cdot 11$ are all $\equiv 1$).`,
    },
    {
      id: "modular-arithmetic-power",
      kind: "numeric",
      level: 3,
      prompt: md`Find $3^{45}$ modulo $7$. (Give a number from 0 to 6.)`,
      answer: 6,
      hints: ["Find a power of 3 that is congruent to 1 modulo 7.", "Write 45 as a multiple of that power's exponent plus a remainder."],
      solution: md`$3^6 \equiv 1 \pmod 7$ (also Euler's theorem, since $\varphi(7) = 6$). $45 = 6 \cdot 7 + 3$, so $3^{45} \equiv 3^3 = 27 \equiv 6 \pmod 7$.`,
    },
    {
      id: "modular-arithmetic-form",
      kind: "symbolic",
      level: 1,
      prompt: md`An integer $n$ leaves remainder 4 when divided by 7. Write $n$ as an expression in the whole number $k$ (the number of complete sevens).`,
      answer: "7*k+4",
      variables: ["k"],
      hints: ["$n$ is some number of sevens plus 4."],
      solution: md`$n \equiv 4 \pmod 7$ means $n = 7k + 4$ for some integer $k$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Congruence", tex: "a \\equiv b \\pmod n \\iff n \\mid (a - b)" },
      { name: "Compatibility", tex: "a\\equiv a',\\ b\\equiv b' \\;\\Rightarrow\\; a+b\\equiv a'+b',\\ ab\\equiv a'b' \\pmod n" },
      { name: "Inverse exists", tex: "\\exists\\, b:\\ ab\\equiv 1 \\pmod n \\iff \\gcd(a,n)=1" },
      { name: "Euler's theorem", tex: "\\gcd(a,n)=1 \\Rightarrow a^{\\varphi(n)}\\equiv 1 \\pmod n" },
    ],
    keyIdeas: [
      "Congruent numbers leave the same remainder; equivalently their difference is a multiple of n.",
      "You can reduce modulo n at every step of an addition, subtraction or multiplication.",
      "Inverses exist exactly when the number and the modulus are coprime.",
      "Big powers shrink by finding a power congruent to 1.",
    ],
    pitfalls: [
      "Cancelling a common factor is only allowed when it has an inverse modulo n.",
      "Reducing exponents modulo n is wrong: reduce them modulo φ(n) (or the order) instead.",
      "Negative numbers still have a remainder from 0 to n − 1: −9 ≡ 3 (mod 12).",
    ],
  },
  glossary: [
    { term: "modular arithmetic", plain: "Arithmetic in which numbers wrap around after reaching a fixed size, like hours on a clock.", definition: "Arithmetic on integers where numbers are identified when they differ by a multiple of a fixed modulus $n$.", origin: "Given its modern notation and systematic treatment by Gauss in 1801, though the ideas are much older." },
    { term: "congruence modulo n", plain: "Two numbers are congruent modulo n when they leave the same remainder after dividing by n.", definition: "$a \\equiv b \\pmod n$ means $n$ divides $a - b$.", etymology: "Latin congruere, 'to agree, come together'.", origin: "The symbol ≡ is credited to Gauss in the Disquisitiones Arithmeticae (1801)." },
    { term: "modulus", plain: "The number you wrap around at, such as 12 on a clock.", definition: "The positive integer $n$ in a congruence modulo $n$.", etymology: "Latin modulus, 'a small measure', from modus, 'measure'." },
    { term: "modular inverse", plain: "A number that multiplies with a given number to leave remainder 1.", definition: "For $\\gcd(a, n) = 1$, the class $b$ with $ab \\equiv 1 \\pmod n$." },
    { term: "residue class", plain: "All the whole numbers that leave the same remainder when divided by n.", definition: "A set $\\{a + kn : k \\in \\mathbb{Z}\\}$, an equivalence class of integers modulo $n$.", etymology: "Latin residuum, 'what remains'." },
  ],
});
