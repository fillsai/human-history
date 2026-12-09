import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "symbolic-algebra",
  title: "Symbolic Algebra",
  strand: "algebra",
  era: "renaissance",
  year: 1591,
  yearNote: "Viete's In artem analyticem isagoge, 1591.",
  origin: "François Viète",
  prerequisites: ["al-khwarizmi-algebra"],
  difficulty: 2,
  summary: "Letters for unknowns and parameters.",
  minutes: 20,
  objectives: [
    "Explain the difference between an unknown and a given amount (a parameter) written as letters.",
    "Compute with a general formula by putting different numbers in for its letters.",
    "Use a letter formula to show a fact that holds for all numbers, not just one example.",
  ],
  lesson: md`
> **In simple words.** François Viète used letters to stand for numbers, both unknown ones and given ones. One formula can then describe a whole family of problems. This turned algebra from word puzzles into a language of symbols.

## Algebra before letters

Al-Khwarizmi (about 820 CE) solved equations in words. A problem might say "a square and ten roots equal thirty-nine." The method was shown on one example, and the reader had to see that it worked for others.

Some earlier writers did use short signs for the unknown. Diophantus of Alexandria used a special sign, and later European writers used abbreviations. But each problem still had its own concrete numbers. There was no way to write "the answer for any numbers at all."

## Viète's idea

François Viète was a French lawyer and mathematician. In 1591 he published *In artem analyticem isagoge* ("Introduction to the art of analysis"). In it he used letters for two kinds of quantity.

- **Unknowns** are amounts we want to find. Viète wrote them with vowels, such as $A$ and $E$.
- **Given amounts** are numbers that are known but left general. Viète wrote them with consonants, such as $B$ and $D$. Today we call such letters **parameters**.

Today we usually do it the other way: $x, y, z$ for unknowns and $a, b, c$ for given amounts. That habit comes from René Descartes in 1637. Viète's own writing also still used many words, such as "equals" and "in" for times, so it did not look like modern formulas. But the key idea was his.

Think of a letter as a blank in a form. You write the rule once, and anyone can fill in their own numbers.

## One formula, many problems

Take the problem "3 times a number, plus 5, equals 20." Subtract 5 to get 15, then divide by 3 to get 5.

Now look at the whole family of problems "$a$ times a number, plus $b$, equals $c$." In symbols the equation is $ax + b = c$. Subtract $b$, then divide by $a$:

$$x = \frac{c - b}{a}.$$

This one formula solves every problem of that kind. Put in $a = 3$, $b = 5$, $c = 20$ and you get $x = 15/3 = 5$. Put in $a = 4$, $b = 7$, $c = 31$ and you get $x = 24/4 = 6$. No need to solve each problem from scratch.

> **Try it.** The rule is $2n + 1$. What does it give when $n = 4$? It gives $2\cdot4 + 1 = 9$. Try $n = 5$ and you get 11. These are the odd numbers.

## Letters can mean "any number"

A letter does not always stand for one hidden number. Sometimes it stands for any number you like. That is what lets you prove a fact for all numbers at once.

Here is a famous example. How do you square a sum? Suppose you want $23^2$. Write $23 = 20 + 3$. For any numbers $a$ and $b$,

$$(a + b)^2 = a^2 + 2ab + b^2.$$

With $a = 20$ and $b = 3$ this gives $400 + 120 + 9 = 529$, which is $23^2$. The same line works for $a = 100$ and $b = 7$ and for any other pair. One calculation with letters covers them all.

## Letters link roots and the equation

A **root** of an equation is a number that makes it true. Viète noticed a pattern for equations like

$$x^2 - sx + p = 0.$$

If its two roots are $r_1$ and $r_2$, then $r_1 + r_2 = s$ and $r_1 r_2 = p$. For example, $x^2 - 5x + 6 = 0$ has roots 2 and 3. They add to 5 and multiply to 6. You can read the roots' sum and product straight from the numbers in the equation.

Such facts about whole families of equations are very hard to even say without letters for the given amounts. This is why the idea mattered so much. Later mathematicians built on it for graphs of curves and for solving many equations at once.

:::detailed
### Details and caveats

**Viète's two logics.** He separated *logistica numerosa* (calculating with numbers) from *logistica speciosa* (calculating with "species" or kinds, that is, letters standing for general quantities). The second is the algebra of letters. He insisted that the terms of an equation should be of the same dimension, so $A^2 + B\,A$ would need $B$ to be a length, not a bare number.

**Viète's relations.** For a polynomial $x^2 + bx + c$ with roots $r_1, r_2$, expanding $(x - r_1)(x - r_2) = x^2 - (r_1 + r_2)x + r_1 r_2$ gives $b = -(r_1 + r_2)$ and $c = r_1 r_2$. For a cubic $x^3 + bx^2 + cx + d$ with roots $r_1, r_2, r_3$ one gets $r_1 + r_2 + r_3 = -b$, $\;r_1r_2 + r_1r_3 + r_2r_3 = c$ and $r_1r_2r_3 = -d$. These "Viète's formulas" are named for him, but he proved them in full only in cases with positive roots, since he did not accept negative numbers as roots.

**Proof of the square of a sum.** Using the distributive law, $(a+b)(a+b) = a(a+b) + b(a+b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.

**Who invented what.** There was no single inventor of algebraic notation. The equals sign $=$ came from Robert Recorde in 1557. Plus and minus signs appear in print in the late 1400s. Powers such as $x^2$ in modern form come mostly from Descartes (1637). Viète's contribution is the systematic use of letters for both unknown and given quantities, which allowed general formulas and proofs about equations.

**A note on the exercise.** A letter can play three roles: an unknown to solve for, a parameter fixed but arbitrary, or a variable that ranges over many values. Context decides which, and a good habit is to say so in words.
:::

## Quick check

1. Solve $ax + b = c$ for $x$. ||| Subtract $b$ and divide by $a$: $x = (c - b)/a$.
2. A rule gives $2n + 1$. What is the result for $n = 10$? ||| $2 \cdot 10 + 1 = 21$.
3. Use $(a+b)^2 = a^2 + 2ab + b^2$ to find $23^2$ by writing $23 = 20 + 3$. ||| $400 + 120 + 9 = 529$.
`,
  problems: [
    {
      id: "symbolic-algebra-solve-linear",
      kind: "numeric",
      level: 1,
      prompt: md`Use $x = \dfrac{c - b}{a}$ with $a = 4$, $b = 7$, $c = 31$. What is $x$?`,
      answer: 6,
      hints: ["Compute $c - b$ first.", "Then divide by $a$."],
      solution: md`$x = \dfrac{31 - 7}{4} = \dfrac{24}{4} = 6$. Check: $4\cdot6 + 7 = 31$.`,
    },
    {
      id: "symbolic-algebra-rule-value",
      kind: "numeric",
      level: 1,
      prompt: md`The rule is $2n + 1$. What number does it give when $n = 10$?`,
      answer: 21,
      hints: ["Replace $n$ by 10, then multiply, then add."],
      solution: md`$2\cdot10 + 1 = 21$.`,
    },
    {
      id: "symbolic-algebra-other-root",
      kind: "numeric",
      level: 2,
      prompt: md`The equation $x^2 - 9x + 14 = 0$ has one root equal to 2. Using Viète's rule that the roots add to 9, find the other root.`,
      answer: 7,
      hints: ["The two roots add to 9 (the number $s$ in $x^2 - sx + p$).", "Subtract the known root from 9."],
      solution: md`The roots add to 9, so the other root is $9 - 2 = 7$. Check: $2 \cdot 7 = 14$, which is the constant term.`,
    },
    {
      id: "symbolic-algebra-linear-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Solve $ax + b = c$ for $x$. Write the answer in terms of $a$, $b$ and $c$.`,
      answer: "(c-b)/a",
      variables: ["a", "b", "c"],
      hints: ["Move $b$ to the other side first.", "Then divide both sides by $a$."],
      solution: md`$ax = c - b$, so $x = \dfrac{c - b}{a}$.`,
    },
    {
      id: "symbolic-algebra-difference-squares",
      kind: "symbolic",
      level: 3,
      prompt: md`Simplify $(a + b)^2 - (a - b)^2$ to the shortest expression.`,
      answer: "4*a*b",
      variables: ["a", "b"],
      hints: ["Expand each square: $(a\\pm b)^2 = a^2 \\pm 2ab + b^2$.", "Subtract and see what cancels."],
      solution: md`$(a^2 + 2ab + b^2) - (a^2 - 2ab + b^2) = 4ab$.`,
    },
    {
      id: "symbolic-algebra-letter-meaning",
      kind: "choice",
      level: 2,
      prompt: md`In the formula $x = (c - b)/a$, which statement best describes the letters $a$, $b$, $c$?`,
      options: [
        "They are hidden numbers that can only be one value ever.",
        "They are given amounts that can be set to any numbers, with $a \\ne 0$.",
        "They are always whole numbers.",
        "They must be written as vowels.",
      ],
      correct: 1,
      hints: ["Recall that one formula covers a whole family of problems.", "What would go wrong if $a$ were 0?"],
      solution: md`The letters $a, b, c$ are parameters: given amounts left general. You choose numbers for them, but $a$ cannot be 0 because you cannot divide by 0.`,
    },
    {
      id: "symbolic-algebra-history",
      kind: "choice",
      level: 1,
      prompt: md`Viète's 1591 book is credited with which step in algebra?`,
      options: [
        "Inventing the equals sign",
        "Using letters for both unknown and given quantities in a systematic way",
        "Inventing the number zero",
        "Introducing the modern habit of writing $x, y, z$ for unknowns",
      ],
      correct: 1,
      hints: ["Descartes came later (1637) and the equals sign was by Recorde (1557)."],
      solution: md`Viète systematically used letters for both unknowns and given amounts. The equals sign is Recorde's (1557), and the $x, y, z$ habit comes from Descartes (1637).`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Solving a linear equation", tex: "ax + b = c \\;\\Rightarrow\\; x = \\frac{c - b}{a},\\ a \\ne 0" },
      { name: "Square of a sum", tex: "(a + b)^2 = a^2 + 2ab + b^2" },
      { name: "Difference of squares", tex: "a^2 - b^2 = (a - b)(a + b)" },
      { name: "Viète for a quadratic", tex: "x^2 - sx + p = 0 \\Rightarrow r_1 + r_2 = s,\\ r_1 r_2 = p" },
    ],
    keyIdeas: [
      "Letters can stand for unknowns or for given general amounts.",
      "One formula with letters solves a whole family of problems.",
      "A letter can mean any number, which lets you prove facts for all numbers at once.",
    ],
    pitfalls: [
      "A letter is not always one hidden number; sometimes it means any number.",
      "$(a + b)^2$ is not $a^2 + b^2$; the middle term $2ab$ is needed.",
      "Viète used vowels for unknowns, the reverse of the modern habit.",
    ],
  },
  glossary: [
    { term: "parameter", plain: "A letter for a given amount that you can set to different numbers.", definition: "A quantity treated as fixed within one problem but allowed to take different values across a family of problems.", etymology: "Greek para, 'beside' + metron, 'measure'." },
    { term: "logistica speciosa", plain: "Viète's name for calculating with letters instead of particular numbers.", definition: "Viète's term for the art of calculating with species (kinds) of quantity, that is, with letters standing for general amounts.", etymology: "Latin logistica, 'calculation' + speciosa, 'of species or forms'.", origin: "Viète, 1591." },
    { term: "Viète's formulas", plain: "Rules that link the roots of an equation to the numbers in it.", definition: "Relations between the roots of a polynomial and its coefficients, such as the sum of the two roots of $x^2 + bx + c$ being $-b$ and the product being $c$.", origin: "Named for François Viète (1591); full general statements came later." },
    { term: "root of an equation", plain: "A number that makes the equation true when you put it in.", definition: "A value of the unknown that satisfies the equation.", etymology: "Latin radix, 'root'; the Arabic word was jadhr." },
  ],
});
