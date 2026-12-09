import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "babylonian-quadratics",
  title: "Quadratics by Completing the Square",
  strand: "algebra",
  era: "rivers",
  year: -1800,
  yearNote: "Old Babylonian tablets such as BM 13901, c. 1800-1600 BCE.",
  origin: "Old Babylonian scribes",
  prerequisites: ["babylonian-sexagesimal"],
  difficulty: 2,
  summary: "Solving quadratic problems with geometric cut-and-paste reasoning.",
  minutes: 25,
  objectives: [
    "Explain how adding a small square completes a bigger square.",
    "Compute the side of a square from problems like 'area plus some sides equals a number'.",
    "Use the Babylonian recipe to find two numbers from their sum and product.",
  ],
  lesson: md`
> **In simple words.** Old Babylonian scribes solved puzzles like this one: a square's area plus some of its sides equals a number. They cut and moved the pieces of a drawn square to make a bigger square. Then they read off the answer. Today this is called completing the square.

## The kind of puzzle

Suppose a field is a square. Its side is unknown, but we know this: the area plus 6 times the side is 16. Find the side.

This is a **quadratic** (a puzzle where the unknown is multiplied by itself) problem. In modern writing it is $x^2 + 6x = 16$. The Babylonians wrote it in words. They had no letter $x$ and no modern symbols. They did have a clever method that used pictures.

Scribes in Mesopotamia wrote on clay tablets around 1800 to 1600 BCE, in the Old Babylonian period. A famous tablet in the British Museum is catalogued as **BM 13901**. It holds a list of such puzzles, each with a short recipe.

## Cutting and pasting the square

Draw the square with side $x$. Its area is $x^2$.

The "6 sides" part is a strip of area $6x$. Cut that strip into two equal strips, each of width 3 and length $x$. Each has area $3x$. Glue one strip to the right of the square and the other to the bottom.

Now we have an L-shaped piece. It looks like a big square with one corner missing. The missing corner is a small square, 3 by 3, with area $3 \times 3 = 9$.

Add the corner. The L-shape plus the corner is a big square. Its side is $x + 3$.

Count the area. The L-shape has area $16$, because that is what the puzzle says. The corner adds 9. So the big square has area $16 + 9 = 25$.

A square of area 25 has side 5. So $x + 3 = 5$, and $x = 2$.

Check: the area is $2 \times 2 = 4$, and 6 sides give $6 \times 2 = 12$. The total is $4 + 12 = 16$. It works.

## The recipe in steps

The scribe's recipe for "area plus 6 sides is 16" is:

1. Take half of 6. That is 3.
2. Multiply 3 by itself: $3 \times 3 = 9$.
3. Add that to 16, which gives 25.
4. Find the side of the square of area 25, which is 5.
5. Subtract the half you took in step 1: $5 - 3 = 2$.

The tablets give such steps for particular numbers. They do not explain why with a general rule, but the same steps work for any numbers of this kind.

> **Try it.** The area of a square plus 4 times its side is 21. Follow the five steps. Half of 4 is 2, and then continue. Check by putting your answer back in.

## An older puzzle: area plus side

Problem 1 of BM 13901 is a case with only one side. It asks about a square whose area plus its side is $\tfrac34$. The tablet writes this as 0;45 in base 60, since $\tfrac{45}{60} = \tfrac34$.

- Half of 1 side is $\tfrac12$ (0;30 in base 60).
- Square it: $\tfrac12 \times \tfrac12 = \tfrac14$.
- Add: $\tfrac34 + \tfrac14 = 1$.
- The side of a square of area 1 is 1.
- Subtract the half: $1 - \tfrac12 = \tfrac12$.

So the side is $\tfrac12$. Check: $\tfrac14 + \tfrac12 = \tfrac34$.

:::detailed
### The general rule and its limits

**The rule.** For the problem $x^2 + bx = c$ with $b, c > 0$, the recipe computes

$$x = \sqrt{\left(\tfrac b2\right)^2 + c} - \tfrac b2.$$

Proof by algebra: $x^2 + bx + \left(\tfrac b2\right)^2 = \left(x + \tfrac b2\right)^2$. So $\left(x+\tfrac b2\right)^2 = c + \left(\tfrac b2\right)^2$. Take the positive square root and subtract $\tfrac b2$. The geometry above is the same identity: the big square has side $x + \tfrac b2$, built from the $x$-square, two strips of width $\tfrac b2$, and a corner square of area $\left(\tfrac b2\right)^2$.

**Only one answer.** The equation has a second root, $-\sqrt{\left(\tfrac b2\right)^2 + c} - \tfrac b2$, which is negative. Babylonian scribes asked for lengths, so they took only the positive one. There were no negative numbers in their mathematics, so they never wrote the second root.

**Other forms.** For the case $x^2 - bx = c$ the recipe is $x = \tfrac b2 + \sqrt{\left(\tfrac b2\right)^2 + c}$. Another standard problem gives the sum $s$ and product $p$ of two numbers. Half the sum is $\tfrac s2$. Then the numbers are $\tfrac s2 \pm w$ with $w = \sqrt{\left(\tfrac s2\right)^2 - p}$. For $s = 14$ and $p = 48$: $w = \sqrt{49 - 48} = 1$, and the numbers are 8 and 6.

**What is uncertain.** Historians disagree on how far the scribes were thinking of actual figures. Some read the tablets as cut-and-paste geometry. Others stress that the steps could be followed as a memorised recipe. The tablets use words for length and width and also use the same words for numbers, so the picture may have been a guide rather than a proof. We should not claim the scribes proved the rule in the Greek sense. We also should not say they "knew the quadratic formula," because the formula in its modern symbolic form came much later.

**Base 60.** The original numbers are written in sexagesimal. Square roots such as the root of 25 or of 1 are read from tables of squares, which the scribes kept.
:::

## Quick check

1. Solve: area plus 10 sides equals 39. ||| Half of 10 is 5, and $5^2 = 25$. Then $39 + 25 = 64$, whose root is 8. So the side is $8 - 5 = 3$.
2. Which small square completes the L-shape for "area plus 8 sides"? ||| Half of 8 is 4, so the corner square is 4 by 4, with area 16.
3. Two numbers have sum 10 and product 21. What are they? ||| Half the sum is 5, $25 - 21 = 4$, and its root is 2. So the numbers are $5 + 2 = 7$ and $5 - 2 = 3$.
`,
  problems: [
    {
      id: "babylonian-quadratics-six-sides",
      kind: "numeric",
      level: 1,
      prompt: md`The area of a square plus 6 times its side is 16. Find the side.`,
      answer: 2,
      hints: ["Half of 6 is 3. Add $3\\times 3$ to 16."],
      solution: md`Half of 6 is 3, and $3^2=9$. Then $16+9=25$, whose root is 5. The side is $5-3=2$. Check: $4+12=16$.`,
    },
    {
      id: "babylonian-quadratics-ten-sides",
      kind: "numeric",
      level: 1,
      prompt: md`The area of a square plus 10 times its side is 39. Find the side.`,
      answer: 3,
      hints: ["Half of 10 is 5."],
      solution: md`$5^2=25$, then $39+25=64$, root 8. The side is $8-5=3$. Check: $9+30=39$.`,
    },
    {
      id: "babylonian-quadratics-bm13901",
      kind: "numeric",
      level: 2,
      prompt: md`The area of a square plus its side is $\tfrac34$ (BM 13901, problem 1). Find the side as a number such as 0.5.`,
      answer: 0.5,
      hints: ["Half of 1 is $\\tfrac12$.", "The square of $\\tfrac12$ is $\\tfrac14$."],
      solution: md`$\tfrac34+\tfrac14=1$, root 1, then $1-\tfrac12=\tfrac12$. Check: $\tfrac14+\tfrac12=\tfrac34$.`,
    },
    {
      id: "babylonian-quadratics-corner",
      kind: "choice",
      level: 2,
      prompt: md`For "area plus 8 sides is 33", the L-shape has area 33. What is the area of the big completed square?`,
      options: ["33", "49", "16", "64"],
      correct: 1,
      hints: ["The missing corner is a square whose side is half of 8."],
      solution: md`The corner is $4\times4=16$, so the big square has area $33+16=49$. Its side is 7, so the side of the first square is $7-4=3$.`,
    },
    {
      id: "babylonian-quadratics-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`A square has area plus $b$ times its side equal to $c$. Write the side in terms of $b$ and $c$.`,
      answer: "sqrt(b^2/4+c)-b/2",
      variables: ["b", "c"],
      hints: ["Follow the five steps with letters.", "Half of $b$ is $b/2$."],
      solution: md`Half is $\tfrac b2$, square it, add $c$, take the root, then subtract $\tfrac b2$: $\sqrt{\tfrac{b^2}{4}+c}-\tfrac b2$. For $b=6,c=16$ this is $5-3=2$.`,
    },
    {
      id: "babylonian-quadratics-sum-product",
      kind: "numeric",
      level: 3,
      prompt: md`Two numbers add to 14 and multiply to 48. Find the larger one.`,
      answer: 8,
      hints: ["Half the sum is 7.", "Find how far each number is from 7."],
      solution: md`Half the sum is 7. Then $7^2-48=1$, whose root is 1. The numbers are $7\pm1$, that is 8 and 6. Check: $8\cdot6=48$. The larger is 8.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Completing the square", tex: "x^2+bx+\\left(\\tfrac b2\\right)^2=\\left(x+\\tfrac b2\\right)^2" },
      { name: "Babylonian recipe (area plus sides)", tex: "x^2+bx=c \\;\\Rightarrow\\; x=\\sqrt{\\left(\\tfrac b2\\right)^2+c}-\\tfrac b2" },
      { name: "Sum and product", tex: "x,y=\\tfrac s2\\pm\\sqrt{\\left(\\tfrac s2\\right)^2-p}" },
    ],
    keyIdeas: [
      "Cut the side strip in half and move the halves to make an L-shape.",
      "The missing corner is a square whose side is half the number of sides.",
      "Adding the corner makes a bigger square, so a square root gives the answer.",
      "The scribes worked with words and pictures, with no letters for unknowns.",
    ],
    pitfalls: [
      "Do not forget the last step: subtract the half after the square root.",
      "The corner area is the square of half the number, not half of the square.",
    ],
  },
  glossary: [
    { term: "completing the square", plain: "Adding a small square piece so that an L-shape becomes a bigger square.", definition: "Rewriting x² + bx as (x + b/2)² − (b/2)² by adding the missing corner (b/2)².", origin: "The method appears in Old Babylonian tablets, c. 1800-1600 BCE; the modern name is much later." },
    { term: "BM 13901", plain: "The catalogue name of a clay tablet in the British Museum with square-and-side puzzles.", definition: "An Old Babylonian clay tablet in the British Museum listing problems about a square and its side, each with a worked recipe." },
    { term: "quadratic equation", plain: "A puzzle in which the unknown number is multiplied by itself.", definition: "An equation that can be written as ax² + bx + c = 0 with a not zero.", etymology: "Latin quadratus, 'squared', from quadrare, 'to make square'." },
    { term: "Old Babylonian period", plain: "The time in Mesopotamia, about 2000 to 1600 BCE, that left many maths tablets.", definition: "The era of Babylonian rule from about 2000 to 1600 BCE, when most surviving mathematical tablets were written." },
  ],
});
