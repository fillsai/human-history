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
## A number system for scribes

Around 2000 BCE, scribes in Mesopotamia wrote numbers by pressing a reed stylus into wet clay. Two wedge shapes, a vertical one for 1 and a corner one for 10, were enough to form every digit from 1 to 59. Larger numbers used **place value in base 60**: each place is worth sixty times the place to its right.

In modern notation, with commas between places and a semicolon for the "point":

$$1;24,51,10 = 1 + \frac{24}{60} + \frac{51}{60^2} + \frac{10}{60^3}.$$

The earliest tablets give no sign for an empty place; the reader judged from context. A true placeholder sign appeared only much later (after about 300 BCE).

## Why 60?

Sixty has twelve divisors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60. That makes thirds, quarters, fifths and sixths of 60 whole numbers. A fraction terminates in base 60 exactly when its denominator has no prime factors other than 2, 3 and 5. So $1/8 = 7;30$ since $7/60 + 30/60^2 = 1/8$, and $1/9 = 6;40$, but $1/7$ never terminates, which is why Babylonian tables of reciprocals simply skip 7, 11, 13 and so on.

We inherited base 60 for time and angle: 60 seconds, 60 minutes, 360 degrees. Hours still divide neatly into halves, thirds, quarters and fifths.

## The tablet YBC 7289

A small round clay tablet in the Yale Babylonian Collection shows a square with its diagonals, labelled with the sexagesimal numbers $1;24,51,10$ and $30$ and the product $42;25,35$. Converting:

$$1;24,51,10 = 1.41421296\ldots,$$

within about a millionth of $\sqrt{2} = 1.41421356\ldots$. The scribe also knew that the diagonal of a square is $\sqrt{2}$ times its side: for side 30 the diagonal is $30 \times 1;24,51,10 = 42;25,35$.

How did they get such a good value? A widely proposed method is **successive averaging**: if $x$ is too small then $2/x$ is too large, so use the average $\tfrac12(x + 2/x)$. Starting from $x=1$ gives $1.5$, then $1.41667$, then $1.414216$, converging quickly.

## Doing arithmetic

Scribes multiplied with tables for each number from 1 to 59 and divided by multiplying with the **reciprocal**, such as "divide by 8" becomes "multiply by $7;30$". The same trick, dividing by turning division into multiplication, is how computers divide today.

> **Try it.** Write 3 hours 45 minutes as a sexagesimal number of hours: $3;45$. As a decimal this is $3 + 45/60 = 3.75$.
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
    { term: "sexagesimal", definition: "Based on sixty.", etymology: "Latin sexagesimus, 'sixtieth'." },
    { term: "minute", definition: "A sixtieth of an hour or degree.", etymology: "Latin pars minuta prima, 'first small part'; the second division was pars minuta secunda, giving 'second'.", origin: "Greek astronomers used Babylonian sixtieths; Ptolemy's Almagest (c. 150 CE)." },
    { term: "reciprocal", definition: "The number that multiplies with a given number to give 1.", etymology: "Latin reciprocus, 'returning the same way'." },
  ],
});
