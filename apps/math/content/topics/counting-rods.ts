import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "counting-rods",
  title: "Chinese Counting Rods",
  strand: "numbers",
  era: "greece",
  year: -300,
  yearNote: "Rod numerals are attested from the Warring States period (475-221 BCE), c. 300 BCE; the earliest physical rods are Han dynasty.",
  origin: "Warring States China",
  prerequisites: ["place-value"],
  difficulty: 1,
  summary: "A positional decimal system with negative numbers, computed on a board.",
  minutes: 20,
  objectives: [
    "Explain how rod numerals show a number using columns and an empty place for zero.",
    "Compute a sum on a rod board by adding column by column and carrying.",
    "Use red and black rods to show positive and negative numbers.",
  ],
  lesson: md`
> **In simple words.** In ancient China, people laid small sticks called rods on a board to stand for numbers. Each column held one digit, so the position told you if it meant ones, tens or hundreds. The rods could also show negative numbers. You could add and subtract by moving rods, with no paper needed.

## A calculator made of sticks

Picture a table marked out in columns. In each column you lay a few short sticks, about the length of a finger. These are **counting rods**. One stick means 1, two sticks mean 2, and so on.

The board has one column for the ones, the next column to the left for the tens, then the hundreds, and so on. This is the same idea as our own written numbers. The place of a digit tells you how much it is worth.

This is why rods were a tool and not only a way of writing. You did the arithmetic on the board, moved the sticks, and then read the answer straight off the columns.

## How the digits looked

The numbers 1 to 5 are shown by that many rods. For 6 to 9 people used a shortcut: one rod laid across the others stands for five, and you add the remaining rods to it. So 7 is one cross rod (worth 5) plus two ordinary rods.

There was a clever trick to avoid mistakes. Rods in neighbouring columns were laid in opposite directions. The ones column used upright rods, the tens column used lying-down rods, the hundreds column went upright again, and so on.

If you laid out 6 7 2 8, the digits would alternate in this way. Your eye would not confuse the 2 in the tens with the 7 in the hundreds. The pattern kept the columns apart even when you were in a hurry.

## Zero is a gap

How do you show the number 407? You have 4 hundreds and 7 ones, and nothing in the tens column. Early rod users simply left the tens column empty.

An empty column was clear on a board, because the columns were fixed. On paper, a gap is harder to read. Later Chinese books, from around the 12th or 13th century CE, wrote a small circle for the empty place. Historians still argue about how the symbol came into use.

## Adding on the board

Let us add 356 and 278. Lay 356 on the board and 278 below it.

1. Ones column: $6 + 8 = 14$. Write 4 and carry one ten.
2. Tens column: $5 + 7 + 1 = 13$. Write 3 and carry one hundred.
3. Hundreds column: $3 + 2 + 1 = 6$.

The answer is 634. You can check it with ordinary arithmetic: $356 + 278 = 634$. Here we worked from the right, as in school. Rod users often worked from the left and corrected the answer as they went, and both ways give the same result.

> **Try it.** Lay out 4 0 7 on a table with sticks, leaving the tens column empty. Then add 58 by moving sticks. Check that you get 465.

## Positive and negative

Chinese mathematicians also used rods for numbers less than nothing. They used two colours of rods. Red rods stood for positive numbers (gains). Black rods stood for negative numbers (debts). Some sources say the colours were swapped at times, so the exact rule varied.

Using two colours made sense for accounts. If you owed 10 and were owed 4, you had a black 10 and a red 4. Putting them together cancelled the 4 and left a black 6, which is $-6$.

Negative numbers appear very early in Chinese mathematics. We see them in the famous book *The Nine Chapters on the Mathematical Art*, which is another lesson here. Europe accepted such numbers much later.

:::detailed
### What the evidence shows

Rod numerals are named in texts from the Warring States period (475 to 221 BCE), and the date c. 300 BCE is a conventional round figure. The oldest rods that survive were found in Han dynasty (206 BCE to 220 CE) tombs. We know the number system from the written rules in later books such as the *Sunzi Suanjing*, which describes the alternating layout.

The system is a base-10 positional system. A number $N$ with digits $d_k \dots d_1 d_0$ stands for

$$N = \sum_{i=0}^{k} d_i \cdot 10^i,$$

and the rods only record each $d_i$ in column $i$. The key advance over many earlier systems (such as Egyptian or Roman numerals) is that the same digit shapes are reused in every column.

### Calculating with rods

Rod calculus included multiplication and division, done with the rods laid in three rows (top, middle and bottom), and later even the extraction of square roots and the solution of polynomial equations. The rules for signed numbers in *The Nine Chapters* say, in modern terms: to add, numbers of opposite sign are subtracted and numbers of the same sign are added; to subtract, the reverse holds.

The abacus replaced loose rods in common use in later centuries. Some scholars think the rod board was a direct ancestor of the abacus, but the details are debated.

### Why the empty place matters

With a fixed board, an empty column is unambiguous, so rod numerals did not strictly need a zero symbol. A written copy has no such board. This is why a symbol for the empty place, and later for zero as a number, was a big step. The rod board shows that the idea of a place holder can come before the symbol.
:::

## Quick check

1. What number is shown if the hundreds column holds 3 rods, the tens column is empty, and the ones column holds 5 rods? ||| The digits are 3, nothing, and 5. So the number is 305.
2. Why were rods in neighbouring columns laid in opposite directions? ||| It keeps the columns apart so a digit in one column is not mixed up with the digit in the next column.
3. On a board with red for positive and black for negative, you lay a red 7 and a black 10. What is the total? ||| $7 - 10 = -3$, so you are left with a black 3.
`,
  problems: [
    {
      id: "counting-rods-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Two numbers are laid on a rod board: 356 and 278. Add them column by column. What is the total?`,
      answer: 634,
      hints: ["Start with the ones column: $6 + 8$.", "Carry the extra ten into the tens column."],
      solution: md`Ones: $6 + 8 = 14$, write 4 carry 1. Tens: $5 + 7 + 1 = 13$, write 3 carry 1. Hundreds: $3 + 2 + 1 = 6$. The total is 634.`,
    },
    {
      id: "counting-rods-gap",
      kind: "choice",
      level: 1,
      prompt: md`On a rod board the hundreds column holds 4 rods, the tens column is empty, and the ones column holds 7 rods. Which number is shown?`,
      options: ["$47$", "$470$", "$407$", "$4007$"],
      correct: 2,
      hints: ["Each column is worth ten times the one to its right.", "An empty column means zero in that place."],
      solution: md`4 hundreds, 0 tens and 7 ones make $400 + 0 + 7 = 407$.`,
    },
    {
      id: "counting-rods-signed",
      kind: "numeric",
      level: 2,
      prompt: md`Use red rods for positive and black rods for negative. You lay a red 15 and a black 40 on the board and combine them. What number do you get?`,
      answer: -25,
      hints: ["Black means negative.", "Combine them as $15 + (-40)$."],
      solution: md`$15 + (-40) = -25$. On the board, 15 of the 40 black rods cancel against the red, and a black 25 remains.`,
    },
    {
      id: "counting-rods-value",
      kind: "symbolic",
      level: 2,
      prompt: md`A rod board shows digit $a$ in the hundreds column, $b$ in the tens column and $c$ in the ones column. Write the value of the number.`,
      answer: "100*a+10*b+c",
      variables: ["a", "b", "c"],
      hints: ["The hundreds column is worth 100 per rod.", "Add the three column values."],
      solution: md`Each hundred is 100, each ten is 10, each one is 1. So the value is $100a + 10b + c$.`,
    },
    {
      id: "counting-rods-why",
      kind: "choice",
      level: 1,
      prompt: md`What is the main reason that rods were more than just a way to write numbers?`,
      options: [
        "The rods were used to do the calculations, and the answer was read off the board.",
        "The rods were only for decoration on tombs.",
        "The rods were used to write words, not numbers.",
        "The rods could only show numbers up to 9.",
      ],
      correct: 0,
      hints: ["Think about what you do with the sticks on the board."],
      solution: md`Rods were moved and rearranged to add, subtract and more. The calculation happened on the board itself.`,
    },
    {
      id: "counting-rods-sub",
      kind: "numeric",
      level: 3,
      prompt: md`On a rod board you want $503 - 278$. Work column by column, borrowing where needed. What is the answer?`,
      answer: 225,
      hints: ["The tens column is empty, so borrow from the hundreds.", "Check by adding $278 + 225$."],
      solution: md`$503 - 278 = 225$, and $278 + 225 = 503$ confirms it.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Value of a digit string", tex: "N = d_2\\cdot 100 + d_1\\cdot 10 + d_0" },
      { name: "General positional value", tex: "N = \\sum_{i=0}^{k} d_i\\,10^{i}" },
      { name: "Signed total", tex: "(+a) + (-b) = a - b" },
    ],
    keyIdeas: [
      "Each column stands for a power of ten, as in our own numbers.",
      "Neighbouring columns alternate upright and lying rods to avoid confusion.",
      "Red and black rods show positive and negative numbers; an empty column means zero.",
    ],
    pitfalls: [
      "Rods were a computing tool on a board, not only a notation.",
      "The colour rule is the traditional one; sources note it was sometimes reversed.",
    ],
  },
  glossary: [
    { term: "counting rod", plain: "A small stick laid on a board in China to stand for a digit.", definition: "A short rod, usually of bamboo, wood or bone, used in China to represent digits and to calculate on a board.", origin: "Used in China from at least the Warring States period." },
    { term: "rod numeral", plain: "A number written by laying counting rods in columns on a board.", definition: "The positional decimal notation formed by arranging counting rods, with alternating upright and lying layouts in neighbouring columns." },
    { term: "rod calculus", plain: "The way of doing sums by moving counting rods around on a board.", definition: "The set of procedures for arithmetic and, later, algebra carried out by arranging and rearranging counting rods." },
  ],
});
