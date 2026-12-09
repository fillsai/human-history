import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "madhava-series",
  title: "Madhava: Infinite Series for π and Sine",
  strand: "analysis",
  era: "renaissance",
  year: 1400,
  yearNote: "Madhava of Sangamagrama lived c. 1340-1425; the series are known from later Kerala texts (e.g. Tantrasangraha, 1500), so c. 1400 is approximate.",
  origin: "Madhava and the Kerala school",
  prerequisites: ["aryabhata","geometric-series"],
  difficulty: 4,
  summary: "Power series for sine, cosine and arctangent, two centuries before Newton.",
  minutes: 30,
  objectives: [
    "Explain how an endless sum of simple fractions can approach π and the sine of an angle.",
    "Compute partial sums of the π series and of the sine series, and judge their error.",
    "Use the zig-zag (alternating) pattern to say whether a partial sum is too high or too low.",
  ],
  lesson: md`
> **In simple words.** Madhava and the scholars of Kerala in southern India found that π and the sine of an angle can be written as endless sums of simple fractions. The more terms you add, the closer you get. Texts from the Kerala school record these sums about two centuries before Newton.

## The problem astronomers had

Indian astronomers needed very exact values of the **sine** (a number between 0 and 1 that tells how high a point on a circle sits as the angle grows). They also needed an exact value of π, the number you get by dividing a circle's distance around by its width.

Aryabhata, about 500 CE, had given a table of sines. Tables are only as good as the way you make them. A way to get as many digits as you like would be much better.

The answer from Kerala was to use an endless sum. You add one simple fraction after another and stop when the answer is accurate enough.

## A zig-zag sum for π

Here is the most famous example. Start with 1, take away one third, add one fifth, take away one seventh, and so on, using odd numbers on the bottom. Then multiply the result by 4:

$$\pi = 4\left(1 - \frac13 + \frac15 - \frac17 + \frac19 - \cdots\right).$$

This is now often called the Madhava-Leibniz series. Leibniz found it in Europe in the 1670s. Kerala texts state it much earlier, and they credit it to Madhava, who lived about 1340 to 1425. Most of his own writings are lost, so we know his work mainly through later authors such as Nilakantha (about 1500) and Jyesthadeva (about 1530).

Let us try it with real numbers. With three terms:

$$4\left(1 - \frac13 + \frac15\right) = 4 \cdot \frac{13}{15} = \frac{52}{15} \approx 3.467.$$

With four terms:

$$4\left(1 - \frac13 + \frac15 - \frac17\right) = 4\cdot\frac{76}{105} = \frac{304}{105} \approx 2.895.$$

The answers jump above π, then below it. The steps get smaller each time, so the guesses zig-zag in toward π, about 3.14159. This is the picture to remember.

> **Try it.** Work out $4\left(1 - \tfrac13 + \tfrac15 - \tfrac17 + \tfrac19\right)$ with five terms. You should get about 3.340. Is it above or below π? Above, because after an odd number of terms the sum is too high.

## How far off is a partial sum?

Because the signs alternate and the fractions shrink, there is a neat rule. The error of a partial sum is smaller than the size of the first term you left out, once you include the factor 4.

After three terms, the next term is $\tfrac{4}{7} \approx 0.571$. So the sum $3.467$ is within 0.571 of π. Indeed, the true error is about 0.325.

This series is slow. To get two correct decimals you need hundreds of terms. Madhava's school knew this, and they added a **correction term** at the end of a partial sum to speed things up. Such corrections gave them π to about 11 decimal places, a value that Kerala texts record as $3.14159265359$.

## A sum for the sine

The same school wrote a rule for the sine of an angle $x$, when $x$ is measured in radians (the length of the arc on a circle of radius 1):

$$\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$$

The numbers 6 and 120 come from multiplying: $6 = 1\cdot2\cdot3$ and $120 = 1\cdot2\cdot3\cdot4\cdot5$. The pattern continues with odd powers of $x$ on the top and these growing products on the bottom.

Take $x = 0.5$. Then:

$$0.5 - \frac{0.125}{6} + \frac{0.03125}{120} \approx 0.5 - 0.020833 + 0.000260 = 0.479427.$$

A calculator gives $\sin 0.5 = 0.479426$. Three terms already agree to five decimals, because the terms for a small angle shrink very quickly.

The **cosine** (the sideways partner of the sine) has a matching rule with even powers: $\cos x = 1 - \tfrac{x^2}{2} + \tfrac{x^4}{24} - \cdots$.

## Why this matters

These sums are examples of what we now call **power series**. Each one adds a number times $x$, then a number times $x^2$, then a number times $x^3$, and so on. They became a main tool of modern calculus, the study of change.

Be careful about the history. The Kerala school did not have our full calculus, and no one has proved that their ideas reached Europe. It is safest to say that similar discoveries were made independently, and that Kerala came first.

:::detailed
### Where the π series comes from

The arctangent series is the key. For $|x| \le 1$,

$$\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} - \frac{x^7}{7} + \cdots$$

Put $x = 1$. Since $\arctan 1 = \pi/4$, you get the π series above. In modern terms, the idea is to write $\dfrac{1}{1+t^2} = 1 - t^2 + t^4 - \cdots$ (a geometric series with ratio $-t^2$) and add up the area under it term by term from $0$ to $x$.

The Kerala authors, notably in the *Yuktibhasha* (c. 1530), argued differently. They used geometric pictures and sums of powers of whole numbers, such as $1^k + 2^k + \cdots + n^k \approx n^{k+1}/(k+1)$ for large $n$. This is the same limiting idea as integration, argued without our notation.

**A faster version.** Putting $x = 1/\sqrt3$ and using $\arctan(1/\sqrt3) = \pi/6$ gives

$$\pi = \sqrt{12}\left(1 - \frac{1}{3\cdot 3} + \frac{1}{5\cdot 3^2} - \frac{1}{7\cdot 3^3} + \cdots\right).$$

The first three terms give $\sqrt{12}\,(1 - \tfrac19 + \tfrac1{45}) \approx 3.156$, far closer than the $4(1 - \tfrac13 + \tfrac15)$ sum. Whether Madhava himself wrote this form is traditionally affirmed but rests on later texts.

**Error rule.** For an alternating sum whose terms shrink to 0, the partial sum $S_n$ and the true value $S$ satisfy $|S - S_n| < |a_{n+1}|$. The proof is that consecutive partial sums bracket $S$.

**The sine series.** With factorials, $\sin x = \sum_{k\ge0} (-1)^k \dfrac{x^{2k+1}}{(2k+1)!}$ and $\cos x = \sum_{k\ge0} (-1)^k \dfrac{x^{2k}}{(2k)!}$. These converge for every real $x$, unlike the arctangent series, which converges only for $|x|\le1$.

**Attribution.** Madhava's own works are lost, apart from a few. The rules are recorded by Nilakantha (*Tantrasangraha*, c. 1500) and Jyesthadeva (*Yuktibhasha*), who say they are Madhava's. Historians accept this but note that dating Madhava's discoveries precisely is not possible.
:::

## Quick check

1. What is $4\left(1 - \tfrac13 + \tfrac15\right)$ as a fraction? ||| $4 \cdot \tfrac{13}{15} = \tfrac{52}{15}$, about 3.47.
2. After three terms of the π sum, is the answer above or below π? ||| Above. After an odd number of terms the last step was an addition, so the sum is too high.
3. Use $x - \tfrac{x^3}{6}$ with $x = 0.5$. What do you get for the sine? ||| $0.5 - 0.125/6 \approx 0.4792$, close to the true 0.4794.
`,
  problems: [
    {
      id: "madhava-series-four-terms",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $4\left(1 - \tfrac13 + \tfrac15 - \tfrac17\right)$. Round to 2 decimals.`,
      answer: 2.9,
      tolerance: 0.01,
      hints: ["First add inside the bracket: $1 - \\tfrac13 + \\tfrac15 - \\tfrac17$.", "The bracket equals $\\tfrac{76}{105}$."],
      solution: md`Inside the bracket: $1 - \tfrac13 + \tfrac15 - \tfrac17 = \tfrac{105 - 35 + 21 - 15}{105} = \tfrac{76}{105}$. Multiply by 4: $\tfrac{304}{105} \approx 2.90$.`,
    },
    {
      id: "madhava-series-sine-one",
      kind: "numeric",
      level: 2,
      prompt: md`Use the first three terms $x - \tfrac{x^3}{6} + \tfrac{x^5}{120}$ with $x = 1$ to estimate $\sin 1$. Round to 3 decimals.`,
      answer: 0.842,
      tolerance: 0.001,
      hints: ["Put $x = 1$ in every power.", "You need $1 - \\tfrac16 + \\tfrac1{120}$."],
      solution: md`$1 - \tfrac16 + \tfrac1{120} = \tfrac{120 - 20 + 1}{120} = \tfrac{101}{120} \approx 0.842$. The true value $\sin 1 \approx 0.8415$.`,
    },
    {
      id: "madhava-series-which-x",
      kind: "choice",
      level: 2,
      prompt: md`Which value of $x$ in $x - \tfrac{x^3}{3} + \tfrac{x^5}{5} - \cdots$ gives the sum $\pi/4$?`,
      options: ["$x = 0$", "$x = 1$", "$x = \\pi$", "$x = 2$"],
      correct: 1,
      hints: ["The π series has every top number equal to 1.", "The sum is $\\arctan x$, and you want an angle of 45 degrees."],
      solution: md`The sum is $\arctan x$. With $x = 1$ the terms become $1 - \tfrac13 + \tfrac15 - \cdots$, and $\arctan 1 = \pi/4$. (For $x = 2$ the series does not converge.)`,
    },
    {
      id: "madhava-series-error",
      kind: "choice",
      level: 3,
      prompt: md`You stop the π sum $4(1 - \tfrac13 + \tfrac15 - \cdots)$ after the term $+\tfrac15$. Which statement is correct?`,
      options: [
        "The result is below π, and the error is less than $4/7$.",
        "The result is above π, and the error is less than $4/7$.",
        "The result is above π, and the error is less than $0.1$.",
        "The result is exactly π.",
      ],
      correct: 1,
      hints: ["The last step you took was an addition.", "The error is less than the next term, times 4."],
      solution: md`The sum is $52/15 \approx 3.467 > \pi$, since the last step added. The first omitted term is $-\tfrac17$, so the error is less than $4/7$.`,
    },
    {
      id: "madhava-series-third-term",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the third term of the sine sum $x - \tfrac{x^3}{6} + \cdots$ as an expression in $x$. (The numbers on the bottom are $1$, $1\cdot2\cdot3$, $1\cdot2\cdot3\cdot4\cdot5$.)`,
      answer: "x^5/120",
      variables: ["x"],
      hints: ["The powers of $x$ go 1, 3, 5.", "$1\\cdot2\\cdot3\\cdot4\\cdot5 = 120$."],
      solution: md`The third term has power $x^5$ and bottom $5\cdot4\cdot3\cdot2\cdot1 = 120$, so it is $\dfrac{x^5}{120}$ with a plus sign.`,
    },
    {
      id: "madhava-series-history",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the history is the most accurate?`,
      options: [
        "Newton invented these series and nobody found them earlier.",
        "The series reached Europe through a proven chain of translations.",
        "Madhava's own books survive in full and show every proof.",
        "Kerala texts record series for π and sine about two centuries before Newton.",
      ],
      correct: 3,
      hints: ["Think about when Madhava lived and when Newton lived."],
      solution: md`Madhava lived about 1340 to 1425. Later Kerala texts (c. 1500 and 1530) record the series, and Newton worked in the 1660s. Madhava's own works are mostly lost, and no proven transmission to Europe is known.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Madhava-Leibniz series", tex: "\\frac{\\pi}{4} = 1 - \\frac13 + \\frac15 - \\frac17 + \\cdots" },
      { name: "Arctangent series", tex: "\\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\cdots,\\quad |x|\\le 1" },
      { name: "Sine series", tex: "\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots", note: "x in radians." },
      { name: "Cosine series", tex: "\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots" },
    ],
    keyIdeas: [
      "Endless sums of simple fractions can reach π and sines to any accuracy.",
      "In an alternating sum with shrinking terms, the error is less than the first omitted term.",
      "Kerala texts record these results about two centuries before Newton and Leibniz.",
    ],
    pitfalls: [
      "The plain π series converges very slowly; hundreds of terms give only two decimals.",
      "The sine series needs x in radians, not degrees.",
      "Madhava's own works are mostly lost, so the attributions rest on later authors.",
    ],
  },
  glossary: [
    { term: "Madhava-Leibniz series", plain: "The zig-zag sum 1 − 1/3 + 1/5 − 1/7 + ..., which equals π divided by 4.", definition: "The series $\\sum_{k\\ge0}(-1)^k/(2k+1) = \\pi/4$, recorded in Kerala texts and rediscovered by Leibniz in Europe.", origin: "Credited by Kerala authors to Madhava (c. 1340-1425); found again by Gregory (1671) and Leibniz (1670s)." },
    { term: "Kerala school of astronomy and mathematics", plain: "A line of scholars in southern India who worked on astronomy and endless sums from about 1400 to 1600.", definition: "A tradition of teachers and students in Kerala, from Madhava through Nilakantha and Jyesthadeva, known for series and astronomical models.", origin: "Madhava of Sangamagrama founded it, according to later texts." },
    { term: "alternating series", plain: "A sum whose terms switch between adding and subtracting.", definition: "A series whose terms alternate in sign; if the sizes shrink to 0, the error of a partial sum is less than the first omitted term.", etymology: "Latin alternare, 'to do by turns'." },
    { term: "power series", plain: "A sum of numbers times powers of x, going on without end.", definition: "A series $a_0 + a_1 x + a_2 x^2 + \\cdots$ in powers of a variable x.", etymology: "Power refers to the exponent of x." },
    { term: "truncated sum", plain: "What you get by adding only the first few terms of an endless sum.", definition: "The sum of the first n terms of a series; the series value is the limit of these.", etymology: "Latin pars, 'part'." },
  ],
});
