import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "linear-equations-false-position",
  title: "Linear Equations by False Position",
  strand: "algebra",
  era: "rivers",
  year: -1650,
  yearNote: "Rhind Mathematical Papyrus, copied c. 1650 BCE from an older text (c. 1850 BCE).",
  origin: "Egyptian scribes (Rhind Papyrus)",
  prerequisites: ["egyptian-fractions"],
  difficulty: 2,
  summary: "Solve 'aha' problems by guessing a value and scaling the result.",
  minutes: 22,
  objectives: [
    "Explain how a wrong guess can be scaled to the right answer.",
    "Compute the solution of problems like 'a heap and a part of it make a total' by false position.",
    "Use the scaling rule to say when false position works and when it fails.",
  ],
  lesson: md`
> **In simple words.** False position solves a puzzle by guessing. You pick an easy number, test it, and see how far off the result is. Then you scale your guess by the same amount. Egyptian scribes used this about 3,600 years ago for puzzles about an unknown "heap."

## A puzzle about a heap

Here is a puzzle. *A heap and half of the heap together make 12. How big is the heap?*

Today we write $x + \tfrac12 x = 12$ and solve for the unknown $x$. The Egyptian scribes had no letters for unknowns. They used a word that we write as *aha*, which means "heap" or "quantity." So these are called **aha problems**.

The scribes used a trick. Guess an easy number for the heap. Make it 2, because half of 2 is a whole number.

- Test the guess: a heap of 2 plus half of it is $2 + 1 = 3$.
- We wanted 12, but we got 3. So the result is too small.
- How many times bigger is 12 than 3? It is $12 \div 3 = 4$ times.
- So multiply the guess by 4: the heap is $2 \times 4 = 8$.

Check: $8 + 4 = 12$. It works.

## Why scaling works

Notice what the puzzle does to the heap. It makes "the heap plus half the heap," which is always one and a half times the heap. If you double the heap, the result doubles. If you make the heap 4 times bigger, the result is 4 times bigger.

This steady growth is the reason the trick works. The result is in the same proportion (the same ratio) as the heap. So if your guess gives a result that is 4 times too small, the heap must be 4 times bigger than the guess.

That is why the guess does not need to be close. A guess of 10 works too: $10 + 5 = 15$. We want 12, and $12 \div 15 = \tfrac45$. Then $10 \times \tfrac45 = 8$. We get the same answer.

## A problem from the Rhind Papyrus

The **Rhind Mathematical Papyrus** is a scroll about 5 metres long. A scribe called Ahmes copied it around 1650 BCE, and he says he copied from an older text. It holds 84 problems, and a handful of them are solved by false position.

One of them, usually numbered 24, asks for a heap such that the heap plus one seventh of it is 19.

Take the guess 7, because a seventh of 7 is a whole number.

- The guess gives $7 + 1 = 8$.
- We want 19, so the scale factor is $19 \div 8$.
- The heap is $7 \times \tfrac{19}{8} = \tfrac{133}{8}$.

As a decimal, $\tfrac{133}{8} = 16.625$, and $16.625 = 16 + \tfrac12 + \tfrac18$. The scribe wrote the answer as $16 + \tfrac12 + \tfrac18$, using the Egyptian way of writing fractions as sums of unit fractions.

Check: one seventh of $\tfrac{133}{8}$ is $\tfrac{19}{8}$. Then $\tfrac{133}{8} + \tfrac{19}{8} = \tfrac{152}{8} = 19$. It works.

> **Try it.** A heap and a third of it make 16. Guess 3, which gives $3 + 1 = 4$. How many times is 16 bigger than 4? Multiply 3 by that number to find the heap, then check it.

## When it works and when it does not

False position needs the puzzle to scale: doubling the heap must double the result. That holds for "a heap plus a part of itself," or "a heap times a number."

It does not work for a puzzle like "a heap plus 5 makes 12." If the heap doubles, the result does not double, because the 5 stays the same. A guess of 2 gives 7, and the ratio $12 \div 7$ gives a wrong answer. For puzzles like that, you have to take off the fixed 5 first, leaving a heap of 7.

Later cultures extended the idea. The method of **double false position** uses two guesses, and it handles the cases with a fixed part. We meet it again in Chinese and medieval European texts.

:::detailed
### Why the rule is exactly right

Suppose the puzzle is a rule $f$ that turns a heap $x$ into a result $f(x)$, and that $f$ is proportional: $f(x) = kx$ for some fixed number $k \neq 0$. The puzzle asks for $x$ with $f(x) = b$.

Take any guess $g$ and compute $r = f(g) = kg$. The answer is

$$x = \frac{b}{k} = g\cdot\frac{b}{kg} = g\cdot\frac{b}{r}.$$

So $x = g \times (b \div r)$. This is exactly the scribes' rule: multiply the guess by the target divided by the result. It needs $r \neq 0$, which holds for any non-zero guess when $k \neq 0$.

**Example with the formula.** For "a heap plus one seventh is 19," we have $k = 1 + \tfrac17 = \tfrac87$, $b = 19$ and $x = 19 \div \tfrac87 = \tfrac{133}{8}$. This matches the guess-7 answer.

**If there is a fixed part.** If $f(x) = kx + c$ with $c \neq 0$, then $f(2x) \neq 2f(x)$ in general, and the one-guess rule fails. Subtract $c$ first to get $kx = b - c$, then use false position. Double false position, with two guesses $g_1, g_2$ and results $r_1, r_2$, gives $x = \dfrac{g_1(r_2 - b) - g_2(r_1 - b)}{r_2 - r_1}$ for any rule of the form $kx + c$.

**History caveats.** The Rhind Papyrus is dated by its own text, which names a king and says it copies a work from the time of Amenemhat III. Egyptologists disagree on how much of the content was the scribe's own. The problems nearest to numbers 24 to 27 are generally described as false position, but how the scribes thought about the method is not recorded; we only have their worked steps. The name "false position" is Latin (*regula falsi*) and is much later than the Egyptians.
:::

## Quick check

1. A heap and half of itself make 21. Guess 2, which gives 3. What is the heap? ||| $21 \div 3 = 7$, so the heap is $2 \times 7 = 14$. Check: $14 + 7 = 21$.
2. A guess for a heap puzzle gives a result 5 times too small. By what do you multiply the guess? ||| By 5.
3. Does one-guess false position solve "a heap plus 3 makes 10"? ||| No. The fixed 3 breaks the proportion; take away 3 first and the heap is 7.
`,
  problems: [
    {
      id: "linear-equations-false-position-half",
      kind: "numeric",
      level: 1,
      prompt: md`A heap and half of the heap make 12. Find the heap.`,
      answer: 8,
      hints: ["Guess 2. What does the puzzle give for a heap of 2?", "Scale the guess by $12$ divided by that result."],
      solution: md`Guess 2: $2 + 1 = 3$. Scale: $12 \div 3 = 4$, so the heap is $2 \times 4 = 8$. Check: $8 + 4 = 12$.`,
    },
    {
      id: "linear-equations-false-position-third",
      kind: "numeric",
      level: 1,
      prompt: md`A heap and one third of it make 16. Find the heap.`,
      answer: 12,
      hints: ["Guess 3, so that a third is a whole number."],
      solution: md`Guess 3: $3 + 1 = 4$. Scale: $16 \div 4 = 4$, so the heap is $3 \times 4 = 12$. Check: $12 + 4 = 16$.`,
    },
    {
      id: "linear-equations-false-position-fifth",
      kind: "numeric",
      level: 2,
      prompt: md`A heap and one fifth of it make 18. Find the heap.`,
      answer: 15,
      hints: ["Guess 5.", "The guess gives 6."],
      solution: md`Guess 5: $5 + 1 = 6$. Scale: $18 \div 6 = 3$, so the heap is $5 \times 3 = 15$. Check: $15 + 3 = 18$.`,
    },
    {
      id: "linear-equations-false-position-fails",
      kind: "choice",
      level: 2,
      prompt: "Which puzzle can NOT be solved by one-guess false position, scaling the result of the guess?",
      options: [
        "A heap and half of it make 12.",
        "Three times a heap is 21.",
        "A heap plus 5 makes 12.",
        "A quarter of a heap is 3.",
      ],
      correct: 2,
      hints: ["If you double the heap, does the result always double?"],
      solution: md`False position needs the result to double when the heap doubles. In "heap plus 5" the fixed 5 does not double, so scaling fails. The other three are proportional.`,
    },
    {
      id: "linear-equations-false-position-rhind24",
      kind: "numeric",
      level: 3,
      prompt: md`Rhind problem 24: a heap and one seventh of it make 19. Find the heap as a decimal, rounded to 2 decimals.`,
      answer: 16.625,
      tolerance: 0.01,
      hints: ["Guess 7; it gives 8.", "The scale factor is $19/8$."],
      solution: md`Guess 7 gives $7+1=8$. Heap $=7\cdot\tfrac{19}{8}=\tfrac{133}{8}=16.625$, about 16.63. In Egyptian form, $16+\tfrac12+\tfrac18$.`,
    },
    {
      id: "linear-equations-false-position-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`A puzzle turns a heap into a result in proportion to it. A guess $g$ gives result $r$, and the target is $b$. Write the heap in terms of $g$, $r$ and $b$.`,
      answer: "g*b/r",
      variables: ["g", "r", "b"],
      hints: ["The scale factor is the target divided by the result."],
      solution: md`The guess must be scaled by $b \div r$, so the heap is $g \cdot \dfrac{b}{r}$. Example: $g=2$, $r=3$, $b=12$ gives $2\cdot 4 = 8$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "False position rule", tex: "x = g\\cdot\\frac{b}{r}", note: "g = guess, r = result of the guess, b = target." },
      { name: "Heap plus a part", tex: "x + \\tfrac1n x = b \\;\\Rightarrow\\; x = \\frac{n\\,b}{n+1}" },
      { name: "Rhind problem 24", tex: "x+\\tfrac17x=19 \\;\\Rightarrow\\; x=\\tfrac{133}{8}" },
    ],
    keyIdeas: [
      "A wrong guess still tells you the scale factor: target divided by result.",
      "It works because the puzzle is proportional: doubling the heap doubles the result.",
      "Pick a guess that makes the parts whole numbers, such as 7 for a seventh.",
      "Aha problems were solved in words, with no letters for unknowns.",
    ],
    pitfalls: [
      "One-guess false position fails when a fixed number is added, as in 'heap plus 5'.",
      "Scale the guess by target divided by result, not target minus result.",
    ],
  },
  glossary: [
    { term: "false position", plain: "A way to solve a puzzle by guessing a number and then scaling it.", definition: "A method of solving a proportional equation: guess, compute the result, and multiply the guess by target over result.", etymology: "Latin regula falsi, 'rule of the false'.", origin: "The Latin name is medieval; the same idea appears in the Rhind Papyrus." },
    { term: "aha problem", plain: "A puzzle from Egypt that asks for an unknown quantity called a heap.", definition: "An Egyptian problem whose unknown is called aha, 'heap' or 'quantity'; the Rhind Papyrus has many." },
    { term: "Rhind Mathematical Papyrus", plain: "An Egyptian scroll of maths problems copied around 1650 BCE.", definition: "An Egyptian scroll of 84 problems, copied by the scribe Ahmes from an older work.", origin: "Named after the Scottish collector Alexander Henry Rhind, who bought it at Luxor in 1858." },
    { term: "scale factor", plain: "The number you multiply by to make something bigger or smaller in the same proportion.", definition: "The multiplier that takes one quantity to another in proportion, here target divided by result." },
  ],
});
