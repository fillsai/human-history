import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "chinese-remainder-theorem",
  title: "Chinese Remainder Theorem",
  strand: "discrete",
  era: "transmission",
  year: 400,
  yearNote: "Sunzi Suanjing, dated between the 3rd and 5th centuries CE; c. 400 CE is a midpoint.",
  origin: "Sunzi (Sunzi Suanjing)",
  prerequisites: ["prime-numbers","euclid-elements"],
  difficulty: 3,
  summary: "Solving several congruences at once.",
  minutes: 28,
  objectives: [
    "Explain how remainders after dividing by several coprime numbers pin down one number.",
    "Compute the smallest positive solution of a system of remainder conditions.",
    "Use the condition that the divisors share no common factor to decide whether a system has a unique answer.",
  ],
  lesson: md`
> **In simple words.** Suppose you only know the leftovers (remainders) when an unknown number is divided by a few different numbers. If those divisors share no common factor, the leftovers pick out exactly one answer in a certain range. An old Chinese book showed how to find it.

## A puzzle from the Sunzi Suanjing

The *Sunzi Suanjing* ("Master Sun's Mathematical Manual") is a Chinese textbook. Historians date it somewhere between the 3rd and 5th centuries CE, and we do not know the author's life. It contains this puzzle.

There is a number of things, but we do not know how many. Count them in threes and 2 are left over. Count them in fives and 3 are left over. Count them in sevens and 2 are left over. How many things are there?

Each clue alone leaves many answers. Leftover 2 when counting in threes allows 2, 5, 8, 11, and so on. The three clues together shrink the list a great deal.

## Solving it by brute force first

List the numbers that leave 3 when divided by 5: 3, 8, 13, 18, 23, 28, and so on. Keep only those that leave 2 when divided by 3. That keeps 8, 23, 38, and so on, going up by 15 each time.

Now keep those that leave 2 when divided by 7. Try 8: $8 = 7 + 1$, so no. Try 23: $23 = 21 + 2$, so yes. The answer is **23**.

The next answer is $23 + 105 = 128$, because $105 = 3 \times 5 \times 7$. Adding 105 changes nothing about any of the three leftovers. So every answer has the form $23 + 105n$.

## Sunzi's recipe

Brute force gets slow with big numbers. Sunzi's rule uses three helper numbers, one for each clue:

- 70 leaves 1 when divided by 3, and is a multiple of 5 and 7.
- 21 leaves 1 when divided by 5, and is a multiple of 3 and 7.
- 15 leaves 1 when divided by 7, and is a multiple of 3 and 5.

Each helper "switches on" one clue and is invisible to the other two. Multiply each helper by the leftover wanted, then add:

$$2 \times 70 + 3 \times 21 + 2 \times 15 = 140 + 63 + 30 = 233.$$

This 233 passes all three clues. It is too big, so subtract 105 until it is small: $233 - 2 \times 105 = 23$. The recipe agrees with the brute-force answer.

> **Try it.** A number leaves remainder 1 when divided by 4 and remainder 2 when divided by 5. List numbers that leave 2 on division by 5: 2, 7, 12, 17. Which one leaves 1 on division by 4? (Answer: 17.)

## Why it works, and when it fails

The key fact is that 3, 5 and 7 have **no common factor** other than 1. We say such numbers are **coprime** (they share no factor bigger than 1). Then the total $3 \times 5 \times 7 = 105$ is the length of the repeating pattern. In each block of 105 consecutive numbers, every possible combination of leftovers occurs exactly once.

Without that condition, trouble appears. Take the clues "leaves 1 when divided by 4" and "leaves 2 when divided by 4". No number can do both. Or take "leaves 2 on division by 4" and "leaves 0 on division by 6". Here 6 works and the pattern repeats every 12, not every 24.

Astronomers cared about this. A calendar maker tracks cycles of different lengths, such as the day, the month and the year. Finding when all cycles line up again is the same kind of problem. Later Chinese writers, including Qin Jiushao in 1247 CE, extended the method to larger systems. In India, Aryabhata's *kuttaka* (pulverizer) method for linear equations in whole numbers is closely related, though historians discuss how the two traditions connect.

:::detailed
### Precise statement and proof

Write $a \equiv b \pmod m$ to mean that $m$ divides $a - b$. This is called a **congruence**, and $m$ is the **modulus**. Carl Friedrich Gauss introduced this notation in his *Disquisitiones Arithmeticae* (1801).

**Theorem.** Let $m_1, \dots, m_k$ be pairwise coprime positive integers and let $M = m_1 m_2 \cdots m_k$. For any integers $r_1, \dots, r_k$ the system
$$x \equiv r_i \pmod{m_i}, \quad i = 1,\dots,k$$
has a solution, and any two solutions differ by a multiple of $M$.

*Construction.* Let $M_i = M / m_i$. Since $M_i$ and $m_i$ are coprime, Euclid's algorithm (Bezout's identity) gives an integer $y_i$ with $M_i y_i \equiv 1 \pmod{m_i}$. Then
$$x = \sum_i r_i M_i y_i$$
works. Indeed $M_j$ is divisible by $m_i$ for $j \ne i$, so modulo $m_i$ only the $i$-th term survives, and it equals $r_i \cdot 1$.

*Uniqueness.* If $x$ and $x'$ both solve the system, every $m_i$ divides $x - x'$. Because the $m_i$ are pairwise coprime, their product $M$ divides $x - x'$.

*Sunzi's numbers.* Here $M = 105$, $M_1 = 35$, $M_2 = 21$, $M_3 = 15$. Solve $35 y_1 \equiv 1 \pmod 3$: since $35 \equiv 2$, $y_1 = 2$, giving $70$. For $21 y_2 \equiv 1 \pmod 5$, $y_2 = 1$ gives 21. For $15 y_3 \equiv 1 \pmod 7$, $y_3 = 1$ gives 15. These are exactly 70, 21 and 15.

*Non-coprime moduli.* In general, $x \equiv a \pmod m$ and $x \equiv b \pmod n$ have a solution if and only if $\gcd(m,n)$ divides $a - b$. The solution is then unique modulo $\operatorname{lcm}(m,n)$. This is why "2 mod 4 and 0 mod 6" works (the gcd is 2, and 2 divides $2 - 0$) with period 12.

*Caveat.* The Sunzi problem and its method of 70, 21, 15 are well attested. The rule is stated as a verse-like procedure, and Sunzi gives no proof. The proof above is modern.
:::

## Quick check

1. What is the smallest positive number that leaves remainder 1 when divided by 2 and remainder 0 when divided by 3? ||| Numbers divisible by 3 are 3, 6, 9, and so on. The first one that is odd is 3, and $3 = 2 + 1$ leaves 1. So 3.
2. Sunzi's puzzle has answer 23. What is the next larger answer? ||| Add $3 \times 5 \times 7 = 105$, to get 128.
3. Can any number leave remainder 1 when divided by 6 and remainder 2 when divided by 9? ||| No. Both 6 and 9 are multiples of 3. A number with remainder 1 on division by 6 leaves 1 on division by 3, while remainder 2 on division by 9 leaves 2 on division by 3.
`,
  problems: [
    {
      id: "chinese-remainder-theorem-sunzi",
      kind: "numeric",
      level: 1,
      prompt: md`Find the smallest positive whole number that leaves remainder 2 when divided by 3, remainder 3 when divided by 5, and remainder 2 when divided by 7.`,
      answer: 23,
      hints: ["List numbers that leave 3 when divided by 5, then test the other two clues.", "The first few are 3, 8, 13, 18, 23."],
      solution: md`The numbers leaving 3 on division by 5 are 3, 8, 13, 18, 23, ... Those also leaving 2 on division by 3 are 8, 23, ... Of these, $23 = 3 \times 7 + 2$ leaves 2 on division by 7, while $8$ leaves 1. So the answer is $23$. Check with Sunzi's recipe: $2\cdot70+3\cdot21+2\cdot15 = 233$, and $233 - 210 = 23$.`,
    },
    {
      id: "chinese-remainder-theorem-two-clues",
      kind: "numeric",
      level: 2,
      prompt: md`Find the smallest positive whole number $x$ with $x \equiv 3 \pmod 5$ and $x \equiv 4 \pmod 7$.`,
      answer: 18,
      hints: ["Write the numbers that leave 4 on division by 7: 4, 11, 18, ...", "Check each one on division by 5."],
      solution: md`Numbers leaving 4 on division by 7 are 4, 11, 18, 25, ... Dividing by 5: $4 \to 4$, $11 \to 1$, $18 \to 3$. So $x = 18$. The next solution is $18 + 35 = 53$.`,
    },
    {
      id: "chinese-remainder-theorem-period",
      kind: "choice",
      level: 2,
      prompt: md`A system of three remainder conditions uses the divisors 4, 9 and 25. After how many steps does the pattern of solutions repeat?`,
      options: ["38", "900", "225", "100"],
      correct: 1,
      hints: ["Are 4, 9 and 25 coprime in pairs?", "If so, the period is their product."],
      solution: md`The numbers 4, 9 and 25 share no common factor in pairs, so solutions repeat every $4 \times 9 \times 25 = 900$.`,
    },
    {
      id: "chinese-remainder-theorem-no-solution",
      kind: "choice",
      level: 3,
      prompt: md`Which system has **no** solution?`,
      options: [
        md`$x \equiv 1 \pmod 4$ and $x \equiv 2 \pmod 6$`,
        md`$x \equiv 2 \pmod 4$ and $x \equiv 0 \pmod 6$`,
        md`$x \equiv 3 \pmod 4$ and $x \equiv 1 \pmod 6$`,
        md`$x \equiv 1 \pmod 5$ and $x \equiv 2 \pmod 6$`,
      ],
      correct: 0,
      hints: ["Both 4 and 6 are even. Look at the parity (odd or even) of $x$.", "Compare what each condition says about $x$ being odd or even."],
      solution: md`In the first system, $x \equiv 1 \pmod 4$ makes $x$ odd, but $x \equiv 2 \pmod 6$ makes $x$ even. So there is no solution. The second has $x = 6$. The third has $x = 7$ ($7 = 4 + 3 = 6 + 1$). The fourth uses coprime 5 and 6, and $x = 26$ works.`,
    },
    {
      id: "chinese-remainder-theorem-general",
      kind: "symbolic",
      level: 2,
      prompt: md`Every solution of Sunzi's puzzle (leftovers 2, 3, 2 on division by 3, 5, 7) has the form "23 plus a multiple of 105". Write the general solution in terms of the whole number $n$.`,
      answer: "23+105*n",
      variables: ["n"],
      hints: ["The pattern repeats every $3 \\times 5 \\times 7$."],
      solution: md`Adding $105 = 3\cdot5\cdot7$ keeps every leftover the same, so all solutions are $x = 23 + 105n$.`,
    },
    {
      id: "chinese-remainder-theorem-recipe",
      kind: "numeric",
      level: 3,
      prompt: md`Sunzi's helper numbers are 70, 21 and 15. Use them to find the smallest positive number leaving remainder 1 on division by 3, remainder 4 on division by 5, and remainder 6 on division by 7.`,
      answer: 34,
      hints: ["Compute $1\\cdot70 + 4\\cdot21 + 6\\cdot15$.", "Subtract multiples of 105 until the result is between 1 and 105."],
      solution: md`$1\cdot70 + 4\cdot21 + 6\cdot15 = 70 + 84 + 90 = 244$. Then $244 - 210 = 34$. Check: $34 = 33 + 1$, $34 = 30 + 4$, and $34 = 28 + 6$. So the answer is $34$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Period of the pattern", tex: "M = m_1 m_2 \\cdots m_k \\quad (\\text{pairwise coprime})" },
      { name: "Construction", tex: "x = \\sum_i r_i M_i y_i,\\quad M_i = M/m_i,\\quad M_i y_i \\equiv 1 \\pmod{m_i}" },
      { name: "Sunzi's puzzle", tex: "x \\equiv 2 \\ (3),\\ 3\\ (5),\\ 2\\ (7) \\Rightarrow x \\equiv 23 \\pmod{105}" },
    ],
    keyIdeas: [
      "Coprime divisors make the combined leftover pattern repeat only after their product.",
      "Each helper number switches on one clue and switches off the others.",
      "Solutions come in a family: one answer plus multiples of the product.",
    ],
    pitfalls: [
      "Divisors that share a factor may give no solution, or a shorter repeat length than the product.",
      "Remember to reduce the sum of helper terms, since the raw total is usually far too large.",
    ],
  },
  glossary: [
    { term: "Sunzi Suanjing", plain: "An early Chinese mathematics textbook that contains the remainder puzzle about 3, 5 and 7.", definition: "A Chinese mathematical manual of uncertain date (3rd to 5th century CE) attributed to a Master Sun, containing the first known remainder problem with a general rule.", etymology: "Chinese: Sunzi, 'Master Sun'; suanjing, 'mathematical classic' or 'manual of calculation'.", origin: "Author unknown; dated between the 3rd and 5th centuries CE." },
    { term: "coprime", plain: "Two whole numbers are coprime when no number bigger than 1 divides both of them.", definition: "Integers whose greatest common divisor is 1.", etymology: "Latin co-, 'together', plus prime." },
    { term: "remainder congruence", plain: "Two numbers are congruent for a divisor when they leave the same leftover after dividing by it.", definition: "a is congruent to b modulo m when m divides a minus b; written a ≡ b (mod m).", etymology: "Latin congruere, 'to agree'.", origin: "The notation ≡ was introduced by Gauss in 1801." },
    { term: "kuttaka", plain: "An Indian step-by-step method for solving equations in whole numbers by shrinking the numbers repeatedly.", definition: "The 'pulverizer': an algorithm of Aryabhata and later Indian authors for linear equations such as ax + by = c in integers.", etymology: "Sanskrit kuttaka, 'pulverizer' or 'grinder'.", origin: "Described by Aryabhata (499 CE); developed by later Indian mathematicians." },
  ],
});
