import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "plimpton-322",
  title: "Plimpton 322 and Pythagorean Triples",
  strand: "discrete",
  era: "rivers",
  year: -1800,
  yearNote: "Plimpton 322 is dated to c. 1800 BCE on palaeographic grounds; the purpose of the table is debated.",
  origin: "Old Babylonian tablet",
  prerequisites: ["babylonian-sexagesimal","geometry-basics"],
  difficulty: 2,
  summary: "A clay tablet lists right triangles with whole-number sides, long before Pythagoras.",
  minutes: 25,
  objectives: [
    "Explain what Plimpton 322 is and why historians still argue about its purpose.",
    "Compute a Pythagorean triple from two whole numbers p and q.",
    "Use the square-corner rule to check whether a row of numbers is a right triangle.",
  ],
  lesson: md`
> **In simple words.** Plimpton 322 is a small clay tablet from ancient Babylon with a table of numbers. Many rows match right triangles whose sides are whole numbers, like 3, 4 and 5. The tablet is far older than Pythagoras. Historians still disagree about what it was for.

## A tablet in a museum drawer

Plimpton 322 is the catalogue name of a broken clay tablet. It belongs to the Plimpton collection at Columbia University in New York. It was written in **cuneiform** (wedge-shaped marks pressed into wet clay) by a scribe in southern Mesopotamia. Experts date it to about 1800 BCE, judging from the style of the handwriting.

The tablet holds a table with four columns and fifteen rows. The numbers are written in base 60, the Babylonian way of counting. Part of the tablet is broken off, and a few entries seem to contain copying slips.

Two of the columns are the interesting ones. In each row, one column gives a number we can call the **short side**. Another gives a number we can call the **diagonal**. The fourth column just counts the rows, from 1 to 15.

## Right triangles with whole-number sides

A right triangle has one square corner (a right angle). Call the two sides that meet at that corner $a$ and $b$. Call the longest side $c$. The square-corner rule says

$$a^2 + b^2 = c^2.$$

Three whole numbers that fit the rule are called a **Pythagorean triple**. The best known is $(3,4,5)$, because $9 + 16 = 25$.

Now look at the first row of the tablet. Its two numbers are 119 and 169, in modern writing. If 169 is the longest side and 119 is a short side, what is the missing side? Compute

$$169^2 - 119^2 = 28561 - 14161 = 14400.$$

Since $120^2 = 14400$, the missing side is 120. So row 1 is the triple $(119, 120, 169)$. It is a very flat triangle: the two short sides are almost equal.

The scribe never wrote 120 on the tablet. We have to fill it in.

## More rows, same pattern

Here are three of the rows, with the missing side filled in.

| Row | Short side | Missing side | Diagonal |
|---|---|---|---|
| 1 | 119 | 120 | 169 |
| 5 | 65 | 72 | 97 |
| 11 | 45 | 60 | 75 |

Check row 5: $65^2 + 72^2 = 4225 + 5184 = 9409 = 97^2$. It works.

Row 11 is a copy of the $(3,4,5)$ triangle made 15 times bigger: $3 \times 15 = 45$, $4 \times 15 = 60$, $5 \times 15 = 75$. Scaling every side by the same number always keeps the square corner.

## How can you make such triples?

You do not need luck to find triples. Pick two whole numbers $p > q$. Then

$$a = p^2 - q^2, \qquad b = 2pq, \qquad c = p^2 + q^2$$

is always a triple.

Try $p = 12$ and $q = 5$. Then $a = 144 - 25 = 119$, $b = 2 \times 12 \times 5 = 120$ and $c = 144 + 25 = 169$. That is exactly row 1 of the tablet.

Try $p = 9$ and $q = 4$. Then $a = 81 - 16 = 65$, $b = 72$ and $c = 81 + 16 = 97$. That is row 5.

So the tablet's rows are not random. Each one is a genuine right triangle, and a simple recipe can produce them.

> **Try it.** Pick $p = 2$ and $q = 1$. Work out $a$, $b$ and $c$ with the recipe. You should get the famous 3, 4, 5.

## Did Pythagoras discover this?

No. The scribes who wrote this tablet lived over a thousand years before Pythagoras. People often say Pythagoras found the square-corner rule. The tablet shows that Babylonian scribes knew about such triangles much earlier.

We should be careful, though. The tablet does not state the rule in words. It does not contain a proof. What the scribes understood, and how they thought about it, is partly guesswork.

## What was it for?

Nobody knows for sure. Here are the main ideas.

- Some historians think it was a list of numbers for working with angles, a kind of early trigonometry (the study of triangle angles and sides).
- Others think it was a teacher's list of examples, made so a teacher could set tidy problems with exact answers.
- A third idea is that the scribes used a clever recipe to generate the rows, and the table records the results.

These ideas disagree. The honest answer is that the purpose of the table is still debated.

:::detailed
### The recipe and why it works

Put $a = p^2 - q^2$ and $b = 2pq$ into the rule:

$$(p^2-q^2)^2 + (2pq)^2 = p^4 - 2p^2q^2 + q^4 + 4p^2q^2 = p^4 + 2p^2q^2 + q^4 = (p^2+q^2)^2.$$

So $c = p^2 + q^2$ always works. Every triple comes from this recipe once scaling is allowed (Euclid's *Elements* gives a version of the recipe). A triple is called **primitive** when its three numbers share no common factor above 1. Row 1, $(119,120,169)$, is primitive. Row 11 is not, since 15 divides all of 45, 60 and 75.

### The first column and the angle idea

The first surviving column, partly broken, holds a number that shrinks from about 1.98 at row 1 to about 1.39 at row 15. In modern terms it equals $(c/\text{long leg})^2$, where "long leg" is the longer of the two sides next to the square corner. Row 1 gives $(169/120)^2 \approx 1.9834$. Row 15 corresponds to the triple $(56, 90, 106)$, which is $(28,45,53)$ doubled. There the number is $(53/45)^2 \approx 1.3871$.

Because that column decreases steadily, the rows are ordered by how flat the triangle is. The angle opposite the short side runs from about 45 degrees down to about 32 degrees.

### The debate

Otto Neugebauer and Abraham Sachs published the tablet in 1945. They suggested that scribes built the table from pairs $(p,q)$ of numbers with convenient base-60 reciprocals. Other writers read the tablet as a trigonometric table. Eleanor Robson argued in 2001 that the evidence fits a teacher's aid for setting problems better than a table of angles. This lesson does not settle the dispute, and the reading you meet in other books may differ.

Dating is also indirect. The tablet was bought on the antiquities market, so its find-spot is unknown. The date of about 1800 BCE comes from the style of the writing.
:::

## Quick check

1. A right triangle has short sides 65 and 72. What is the longest side? ||| $65^2 + 72^2 = 4225 + 5184 = 9409$, and $97^2 = 9409$, so the longest side is 97.
2. Use $p = 3$ and $q = 2$ in the recipe. What triple do you get? ||| $a = 9 - 4 = 5$, $b = 2 \times 3 \times 2 = 12$ and $c = 9 + 4 = 13$. The triple is $(5, 12, 13)$.
3. Does the tablet prove that Babylonians had a general proof of the square-corner rule? ||| No. It lists triangles but states no rule in words and contains no proof, so we cannot tell what they understood.
`,
  problems: [
    {
      id: "plimpton-322-missing-leg",
      kind: "numeric",
      level: 1,
      prompt: md`Row 1 of Plimpton 322 has a short side of 119 and a longest side of 169. Find the missing side of the right triangle.`,
      answer: 120,
      hints: ["The square on the longest side equals the sum of the other two squares.", "Compute $169^2 - 119^2$ and take its square root."],
      solution: md`$169^2 - 119^2 = 28561 - 14161 = 14400$, and $\sqrt{14400} = 120$.`,
    },
    {
      id: "plimpton-322-recipe-hyp",
      kind: "numeric",
      level: 1,
      prompt: md`Use the recipe $c = p^2 + q^2$ with $p = 9$ and $q = 4$. What is $c$? (This is row 5.)`,
      answer: 97,
      hints: ["Square both numbers, then add."],
      solution: md`$c = 81 + 16 = 97$. The full triple is $(65, 72, 97)$.`,
    },
    {
      id: "plimpton-322-which-triple",
      kind: "choice",
      level: 2,
      prompt: md`Which of these is a Pythagorean triple?`,
      options: ["$(5, 11, 13)$", "$(8, 15, 17)$", "$(9, 12, 16)$", "$(7, 23, 25)$"],
      correct: 1,
      hints: ["Add the two smaller squares and compare with the square of the largest."],
      solution: md`$8^2 + 15^2 = 64 + 225 = 289 = 17^2$. The others fail: $25 + 121 = 146 \ne 169$, $81 + 144 = 225 \ne 256$, and $49 + 529 = 578 \ne 625$.`,
    },
    {
      id: "plimpton-322-scaled-row",
      kind: "numeric",
      level: 2,
      prompt: md`Row 11 has short side 45 and longest side 75. It is $(3,4,5)$ scaled up. Find the missing side.`,
      answer: 60,
      hints: ["Find the scale factor from $5 \\to 75$.", "Multiply the 4 by the same factor."],
      solution: md`The factor is $75 / 5 = 15$. The missing side is $4 \times 15 = 60$. Check: $45^2 + 60^2 = 2025 + 3600 = 5625 = 75^2$.`,
    },
    {
      id: "plimpton-322-purpose",
      kind: "choice",
      level: 2,
      prompt: md`What do historians agree on about Plimpton 322?`,
      options: [
        "It was made by Pythagoras",
        "It was used only as a table of angles for astronomy",
        "Its rows match right triangles with whole-number sides",
        "Its scribe wrote a proof of the square-corner rule on the back",
      ],
      correct: 2,
      hints: ["Which claim is about the numbers themselves, not about what the scribe intended?"],
      solution: md`The numbers in the rows do form whole-number right triangles. Its purpose is debated, it predates Pythagoras by over a thousand years, and it contains no proof.`,
    },
    {
      id: "plimpton-322-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`With $a = p^2 - q^2$ and $b = 2pq$, write $a^2 + b^2$ in the simplest form in terms of $p$ and $q$. (It should be a perfect square.)`,
      answer: "(p^2+q^2)^2",
      variables: ["p", "q"],
      hints: ["Expand $(p^2-q^2)^2$ and $(2pq)^2$.", "The result is $p^4 + 2p^2q^2 + q^4$."],
      solution: md`$a^2 + b^2 = p^4 - 2p^2q^2 + q^4 + 4p^2q^2 = p^4 + 2p^2q^2 + q^4 = (p^2+q^2)^2$. So $c = p^2 + q^2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Square-corner rule", tex: "a^2 + b^2 = c^2" },
      { name: "Triple recipe", tex: "(p^2-q^2,\\ 2pq,\\ p^2+q^2),\\ p>q>0" },
      { name: "Plimpton row 1", tex: "119^2 + 120^2 = 169^2" },
    ],
    keyIdeas: [
      "Plimpton 322 is a Babylonian clay tablet from about 1800 BCE with a table of numbers.",
      "Many rows are whole-number right triangles; the tablet does not state the rule or a proof.",
      "A simple recipe with two numbers p and q builds triples, and scaling a triple gives more.",
    ],
    pitfalls: ["Do not say Pythagoras discovered the rule: Babylonian scribes knew such triangles over a thousand years earlier.", "Do not state its purpose as certain: historians still debate it."],
  },
  glossary: [
    { term: "Plimpton 322", plain: "A broken Babylonian clay tablet from about 1800 BCE that lists whole-number right triangles.", definition: "An Old Babylonian cuneiform tablet in the G. A. Plimpton collection at Columbia University, with a table of fifteen rows related to Pythagorean triples.", origin: "Named for its catalogue number in the Plimpton collection; first published by Neugebauer and Sachs in 1945." },
    { term: "Pythagorean triple", plain: "Three whole numbers a, b and c where a squared plus b squared equals c squared.", definition: "A triple of positive integers (a, b, c) with a² + b² = c², the side lengths of a right triangle.", etymology: "Named after Pythagoras, though such triples were known earlier." },
    { term: "primitive triple", plain: "A Pythagorean triple whose three numbers share no common factor except 1.", definition: "A Pythagorean triple (a, b, c) with greatest common divisor 1; every other triple is a whole-number multiple of one.", etymology: "Latin primitivus, 'first of its kind'." },
    { term: "cuneiform", plain: "The wedge-shaped writing pressed into wet clay in ancient Mesopotamia.", definition: "A script made of wedge-shaped marks, used from about 3000 BCE to write Sumerian, Akkadian and other languages.", etymology: "Latin cuneus, 'wedge', plus forma, 'shape'." },
  ],
});
