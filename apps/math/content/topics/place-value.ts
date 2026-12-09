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
## Symbols for groups versus position

Roman numerals use new symbols for bigger groups: I, V, X, L, C, D, M. The value of a symbol is fixed wherever it sits (apart from subtractive pairs such as IV). Adding in Roman numerals is awkward and multiplying is worse.

**Positional notation** does something cleverer: it reuses the same few digits, and the *place* of a digit says which group size it counts. In 4,709 the digit 7 sits in the hundreds place, so it means 700, not 7.

$$4709 = 4\cdot 10^3 + 7 \cdot 10^2 + 0\cdot 10^1 + 9 \cdot 10^0.$$

This is the **expanded form**. Each step left multiplies the value by the **base** (here 10).

## The role of zero as a placeholder

Compare 205 and 25. Without a mark for "no tens", they would look alike. Early Babylonian scribes left a gap; later a wedge-pair placeholder was used. Indian mathematicians turned the placeholder into a number with its own arithmetic (see *Zero and Negative Numbers*). A positional system needs something to hold an empty place.

## Any base works

Base $b$ uses digits $0,\dots,b-1$. A three-digit numeral $\overline{xyz}_b$ has value $x b^2 + y b + z$.

| Base | Name | Digits | Example |
|---|---|---|---|
| 10 | decimal | 0-9 | 4709 |
| 2 | binary | 0, 1 | $1011_2 = 8+2+1 = 11$ |
| 60 | sexagesimal | 0-59 | Babylonian (next topic) |
| 20 | vigesimal | 0-19 | Maya |

### Converting binary to decimal

Write the powers of two under the bits and add the ones: $110101_2 = 32 + 16 + 4 + 1 = 53$.

### Converting decimal to binary

Repeatedly divide by 2 and read the remainders from last to first. For 13: $13 = 2\cdot 6+1$, $6 = 2 \cdot 3 + 0$, $3 = 2\cdot 1 + 1$, $1 = 2 \cdot 0 + 1$, so $13 = 1101_2$.

## Why it changed everything

With positional notation, addition and multiplication reduce to small digit tables plus carrying, the algorithms taught to children today. Computers use base 2 because a two-state switch is the easiest thing to build reliably.

> **Try it.** Which is bigger: $1000_2$ or $999_{10}$? Convert and find out. (Answer: $1000_2 = 8$.)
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
    { term: "decimal", definition: "Based on ten.", etymology: "Latin decimus, 'tenth'." },
    { term: "base (radix)", definition: "The number of distinct digits in a positional system, and the factor between neighbouring places.", etymology: "'Radix' is Latin for 'root'." },
    { term: "binary", definition: "Base two.", etymology: "Latin binarius, 'consisting of two'.", origin: "Leibniz described binary arithmetic in 1703." },
  ],
});
