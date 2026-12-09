import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fractals",
  title: "Fractals",
  strand: "geometry",
  era: "modern",
  year: 1975,
  yearNote: "Mandelbrot coined 'fractal' in 1975; the Cantor set (1883) and Koch curve (1904) are earlier examples.",
  origin: "Benoît Mandelbrot",
  prerequisites: ["complex-numbers", "geometric-series"],
  difficulty: 3,
  summary: "Self-similar and fractional-dimension shapes.",
  minutes: 30,
  objectives: [
    "Explain what self-similarity means and give three examples of fractals.",
    "Compute the similarity dimension $D = \\ln N / \\ln s$ of a self-similar shape.",
    "Use the rule $z \\mapsto z^2 + c$ to decide whether a point is in the Mandelbrot set.",
  ],
  lesson: md`
> **In simple words.** A fractal is a shape that contains smaller copies of itself, at every scale. Zoom in and you keep finding the same kind of detail. Some fractals have a dimension that is a fraction, such as 1.26, instead of a whole number.

## Shapes with copies inside

A fern leaf has branches. Each branch looks like a small version of the whole leaf, and each twig looks like a smaller version again. This property is called **self-similarity**.

A real fern stops after a few levels. A mathematical fractal goes on forever, so it has detail at every scale. Pictures of fractals are always approximations, because a screen has only finitely many pixels.

The word **fractal** was coined by Benoît Mandelbrot in 1975. Earlier mathematicians had met such shapes, but they were seen as odd curiosities. Mandelbrot argued that they describe the roughness of coastlines, clouds and mountains much better than smooth lines and circles.

## Building the Koch curve

Start with a line segment of length 1. This is step 0.

1. Cut out the middle third of the segment.
2. Put in two new segments of length $\tfrac13$, leaning together like a tent over the gap.
3. Now you have 4 segments, each of length $\tfrac13$.
4. Repeat steps 1 to 3 on every segment, forever.

The shape you approach is the **Koch curve**, named after the Swedish mathematician Helge von Koch, who described it in 1904. Three Koch curves joined in a triangle make the Koch snowflake.

Each step multiplies the number of segments by 4 and the length of each segment by $\tfrac13$. So the total length after $n$ steps is

$$L_n = 4^n \cdot \left(\tfrac13\right)^n = \left(\tfrac43\right)^n.$$

| Step $n$ | Segments | Length of each | Total length |
|---|---|---|---|
| 0 | 1 | 1 | 1 |
| 1 | 4 | $\tfrac13$ | $\tfrac43 \approx 1.33$ |
| 2 | 16 | $\tfrac19$ | $\tfrac{16}{9} \approx 1.78$ |
| 3 | 64 | $\tfrac1{27}$ | $\tfrac{64}{27} \approx 2.37$ |

The number $\tfrac43$ is bigger than 1. A geometric series (a sum where each term is a fixed multiple of the one before) with ratio above 1 grows without bound. So the total length grows past every number, and the finished Koch curve has infinite length. Yet it fits inside a small box on the page.

> **Try it.** Take a line of length 9 and do the Koch step once. You get 4 segments of length 3, so the length is 12. Do it again and you get 16 segments of length 1, so the length is 16. Check that $9 \cdot (4/3)^2 = 16$.

## A dimension that is not a whole number

A line has dimension 1. A flat square has dimension 2. A solid cube has dimension 3. Here is a way to see why.

Shrink a shape by a factor $s$ in every direction. A line segment cut into pieces of size $\tfrac1s$ needs $s$ pieces. A square needs $s^2$ pieces. A cube needs $s^3$ pieces. The number of copies is $N = s^D$, where $D$ is the dimension.

Now use the same rule on the Koch curve. It is made of $N = 4$ copies of itself, each shrunk by a factor $s = 3$. So $4 = 3^D$. To solve for $D$, take the **logarithm** (the function that undoes powers, written $\ln$) of both sides:

$$D = \frac{\ln N}{\ln s} = \frac{\ln 4}{\ln 3} \approx 1.26.$$

The Koch curve sits between a line and a flat shape. It is more wiggly than a line, yet it never fills any area. This number is called the **similarity dimension**.

| Shape | Copies $N$ | Shrink factor $s$ | Dimension $\ln N / \ln s$ |
|---|---|---|---|
| Line | 3 | 3 | 1 |
| Square | 9 | 3 | 2 |
| Cantor set (middle thirds) | 2 | 3 | $\approx 0.63$ |
| Koch curve | 4 | 3 | $\approx 1.26$ |
| Sierpinski triangle | 3 | 2 | $\approx 1.58$ |

The Cantor set is what remains of the segment from 0 to 1 when you keep removing open middle thirds. Georg Cantor described it in 1883. The Sierpinski triangle is made by removing the middle triangle from a triangle, again and again.

## The Mandelbrot set

Some fractals come from repeating a formula. Pick a complex number $c$ (a number of the form $a + bi$ with $i^2 = -1$). Start at $z_0 = 0$ and repeat

$$z_{k+1} = z_k^2 + c.$$

Either the values stay within some fixed distance of 0 forever, or they run off to infinity. The **Mandelbrot set** is the collection of all $c$ for which they stay bounded.

**Worked example with $c = 1$.** The values are $0, 1, 2, 5, 26, 677, \ldots$ They explode, so $c = 1$ is not in the set.

**Worked example with $c = -1$.** The values are $0, -1, 0, -1, \ldots$ They bounce between two numbers forever, so $c = -1$ is in the set.

**Worked example with $c = i$.** We get $z_1 = i$, then $z_2 = i^2 + i = -1 + i$, then $z_3 = (-1+i)^2 + i = -2i + i = -i$, then $z_4 = (-i)^2 + i = -1 + i$. From here the values repeat, so $c = i$ is in the set.

Plotting all such points gives a famous shape with a main heart-like body and endless small copies of it along its edge. Mandelbrot and others made computer pictures of it around 1980.

:::detailed
**Similarity dimension, precisely.** Suppose a closed shape $F$ is the union of $N$ copies of itself, each scaled by the same ratio $r$ with $0 < r < 1$. If the copies overlap only slightly (the "open set condition"), the Hausdorff dimension of $F$ equals the solution of $N r^D = 1$, that is $D = \ln N / \ln(1/r)$. With $r = 1/s$ this is the formula above. Without the non-overlap condition the formula can give a wrong answer. For example, two copies scaled by $\tfrac13$ placed exactly on top of each other form just one small segment. The formula would still give $\ln 2/\ln 3$, which is wrong.

**Other dimensions.** Mandelbrot's definition (in his 1977 book) used the Hausdorff-Besicovitch dimension (Hausdorff, 1918) and required it to be strictly greater than the topological dimension. Box-counting dimension is easier to estimate from data and agrees with the similarity dimension for nice self-similar sets. Mandelbrot later hesitated to give a single exact definition of "fractal" and preferred a loose description.

**Koch curve properties.** The finished curve is continuous and has no tangent line at any point, and it has infinite length between any two of its points. The snowflake has finite area but infinite perimeter. If the starting triangle has area $A$, the area of the snowflake is $\tfrac85 A$.

**Mandelbrot set facts.** The set is closed and connected (Douady and Hubbard, 1980s). It is contained in the disk $|c| \le 2$, and the orbit of $0$ escapes to infinity if and only if some $|z_k| > 2$. This gives the escape-time test used in pictures. The real points of the set form the interval $[-2, \tfrac14]$. Its boundary has Hausdorff dimension 2 (Shishikura, 1998). Whether the set is locally connected is the open MLC conjecture.

**Coastlines.** Lewis Fry Richardson observed that measured coastline length depends on ruler size. Mandelbrot's 1967 paper on the length of Britain's coast made this a fractal-dimension idea. Real coastlines are only approximately self-similar over a limited range of scales, so estimated dimensions are empirical, not exact.

**What is not proved here.** We did not prove the dimension theorem or the escape criterion. The area $\tfrac85 A$ follows from a geometric series: each step adds $3 \cdot 4^{k-1}$ triangles of area $A/9^k$.
:::

## Quick check

1. A fractal is made of 5 copies of itself, each shrunk by a factor of 3. Is its dimension above or below 1.5? ||| Below. $D = \ln 5/\ln 3 \approx 1.46$.
2. After 3 Koch steps starting from length 1, what is the total length? ||| $(4/3)^3 = 64/27 \approx 2.37$.
3. Is $c = 2$ in the Mandelbrot set? ||| No. The values are $0, 2, 6, 38, \ldots$, which explode.
`,
  problems: [
    {
      id: "fractals-koch-dim",
      kind: "numeric",
      level: 1,
      prompt: md`The Koch curve is made of 4 copies of itself, each shrunk by a factor of 3. Find its similarity dimension $\ln 4/\ln 3$. Round to 2 decimal places.`,
      answer: 1.26,
      tolerance: 0.01,
      hints: ["Use $D = \\ln N / \\ln s$ with $N = 4$ and $s = 3$.", "$\\ln 4 \\approx 1.3863$ and $\\ln 3 \\approx 1.0986$."],
      solution: md`$D = \dfrac{\ln 4}{\ln 3} \approx \dfrac{1.3863}{1.0986} \approx 1.2619$, so $D \approx 1.26$.`,
    },
    {
      id: "fractals-sierpinski-dim",
      kind: "numeric",
      level: 2,
      prompt: md`The Sierpinski triangle is made of 3 copies of itself, each half as big. Find its similarity dimension. Round to 2 decimal places.`,
      answer: 1.58,
      tolerance: 0.01,
      hints: ["Here $N = 3$ and the shrink factor is $s = 2$."],
      solution: md`$D = \dfrac{\ln 3}{\ln 2} \approx \dfrac{1.0986}{0.6931} \approx 1.585$, so $D \approx 1.58$.`,
    },
    {
      id: "fractals-koch-length",
      kind: "numeric",
      level: 2,
      prompt: md`Start with a segment of length 1 and apply 4 Koch steps. What is the total length? Round to 2 decimal places.`,
      answer: 3.16,
      tolerance: 0.01,
      hints: ["The length is multiplied by $\\tfrac43$ at each step.", "Compute $(4/3)^4 = 256/81$."],
      solution: md`$L_4 = (4/3)^4 = \dfrac{256}{81} \approx 3.1605$, so about $3.16$.`,
    },
    {
      id: "fractals-mandelbrot-choice",
      kind: "choice",
      level: 2,
      prompt: md`Starting from $z_0 = 0$ and using $z \mapsto z^2 + c$, which value of $c$ gives values that stay bounded forever?`,
      options: ["$c = 1$", "$c = 2$", "$c = -1$", "$c = 1 + i$"],
      correct: 2,
      hints: ["Compute the first four or five values for each $c$.", "Look for values that repeat."],
      solution: md`For $c = 1$ the values are $0, 1, 2, 5, 26, \ldots$ and for $c = 2$ they are $0, 2, 6, 38, \ldots$, which explode. For $c = 1+i$ we get $0, 1+i, 1+3i, \ldots$ with $|1+3i| = \sqrt{10} > 2$, so it escapes. For $c = -1$ the values are $0, -1, 0, -1, \ldots$, which stay bounded.`,
    },
    {
      id: "fractals-koch-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Start with a triangle whose sides have length 1. Each side gets $n$ Koch steps (the Koch snowflake). Write the total perimeter as a formula in $n$.`,
      answer: "3*(4/3)^n",
      variables: ["n"],
      hints: ["One side has length $(4/3)^n$ after $n$ steps.", "The snowflake has three sides."],
      solution: md`Each side grows by $\tfrac43$ per step, so one side has length $(4/3)^n$. Three sides give a perimeter of $3(4/3)^n$.`,
    },
    {
      id: "fractals-dimension-choice",
      kind: "choice",
      level: 1,
      prompt: md`A square is cut into 9 equal small squares, each scaled by $\tfrac13$. What does the formula $D = \ln N/\ln s$ give?`,
      options: ["$D = 1$", "$D = 1.5$", "$D = 2$", "$D = 3$"],
      correct: 2,
      hints: ["Here $N = 9$ and $s = 3$.", "Note that $9 = 3^2$."],
      solution: md`$D = \ln 9/\ln 3 = 2\ln 3/\ln 3 = 2$. The formula gives the expected dimension 2 for a flat square.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Similarity dimension", tex: "D = \\frac{\\ln N}{\\ln s}", note: "N copies of the shape, each shrunk by a factor s." },
      { name: "Koch curve length after n steps", tex: "L_n = \\left(\\tfrac43\\right)^n" },
      { name: "Mandelbrot iteration", tex: "z_{k+1} = z_k^2 + c,\\quad z_0 = 0" },
      { name: "Koch curve dimension", tex: "\\frac{\\ln 4}{\\ln 3} \\approx 1.2619" },
    ],
    keyIdeas: [
      "A fractal has detail at every scale and is often made of smaller copies of itself.",
      "The number of copies and the shrink factor give a dimension $\\ln N/\\ln s$ that may be a fraction.",
      "The Koch curve has infinite length but fits in a small region.",
      "The Mandelbrot set is the set of $c$ for which the orbit of $0$ under $z\\mapsto z^2+c$ stays bounded.",
    ],
    pitfalls: [
      "Computer pictures are finite approximations. The true fractal has infinitely many levels.",
      "The dimension formula needs the copies to overlap little. Otherwise it can give the wrong answer.",
      "Real objects such as coastlines look self-similar only over a limited range of scales.",
    ],
  },
  glossary: [
    { term: "fractal", plain: "A shape with detail at every scale, often made of smaller copies of itself.", definition: "A set whose structure is complicated at all magnifications; Mandelbrot first required its Hausdorff dimension to exceed its topological dimension.", etymology: "From Latin fractus, 'broken', the past participle of frangere, 'to break'.", origin: "Coined by Benoît Mandelbrot in 1975." },
    { term: "self-similarity", plain: "A shape has this when a small part of it looks like the whole thing.", definition: "A set is self-similar when it is made of parts that are scaled copies of the whole.", etymology: "English 'self' + 'similar', from Latin similis, 'like'." },
    { term: "similarity dimension", plain: "A number that tells how fast a shape grows in size when you scale its copies.", definition: "For N copies each scaled by factor 1/s, the number D = ln N / ln s.", origin: "Used by Mandelbrot and others in the 1960s and 1970s for self-similar sets; related to Hausdorff's 1918 dimension." },
    { term: "Koch curve", plain: "A curve made by repeatedly replacing the middle third of each segment with a tent.", definition: "The limit of the construction that replaces each segment by four segments of one third the length.", origin: "Described by Helge von Koch in 1904." },
    { term: "Mandelbrot set", plain: "The collection of numbers c for which repeating z squared plus c from zero never runs off to infinity.", definition: "The set of complex c such that the orbit of 0 under z -> z^2 + c is bounded.", origin: "Named for Benoît Mandelbrot, who made early computer pictures of it around 1980." },
  ],
});
