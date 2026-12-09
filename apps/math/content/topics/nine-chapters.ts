import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "nine-chapters",
  title: "The Nine Chapters: Linear Systems",
  strand: "algebra",
  era: "greece",
  year: 50,
  yearNote: "Compiled by c. 50 CE from older material (some from c. 200 BCE); the text is anonymous.",
  origin: "Han dynasty China",
  prerequisites: ["linear-equations-false-position"],
  difficulty: 3,
  summary: "Solving simultaneous equations by array elimination, 1,800 years before Gauss.",
  minutes: 30,
  objectives: [
    "Explain how a table of numbers can stand for several equations at once.",
    "Compute the solution of a three-unknown system by cancelling one unknown at a time.",
    "Use the fangcheng method to solve a practical problem about grain.",
  ],
  lesson: md`
> **In simple words.** The Nine Chapters is an old Chinese book of practical problems. One chapter solves several unknown amounts at once. You write the clues as a grid of numbers and subtract rows from each other until the answers show. We now call this method Gaussian elimination, but it is about 1,800 years older than Gauss.

## A book of problems

*The Nine Chapters on the Mathematical Art* (in Chinese, *Jiuzhang suanshu*) is a Chinese book with nine parts. Each part gathers problems about everyday needs: fields, grain, taxes, building walls and sharing goods. After each problem comes the answer and a short rule.

No author is known. The book reached its form by about 50 CE, in the Han dynasty, and it was built from older material. Some of that is thought to be from around 200 BCE. Later scholars, such as Liu Hui in the 3rd century CE, wrote comments on it.

Chapter 8 is called *Fangcheng*. The name means roughly "rectangular arrangement": a table of numbers laid out in rows and columns.

## The grain problem

Here is the first problem of that chapter, in modern words. There are three grades of grain: top, medium and low. Each grade comes in bundles of equal size.

- 3 bundles of top, 2 of medium and 1 of low give 39 measures (called dou).
- 2 bundles of top, 3 of medium and 1 of low give 34 measures.
- 1 bundle of top, 2 of medium and 3 of low give 26 measures.

How many measures does one bundle of each grade give? Call the unknown amounts $x$ (top), $y$ (medium) and $z$ (low). The three clues say

$$3x + 2y + z = 39,\qquad 2x + 3y + z = 34,\qquad x + 2y + 3z = 26.$$

One clue alone is not enough, because it has three unknowns. But three clues together can pin all of them down.

## The grid and the cancelling

Write only the numbers, one clue per row. The last number in each row is the total.

$$\begin{array}{ccc|c} 3 & 2 & 1 & 39\\ 2 & 3 & 1 & 34\\ 1 & 2 & 3 & 26 \end{array}$$

The Chinese authors set each clue as a column and not as a row, but the steps are the same. The idea is to make zeros. You may do two things to a row. You can multiply it by a number, and you can subtract one row from another. Neither action changes the answer, because both keep every clue true.

**Step 1: remove $x$ from the second row.** Multiply row 2 by 3 and row 1 by 2, then subtract. The $x$ parts match (6 and 6) and cancel.

$$3(2,3,1\mid 34) - 2(3,2,1\mid 39) = (0,5,1\mid 24).$$

**Step 2: remove $x$ from the third row.** Multiply row 3 by 3 and subtract row 1.

$$3(1,2,3\mid 26) - (3,2,1\mid 39) = (0,4,8\mid 39).$$

Now two rows have no $x$. They say $5y + z = 24$ and $4y + 8z = 39$.

**Step 3: remove $y$.** Multiply the first of those by 4 and the second by 5, then subtract.

$$5(0,4,8\mid 39) - 4(0,5,1\mid 24) = (0,0,36\mid 99).$$

So $36z = 99$, which gives $z = \tfrac{99}{36} = 2\tfrac34$.

**Step 4: work back up.** From $5y + z = 24$ we get $5y = 21\tfrac14$, so $y = 4\tfrac14$. From the first clue, $3x = 39 - 2(4\tfrac14) - 2\tfrac34 = 27\tfrac34$, so $x = 9\tfrac14$.

Check the second clue: $2(9.25) + 3(4.25) + 2.75 = 18.5 + 12.75 + 2.75 = 34$. It works. The answer in the book is the same: $9\tfrac14$, $4\tfrac14$ and $2\tfrac34$ measures.

> **Try it.** Check the third clue yourself: $9.25 + 2(4.25) + 3(2.75)$ should equal 26.

## Why it works

Think of each clue as a fact about the world. Multiplying a fact by 3 gives another true fact. Subtracting one true fact from another also gives a true fact. So every new row is still true for the real amounts.

By choosing the multipliers well, you build a staircase shape. The last row has only one unknown, so it is easy. Each row above it then has just one new unknown, and you can fill them in from the bottom up.

## Negative numbers

When you subtract rows, a number can go below zero. Suppose a row becomes $(0, -3, 2)$. The Chinese authors did not stop here. They had rules for negative numbers, shown with black rods against red rods, as in the lesson on counting rods.

This is a notable fact. Many cultures did not accept negative numbers for a very long time. Here they appear in a working method from around the first century CE.

:::detailed
### The method in modern form

A system of $n$ linear equations in $n$ unknowns can be written $A\mathbf{x} = \mathbf{b}$, where $A$ is the square array of coefficients. The *fangcheng* procedure applies row operations that do not change the solutions: multiply a row by a nonzero number, and subtract a multiple of one row from another. After the steps above, the array is upper triangular, and back-substitution finishes the job.

This is the same as Gaussian elimination. Some modern books also call it Gauss-Jordan elimination when the clearing is continued upward until each row has a single unknown. The Chinese text works with columns of rod numerals, and its steps are a close match for the first form.

### What the book does and does not claim

The text gives a rule and worked problems, but, like most ancient mathematics, it does not give a general proof that the rule always works. Liu Hui's commentary explains why the steps are valid by arguing from the meaning of the problem. He also handles the case where the usual subtraction would give a negative number by introducing signed numbers.

A system may have no solution or many solutions. The procedure can still run, but a row of zeros appears or a clash such as $0 = 5$ shows up. The *Nine Chapters* problems are chosen so that they have one answer. Later Chinese writers did more with the general theory.

### On the name Gauss

Carl Friedrich Gauss used elimination in his work on the orbit of the asteroid Pallas, in the early 1800s, which is why his name is attached to it. Newton had also described a similar elimination earlier, and the Chinese method predates them by well over a thousand years. The usual phrase "1,800 years before Gauss" is a round figure: from about 50 CE to about 1810 CE is nearly 1,760 years.

### Determinants

The amount $\det A$ (the determinant) tells you whether elimination will succeed with a single answer. For this grain problem, expanding gives $\det A = 3(9-2) - 2(6-1) + 1(4-3) = 21 - 10 + 1 = 12$, which is not zero, so the solution is unique. Determinants as a theory came much later, with Seki Takakazu in Japan and Leibniz in Europe, both in the late 1600s.
:::

## Quick check

1. What does the last number in each row of the grid stand for? ||| It is the total for that clue, such as the 39 measures in the first row of the grain problem.
2. Why can you multiply a row by 3 and still trust the answer? ||| Multiplying both sides of a true clue by the same number gives another true clue about the same amounts.
3. In the grain problem, how much does one bundle of low grade give? ||| It gives $2\tfrac34$ measures, because $36z = 99$.
`,
  problems: [
    {
      id: "nine-chapters-two",
      kind: "numeric",
      level: 1,
      prompt: md`A shop sells two kinds of grain. $3a + 2b = 21$ and $a + 2b = 11$, where $a$ and $b$ are measures per bundle. Find $a$.`,
      answer: 5,
      hints: ["Subtract the second clue from the first.", "The $b$ parts will cancel."],
      solution: md`Subtracting gives $2a = 10$, so $a = 5$. Then $5 + 2b = 11$ gives $b = 3$. Check: $15 + 6 = 21$.`,
    },
    {
      id: "nine-chapters-medium",
      kind: "numeric",
      level: 2,
      prompt: md`In the grain problem $3x+2y+z=39$, $2x+3y+z=34$, $x+2y+3z=26$. Find $y$, the medium grade.`,
      answer: 4.25,
      hints: ["Subtract the first clue from the second to relate $x$ and $y$.", "First find $z$ by cancelling, or just use the row steps in the lesson."],
      solution: md`The steps in the lesson give $z = \tfrac{11}{4}$. Then $5y + z = 24$ gives $5y = 21.25$, so $y = 4.25$.`,
    },
    {
      id: "nine-chapters-row",
      kind: "choice",
      level: 2,
      prompt: md`You have the rows $(3, 2, 1 \mid 39)$ and $(2, 3, 1 \mid 34)$. Which operation gives a row with $x$ removed?`,
      options: [
        "Add the two rows.",
        "Multiply row 2 by 3 and row 1 by 2, then subtract.",
        "Multiply row 1 by 2 and row 2 by 3, then add.",
        "Divide row 1 by row 2.",
      ],
      correct: 1,
      hints: ["The $x$ numbers must become equal before subtracting."],
      solution: md`Row 2 times 3 has $x$ part 6, and row 1 times 2 has $x$ part 6. Subtracting leaves 0. Adding would give 12, not 0.`,
    },
    {
      id: "nine-chapters-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Two clues say $x + y = s$ and $x - y = d$. Write $x$ in terms of $s$ and $d$.`,
      answer: "(s+d)/2",
      variables: ["s", "d"],
      hints: ["Add the two clues so that $y$ cancels."],
      solution: md`Adding gives $2x = s + d$, so $x = \dfrac{s+d}{2}$.`,
    },
    {
      id: "nine-chapters-history",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the *Nine Chapters* is best supported by what historians know?`,
      options: [
        "It was written by a single author named Gauss.",
        "It was compiled by about 50 CE from older material, with no known author.",
        "It was written in Europe in the 1700s.",
        "It only contains geometry and no equations.",
      ],
      correct: 1,
      hints: ["Recall the date and the authorship given in the lesson."],
      solution: md`The text is anonymous and reached its form by about 50 CE, drawing on earlier material. Liu Hui later wrote a commentary.`,
    },
    {
      id: "nine-chapters-three",
      kind: "numeric",
      level: 3,
      prompt: md`Solve $x + y + z = 6$, $2y + 5z = -4$, $2x + 5y - z = 27$. Find $z$.`,
      answer: -2,
      hints: ["Subtract 2 times the first equation from the third to remove $x$.", "You then have two equations in $y$ and $z$."],
      solution: md`Third minus 2 times first: $3y - 3z = 15$, so $y - z = 5$. The second gives $2y + 5z = -4$. Substituting $y = z + 5$ gives $7z + 10 = -4$, so $z = -2$. Then $y = 3$, $x = 5$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Grain problem", tex: "3x+2y+z=39,\\ 2x+3y+z=34,\\ x+2y+3z=26" },
      { name: "Row operation", tex: "R_2 \\leftarrow pR_2 - qR_1" },
      { name: "Grain answer", tex: "x=9\\tfrac14,\\ y=4\\tfrac14,\\ z=2\\tfrac34" },
    ],
    keyIdeas: [
      "A grid of numbers stands for several clues at once.",
      "Multiplying a row and subtracting rows keeps every clue true.",
      "Make zeros to get a staircase, then solve from the bottom row upward.",
    ],
    pitfalls: [
      "Do the same multiplication to every number in the row, including the total.",
      "The name Gaussian elimination hides the fact that the method is far older than Gauss.",
    ],
  },
  glossary: [
    { term: "fangcheng", plain: "The Chinese word for the method of solving many unknowns from a grid of numbers.", definition: "The rectangular-array method of Chapter 8 of the Nine Chapters, equivalent to elimination on a system of linear equations; in later Chinese the word came to mean 'equation'.", etymology: "Chinese fang 'square, rectangular' and cheng 'rule, measure, to arrange'; read roughly as 'rectangular arrangement'." },
    { term: "Jiuzhang suanshu", plain: "The Chinese name of the Nine Chapters, an old book of practical maths problems.", definition: "The Chinese title of the Nine Chapters on the Mathematical Art, an anonymous Han dynasty compilation of problems and rules.", origin: "Compiled by about 50 CE from older material; Liu Hui wrote a commentary in 263 CE." },
    { term: "Gaussian elimination", plain: "A way of solving many equations by subtracting rows to remove one unknown at a time.", definition: "A procedure that applies row operations to turn a system of linear equations into triangular form, then solves by back-substitution.", origin: "Named after Gauss, who used it in the early 1800s; the Nine Chapters describes the same idea much earlier." },
    { term: "back-substitution", plain: "Finding the last unknown first, then using it to find the others one by one.", definition: "Solving a triangular system from the last equation upward, inserting each found value into the equation above." },
  ],
});
