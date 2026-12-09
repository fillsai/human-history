import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "egyptian-fractions",
  title: "Egyptian Fractions",
  strand: "numbers",
  era: "rivers",
  year: -1650,
  yearNote: "Rhind Mathematical Papyrus, copied by the scribe Ahmes c. 1650 BCE from an older text.",
  origin: "Egyptian scribes (Rhind Papyrus)",
  prerequisites: ["arithmetic-basics"],
  difficulty: 2,
  summary: "Every fraction as a sum of distinct unit fractions, and a greedy algorithm that always works.",
  minutes: 20,
  objectives: [
    "Write simple fractions as sums of distinct unit fractions.",
    "Apply the greedy (Fibonacci–Sylvester) algorithm.",
    "Explain why sharing loaves motivated the system.",
  ],
  lesson: md`
> **In simple words.** Egyptian scribes wrote most fractions as sums of different fractions that each have 1 on top. For example, seven eighths is a half plus a quarter plus an eighth. There is a step-by-step method that always works for any fraction.

## Fractions as shares

How do you share 7 loaves among 8 people? Today we say each person gets $\tfrac78$ of a loaf. An Egyptian scribe thought in **unit fractions**, which are fractions with 1 on top, such as $\tfrac12$ or $\tfrac1{16}$.

The scribe wrote each share as a sum of *different* unit fractions:

$$\frac78 = \frac12 + \frac14 + \frac18.$$

Here is how it works. Cut four loaves in half, two loaves in quarters, and one loaf in eighths. Each person then gets a half, a quarter and an eighth.

The Egyptians had special signs for $\tfrac23$ (and sometimes $\tfrac34$). Every other fraction was a sum of different unit fractions.

The **Rhind Mathematical Papyrus** is now in the British Museum. It starts with a table that gives $\tfrac2n$ for every odd $n$ from 3 to 101. Here are three entries:

$$\frac25 = \frac13 + \frac1{15}, \qquad \frac27 = \frac14 + \frac1{28}, \qquad \frac29 = \frac16 + \frac1{18}.$$

Check the first: $\tfrac13 + \tfrac1{15} = \tfrac5{15} + \tfrac1{15} = \tfrac6{15} = \tfrac25$.

## The Eye of Horus

The parts of the Eye of Horus symbol stood for $\tfrac12, \tfrac14, \tfrac18, \tfrac1{16}, \tfrac1{32}$ and $\tfrac1{64}$. They were used to measure grain. Together they make $\tfrac{63}{64}$, not 1. The missing $\tfrac1{64}$ was said to be supplied by the god Thoth.

## The greedy method

Can every fraction be written as a sum of different unit fractions? Yes. A simple method called the **greedy method** always works. Fibonacci described it in 1202, and Sylvester found it again in 1880.

1. Take the biggest unit fraction that is not larger than your fraction.
2. Subtract it. The leftover is a smaller fraction.
3. Repeat until the leftover is itself a unit fraction.

Try it on $\tfrac4{13}$. The biggest unit fraction that fits is $\tfrac14$, because $\tfrac13$ is too big. The leftover is $\tfrac4{13} - \tfrac14 = \tfrac{16}{52} - \tfrac{13}{52} = \tfrac3{52}$.

Next the biggest unit fraction that fits into $\tfrac3{52}$ is $\tfrac1{18}$. The leftover is $\tfrac3{52} - \tfrac1{18} = \tfrac{54}{936} - \tfrac{52}{936} = \tfrac2{936} = \tfrac1{468}$. That is a unit fraction, so we stop:

$$\frac4{13} = \frac14 + \frac1{18} + \frac1{468}.$$

The method always stops because the top number of the leftover gets smaller at every step. The result is not always the nicest answer. The scribes often picked tidier splits by hand.

> **Try it.** Show that $\tfrac56 = \tfrac12 + \tfrac13$. Hint: use the common bottom number 6.

:::detailed
### Writing the greedy step with symbols

Start with $\tfrac ab$. Let $c$ be the smallest whole number with $\tfrac1c \le \tfrac ab$. This is $c = \lceil b/a \rceil$, which means $b/a$ rounded up. The leftover is

$$\frac ab - \frac1c = \frac{ac - b}{bc}.$$

Since $c < b/a + 1$, we get $ac - b < a$. So the new top number is smaller than $a$, and the process must finish.

### Short answers are hard to find

Greedy can give huge numbers. For $\tfrac5{121}$ the last bottom number has 25 digits. Finding short or neat representations is still a topic of research. A famous open question is the Erdős–Straus conjecture. It asks whether $\tfrac4n$ is always a sum of three unit fractions, for every whole number $n$ of at least 2.

### The Eye of Horus is a geometric series

The Eye pieces each halve the one before. Their sum is $1 - \tfrac1{64} = \tfrac{63}{64}$. Adding more pieces in the same pattern would get as close to 1 as you like, but never reach it.
:::

## Quick check

1. What is $\tfrac12 + \tfrac16$? ||| $\tfrac36 + \tfrac16 = \tfrac46 = \tfrac23$.
2. Is $\tfrac13 + \tfrac13$ a valid Egyptian way to write $\tfrac23$ as a sum of unit fractions? ||| No. A sum of this kind may not repeat a unit fraction.
3. What is the first greedy step for $\tfrac37$? ||| $\tfrac13$ is the biggest unit fraction that fits, since $\tfrac13 < \tfrac37$ but $\tfrac12 > \tfrac37$.
`,
  problems: [
    {
      id: "ef-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $\dfrac12 + \dfrac13 + \dfrac16$.`,
      answer: 1,
      hints: ["Use the common denominator 6."],
      solution: md`$\dfrac36 + \dfrac26 + \dfrac16 = \dfrac66 = 1$.`,
    },
    {
      id: "ef-27",
      kind: "numeric",
      level: 2,
      prompt: md`The Rhind table gives $\dfrac27 = \dfrac14 + \dfrac1x$. Find $x$.`,
      answer: 28,
      hints: ["Compute $\\frac27 - \\frac14$ using denominator 28."],
      solution: md`$\dfrac27 - \dfrac14 = \dfrac{8}{28} - \dfrac{7}{28} = \dfrac1{28}$, so $x = 28$.`,
    },
    {
      id: "ef-215",
      kind: "numeric",
      level: 2,
      prompt: md`The Rhind table gives $\dfrac2{15} = \dfrac1{10} + \dfrac1x$. Find $x$.`,
      answer: 30,
      hints: ["Subtract using the common denominator 30."],
      solution: md`$\dfrac2{15} - \dfrac1{10} = \dfrac4{30} - \dfrac3{30} = \dfrac1{30}$, so $x=30$. (The greedy choice would start with $\tfrac18$; the scribe preferred this decomposition for its simpler denominators.)`,
    },
    {
      id: "ef-valid",
      kind: "choice",
      level: 1,
      prompt: md`Which is a valid Egyptian fraction representation of $\tfrac34$ (distinct unit fractions)?`,
      options: ["$\\tfrac12 + \\tfrac14$", "$\\tfrac14 + \\tfrac14 + \\tfrac14$", "$3 \\times \\tfrac14$", "$\\tfrac12 + \\tfrac12 - \\tfrac14$"],
      correct: 0,
      hints: ["Unit fractions must be different and only added."],
      solution: md`$\tfrac12 + \tfrac14 = \tfrac34$ uses two distinct unit fractions. The others repeat a fraction or use subtraction or multiplication.`,
    },
    {
      id: "ef-loaves",
      kind: "numeric",
      level: 2,
      prompt: md`Seven loaves are shared among 8 people as $\tfrac78 = \tfrac12 + \tfrac14 + \tfrac18$. Each person's smallest piece is $\tfrac1d$ of a loaf. Find $d$.`,
      answer: 8,
      hints: ["Which of the three pieces is smallest?"],
      solution: md`The pieces are halves, quarters and eighths. The smallest is $\tfrac18$, so $d = 8$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Greedy step", tex: "\\frac ab \\to \\frac1c,\\ c=\\lceil b/a \\rceil;\\ \\text{remainder } \\frac{ac-b}{bc}" },
      { name: "Eye of Horus sum", tex: "\\tfrac12+\\tfrac14+\\tfrac18+\\tfrac1{16}+\\tfrac1{32}+\\tfrac1{64}=\\tfrac{63}{64}" },
      { name: "Rhind 2/n examples", tex: "\\tfrac25=\\tfrac13+\\tfrac1{15},\\ \\tfrac27=\\tfrac14+\\tfrac1{28},\\ \\tfrac29=\\tfrac16+\\tfrac1{18}" },
    ],
    keyIdeas: [
      "A unit fraction has numerator 1; Egyptian fractions use distinct unit fractions.",
      "Every positive rational has an Egyptian fraction representation (greedy algorithm).",
      "Representations are not unique, and the greedy one is not always shortest.",
    ],
    pitfalls: ["Repeating a unit fraction is not allowed.", "Always check by summing back to the original fraction."],
  },
  glossary: [
    { term: "fraction", plain: "A number that tells you how many equal parts of a whole you have.", definition: "A number written as a part of a whole.", etymology: "Latin fractio, 'a breaking', from frangere, 'to break'." },
    { term: "numerator", plain: "The top number of a fraction, which counts how many parts you have.", definition: "The top number of a fraction; it counts the parts.", etymology: "Latin numerator, 'one who counts'." },
    { term: "denominator", plain: "The bottom number of a fraction, which tells the size of each part.", definition: "The bottom number; it names the size of the parts.", etymology: "Latin denominare, 'to name'." },
  ],
});
