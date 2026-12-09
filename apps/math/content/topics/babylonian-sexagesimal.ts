import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "babylonian-sexagesimal",
  title: "Babylonian Base-60 Mathematics",
  strand: "numbers",
  era: "rivers",
  year: -1800,
  yearNote: "Old Babylonian period, c. 1900-1600 BCE.",
  origin: "Old Babylonian scribes",
  prerequisites: ["place-value"],
  difficulty: 2,
  summary: "A base-60 positional system that survives in our clocks and compasses, and a remarkable tablet with √2 correct to six digits.",
  minutes: 20,
  objectives: [
    "Read a sexagesimal numeral and convert it to decimal.",
    "Explain why 60 is a convenient base and which fractions terminate in base 60.",
    "Describe the Babylonian approximation of the square root of 2.",
  ],
  lesson: md`
> **In simple words.** The Babylonians wrote numbers in groups of sixty, not ten. We still use their idea for minutes, seconds and the 360 degrees of a circle. A clay tablet shows they could find the square root of 2 very accurately.

## A number system for scribes

Around 2000 BCE, scribes in Mesopotamia pressed a reed pen into wet clay to write numbers. Two wedge shapes were enough: a tall one for 1 and a corner one for 10. With them they wrote every digit from 1 to 59.

Bigger numbers used place value in **base 60**. Each place is worth sixty times the place to its right. This system is called **sexagesimal**, from the Latin word for sixtieth.

Today we write these numbers with commas between places and a semicolon where the "point" goes. For example, $2,15$ means $2 \cdot 60 + 15 = 135$. And $1;30$ means $1 + 30/60 = 1.5$.

The earliest tablets had no sign for an empty place, so a reader had to judge from context. A true placeholder sign came much later, after about 300 BCE.

## Why 60?

Sixty can be divided evenly by twelve different numbers: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 and 60. That makes halves, thirds, quarters, fifths and sixths of 60 all whole numbers. Fractions are easy to write.

For example, $1/8 = 7;30$, because $7/60 + 30/3600 = 1/8$. Also $1/9 = 6;40$. But $1/7$ never ends in base 60, which is why Babylonian tables of reciprocals skip 7, 11 and 13. A **reciprocal** of a number is the number that multiplies with it to give 1.

We inherited base 60 for time and angles: 60 seconds, 60 minutes, and 360 degrees in a circle. An hour still splits neatly into halves, thirds, quarters and fifths.

## The tablet YBC 7289

A small round clay tablet in the Yale Babylonian Collection shows a square with its two diagonals. Three numbers are written on it: $1;24,51,10$, then $30$, then $42;25,35$.

In decimal, the first number is

$$1;24,51,10 = 1 + \frac{24}{60} + \frac{51}{3600} + \frac{10}{216000} = 1.41421296\ldots$$

The **square root** of 2, written $\sqrt{2}$, is the number that gives 2 when multiplied by itself. Its true value is $1.41421356\ldots$, so the scribe was off by less than one part in a million.

The tablet also shows that the diagonal of a square is $\sqrt{2}$ times its side. For a side of 30, the diagonal is $30 \times 1;24,51,10 = 42;25,35$.

## Doing arithmetic

Scribes used tables that listed the multiples of each number from 1 to 59. To divide, they multiplied by the reciprocal. So "divide by 8" became "multiply by $7;30$". Computers still turn division into multiplication this way.

> **Try it.** Write 3 hours 45 minutes as a sexagesimal number of hours: $3;45$. In decimal this is $3 + 45/60 = 3.75$.

:::detailed
### Exactly which fractions end

A fraction $1/n$ ends in base 60 exactly when $n$ has no prime factors other than 2, 3 and 5. (A prime factor is a prime number that divides $n$.) These are exactly the prime factors of 60. So $8 = 2^3$, $9 = 3^2$ and $10 = 2 \cdot 5$ all work, while 7 does not.

### How they may have found the square root of 2

Historians do not know the scribes' method for sure. One widely proposed method is successive averaging. If $x$ is too small, then $2/x$ is too big, so the average $\tfrac12(x + 2/x)$ is closer.

Starting with $x = 1$ gives 1.5. Next is about 1.41667, and then about 1.414216. Each step roughly doubles the number of correct digits.

The general step for the square root of $N$ is

$$x_{k+1} = \tfrac12\left(x_k + \frac{N}{x_k}\right).$$
:::

## Quick check

1. What is $2;30$ in decimal? ||| $2 + 30/60 = 2.5$.
2. What is $1/5$ in base 60? ||| $1/5 = 12/60$, so it is $0;12$.
3. What is the decimal value of $3,10$? ||| $3 \cdot 60 + 10 = 190$.
`,
  problems: [
    {
      id: "bab-decimal",
      kind: "numeric",
      level: 1,
      prompt: md`Convert the sexagesimal number $1;30$ to decimal.`,
      answer: 1.5,
      hints: ["The digit after the semicolon is in the $1/60$ place."],
      solution: md`$1;30 = 1 + \dfrac{30}{60} = 1.5$.`,
    },
    {
      id: "bab-integer",
      kind: "numeric",
      level: 1,
      prompt: md`The numeral $2,15$ (two sixties and fifteen) has what decimal value?`,
      answer: 135,
      hints: ["The left digit is in the sixties place."],
      solution: md`$2\cdot 60 + 15 = 135$.`,
    },
    {
      id: "bab-reciprocal",
      kind: "numeric",
      level: 2,
      prompt: md`In base 60, $\dfrac1{12} = 0;n$. Find $n$.`,
      answer: 5,
      hints: ["How many sixtieths make one twelfth?"],
      solution: md`$\dfrac1{12} = \dfrac{5}{60}$, so $1/12 = 0;5$.`,
    },
    {
      id: "bab-nonterminating",
      kind: "choice",
      level: 2,
      prompt: md`Which reciprocal does NOT terminate as a finite sexagesimal fraction?`,
      options: ["$1/8$", "$1/9$", "$1/10$", "$1/7$"],
      correct: 3,
      hints: ["Terminates exactly when the denominator has only the prime factors 2, 3 and 5."],
      solution: md`$8=2^3$, $9=3^2$, $10 = 2\cdot 5$ are all made of 2, 3, 5. The prime 7 divides 60 neither, so $1/7$ has an infinite sexagesimal expansion.`,
    },
    {
      id: "bab-ybc",
      kind: "numeric",
      level: 3,
      prompt: md`Convert the YBC 7289 value $1;24,51,10$ to decimal (answer to six decimal places).`,
      answer: 1.41421296,
      tolerance: 0.000002,
      hints: ["$24/60 = 0.4$", "$51/3600 = 0.014166\\ldots$"],
      solution: md`$1 + 0.4 + 0.0141667 + 0.0000463 = 1.4142130$, within a millionth of $\sqrt2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Sexagesimal value", tex: "a;b,c = a + \\frac{b}{60} + \\frac{c}{3600}" },
      { name: "Terminating fractions in base 60", tex: "\\tfrac{1}{n}\\text{ terminates} \\iff n = 2^a 3^b 5^c" },
      { name: "Square-root averaging", tex: "x_{k+1} = \\tfrac12\\!\\left(x_k + \\tfrac{N}{x_k}\\right)" },
    ],
    keyIdeas: [
      "Base 60: each place is 60 times the one to its right.",
      "Sixty has twelve divisors, so many fractions are exact.",
      "YBC 7289: √2 ≈ 1;24,51,10 ≈ 1.414213 (error under one in a million).",
    ],
    pitfalls: ["Early Babylonian numerals had no zero sign; magnitude came from context.", "Don't confuse the semicolon (sexagesimal point) with the comma between places."],
  },
  glossary: [
    { term: "sexagesimal", plain: "A way of writing numbers in groups of sixty.", definition: "Based on sixty.", etymology: "Latin sexagesimus, 'sixtieth'." },
    { term: "minute", plain: "A small part of an hour or a degree, equal to one sixtieth.", definition: "A sixtieth of an hour or degree.", etymology: "Latin pars minuta prima, 'first small part'; the second division was pars minuta secunda, giving 'second'.", origin: "Greek astronomers used Babylonian sixtieths; Ptolemy's Almagest (c. 150 CE)." },
    { term: "reciprocal", plain: "The number you multiply by to turn a given number into 1.", definition: "The number that multiplies with a given number to give 1.", etymology: "Latin reciprocus, 'returning the same way'." },
  ],
});
