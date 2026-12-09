import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "figurate-numbers",
  title: "Figurate Numbers",
  strand: "discrete",
  era: "greece",
  year: -500,
  yearNote: "Attributed to the Pythagorean school, c. 500 BCE; the surviving evidence is later (Nicomachus, 1st century CE).",
  origin: "Pythagorean school",
  prerequisites: ["arithmetic-basics"],
  difficulty: 2,
  summary: "Triangular, square and polygonal numbers: patterns you can see and prove.",
  minutes: 25,
  objectives: [
    "Explain how triangular, square and other figurate numbers are built from dots.",
    "Compute figurate numbers with formulas such as $n(n+1)/2$.",
    "Use dot pictures to prove simple facts about sums of whole numbers.",
  ],
  lesson: md`
> **In simple words.** Figurate numbers count dots that can be laid out in a neat shape. Rows of 1, 2, 3, 4 dots make a triangle, so 1, 3, 6, 10 are triangular numbers. Equal rows make squares like 4, 9 and 16. Dot pictures let you see and prove patterns that are hard to spot in digits.

## Numbers as pebbles

Imagine counting with pebbles laid on the sand. You can place them in a line, in a triangle or in a square. The shape tells you something about the number.

The Pythagoreans, a school of thinkers in Greece around 500 BCE, loved numbers. They are said to have thought of numbers as arrangements of pebbles. Our evidence is thin. The detailed descriptions come from writers who lived centuries later, such as Nicomachus around 100 CE. So the credit is traditional.

## Triangular numbers

Stack rows of dots: 1 dot, then 2, then 3, and so on. The total after $n$ rows is a **triangular number**. Call it $T_n$.

<svg viewBox="0 0 330 100" role="img" aria-label="Triangles of 1, 3, 6 and 10 dots." class="fig">
  <g class="fig-fill">
    <circle cx="20" cy="80" r="6"/>
    <circle cx="70" cy="80" r="6"/><circle cx="90" cy="80" r="6"/><circle cx="80" cy="62" r="6"/>
    <circle cx="140" cy="80" r="6"/><circle cx="160" cy="80" r="6"/><circle cx="180" cy="80" r="6"/><circle cx="150" cy="62" r="6"/><circle cx="170" cy="62" r="6"/><circle cx="160" cy="44" r="6"/>
    <circle cx="230" cy="80" r="6"/><circle cx="250" cy="80" r="6"/><circle cx="270" cy="80" r="6"/><circle cx="290" cy="80" r="6"/><circle cx="240" cy="62" r="6"/><circle cx="260" cy="62" r="6"/><circle cx="280" cy="62" r="6"/><circle cx="250" cy="44" r="6"/><circle cx="270" cy="44" r="6"/><circle cx="260" cy="26" r="6"/>
  </g>
</svg>

The first few are

$$T_1 = 1,\quad T_2 = 1+2 = 3,\quad T_3 = 1+2+3 = 6,\quad T_4 = 1+2+3+4 = 10.$$

The Pythagoreans are said to have honoured the ten-dot triangle, called the **tetractys**. Later writers report that they swore oaths on it. The reports are late, so treat them with care.

## A formula, from a picture

Is there a quick way to find $T_{10}$ without adding ten numbers? Yes. Take the triangle for $T_n$ and make a second copy. Turn the copy upside down and fit it against the first.

The two triangles together make a rectangle of dots. It has $n$ rows and $n + 1$ columns. So the rectangle has $n(n+1)$ dots. The rectangle is two copies of the triangle, so one triangle is half of it:

$$T_n = \frac{n(n+1)}{2}.$$

**Worked example.** For $n = 10$,

$$T_{10} = \frac{10 \times 11}{2} = 55.$$

Check by adding: $1+2+\dots+10 = 55$. The picture gave us a proof, not just a guess.

A story says the young Gauss found $1 + 2 + \dots + 100$ quickly by pairing numbers. It gives $T_{100} = \frac{100 \times 101}{2} = 5050$. The tale is popular, but its details are uncertain.

## Square numbers and odd numbers

Square numbers are the counts $1, 4, 9, 16, 25, \dots$. They are dots in a square grid: $n$ rows of $n$ dots, so $n^2$ dots.

Now look at how a square grows. Going from a $3 \times 3$ square to a $4 \times 4$ square, you add an L-shaped border of 7 dots. The L-shape is called a **gnomon**, which is Greek for a carpenter's square type of shape. Each new border is the next odd number:

$$1 = 1,\quad 1+3 = 4,\quad 1+3+5 = 9,\quad 1+3+5+7 = 16.$$

So the sum of the first $n$ odd numbers is $n^2$. Without any algebra, the pictures show why.

**Worked example.** The sum of the first 12 odd numbers is $12^2 = 144$.

## Triangles make squares

Put two neighbouring triangular numbers together and they form a square. Here is the picture: the triangle with $n$ rows plus the triangle with $n-1$ rows fit together as an $n \times n$ square, with the smaller one turned around. So

$$T_{n-1} + T_n = n^2.$$

Check: $T_3 + T_4 = 6 + 10 = 16 = 4^2$.

> **Try it.** Draw dots on paper. Make the triangle with 5 rows (15 dots) and the triangle with 4 rows (10 dots). Slide them together. Do they make a $5 \times 5$ square? Count to check that $15 + 10 = 25$.

## Other shapes

You can do the same with other shapes. The **pentagonal numbers** are $1, 5, 12, 22, 35, \dots$. The **hexagonal numbers** are $1, 6, 15, 28, 45, \dots$. They follow similar rules, with formulas

$$P_n = \frac{n(3n-1)}{2}, \qquad H_n = n(2n-1).$$

For $n = 5$: $P_5 = \frac{5 \times 14}{2} = 35$ and $H_5 = 5 \times 9 = 45$.

All of these shapes are called **polygonal numbers**. A polygon is a flat shape with straight sides, and each family is one of these shapes.

:::detailed
### Proofs and formulas

The triangular formula has a standard algebra proof. Write $S = 1 + 2 + \dots + n$ and also $S = n + (n-1) + \dots + 1$. Adding the two lines term by term gives $n$ copies of $n + 1$. So $2S = n(n+1)$, giving $T_n = \frac{n(n+1)}{2}$.

The identity $T_{n-1} + T_n = n^2$ checks algebraically:

$$\frac{(n-1)n}{2} + \frac{n(n+1)}{2} = \frac{n(n - 1 + n + 1)}{2} = n^2.$$

The sum of the first $n$ odd numbers is also easy to check by induction (a proof method that proves a statement for $n=1$ and then shows that if it holds for $n$ it holds for $n+1$). The step is $n^2 + (2n+1) = (n+1)^2$.

### Another identity

Eight times a triangular number plus one is always a square: $8T_n + 1 = 4n(n+1) + 1 = (2n+1)^2$. For example, $8 \times 6 + 1 = 49 = 7^2$. A formula of this kind appears in the work of Diophantus of Alexandria (about the 3rd century CE), who wrote about polygonal numbers. The exact attribution of this identity is not secure.

### Polygonal numbers in general

The $n$-th $k$-gonal number is $\dfrac{(k-2)n^2 - (k-4)n}{2}$. Setting $k = 3$ gives $\frac{n^2 + n}{2}$, and $k = 4$ gives $n^2$. For $k = 5$ the formula gives $\frac{3n^2 - n}{2}$ and for $k = 6$ it gives $2n^2 - n$. Each family comes from adding gnomons of a shape with $k$ sides. The differences between consecutive terms form an arithmetic progression with common difference $k - 2$.

### Which triangular numbers are also squares?

Some numbers are both: $1, 36, 1225, \dots$. Finding all of them means solving $n(n+1)/2 = m^2$, which can be turned into a Pell-type equation. There are infinitely many, though they grow very fast. This result needs ideas beyond this lesson.

### Historical caution

The systematic study of these numbers appears in Nicomachus's *Introduction to Arithmetic* (about 100 CE) and in Theon of Smyrna. Both are much later than the Pythagoreans. Aristotle mentions that some Pythagoreans formed numbers from points, but the picture is incomplete. The attribution of figurate numbers to the Pythagorean school is plausible and widely repeated, but it cannot be checked in detail.
:::

## Quick check

1. What is the 6th triangular number? ||| $T_6 = \frac{6 \times 7}{2} = 21$.
2. What is the sum of the first 9 odd numbers? ||| It is $9^2 = 81$.
3. Which two triangular numbers fit together to make 25? ||| $T_4 = 10$ and $T_5 = 15$, because $10 + 15 = 25 = 5^2$.
`,
  problems: [
    {
      id: "figurate-numbers-t10",
      kind: "numeric",
      level: 1,
      prompt: md`Find the triangular number $T_{10} = 1 + 2 + \dots + 10$.`,
      answer: 55,
      hints: ["Use $T_n = \\frac{n(n+1)}{2}$."],
      solution: md`$T_{10} = \dfrac{10 \times 11}{2} = 55$.`,
    },
    {
      id: "figurate-numbers-odd-sum",
      kind: "numeric",
      level: 1,
      prompt: md`What is the sum of the first 12 odd numbers, $1 + 3 + 5 + \dots + 23$?`,
      answer: 144,
      hints: ["Each new odd number is a gnomon that grows a square."],
      solution: md`The sum of the first $n$ odd numbers is $n^2$. With $n = 12$ it is $144$.`,
    },
    {
      id: "figurate-numbers-find-n",
      kind: "numeric",
      level: 2,
      prompt: md`The triangular number $T_n$ equals 105. Find $n$.`,
      answer: 14,
      hints: ["Solve $n(n+1) = 210$.", "Try numbers near $\\sqrt{210} \\approx 14.5$."],
      solution: md`We need $n(n+1) = 210$. Since $14 \times 15 = 210$, we get $n = 14$. Check: $T_{14} = \frac{14 \times 15}{2} = 105$.`,
    },
    {
      id: "figurate-numbers-pentagonal",
      kind: "numeric",
      level: 3,
      prompt: md`The $n$-th pentagonal number is $P_n = \frac{n(3n-1)}{2}$. Find $P_6$.`,
      answer: 51,
      hints: ["Compute $3n - 1$ for $n = 6$ first."],
      solution: md`$P_6 = \dfrac{6 \times 17}{2} = 51$. The sequence is $1, 5, 12, 22, 35, 51$.`,
    },
    {
      id: "figurate-numbers-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the sum $T_{n-1} + T_n$ of two neighbouring triangular numbers as a simple expression in $n$.`,
      answer: "n^2",
      variables: ["n"],
      hints: ["Fit the two triangles together into a square."],
      solution: md`$T_{n-1} + T_n = \dfrac{(n-1)n}{2} + \dfrac{n(n+1)}{2} = \dfrac{2n^2}{2} = n^2$.`,
    },
    {
      id: "figurate-numbers-which-triangular",
      kind: "choice",
      level: 2,
      prompt: md`Which of these numbers is a triangular number?`,
      options: ["20", "25", "21", "30"],
      correct: 2,
      hints: ["List $1, 3, 6, 10, 15, \\dots$ and keep going."],
      solution: md`The triangular numbers are $1, 3, 6, 10, 15, 21, 28, 36, \dots$. So 21 $= T_6$ qualifies. The number 25 is a square, but it is not triangular.`,
    },
    {
      id: "figurate-numbers-why-picture",
      kind: "choice",
      level: 3,
      prompt: md`In the picture proof of $T_n = \frac{n(n+1)}{2}$, why do we divide by 2?`,
      options: [
        "Because every triangle has two sides.",
        "Because the rectangle $n \\times (n+1)$ is made of two copies of the triangle.",
        "Because there are $n$ rows and each row is halved.",
        "Because the dots in a triangle are half as big.",
      ],
      correct: 1,
      hints: ["Think about what you build by combining two triangles."],
      solution: md`Two triangles with $n$ rows fit into a rectangle with $n$ rows and $n+1$ columns, which has $n(n+1)$ dots. One triangle is half of that.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Triangular number", tex: "T_n = 1+2+\\cdots+n = \\frac{n(n+1)}{2}" },
      { name: "Square number", tex: "n^2 = 1+3+5+\\cdots+(2n-1)" },
      { name: "Neighbouring triangles", tex: "T_{n-1}+T_n = n^2" },
      { name: "Pentagonal and hexagonal", tex: "P_n=\\frac{n(3n-1)}{2},\\quad H_n=n(2n-1)" },
    ],
    keyIdeas: [
      "A figurate number counts dots that form a regular shape.",
      "Two copies of a triangle make a rectangle, which proves $T_n = n(n+1)/2$.",
      "Each gnomon (L-shaped border) is the next odd number, so the first $n$ odd numbers sum to $n^2$.",
    ],
    pitfalls: [
      "$T_n$ is not $n^2/2$; the formula has $n(n+1)$.",
      "Count the index carefully: $T_4$ is the triangle with 4 rows, which is 10.",
      "Pythagorean credit for this topic is traditional, since the sources are later.",
    ],
  },
  glossary: [
    {
      term: "Figurate number",
      plain: "A number of dots that can be arranged into a regular shape such as a triangle or square.",
      definition: "A whole number that counts the points in a regular geometric arrangement, such as triangular, square, pentagonal or other polygonal patterns.",
      etymology: "Figurate comes from Latin figura, shape or form.",
    },
    {
      term: "Triangular number",
      plain: "A number of dots that fit exactly into a triangle with rows of 1, 2, 3 and so on.",
      definition: "The number $T_n = 1 + 2 + \\cdots + n = n(n+1)/2$. The first few are 1, 3, 6, 10, 15, 21.",
      origin: "Studied by the Pythagoreans according to later writers; the traditional name is much older than the formula notation.",
    },
    {
      term: "Gnomon of a figurate number",
      plain: "The L-shaped border of dots you add to turn one square of dots into the next bigger square.",
      definition: "The set of dots added to a figurate shape to get the next shape of the same kind. For squares it is an L with $2n+1$ dots.",
      etymology: "Gnomon is Greek for one who knows or an indicator; it named the pointer of a sundial and later a carpenter's square shape.",
    },
    {
      term: "Tetractys",
      plain: "The triangle of ten dots in rows of 1, 2, 3 and 4 that the Pythagoreans are said to have honoured.",
      definition: "The fourth triangular number, 10, drawn as four rows of 1, 2, 3 and 4 dots.",
      etymology: "From Greek tetras, a group of four.",
      origin: "Associated with the Pythagoreans by writers of later centuries; the details of the oath tradition are uncertain.",
    },
    {
      term: "Polygonal number",
      plain: "A number of dots that fit exactly into a regular many-sided shape, like a pentagon or hexagon.",
      definition: "A figurate number built from nested regular polygons with $k$ sides. The $n$-th one is $\\frac{(k-2)n^2-(k-4)n}{2}$.",
      etymology: "Polygon comes from Greek poly, many, and gonia, angle.",
    },
  ],
});
