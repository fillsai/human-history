import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fibonacci-liber-abaci",
  title: "Liber Abaci: Arabic Arithmetic Comes to Europe",
  strand: "numbers",
  era: "renaissance",
  year: 1202,
  yearNote: "Liber Abaci, 1202 (revised 1228).",
  origin: "Leonardo of Pisa (Fibonacci)",
  prerequisites: ["hindu-arabic-numerals"],
  difficulty: 2,
  summary: "Merchants' arithmetic with the new numerals.",
  minutes: 25,
  objectives: [
    "Explain what Liber Abaci taught and why merchants wanted it.",
    "Compute sums and products on paper and check them by casting out nines.",
    "Use ratios and unit conversion to share profits and change money, as the book's merchant problems do.",
  ],
  lesson: md`
> **In simple words.** Around 1202 a young man from Pisa, called Leonardo, wrote a long book that taught Europeans to calculate with the ten Hindu-Arabic digits. It showed how to add, multiply and divide on paper, and it was full of problems about money and trade. The rabbit puzzle is only one small piece of it.

## Who was Leonardo?

Leonardo of Pisa lived from about 1170 to after 1240. His father worked for Pisan merchants in Bugia, a port in North Africa (today Béjaïa in Algeria). There Leonardo learned the calculating methods used by Arab traders. Later he travelled around the Mediterranean and saw other systems.

He came home and wrote **Liber Abaci**, which means "Book of Calculation". The word *abaci* here does not mean the counting board. Leonardo's whole point was that you could do arithmetic with pen and numerals instead.

Today he is usually called Fibonacci. That nickname became popular only in the nineteenth century. In his own time he was Leonardo Pisano, or Leonardo the son of Bonaccio.

## What the book teaches

At the start he introduces the nine Indian figures 1 to 9 and a tenth sign, 0, which he says the Arabs call *zephirum*. With these ten signs, he says, any number can be written. Then come the methods:

- how to add, subtract, multiply and divide whole numbers,
- how to work with fractions,
- how to check an answer,
- many practical problems about goods, money, profit and travel.

Most of the book is a large collection of such problems. That is why the usual story, that it is "the rabbit book", is misleading.

## Place value in action

Before this book, most Europeans used Roman numerals and a counting board. Roman numerals are hard to multiply. With place value, each digit's position tells you its size, and the carrying rules are short.

**Worked example: addition.** Add 478 and 25 column by column.

1. Units: $8 + 5 = 13$. Write 3 and carry 1.
2. Tens: $7 + 2 + 1 = 10$. Write 0 and carry 1.
3. Hundreds: $4 + 1 = 5$.

The answer is 503.

**Worked example: multiplication.** Multiply $47 \times 36$ by splitting 36 into 30 and 6:

$$47 \times 36 = 47 \times 30 + 47 \times 6 = 1410 + 282 = 1692.$$

Each small step uses only the times table. That is the great advantage of the new numerals.

## Checking by casting out nines

Merchants needed a quick way to catch mistakes. Leonardo describes checking answers by remainders after dividing by 9 (and also by 7 and 11). This is often called **casting out nines**.

For a whole number, the remainder after dividing by 9 equals the remainder of its digit sum. Check $47 \times 36 = 1692$:

- $47$: digits $4 + 7 = 11$, then $1 + 1 = 2$.
- $36$: digits $3 + 6 = 9$, which counts as 0.
- Multiply the checks: $2 \times 0 = 0$.
- $1692$: digits $1 + 6 + 9 + 2 = 18$, then $1 + 8 = 9$, which counts as 0.

Both sides give 0, so the answer passes. If you had written 1682, the digit sum would be 17, then 8. That does not match 0, so you would know there is a mistake.

> **Try it.** Multiply $23 \times 15$ and check your answer by casting out nines. The check on the product should be the product of the checks, $5 \times 6 = 30$, which reduces to $3$.

## Money and the merchant's problems

Italian cities had awkward money. In many of them, 1 lira was 20 soldi, and 1 soldo was 12 denari. A merchant had to convert between these units all the time.

**Worked example: change money.** Write 2 lire, 7 soldi and 5 denari all in denari.

- 2 lire $= 2 \times 20 \times 12 = 480$ denari.
- 7 soldi $= 7 \times 12 = 84$ denari.
- Add 5 denari: $480 + 84 + 5 = 569$ denari.

**Worked example: share a profit.** Three partners put in 2, 3 and 4 units of capital and earn a profit of 360. Share it in the ratio 2 : 3 : 4. The parts add to $2 + 3 + 4 = 9$, so one part is $360 \div 9 = 40$. The shares are $80$, $120$ and $160$.

Leonardo also treats interest, exchange between coins of different metals, and puzzles about travellers. Many are solved by proportion (a fixed ratio between quantities) or by a trial-guess method.

:::detailed
### Details and cautions

**What the title means.** In medieval Italian schools, *abbaco* teaching meant practical reckoning, usually written. Leonardo's *abacus* in the title refers to that art of calculation, not to a bead frame. Historians have long pointed out that the book is about calculating with the Hindu-Arabic numerals.

**Sources.** Leonardo learned from Arabic works and from Latin texts that already described the numerals, such as the translation of al-Khwarizmi's arithmetic. Liber Abaci is not a first introduction of the numerals to Europe in every sense. Earlier writers knew of them. Its influence came from its size, its completeness and its many worked problems.

**Editions.** The surviving text is the revised version of 1228, which Leonardo dedicated to Michael Scot. The original of 1202 is lost.

**Why casting out nines works.** Because $10 \equiv 1 \pmod 9$, a number like $1692 = 1\cdot 1000 + 6\cdot 100 + 9 \cdot 10 + 2$ has the same remainder mod 9 as $1 + 6 + 9 + 2$. Remainders respect sums and products, so the check on a product is the product of the checks. The check can only catch mistakes. A wrong answer with the correct remainder, such as swapping two digits, still passes.

**Rabbits.** Chapter 12 contains the rabbit puzzle. See the next topic for the number pattern it creates.

**Hedge.** The details of Leonardo's life come mostly from his own prefaces. The dates of birth and death are approximate.
:::

## Quick check

1. Write 3 lire and 9 soldi in soldi, using 20 soldi per lira. ||| $3 \times 20 + 9 = 69$ soldi.
2. A profit of 100 is shared in the ratio 1 : 4. What is the larger share? ||| The parts total 5, so one part is 20. The larger share is $4 \times 20 = 80$.
3. Does passing the casting-out-nines check prove an answer is right? ||| No. It catches many errors but not all, for example swapped digits.
`,
  problems: [
    {
      id: "fibonacci-liber-abaci-money",
      kind: "numeric",
      level: 1,
      prompt: md`Take 1 lira = 20 soldi and 1 soldo = 12 denari. How many denari are in 2 lire, 7 soldi and 5 denari?`,
      answer: 569,
      unit: "denari",
      hints: ["First find how many denari are in 1 lira.", "1 lira = $20 \\times 12 = 240$ denari."],
      solution: md`$2 \times 240 = 480$, $7 \times 12 = 84$, and the extra 5. Total: $480 + 84 + 5 = 569$ denari.`,
    },
    {
      id: "fibonacci-liber-abaci-multiply",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $47 \times 36$.`,
      answer: 1692,
      hints: ["Split 36 as $30 + 6$."],
      solution: md`$47 \times 30 = 1410$ and $47 \times 6 = 282$. Add: $1410 + 282 = 1692$.`,
    },
    {
      id: "fibonacci-liber-abaci-book",
      kind: "choice",
      level: 1,
      prompt: md`What is *Liber Abaci* mostly about?`,
      options: [
        "A single puzzle about breeding rabbits",
        "Arithmetic with the Hindu-Arabic numerals, with many merchant problems",
        "How to build and use a counting board",
        "A history of Roman numerals",
      ],
      correct: 1,
      hints: ["The rabbit problem is only one problem in the book.", "The title means Book of Calculation."],
      solution: md`The book teaches calculation with the Hindu-Arabic numerals and fills most of its pages with practical problems of trade. The rabbit puzzle is one small problem among many.`,
    },
    {
      id: "fibonacci-liber-abaci-nines",
      kind: "choice",
      level: 2,
      prompt: md`A merchant computes $38 \times 27$ and gets $1016$. Check by casting out nines. What is the result?`,
      options: [
        "The answer passes the check",
        "The answer fails: the checks are 0 for the product of the factors but 8 for 1016",
        "The answer fails: the checks are 2 and 7",
        "The check cannot be used on multiplication",
      ],
      correct: 1,
      hints: ["$38$ has digit sum $3 + 8 = 11$, which reduces to 2.", "$27$ reduces to $2+7 = 9$, which counts as 0."],
      solution: md`$38 \to 2$ and $27 \to 0$, so the product's check is $2 \times 0 = 0$. But $1016$ has digit sum $1+0+1+6 = 8$. These differ, so the answer is wrong. (The true product is $1026$, with digit sum 9, which is 0.)`,
    },
    {
      id: "fibonacci-liber-abaci-profit",
      kind: "numeric",
      level: 2,
      prompt: md`Three partners invest in the ratio $2 : 3 : 4$ and share a profit of $360$ in that ratio. How much does the partner with the largest share receive?`,
      answer: 160,
      hints: ["Add the ratio parts.", "One part is $360 \\div 9$."],
      solution: md`The parts total $9$, so one part is $40$. The largest share is $4 \times 40 = 160$.`,
    },
    {
      id: "fibonacci-liber-abaci-interest",
      kind: "symbolic",
      level: 3,
      prompt: md`A loan of $p$ lire earns simple interest at rate $r$ per year (for example $r = 0.05$). Interest is on the original $p$ only. Write the total owed after $t$ years.`,
      answer: "p*(1+r*t)",
      variables: ["p", "r", "t"],
      hints: ["Interest each year is $p \\cdot r$.", "Total = principal + interest for $t$ years."],
      solution: md`Each year adds $pr$. After $t$ years the interest is $prt$, so the total is $p + prt = p(1 + rt)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Multiplying by splitting", tex: "47 \\times 36 = 47\\times 30 + 47 \\times 6" },
      { name: "Pisan money", tex: "1\\ \\text{lira} = 20\\ \\text{soldi} = 240\\ \\text{denari}" },
      { name: "Sharing in a ratio a : b : c", tex: "\\text{share}_a = \\text{profit} \\times \\dfrac{a}{a+b+c}" },
    ],
    keyIdeas: [
      "Liber Abaci (1202, revised 1228) taught Europe practical calculation with the Hindu-Arabic numerals.",
      "Most of the book is merchant problems about money, profit and exchange.",
      "Casting out nines is a quick check: the check of a product equals the product of the checks.",
    ],
    pitfalls: [
      "The book is not mainly about the rabbit puzzle.",
      "The word abaci in the title means calculation, not the counting board.",
      "Casting out nines can miss errors such as swapped digits.",
    ],
  },
  glossary: [
    { term: "Liber Abaci", plain: "Leonardo of Pisa's big book that taught Europeans to calculate with the new numerals.", definition: "Latin for 'Book of Calculation', a Latin arithmetic treatise completed in 1202 and revised in 1228 by Leonardo of Pisa.", etymology: "Latin liber, 'book', and abacus, here meaning the art of reckoning.", origin: "Written by Leonardo of Pisa, first in 1202; the surviving text is the 1228 revision." },
    { term: "casting out nines", plain: "A quick way to catch arithmetic mistakes by adding digits until one digit is left.", definition: "Checking a calculation using remainders after division by 9, found by repeatedly summing digits.", origin: "Leonardo describes checking by 9, 7 and 11 in Liber Abaci; similar checks were known earlier in the Arabic world." },
    { term: "zephirum", plain: "Leonardo's Latin word for the sign 0.", definition: "The Latin form Leonardo used for the zero sign, from the Arabic word sifr.", etymology: "From Arabic sifr, 'empty'. The same root gives the English words zero and cipher.", origin: "Used by Leonardo of Pisa in Liber Abaci (1202)." },
    { term: "lira", plain: "An old Italian money unit worth 20 soldi.", definition: "In many medieval Italian cities, 1 lira was 20 soldi and 1 soldo was 12 denari.", etymology: "From Latin libra, 'pound' (a unit of weight).", origin: "A money of account based on a pound of silver." },
  ],
});
