import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "place-value",
  title: "Place Value and Number Bases",
  strand: "numbers",
  era: "rivers",
  year: -2000,
  yearNote: "Positional notation appears in Mesopotamia c. 2000 BCE; the decimal form with zero matured in India.",
  origin: "Mesopotamia; decimal form from India",
  prerequisites: ["arithmetic-basics"],
  difficulty: 1,
  summary: "A digit's value depends on its position. This one idea makes writing and calculating with large numbers easy.",
  minutes: 18,
  objectives: [
    "Write a number in expanded form using powers of the base.",
    "Convert between binary and decimal.",
    "Explain why a placeholder (zero) is essential to positional notation.",
  ],
  lesson: md`
> **In simple words.** In a number like 4,709, where a digit sits tells you how much it is worth. The 7 means 700 because of its place. This one idea lets us write any number with just a few symbols.

## Symbols for groups versus position

Roman numerals use a new symbol for each bigger group: I, V, X, L, C, D, M. A symbol keeps about the same value wherever it sits. Adding with them is awkward, and multiplying is worse.

**Positional notation** is cleverer. It reuses the same few digits, and the *place* of a digit says which group size it counts. In 4,709 the 7 is in the hundreds place, so it means 700.

$$4709 = 4\cdot 1000 + 7 \cdot 100 + 0\cdot 10 + 9 \cdot 1.$$

This is the **expanded form** of the number. Each step to the left makes a place ten times bigger. The number ten here is called the **base**.

## Zero holds an empty place

Compare 205 and 25. If you had no mark for "no tens", the two would look almost the same. Early Babylonian scribes just left a gap. Later scribes used a small wedge sign as a placeholder.

Mathematicians in India later turned the placeholder into a true number, zero, with its own rules. A positional system always needs something to hold an empty place.

## Any base works

A base can be any counting number bigger than 1. In base $b$ you use the digits from 0 up to $b - 1$. A three-digit number with digits $x$, $y$, $z$ is worth $x \cdot b^2 + y \cdot b + z$.

Here $b^2$ means $b \times b$. Each place is the next one up in this pattern: 1, $b$, $b \times b$, and so on.

| Base | Name | Digits | Example |
|---|---|---|---|
| 10 | decimal | 0 to 9 | 4709 |
| 2 | binary | 0, 1 | $1011_2 = 8+2+1 = 11$ |
| 60 | sexagesimal | 0 to 59 | Babylonian (next lesson) |
| 20 | vigesimal | 0 to 19 | Maya |

The small $2$ in $1011_2$ tells you the base.

### Binary to decimal

In binary the places are worth 1, 2, 4, 8, 16, 32 and so on, going left. Write these under the digits and add the ones that sit under a 1.

For $110101_2$ the places are 32, 16, 8, 4, 2, 1. The 1s sit under 32, 16, 4 and 1, so the value is $32 + 16 + 4 + 1 = 53$.

### Decimal to binary

Divide by 2 again and again, and write down each remainder. Then read the remainders from last to first. For 13:

- $13 = 2 \cdot 6 + 1$
- $6 = 2 \cdot 3 + 0$
- $3 = 2 \cdot 1 + 1$
- $1 = 2 \cdot 0 + 1$

Reading from the bottom up gives $13 = 1101_2$. Check: $8 + 4 + 0 + 1 = 13$.

## Why it changed everything

With place value, adding and multiplying shrink to small digit tables plus carrying. These are the methods children still learn today. Computers use base 2 because a switch with two states is the easiest thing to build reliably.

> **Try it.** Which is bigger, $1000_2$ or the decimal number 7? Convert and see. Since $1000_2 = 8$, the binary number wins.

:::detailed
### The general formula

For a number with digits $d_k, \dots, d_1, d_0$ in base $b$, the value is

$$d_k b^k + \dots + d_1 b + d_0.$$

Every positive whole number has exactly one such form in a given base, as long as each digit is less than $b$ and the leading digit is not zero. That is why converting between bases is always possible and never ambiguous.

### Why repeated division works

When you divide a number by $b$, the remainder is the last digit, because everything else in the formula is a multiple of $b$. The quotient is what is left after dropping that digit. Repeating the step peels off one digit at a time, starting from the right. This is why you read the remainders from last to first.

### A note on history

Positional notation appears in Mesopotamia around 2000 BCE. The decimal form with a true zero matured in India. Leibniz described binary arithmetic in 1703.
:::

## Quick check

1. In the number 3,052, what is the value of the digit 5? ||| The 5 is in the tens place, so it is worth $5 \times 10 = 50$.
2. What is $1101_2$ in ordinary decimal? ||| $8 + 4 + 0 + 1 = 13$.
3. Write $3 \cdot 100 + 8$ as one number. ||| There are no tens, so a 0 holds that place. The number is 308.
`,
  problems: [
    {
      id: "pv-digit-value",
      kind: "numeric",
      level: 1,
      prompt: md`What is the value of the digit 7 in the numeral 4,709?`,
      answer: 700,
      hints: ["Which place does the 7 occupy?"],
      solution: md`The 7 is in the hundreds place, so its value is $7 \times 100 = 700$.`,
    },
    {
      id: "pv-expanded",
      kind: "numeric",
      level: 1,
      prompt: md`Write as one number: $5\cdot 10^3 + 3 \cdot 10^1 + 9$.`,
      answer: 5039,
      hints: ["There is no hundreds term, so that place is a zero."],
      solution: md`$5000 + 30 + 9 = 5039$. The missing $10^2$ term is why a placeholder zero is needed.`,
    },
    {
      id: "pv-binary",
      kind: "numeric",
      level: 2,
      prompt: md`Convert the binary numeral $110101_2$ to decimal.`,
      answer: 53,
      hints: ["From the right the place values are 1, 2, 4, 8, 16, 32."],
      solution: md`$110101_2 = 1\cdot 32 + 1 \cdot 16 + 0\cdot 8 + 1\cdot 4 + 0 \cdot 2 + 1 \cdot 1 = 32+16+4+1 = 53$.`,
    },
    {
      id: "pv-zero",
      kind: "choice",
      level: 1,
      prompt: md`Why is a placeholder zero essential in positional notation?`,
      options: [
        "It distinguishes numbers such as 205 and 25 by marking an empty place.",
        "It makes numbers larger.",
        "It is only used for subtraction.",
        "It is needed only in base 10.",
      ],
      correct: 0,
      hints: ["Compare 205 and 25."],
      solution: md`Without a symbol for an empty place, 205 and 25 (and 2 05) could not be told apart. Every positional base needs a placeholder.`,
    },
    {
      id: "pv-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A three-digit numeral in base $r$ has digits $a$, $b$, $c$ (left to right). Write its value.`,
      answer: "a*r^2+b*r+c",
      variables: ["a", "b", "c", "r"],
      hints: ["The rightmost digit is multiplied by $r^0 = 1$."],
      solution: md`Each place is a power of $r$: $a r^2 + b r + c$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Expanded form (base b)", tex: "\\overline{d_k\\cdots d_1 d_0}_b = \\sum_{i=0}^{k} d_i b^i" },
      { name: "Binary powers", tex: "1,2,4,8,16,32,64,128,256,512,1024" },
    ],
    keyIdeas: [
      "A digit's value = digit × base^position.",
      "Zero holds empty places; without it the system is ambiguous.",
      "Convert decimal to base b by repeated division, reading remainders bottom-up.",
    ],
    pitfalls: ["Digits in base $b$ must be less than $b$.", "Read remainders from last to first when converting."],
  },
  glossary: [
    { term: "decimal", plain: "A way of counting and writing numbers in groups of ten.", definition: "Based on ten.", etymology: "Latin decimus, 'tenth'." },
    { term: "base (radix)", plain: "The size of the group a number system counts in, such as ten.", definition: "The number of distinct digits in a positional system, and the factor between neighbouring places.", etymology: "'Radix' is Latin for 'root'." },
    { term: "binary", plain: "A number system that uses only the digits 0 and 1.", definition: "Base two.", etymology: "Latin binarius, 'consisting of two'.", origin: "Leibniz described binary arithmetic in 1703." },
  ],
});
