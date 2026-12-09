import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "arithmetic-basics",
  title: "Arithmetic: Adding, Subtracting, Multiplying, Dividing",
  strand: "numbers",
  era: "rivers",
  year: -3000,
  yearNote: "Sumerian and Egyptian record-keeping; the operations themselves are older.",
  origin: "Sumer and Egypt",
  prerequisites: ["tally-counting"],
  difficulty: 1,
  summary: "The four operations, their laws, and the ancient Egyptian trick of multiplying by doubling.",
  minutes: 18,
  objectives: [
    "Interpret the four operations as combining, removing, repeating and sharing.",
    "Use the commutative, associative and distributive laws.",
    "Multiply by doubling and halving as Egyptian scribes did.",
  ],
  lesson: md`
## Why arithmetic appeared

Once grain, cattle and labour were being stored and taxed, scribes in Sumer and Egypt (around 3000 BCE) needed reliable ways to combine and divide quantities. Clay tablets record deliveries and rations; papyri record loaves and beer. Arithmetic is the toolkit that grew from this bookkeeping.

## The four operations

- **Addition** combines quantities: $a + b$.
- **Subtraction** undoes addition: $a - b$ is the number that, added to $b$, gives $a$.
- **Multiplication** is repeated addition: $3 \times 5 = 5 + 5 + 5$.
- **Division** shares or measures: $a \div b$ asks how many times $b$ fits into $a$. When it does not fit exactly there is a **remainder**: $a = bq + r$ with $0 \le r < b$.

## Three laws that make calculation easy

| Law | Statement | Example |
|---|---|---|
| Commutative | $a + b = b + a$, $ab = ba$ | $3 \times 7 = 7 \times 3$ |
| Associative | $(a+b)+c = a+(b+c)$ | $(2+3)+4 = 2+(3+4)$ |
| Distributive | $a(b+c) = ab + ac$ | $6 \times 13 = 60 + 18$ |

The distributive law is the workhorse behind every multiplication method, including the one you learned at school.

## Egyptian multiplication by doubling

Egyptian scribes (Rhind Papyrus, about 1650 BCE, copying older work) multiplied using only doubling and addition. To compute $13 \times 21$, double 21 repeatedly and mark the rows whose multipliers add to 13:

| Multiplier | Double of 21 | Use? |
|---|---|---|
| 1 | 21 | yes |
| 2 | 42 | no |
| 4 | 84 | yes |
| 8 | 168 | yes |

Since $13 = 1 + 4 + 8$, the product is $21 + 84 + 168 = 273$. This works because every positive integer is a sum of distinct powers of two, the same fact behind binary numbers, and the same method (called "Russian peasant multiplication") is still used inside computers.

## Division and remainders

To divide 100 by 7, ask how many sevens fit: $7 \times 14 = 98$, and 2 is left over. So $100 = 7 \cdot 14 + 2$. Division with remainder is the doorway to number theory: remainders drive the Euclidean algorithm and modular arithmetic later in the chronicle.

> **Check yourself.** Subtraction and division are *not* commutative: $7 - 3 \ne 3 - 7$ and $8 \div 2 \ne 2 \div 8$. Mixing them up is the commonest error in early arithmetic.
`,
  problems: [
    {
      id: "arith-doubling",
      kind: "numeric",
      level: 2,
      prompt: md`Use Egyptian doubling to compute $13 \times 21$.`,
      answer: 273,
      hints: ["Write 13 as 1 + 4 + 8.", "Double 21 to get 42, 84, 168."],
      solution: md`$13 = 1 + 4 + 8$, so $13 \times 21 = 21 + 4\cdot 21 + 8 \cdot 21 = 21 + 84 + 168 = 273$.`,
    },
    {
      id: "arith-remainder",
      kind: "numeric",
      level: 1,
      prompt: md`What is the remainder when 100 is divided by 7?`,
      answer: 2,
      hints: ["Find the largest multiple of 7 not exceeding 100."],
      solution: md`$7 \times 14 = 98$ and $100 - 98 = 2$, so the remainder is 2.`,
    },
    {
      id: "arith-law",
      kind: "choice",
      level: 1,
      prompt: md`Which law justifies $7 \times (10 + 3) = 7 \times 10 + 7 \times 3$?`,
      options: ["Commutative law", "Associative law", "Distributive law", "Identity law"],
      correct: 2,
      hints: ["Multiplication is being spread over a sum."],
      solution: md`Multiplying a sum by a number equals the sum of the products: that is the distributive law $a(b+c) = ab + ac$.`,
    },
    {
      id: "arith-expand",
      kind: "symbolic",
      level: 2,
      prompt: md`Expand $6(x + 4)$.`,
      answer: "6*x+24",
      variables: ["x"],
      hints: ["Multiply 6 by each term inside the brackets."],
      solution: md`By the distributive law, $6(x+4) = 6x + 6\cdot 4 = 6x + 24$.`,
    },
    {
      id: "arith-granary",
      kind: "numeric",
      level: 1,
      prompt: md`A granary holds 3600 measures of barley, to be shared equally among 12 families. How many measures does each family receive?`,
      answer: 300,
      hints: ["Division shares equally.", "Try $36 \\div 12$ first."],
      solution: md`$3600 \div 12 = 300$, because $12 \times 300 = 3600$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Division with remainder", tex: "a = bq + r,\\ 0 \\le r < b" },
      { name: "Distributive law", tex: "a(b+c) = ab + ac" },
      { name: "Commutative / associative", tex: "a+b=b+a,\\ (a+b)+c=a+(b+c)" },
    ],
    keyIdeas: [
      "Multiplication is repeated addition; division is sharing or repeated subtraction.",
      "The distributive law underlies every multiplication algorithm.",
      "Doubling and adding multiplies any two integers (binary multiplication).",
    ],
    pitfalls: ["Subtraction and division are not commutative.", "Do not forget the remainder: $a \\ne bq$ unless $r=0$."],
  },
  glossary: [
    { term: "arithmetic", definition: "The study of the four operations on numbers.", etymology: "Greek arithmos, 'number', plus tekhnē, 'art or skill'." },
    { term: "multiply", definition: "To repeat a quantity a given number of times.", etymology: "Latin multiplicare, 'to make many-fold'." },
    { term: "divide", definition: "To split into equal parts.", etymology: "Latin dividere, 'to force apart'." },
    { term: "sum", definition: "The result of addition.", etymology: "Latin summa, 'highest part': the Romans added upward and wrote the total at the top." },
  ],
});
