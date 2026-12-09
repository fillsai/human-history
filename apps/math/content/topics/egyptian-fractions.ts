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
## Fractions as shares

How do you share 7 loaves among 8 people? A modern answer is "$\tfrac78$ each". An Egyptian scribe thought in terms of **unit fractions**, those with numerator 1, and wrote each share as a sum of *different* unit fractions:

$$\frac78 = \frac12 + \frac14 + \frac18.$$

Cut four loaves in half, two in quarters, one in eighths: each person gets a half, a quarter and an eighth. The only exception the Egyptians used for non-unit fractions was $\tfrac23$ (and sometimes $\tfrac34$), which had special signs.

The **Rhind Mathematical Papyrus** (now in the British Museum) opens with a table of $\tfrac2n$ for every odd $n$ from 3 to 101, each expressed as a sum of distinct unit fractions, for example

$$\frac25 = \frac13 + \frac1{15}, \qquad \frac27 = \frac14 + \frac1{28}, \qquad \frac29 = \frac16 + \frac1{18}.$$

Check the first: $\tfrac13 + \tfrac1{15} = \tfrac5{15} + \tfrac1{15} = \tfrac6{15} = \tfrac25$. ✔

## The Eye of Horus

The parts of the Eye of Horus symbol stood for $\tfrac12, \tfrac14, \tfrac18, \tfrac1{16}, \tfrac1{32}, \tfrac1{64}$, used for measures of grain. They add to $\tfrac{63}{64}$, not 1; the missing $\tfrac1{64}$ was said to be supplied by Thoth. It is also a geometric series, a theme returning later.

## The greedy algorithm

Is every positive fraction a sum of distinct unit fractions? Yes, and a simple procedure shows it. In 1202 Fibonacci described it (and Sylvester rediscovered it in 1880):

1. Given $\tfrac ab$, take the largest unit fraction not exceeding it, $\tfrac1c$ with $c = \lceil b/a \rceil$.
2. Subtract: $\tfrac ab - \tfrac1c$ is a fraction with a smaller numerator.
3. Repeat until the remainder is a unit fraction.

Example for $\tfrac4{13}$: $\lceil 13/4\rceil = 4$, remainder $\tfrac4{13}-\tfrac14 = \tfrac3{52}$. Next $\lceil 52/3 \rceil = 18$, remainder $\tfrac3{52}-\tfrac1{18} = \tfrac{2}{936} = \tfrac1{468}$. So

$$\frac4{13} = \frac14 + \frac1{18} + \frac1{468}.$$

The numerator strictly decreases each step, so the process terminates. The result is not always the *nicest* decomposition: for $\tfrac5{121}$ the greedy algorithm ends with a denominator of 25 digits, so finding short representations is still an active research area. A famous open question, the Erdős–Straus conjecture, asks whether $\tfrac4n$ is always a sum of three unit fractions.

> **Try it.** Show that $\tfrac56 = \tfrac12 + \tfrac13$.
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
    { term: "fraction", definition: "A number written as a part of a whole.", etymology: "Latin fractio, 'a breaking', from frangere, 'to break'." },
    { term: "numerator", definition: "The top number of a fraction; it counts the parts.", etymology: "Latin numerator, 'one who counts'." },
    { term: "denominator", definition: "The bottom number; it names the size of the parts.", etymology: "Latin denominare, 'to name'." },
  ],
});
