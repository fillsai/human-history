import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fermat-number-theory",
  title: "Fermat's Little Theorem and Descent",
  strand: "discrete",
  era: "calculus",
  year: 1640,
  yearNote: "The little theorem is stated in a letter to Frenicle, 1640; Fermat gave no proofs. Euler proved it in 1736.",
  origin: "Pierre de Fermat",
  prerequisites: ["prime-numbers","diophantus-equations"],
  difficulty: 3,
  summary: "a^p ≡ a (mod p) and the method of infinite descent.",
  minutes: 30,
  objectives: [
    "Explain what Fermat's little theorem says and why it fails for some non-prime numbers.",
    "Compute large powers modulo a prime by using the theorem.",
    "Use infinite descent to show that a whole-number equation has no solution.",
  ],
  lesson: md`
> **In simple words.** Pick a prime number $p$ and any whole number $a$. Multiply $a$ by itself $p$ times and subtract $a$. The answer always divides exactly by $p$. Fermat also used a method called infinite descent: a smallest solution would lead to a smaller one, which is impossible.

## Clock arithmetic

A prime number is a whole number bigger than 1 whose only divisors are 1 and itself, such as 2, 3, 5, 7 and 11.

Fermat's rule is about remainders. Think of a clock with $p$ hours. After you pass the last hour, you start again at zero. The number you land on is the remainder after dividing by $p$.

We write $a \equiv b \pmod p$ when $a$ and $b$ leave the same remainder on division by $p$. The word "mod" is short for "modulo", which means "measured in units of".

For example, $17 \equiv 2 \pmod 5$, because both 17 and 2 leave remainder 2 when divided by 5.

## The surprising pattern

Try $p = 7$ and $a = 2$. Then $2^7 = 128$, and $128 - 2 = 126 = 7 \times 18$. It divides exactly.

Try $p = 5$ and $a = 3$. Then $3^5 = 243$, and $243 - 3 = 240 = 5 \times 48$. Again it divides exactly.

This always happens when $p$ is prime. Fermat's little theorem (a fact about primes that has been proved) says

$$a^p \equiv a \pmod p.$$

If $p$ does not divide $a$, you can divide both sides by $a$. This gives the form most people use:

$$a^{p-1} \equiv 1 \pmod p.$$

> **Try it.** Pick $p = 11$ and $a = 2$. Work out $2^{10} = 1024$ and divide by 11. You should find the remainder is 1.

## Why the rule is useful

Suppose you want the remainder of $3^{100}$ when divided by 7. The number $3^{100}$ has 48 digits, so you do not want to write it out.

Use the rule with $p = 7$. It tells us $3^6 \equiv 1 \pmod 7$. Now $100 = 6 \times 16 + 4$, so

$$3^{100} = (3^6)^{16} \cdot 3^4 \equiv 1^{16} \cdot 81 \pmod 7.$$

Since $81 = 77 + 4$, the remainder is 4. A huge calculation became a tiny one.

## It does not work for every number

The rule is for primes only. Take $n = 6$ and $a = 2$. Then $2^6 - 2 = 62$, and 62 does not divide by 6.

So a failed test proves a number is not prime. This is the idea behind many primality tests (ways to check whether a number is prime).
The reverse is not safe. A number can pass the test and still not be prime. The number 341 is $11 \times 31$, yet $2^{340}$ leaves remainder 1 when divided by 341. Such a number is called a **pseudoprime** (a number that passes the test but is not prime).

## Infinite descent

Fermat's second tool is a way of proving that something is impossible. Suppose a solution in positive whole numbers exists. Then there is a smallest one. Show that a smaller solution must also exist. That contradicts the word "smallest", so no solution exists.

The staircase picture: positive whole numbers cannot keep getting smaller forever. After a limited number of steps you reach 1, and you cannot go further down.

Here is a small example. Is there a pair of positive whole numbers $a$ and $b$ with $a^2 = 2b^2$? Suppose there is, and take the one with the smallest $a$.

Because $a^2$ is even, $a$ must be even. Write $a = 2c$. Then $4c^2 = 2b^2$, so $b^2 = 2c^2$. That is a new pair $(b, c)$ of the same kind, and $b < a$.

This contradicts the choice of the smallest $a$. So no such pair exists, which means $\sqrt{2}$ cannot be written as a fraction.

## A little history

Fermat was a French lawyer and amateur mathematician who lived from 1601 to 1665. He wrote his results in letters and in the margins of his books. The little theorem appears in a letter to Frenicle de Bessy in 1640.

Fermat gave no proof. Euler published the first proof that historians agree on, in 1736. Historians also report that Leibniz had a proof in his private papers earlier, but it was never published.

:::detailed
### A proof of the little theorem

Let $p$ be prime and let $a$ be a whole number not divisible by $p$. Look at the $p-1$ numbers
$$a,\ 2a,\ 3a,\ \dots,\ (p-1)a.$$
None of them is divisible by $p$. No two of them have the same remainder: if $ia \equiv ja \pmod p$, then $p$ divides $(i-j)a$. Since $p$ is prime and does not divide $a$, it divides $i - j$, and $|i-j| < p$ forces $i = j$.

So these $p-1$ numbers have the remainders $1, 2, \dots, p-1$ in some order. Multiplying them all together gives
$$a^{p-1}\,(p-1)! \equiv (p-1)! \pmod p.$$
The number $(p-1)!$ is a product of numbers smaller than $p$, so $p$ does not divide it. We may cancel it, leaving $a^{p-1} \equiv 1 \pmod p$. Multiplying by $a$ gives $a^p \equiv a \pmod p$, and this last form is also true when $p$ divides $a$ (both sides are then $\equiv 0$).

### Pseudoprimes and Carmichael numbers

The converse fails in a strong way. The number $561 = 3 \cdot 11 \cdot 17$ satisfies $a^{561} \equiv a \pmod{561}$ for every integer $a$, yet it is composite. Such numbers are called Carmichael numbers; there are infinitely many (Alford, Granville and Pomerance, 1994). Modern primality tests strengthen the Fermat test to avoid this problem.

### Descent for $x^4 + y^4 = z^2$

Fermat's best-known use of descent is to show that $x^4 + y^4 = z^2$ has no solution in positive integers. Sketch: take a solution with $z$ smallest. One can assume $x, y$ have no common factor. Then $(x^2, y^2, z)$ is a primitive Pythagorean triple, and the standard formula for such triples produces a new solution $(X, Y, Z)$ with $Z < z$. This contradicts minimality. Fermat wrote the argument for a related problem (a right triangle with whole-number sides cannot have a square area); the details here are only a sketch, not a full proof.

A consequence is the case $n = 4$ of the equation $x^n + y^n = z^n$. The full "last theorem" for all $n$ is a different, much harder statement, proved by Wiles in 1994-95.
:::

## Quick check

1. Without a calculator, what is the remainder of $2^{10}$ when divided by 11? ||| By Fermat's little theorem with $p = 11$ and $a = 2$, $2^{10} \equiv 1 \pmod{11}$. Indeed $1024 = 93 \cdot 11 + 1$. The remainder is 1.
2. Does 6 divide $2^6 - 2$? What does this show? ||| $2^6 - 2 = 62$, which is not divisible by 6. So the rule fails for 6, and this shows that 6 is not prime.
3. In the descent example, why can a smallest pair not exist? ||| Every pair $(a, b)$ leads to a smaller pair $(b, c)$ with $b < a$. Positive whole numbers cannot decrease forever, so there is no pair at all.
`,
  problems: [
    {
      id: "fermat-number-theory-remainder-3-100",
      kind: "numeric",
      level: 2,
      prompt: md`Find the remainder when $3^{100}$ is divided by 7.`,
      answer: 4,
      hints: ["Use $3^6 \\equiv 1 \\pmod 7$.", "Write $100 = 6 \\cdot 16 + 4$."],
      solution: md`By the little theorem $3^6 \equiv 1 \pmod 7$. Since $100 = 6\cdot 16 + 4$, we get $3^{100} \equiv 3^4 = 81 \pmod 7$. As $81 = 11 \cdot 7 + 4$, the remainder is 4.`,
    },
    {
      id: "fermat-number-theory-remainder-2-100",
      kind: "numeric",
      level: 2,
      prompt: md`Find the remainder when $2^{100}$ is divided by 11.`,
      answer: 1,
      hints: ["What is $2^{10}$ modulo 11?", "$100 = 10 \\cdot 10$."],
      solution: md`The little theorem with $p = 11$ gives $2^{10} \equiv 1 \pmod{11}$. So $2^{100} = (2^{10})^{10} \equiv 1^{10} = 1$. The remainder is 1.`,
    },
    {
      id: "fermat-number-theory-which-fails",
      kind: "choice",
      level: 1,
      prompt: md`Which of these numbers $n$ does NOT divide $2^n - 2$?`,
      options: ["$n = 5$", "$n = 7$", "$n = 11$", "$n = 9$"],
      correct: 3,
      hints: ["Three of the four are prime.", "Compute $2^9 - 2$ and divide by 9."],
      solution: md`For the primes 5, 7 and 11 the little theorem guarantees $p \mid 2^p - 2$ (the values are 30, 126 and 2046). But $2^9 - 2 = 510 = 9 \cdot 56 + 6$, so 9 does not divide it. The number 9 is not prime.`,
    },
    {
      id: "fermat-number-theory-a-to-the-p",
      kind: "numeric",
      level: 1,
      prompt: md`What is the remainder when $5^{13}$ is divided by 13? (Hint: 13 is prime.)`,
      answer: 5,
      hints: ["Use the form $a^p \\equiv a \\pmod p$."],
      solution: md`With $p = 13$ and $a = 5$, the little theorem gives $5^{13} \equiv 5 \pmod{13}$. The remainder is 5.`,
    },
    {
      id: "fermat-number-theory-cube-factor",
      kind: "symbolic",
      level: 2,
      prompt: md`For $p = 3$, the number $a^3 - a$ is always divisible by 3. Write $a^3 - a$ as a product of three factors that are consecutive whole numbers.`,
      answer: "(a-1)*a*(a+1)",
      variables: ["a"],
      hints: ["Factor out $a$ first.", "Then use $a^2 - 1 = (a-1)(a+1)$."],
      solution: md`$a^3 - a = a(a^2 - 1) = (a-1)\,a\,(a+1)$. Among any three consecutive whole numbers one is a multiple of 3, which explains the case $p = 3$.`,
    },
    {
      id: "fermat-number-theory-seven-222",
      kind: "numeric",
      level: 3,
      prompt: md`Find the remainder when $7^{222}$ is divided by 11.`,
      answer: 5,
      hints: ["Find the exponent that gives remainder 1 modulo 11.", "$222 = 10 \\cdot 22 + 2$."],
      solution: md`By the little theorem $7^{10} \equiv 1 \pmod{11}$. Now $222 = 10 \cdot 22 + 2$, so $7^{222} \equiv 7^2 = 49 \pmod{11}$. Since $49 = 4 \cdot 11 + 5$, the remainder is 5.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Fermat's little theorem", tex: "a^p \\equiv a \\pmod p,\\ p \\text{ prime}", note: "True for every whole number a." },
      { name: "Useful form", tex: "a^{p-1} \\equiv 1 \\pmod p,\\ p \\nmid a" },
      { name: "Reducing a big exponent", tex: "a^{k(p-1)+r} \\equiv a^r \\pmod p,\\ p \\nmid a" },
    ],
    keyIdeas: [
      "For a prime p, the number a^p - a always divides by p.",
      "Exponents can be reduced by multiples of p - 1 when working modulo p.",
      "Infinite descent: a smallest solution would force a smaller one, so none exist.",
    ],
    pitfalls: [
      "The theorem needs p to be prime; it fails for numbers such as 6 or 9.",
      "Passing the test does not prove a number is prime: 341 and 561 pass but are composite.",
      "Fermat's little theorem is not his famous last theorem; they are different results.",
    ],
  },
  glossary: [
    { term: "Fermat's little theorem", plain: "If p is prime, then a to the power p minus a always divides exactly by p.", definition: "For a prime p and any integer a, $a^p \\equiv a \\pmod p$; if p does not divide a, then $a^{p-1} \\equiv 1 \\pmod p$.", origin: "Stated by Fermat in a letter of 1640 without proof; first proof by Euler, published 1736." },
    { term: "infinite descent", plain: "A proof method: a smallest solution would lead to a still smaller one, which cannot happen.", definition: "A proof of impossibility by showing that any solution in positive integers yields a strictly smaller one, contradicting the well-ordering of the positive integers.", origin: "Developed and named by Fermat in the 1600s; he used it for many problems on whole numbers." },
    { term: "pseudoprime", plain: "A number that passes a primality test even though it is not prime.", definition: "A composite number n for which $a^{n-1} \\equiv 1 \\pmod n$ for a chosen base a; 341 is a pseudoprime to base 2.", etymology: "Greek pseudes, 'false', plus prime." },
    { term: "Carmichael number", plain: "A non-prime number that passes the Fermat test for every base that shares no factor with it.", definition: "A composite n such that $a^{n-1} \\equiv 1 \\pmod n$ for every a coprime to n; the smallest is 561.", origin: "Named after Robert Carmichael, who studied them in 1910." },
  ],
});
