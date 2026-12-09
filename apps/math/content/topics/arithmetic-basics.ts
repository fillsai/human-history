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
> **In simple words.** Arithmetic is the toolkit of adding, subtracting, multiplying and dividing. A few simple rules make these tools fast and reliable. Ancient scribes even learned to multiply using only doubling and adding.

## Why arithmetic appeared

About 5,000 years ago, Sumer and Egypt were storing and taxing grain, cattle and work. Scribes needed dependable ways to combine and split amounts. Clay tablets record deliveries and rations, and papyrus scrolls record loaves and beer. Arithmetic grew out of this bookkeeping.

## The four operations

- **Addition** puts amounts together: $a + b$.
- **Subtraction** undoes addition. The answer to $a - b$ is the number you add to $b$ to get $a$.
- **Multiplication** is repeated addition: $3 \times 5 = 5 + 5 + 5$.
- **Division** shares something equally, or asks how many times one number fits into another: $a \div b$.

Sometimes the fit is not exact. The part left over is called the **remainder**. Dividing 100 by 7 works like this: $7 \times 14 = 98$, and 2 is left. So $100 = 7 \times 14 + 2$.

In general, $a = bq + r$, where $q$ is how many times $b$ fits and the remainder $r$ is at least 0 and less than $b$.

## Three laws that make calculation easy

| Law | What it says | Example |
|---|---|---|
| Commutative | Order does not matter for adding or multiplying: $a + b = b + a$, $ab = ba$ | $3 \times 7 = 7 \times 3$ |
| Associative | Grouping does not matter: $(a+b)+c = a+(b+c)$ | $(2+3)+4 = 2+(3+4)$ |
| Distributive | Multiplying a sum splits it up: $a(b+c) = ab + ac$ | $6 \times 13 = 60 + 18$ |

The distributive law is the secret behind every multiplication method. To find $6 \times 13$, split 13 into 10 and 3. Then $6 \times 10 = 60$ and $6 \times 3 = 18$, and $60 + 18 = 78$.

> **Check yourself.** Subtraction and division do not follow the commutative law. $7 - 3$ is not $3 - 7$, and $8 \div 2$ is not $2 \div 8$. Mixing these up is a very common mistake.

## Egyptian multiplication by doubling

Egyptian scribes multiplied using only doubling and adding. To find $13 \times 21$, start with 1 and 21. Keep doubling both numbers, and stop before the left number passes 13.

| Left number | Double of 21 | Use it? |
|---|---|---|
| 1 | 21 | yes |
| 2 | 42 | no |
| 4 | 84 | yes |
| 8 | 168 | yes |

Now pick the left numbers that add up to 13. Since $13 = 1 + 4 + 8$, add the matching right numbers: $21 + 84 + 168 = 273$. So $13 \times 21 = 273$.

The method works because every whole number is a sum of different numbers from the list 1, 2, 4, 8, 16, and so on. You never need a times table, only doubling and adding.

:::detailed
### Where the method comes from

This style of multiplication appears in the Rhind Papyrus, copied by the scribe Ahmes around 1650 BCE from an older text. The idea behind it is that each whole number can be written in only one way as a sum of different doubles of 1. That is exactly what a binary numeral (a number written with only 0s and 1s) records. The same method is called "Russian peasant multiplication", and computers use the same idea with fast doubling steps.

### Division with remainder leads further

The rule $a = bq + r$ with $0 \le r < b$ is the start of number theory. Remainders drive the Euclidean algorithm, which finds the largest number dividing two others. They also drive clock-style arithmetic, where numbers wrap around after reaching a fixed size. Both appear later in this course.
:::

## Quick check

1. Use the distributive law to work out $6 \times 13$ in two easy steps. ||| Split 13 into 10 and 3: $60 + 18 = 78$.
2. What is the remainder when 50 is divided by 8? ||| $8 \times 6 = 48$ and $50 - 48 = 2$, so the remainder is 2.
3. Use doubling to find $5 \times 12$. ||| $5 = 1 + 4$, and the doubles of 12 are 12 and 48, so $12 + 48 = 60$.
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
    { term: "arithmetic", plain: "The part of math about adding, subtracting, multiplying and dividing numbers.", definition: "The study of the four operations on numbers.", etymology: "Greek arithmos, 'number', plus tekhnē, 'art or skill'." },
    { term: "multiply", plain: "To add the same number to itself again and again.", definition: "To repeat a quantity a given number of times.", etymology: "Latin multiplicare, 'to make many-fold'." },
    { term: "divide", plain: "To share something into equal parts or groups.", definition: "To split into equal parts.", etymology: "Latin dividere, 'to force apart'." },
    { term: "sum", plain: "The answer you get when you add numbers together.", definition: "The result of addition.", etymology: "Latin summa, 'highest part': the Romans added upward and wrote the total at the top." },
  ],
});
