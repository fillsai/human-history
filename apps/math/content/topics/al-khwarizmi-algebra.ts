import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "al-khwarizmi-algebra",
  title: "Al-Khwarizmi and Algebra",
  strand: "algebra",
  era: "transmission",
  year: 820,
  yearNote: "Al-Kitab al-mukhtasar fi hisab al-jabr wal-muqabala, c. 820 CE.",
  origin: "Muhammad ibn Musa al-Khwarizmi",
  prerequisites: ["babylonian-quadratics","hindu-arabic-numerals"],
  difficulty: 2,
  summary: "Al-jabr: balancing equations and the classification of quadratics.",
  minutes: 25,
  objectives: [
    "Explain what al-jabr and al-muqabala mean and why they keep an equation balanced.",
    "Compute the positive solution of a 'squares and roots equal a number' problem by completing the square.",
    "Use al-Khwarizmi's six types to decide which rule fits a given problem.",
  ],
  lesson: md`
> **In simple words.** Around 820 CE, al-Khwarizmi wrote a book on solving equations by balancing them. His word *al-jabr* ("restoring") gave us the word "algebra". He sorted equations with a squared unknown into six types and gave a method for each.

## A scale that must stay level

Think of an equation as a balance scale. Whatever you add to or take from one pan, you must do to the other pan as well. Then the scale stays level.

Al-Khwarizmi worked in Baghdad in the early ninth century, when the caliph al-Ma'mun supported scholars there. His short book on *al-jabr wa'l-muqabala* was written, he says, to help with practical matters: inheritances, legal cases, trade, and measuring land.

The two Arabic words name two moves:

- ***al-jabr*** ("restoring" or "completing"): move a taken-away part to the other side, as a positive part. If $x^2 = 40 - 4x$, restoring gives $x^2 + 4x = 40$.
- ***al-muqabala*** ("balancing" or "opposing"): cancel the same amount from both sides. If $x^2 + 5 = 5 + 3x$, balancing gives $x^2 = 3x$.

Here is a small case. A box plus a box plus 3 coins equals 11 coins. Take 3 coins from both pans. Now two boxes equal 8 coins, so one box is 4 coins. In modern writing, $2x + 3 = 11$ gives $x = 4$.

## No letters, only words

Al-Khwarizmi did not write $x$. He wrote everything in words. The unknown was the *shay'* ("thing") or the *jidhr* ("root"). Its square was the *mal* (roughly "wealth" or "square"). A plain number was a *dirham*.

So "a square and ten roots equal thirty-nine" is what we write as $x^2 + 10x = 39$. Symbols like $x$ came many centuries later.

## Six types, no negatives

He had no negative numbers and no zero as a coefficient (the number multiplying the unknown). So every equation had to have only positive parts on each side. That gave six types, where a, b, c are positive numbers:

| Type, in his words | In modern symbols |
|---|---|
| squares equal roots | $ax^2 = bx$ |
| squares equal a number | $ax^2 = c$ |
| roots equal a number | $bx = c$ |
| squares and roots equal a number | $ax^2 + bx = c$ |
| squares and a number equal roots | $ax^2 + c = bx$ |
| roots and a number equal squares | $bx + c = ax^2$ |

He first reduced each problem to a single square, using a division step, and then applied the rule for its type.

## A worked example: a square and ten roots

Take his famous case: a square and ten roots equal 39. In symbols, $x^2 + 10x = 39$. Here is his recipe, in plain steps.

1. Halve the number of roots: half of 10 is 5.
2. Multiply that half by itself: $5 \times 5 = 25$.
3. Add it to the number: $39 + 25 = 64$.
4. Take the square root: $\sqrt{64} = 8$.
5. Subtract the half of the roots: $8 - 5 = 3$.

So the root is 3. Check: $3^2 + 10 \cdot 3 = 9 + 30 = 39$. ✓.

Why does this work? Picture a square of side $x$. Cut the ten roots into two strips, each 5 wide and $x$ long, and put one on each side. The corner is missing a $5 \times 5$ square. Adding that corner makes one big square of side $x + 5$.

$$x^2 + 10x + 25 = (x+5)^2.$$

The big square has area $39 + 25 = 64$, so its side is 8. Then $x = 8 - 5 = 3$. This is called **completing the square**.

> **Try it.** Use his recipe on "a square and twelve roots equal 64". Half of 12 is 6, and $6^2 = 36$. Add: $64 + 36 = 100$. The root of that is 10, and $10 - 6 = 4$. Check: $16 + 48 = 64$.

## What came before, and what came after

Babylonian scribes solved problems like these more than 2,000 years earlier, but as recipes for particular numbers. Al-Khwarizmi's contribution is the general classification and the proofs by cutting squares. His book does not copy the Babylonian method; historians still debate how much came from Babylonian, Greek and Indian sources.

His book was translated into Latin in the twelfth century, for example by Robert of Chester. Through those translations, *al-jabr* became "algebra" in European languages.

:::detailed
### A second example with two answers

Take "a square and 21 equal 10 roots": $x^2 + 21 = 10x$. Halve the roots to get 5, and square it to get 25. Subtract the number: $25 - 21 = 4$. The root of that is 2. Then $x = 5 + 2 = 7$ or $x = 5 - 2 = 3$. Both work: $49 + 21 = 70$ and $9 + 21 = 30$.

Al-Khwarizmi notes that this type can have two answers, and that if $(\text{half the roots})^2$ is less than the number, there is no solution. He did not treat negative roots as answers.

### The modern form

For $ax^2 + bx = c$ with $a = 1$, the recipe computes

$$x = \sqrt{\left(\tfrac b2\right)^2 + c} - \tfrac b2,$$

which is the positive root given by the quadratic formula for $x^2 + bx - c = 0$. His approach has no formula in symbols; it is a verbal rule, backed by geometry.

### Caveats on history

His book is the source of the name, but not of the whole subject. Diophantus (Greek), Brahmagupta (Indian), and the Babylonians all solved equations of this sort. The date "c. 820" is approximate, and the precise Arabic title is given differently in different manuscripts. Al-Khwarizmi also wrote on Indian numerals and on astronomy, and his name gave us the word "algorithm" (see that topic).
:::

## Quick check

1. In the equation $x^2 = 40 - 4x$, what does al-jabr produce? ||| It moves the taken-away $4x$ to the other side as $+4x$, giving $x^2 + 4x = 40$.
2. Use his recipe on "a square and 6 roots equal 16". What is the root? ||| Half of 6 is 3, and $3^2 = 9$. Then $16 + 9 = 25$, whose root is 5, and $5 - 3 = 2$. Check: $4 + 12 = 16$.
3. Why did al-Khwarizmi need six separate types? ||| He had no negative numbers and no zero coefficients, so every term had to be positive and sit on one side or the other.
`,
  problems: [
    {
      id: "al-khwarizmi-algebra-balance",
      kind: "numeric",
      level: 1,
      prompt: md`A box plus a box plus 3 coins equals 11 coins. How many coins are in one box?`,
      answer: 4,
      hints: ["Take 3 coins from both pans of the scale.", "Then two boxes equal 8 coins."],
      solution: md`Remove 3 from both sides: $2x = 8$, so $x = 4$. Check: $4 + 4 + 3 = 11$.`,
    },
    {
      id: "al-khwarizmi-algebra-recipe",
      kind: "numeric",
      level: 2,
      prompt: md`Use al-Khwarizmi's recipe to find the positive root of $x^2 + 12x = 64$.`,
      answer: 4,
      hints: ["Halve 12, then square the half.", "Add that square to 64, take the root, and subtract the half."],
      solution: md`Half of 12 is 6, and $6^2 = 36$. Then $64 + 36 = 100$ and $\sqrt{100} = 10$. So $x = 10 - 6 = 4$. Check: $16 + 48 = 64$.`,
    },
    {
      id: "al-khwarizmi-algebra-two-roots",
      kind: "numeric",
      level: 3,
      prompt: md`For "a square and 21 equal 10 roots" ($x^2 + 21 = 10x$), find the larger of the two positive solutions.`,
      answer: 7,
      hints: ["Halve the roots to get 5; square it.", "Subtract 21 from that square, take the root, and add and subtract it from 5."],
      solution: md`$5^2 = 25$ and $25 - 21 = 4$, whose root is 2. The solutions are $5 + 2 = 7$ and $5 - 2 = 3$. The larger is 7. Check: $49 + 21 = 70 = 10 \cdot 7$.`,
    },
    {
      id: "al-khwarizmi-algebra-meaning",
      kind: "choice",
      level: 1,
      prompt: md`What does the Arabic word *al-jabr* mean in al-Khwarizmi's title?`,
      options: ["Restoring or completing", "Unknown number", "Dividing equally", "Counting on fingers"],
      correct: 0,
      hints: ["It describes moving a subtracted part to the other side."],
      solution: md`*Al-jabr* means restoring (or completing): a subtracted term is restored as a positive term on the other side. The word became "algebra".`,
    },
    {
      id: "al-khwarizmi-algebra-no-symbols",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about al-Khwarizmi's book is correct?`,
      options: [
        "It used letters such as $x$ for the unknown.",
        "It described problems and rules in words, with no algebraic symbols.",
        "It used negative numbers freely as answers.",
        "It was written in Greek.",
      ],
      correct: 1,
      hints: ["Symbols like $x$ appeared many centuries after him."],
      solution: md`The book was written in Arabic and stated everything in words. It had no letters for unknowns, and it did not use negative numbers.`,
    },
    {
      id: "al-khwarizmi-algebra-square",
      kind: "symbolic",
      level: 2,
      prompt: md`To complete the square for $x^2 + 8x = 20$, add 16 to both sides. Write the new left side $x^2 + 8x + 16$ as a single square.`,
      answer: "(x+4)^2",
      variables: ["x"],
      hints: ["Half of 8 is 4.", "The side of the big square is $x$ plus that half."],
      solution: md`$x^2 + 8x + 16 = (x+4)^2$. Then $(x+4)^2 = 36$, so $x + 4 = 6$ and $x = 2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Completing the square", tex: "x^2 + bx + \\left(\\tfrac b2\\right)^2 = \\left(x + \\tfrac b2\\right)^2" },
      { name: "Recipe for a square and roots equal a number", tex: "x = \\sqrt{\\left(\\tfrac b2\\right)^2 + c} - \\tfrac b2 \\quad (x^2 + bx = c)" },
      { name: "Two roots case", tex: "x = \\tfrac b2 \\pm \\sqrt{\\left(\\tfrac b2\\right)^2 - c} \\quad (x^2 + c = bx)", note: "Real answers need the part under the root to be at least 0." },
    ],
    keyIdeas: [
      "Al-jabr moves a subtracted part to the other side; al-muqabala cancels equal parts.",
      "Do the same thing to both sides to keep the equation balanced.",
      "He sorted squared-unknown equations into six types, because he had only positive numbers.",
      "His proofs were geometric: complete the square by adding a missing corner.",
    ],
    pitfalls: [
      "He did not use the letter $x$; the symbolic form is modern.",
      "Do not forget to subtract the half of the roots at the end.",
      "The book is the source of the word 'algebra', but equations were solved long before it.",
    ],
  },
  glossary: [
    { term: "al-jabr", plain: "Moving a subtracted part to the other side of an equation so it becomes positive.", definition: "One of the two basic operations in al-Khwarizmi's method: restoring a negative term to the other side as a positive term.", etymology: "Arabic jabara, 'to restore, set a broken bone'.", origin: "Name used in the title of al-Khwarizmi's book, c. 820 CE; it became the word 'algebra' in Latin." },
    { term: "al-muqabala", plain: "Cancelling equal amounts from both sides of an equation.", definition: "The second basic operation in al-Khwarizmi's method: balancing by removing like terms from both sides.", etymology: "Arabic, from qabala, 'to face, to oppose'." },
    { term: "six types of al-Khwarizmi", plain: "The six kinds of squared-unknown equation he sorted problems into, using only positive numbers.", definition: "His classification: squares equal roots, squares equal a number, roots equal a number, and the three mixed cases of squares, roots and a number.", origin: "Al-Khwarizmi, c. 820 CE." },
    { term: "mal", plain: "Al-Khwarizmi's word for the squared unknown.", definition: "The Arabic term for the square of the unknown, literally 'wealth' or 'property', in the six types of equation.", etymology: "Arabic mal, 'wealth, property'.", origin: "Used by al-Khwarizmi, c. 820 CE." },
  ],
});
