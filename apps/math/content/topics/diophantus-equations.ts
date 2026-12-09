import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "diophantus-equations",
  title: "Diophantine Equations",
  strand: "discrete",
  era: "greece",
  year: 250,
  yearNote: "Arithmetica, c. 250 CE; Diophantus' dates are uncertain (c. 200-300 CE).",
  origin: "Diophantus of Alexandria",
  prerequisites: ["linear-equations-false-position"],
  difficulty: 3,
  summary: "Seeking integer or rational solutions to polynomial equations.",
  minutes: 28,
  objectives: [
    "Explain how a puzzle that asks for whole-number or fraction answers differs from an ordinary equation.",
    "Compute all positive whole-number solutions of a linear equation such as 3x + 5y = 47.",
    "Use Diophantus' trick of a clever substitution to split a number or a square into parts.",
  ],
  lesson: md`
> **In simple words.** Some number puzzles only make sense when the answers are whole numbers or fractions. Diophantus of Alexandria collected many such puzzles in a book called the Arithmetica. He usually hunted for one good answer, not all of them, and he used short symbols for the unknown number.

## Exact change, not any answer

Suppose you have coins worth 3 and 5, and you want to pay exactly 47. How many of each coin can you use? You cannot use half a coin, so only whole numbers count.

Write $x$ for the number of 3-coins and $y$ for the number of 5-coins. Then
$$3x + 5y = 47.$$
In school you could pick any $x$ and solve for $y$. Here the extra rule changes everything: both $x$ and $y$ must be whole numbers, and not negative.

An equation with such a rule is now called a **Diophantine equation** (a puzzle where only whole-number or fraction answers are allowed). The name honours Diophantus, although the whole-number rule is a later habit. He mostly accepted positive fractions too.

## Who was Diophantus?

Diophantus lived in Alexandria in Roman Egypt. We know almost nothing about his life. The usual guess is that he wrote around 250 CE, but historians say he could be a generation or two earlier or later.

His main work is the **Arithmetica**. Only part of it survives. It is a list of problems, each with a worked answer for particular numbers. Diophantus rarely states general rules. He shows a method on one example and lets the reader see the pattern.

He also used a short abbreviation for the unknown number and for its powers. This is sometimes called "syncopated" algebra, halfway between full words and modern symbols. The details of his notation come to us through later copies, so we describe it loosely.

## Worked example: finding all the coin answers

Take $3x + 5y = 47$ and find every answer with $x \ge 0$ and $y \ge 0$.

First, find one answer by trying small values of $y$. If $y = 1$, then $3x = 42$, so $x = 14$. That works.

Now see how to get others. Taking away five 3-coins gives 15. Adding three 5-coins gives 15 too. So we can trade $5$ of the 3-coins for $3$ of the 5-coins and the total stays 47. That moves us from $(14, 1)$ to $(9, 4)$, then to $(4, 7)$.

One more trade would need $x = -1$, which is not allowed. So there are exactly three answers:

| $x$ | $y$ | check |
|---|---|---|
| 14 | 1 | $42 + 5 = 47$ |
| 9 | 4 | $27 + 20 = 47$ |
| 4 | 7 | $12 + 35 = 47$ |

> **Try it.** Use the same trading idea on $2x + 3y = 20$. Find one answer, then find all of them with $x, y \ge 0$. There are four.

## A Diophantus-style trick

Many Arithmetica problems are of this kind: split 10 into two parts whose squares add to 52.

A beginner would call the parts $x$ and $10 - x$. Diophantus did something smarter. The parts average 5, so he wrote them as $5 + s$ and $5 - s$, where $s$ is half their difference.

Then the squares add up to
$$(5+s)^2 + (5-s)^2 = 50 + 2s^2.$$
The middle terms cancel. Setting this equal to 52 gives $2s^2 = 2$, so $s = 1$. The parts are 6 and 4. Check: $36 + 16 = 52$.

The lesson is that a good choice of unknown can make a hard-looking problem short.

## Splitting a square into two squares

One famous problem asks: split the square number 16 into two squares. The two squares do not have to be whole numbers. Fractions are fine.

Diophantus took the first square to be $x^2$. He took the other to be $(2x - 4)^2$. The odd-looking 4 is chosen so that the number 16 ends up as the square of 4. Then
$$x^2 + (2x-4)^2 = 16.$$
Expanding gives $5x^2 - 16x + 16 = 16$, so $5x^2 = 16x$ and $x = \tfrac{16}{5}$. The other number is $2x - 4 = \tfrac{12}{5}$.

Check it: $\left(\tfrac{16}{5}\right)^2 + \left(\tfrac{12}{5}\right)^2 = \tfrac{256 + 144}{25} = \tfrac{400}{25} = 16$.

So $16 = \tfrac{256}{25} + \tfrac{144}{25}$. This is the same as saying $\tfrac{16}{5}, \tfrac{12}{5}, 4$ is a right triangle with fractional sides. Multiply by 5 and you get the whole numbers 16, 12, 20, which is just 4, 3, 5 scaled by 4.

:::detailed
### Details and cautions

**Linear equations in general.** The equation $ax + by = c$ with whole numbers $a, b, c$ has a whole-number solution exactly when $\gcd(a, b)$ divides $c$. For example, $2x + 4y = 7$ has none, because the left side is always even. If $(x_0, y_0)$ is one solution and $d = \gcd(a,b)$, then all whole-number solutions are
$$x = x_0 + \tfrac{b}{d}t, \qquad y = y_0 - \tfrac{a}{d}t, \qquad t \in \mathbb{Z}.$$
For $3x + 5y = 47$ this is $x = 14 + 5t$, $y = 1 - 3t$. Positivity restricts $t$ to $-2 \le t \le 0$, giving the three answers above. Diophantus himself did not treat this linear case in this way; the general whole-number method came later.

**Rational parametrisation.** Diophantus' trick for $x^2 + y^2 = a^2$ is a special case of a method that works for any rational point on a circle. Draw a line of slope $m$ through the known point $(0, -a)$. Substituting into $x^2+y^2=a^2$ gives the second intersection at $x = \tfrac{2a m}{1+m^2}$, $y = \tfrac{a(m^2-1)}{1+m^2}$. If $m$ is rational, so is the point. Taking $a = 4$ and $m = 2$ gives $\left(\tfrac{16}{5}, \tfrac{12}{5}\right)$, matching the one found above. Diophantus did not draw this picture; it is a modern way to see why his method always works.

**Rational versus integer.** Diophantus asked for positive rational answers. Later mathematicians, especially Fermat in the 1600s, turned attention to integer answers. Today a "Diophantine equation" usually means a polynomial equation where integer answers are wanted. The two questions can be very different.

**Fermat's note.** Bachet published a Greek-Latin edition of the Arithmetica in 1621. Fermat's copy had notes in the margins. Next to the problem of splitting a square into two squares, he wrote that doing this for cubes or higher powers is impossible. This is the famous statement later called Fermat's Last Theorem. It was only proved in the 1990s, by Andrew Wiles with help from Richard Taylor.

**Hilbert's tenth problem.** In 1900 Hilbert asked for a general procedure to decide whether any Diophantine equation has an integer solution. After work by Davis, Putnam and Robinson, Matiyasevich showed in 1970 that no such procedure exists. So the field is not just old puzzles. It has hard limits.

**What is hedged.** We do not know Diophantus' dates well, and the Arithmetica survives in an incomplete form, with several Greek books and some more that came to us in Arabic. Which problems are his own and which were added by later copyists is partly uncertain.
:::

## Quick check

1. Find all pairs of non-negative whole numbers with $2x + 3y = 12$. ||| $(0,4)$, $(3,2)$ and $(6,0)$. Check: $0+12$, $6+6$, $12+0$ all equal 12.
2. Split 20 into two numbers whose difference is 6. ||| Write them as $10 + 3$ and $10 - 3$. The numbers are 13 and 7, which add to 20 and differ by 6.
3. Why can $2x + 4y = 7$ not have whole-number answers? ||| The left side $2x + 4y = 2(x + 2y)$ is always even, but 7 is odd. So no whole-number pair works.
`,
  problems: [
    {
      id: "diophantus-equations-sum-squares",
      kind: "numeric",
      level: 1,
      prompt: md`Split 10 into two parts whose squares add to 52, as in the lesson. What is the larger part?`,
      answer: 6,
      hints: ["Write the parts as $5+s$ and $5-s$.", "The squares add to $50 + 2s^2$."],
      solution: md`With parts $5+s$ and $5-s$: $(5+s)^2+(5-s)^2 = 50+2s^2 = 52$, so $s = 1$. The parts are 6 and 4. Check: $36+16 = 52$. The larger part is 6.`,
    },
    {
      id: "diophantus-equations-coin-count",
      kind: "numeric",
      level: 2,
      prompt: md`How many pairs $(x, y)$ of whole numbers with $x \ge 0$ and $y \ge 0$ satisfy $3x + 5y = 47$?`,
      answer: 3,
      hints: ["Try $y = 0, 1, 2, \\ldots, 9$ and see when $47 - 5y$ is a multiple of 3.", "If one pair works, trading five 3-coins for three 5-coins gives another."],
      solution: md`We need $47 - 5y$ divisible by 3. That happens for $y = 1, 4, 7$ (giving $x = 14, 9, 4$). Other values $y = 0,2,3,5,6,8,9$ fail. So there are 3 pairs.`,
    },
    {
      id: "diophantus-equations-allowed",
      kind: "choice",
      level: 1,
      prompt: md`Which kinds of answers did Diophantus usually accept in the Arithmetica?`,
      options: [
        "Only whole numbers",
        "Positive whole numbers and positive fractions",
        "Any negative numbers",
        "Any real number, including ones such as $\\sqrt2$",
      ],
      correct: 1,
      hints: ["Recall the split of 16 into $\\tfrac{256}{25}$ and $\\tfrac{144}{25}$."],
      solution: md`He looked for positive rational numbers (whole numbers and fractions). Problems with answers like $\tfrac{16}{5}$ are typical, so "only whole numbers" is too narrow, and he did not treat negative numbers as answers.`,
    },
    {
      id: "diophantus-equations-square-split",
      kind: "symbolic",
      level: 2,
      prompt: md`In splitting 16 into two squares, put $y = 2x - 4$ into $x^2 + y^2 - 16$ and expand. Enter the simplified expression in $x$.`,
      answer: "5*x^2-16*x",
      variables: ["x"],
      hints: ["Expand $(2x-4)^2 = 4x^2 - 16x + 16$.", "Then add $x^2$ and subtract 16."],
      solution: md`$x^2 + (2x-4)^2 - 16 = x^2 + 4x^2 - 16x + 16 - 16 = 5x^2 - 16x$. Setting this to 0 gives $x = \tfrac{16}{5}$.`,
    },
    {
      id: "diophantus-equations-other-square",
      kind: "numeric",
      level: 2,
      prompt: md`In the same problem $x = \tfrac{16}{5}$. Find the other number $y = 2x - 4$ as a decimal.`,
      answer: 2.4,
      hints: ["$2x = \\tfrac{32}{5}$."],
      solution: md`$y = 2\cdot\tfrac{16}{5} - 4 = \tfrac{32}{5} - \tfrac{20}{5} = \tfrac{12}{5} = 2.4$.`,
    },
    {
      id: "diophantus-equations-parity",
      kind: "choice",
      level: 3,
      prompt: md`Which equation has no whole-number solution at all?`,
      options: ["$3x + 5y = 47$", "$4x + 6y = 10$", "$2x + 4y = 7$", "$x + y = 1$"],
      correct: 2,
      hints: ["Look at whether both sides can be even or odd.", "A common factor of the coefficients must divide the right side."],
      solution: md`In $2x + 4y = 7$ the left side equals $2(x+2y)$, which is even, but 7 is odd. The others have solutions: $(14,1)$, $(1,1)$, and $(1,0)$ respectively.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Linear Diophantine equation", tex: "ax + by = c", note: "Has whole-number solutions exactly when gcd(a, b) divides c." },
      { name: "General solution of ax + by = c", tex: "x = x_0 + \\tfrac{b}{d}t,\\quad y = y_0 - \\tfrac{a}{d}t,\\quad d = \\gcd(a,b)", note: "Here t is any whole number and (x_0, y_0) is one solution." },
      { name: "Diophantus' symmetric split", tex: "\\tfrac{S}{2} + s,\\ \\tfrac{S}{2} - s", note: "Two parts adding to S, with half-difference s." },
    ],
    keyIdeas: [
      "A Diophantine puzzle restricts the answers to whole numbers or fractions, which changes the problem.",
      "Diophantus gave worked examples with specific numbers, usually finding one answer.",
      "A good choice of unknown (such as 5 + s and 5 - s) shortens the algebra.",
      "Whole-number solutions of a linear equation come in a regular pattern, found by trading.",
    ],
    pitfalls: [
      "Solving for any real answer is not enough; you must check the answers are whole numbers or fractions as required.",
      "Diophantus himself looked for positive fractions; the whole-number emphasis came later.",
      "Finding one solution does not mean you have found all of them.",
    ],
  },
  glossary: [
    { term: "Diophantine equation", plain: "A puzzle equation in which only whole-number or fraction answers are allowed.", definition: "An equation, usually with polynomial sides, for which integer (or sometimes rational) solutions are sought.", origin: "The term honours Diophantus of Alexandria; its modern use for integer problems developed long after his time." },
    { term: "Arithmetica", plain: "The book of number problems that Diophantus wrote in Alexandria.", definition: "Diophantus' collection of problems with worked solutions, traditionally said to have had thirteen books, of which only part survives.", etymology: "Greek arithmetike, from arithmos, 'number'.", origin: "Written in Alexandria, probably around 250 CE; it was edited by Bachet in 1621." },
    { term: "syncopated algebra", plain: "A middle style of algebra that uses short abbreviations for the unknown but still mostly words.", definition: "A stage between rhetorical algebra (all words) and symbolic algebra (letters and signs), as seen in Diophantus.", etymology: "Greek syncope, 'a cutting short'.", origin: "The three-stage description (words, abbreviations, symbols) comes from the 19th-century historian Nesselmann." },
  ],
});
