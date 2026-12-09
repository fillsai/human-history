import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "oresme-graphs",
  title: "Oresme: Graphing and the Harmonic Series",
  strand: "analysis",
  era: "renaissance",
  year: 1360,
  yearNote: "Oresme, c. 1350-1360; the divergence of the harmonic series is in Quaestiones super geometriam Euclidis, c. 1360.",
  origin: "Nicole Oresme",
  prerequisites: ["geometric-series"],
  difficulty: 3,
  summary: "Plotting change, and a proof that 1 + 1/2 + 1/3 + … diverges.",
  minutes: 25,
  objectives: [
    "Explain Oresme's picture of a changing quantity as a shape with a base line and heights.",
    "Compute the distance covered at steadily changing speed using the area of a triangle.",
    "Use Oresme's grouping argument to show that 1 + 1/2 + 1/3 + ... grows without bound.",
  ],
  lesson: md`
> **In simple words.** Nicole Oresme drew pictures of change: a base line for time and an upright bar for how large something is. He also proved that the sum 1 + 1/2 + 1/3 + 1/4 + ... never stops growing, even though the pieces shrink toward zero.

## Drawing change

Oresme was a scholar in Paris in the fourteenth century. Later he became a bishop. He wanted to talk about qualities that change, such as speed, heat or brightness.

His idea was to use a picture. Draw a horizontal line and mark time along it. At each moment, draw a short upright line whose height shows the quantity at that moment, such as speed. He called the horizontal direction the **longitude** and the upright direction the **latitude**. The whole picture is the "latitude of a form".

This is an early relative of the graphs we use today. It did not yet have numbered axes and a formula for each curve. But it let him compare changes at a glance.

- If the heights are all equal, the speed is constant, and the picture is a rectangle.
- If the heights grow in a steady way from zero, the speed is steadily increasing, and the picture is a triangle.

## Area means distance

Oresme used area to stand for the total amount. For a body moving at constant speed, distance is speed times time. That is exactly the area of the rectangle.

For a body that speeds up steadily from rest, the picture is a triangle. Its area is half the base times the height. So the distance covered equals the distance you would cover at half the final speed for the same time. This statement is the **mean speed rule**. Scholars at Merton College, Oxford, stated it earlier. Oresme gave a clear picture of why it is true.

**Worked example.** A cart starts at rest and speeds up steadily to 12 metres per second in 5 seconds. The triangle has base 5 and height 12. Its area is

$$\tfrac12 \times 5 \times 12 = 30.$$

So the cart travels 30 metres. The same answer comes from the average speed, $\tfrac{0 + 12}{2} = 6$ metres per second, times 5 seconds.

> **Try it.** A car speeds up steadily from rest to 20 metres per second in 10 seconds. How far does it go? Use half the base times the height. (It is 100 metres.)

## Adding endless fractions

Oresme also asked a question about sums. Add the fractions

$$1 + \tfrac12 + \tfrac13 + \tfrac14 + \tfrac15 + \cdots$$

This is called the **harmonic series**. Each piece is smaller than the last, and the pieces shrink toward zero. It is tempting to think the total must settle at some finite number. Remember that the geometric series $1 + \tfrac12 + \tfrac14 + \cdots$ does settle, at 2.

Oresme showed the harmonic series does not settle. Its total grows past any number you name.

## Oresme's grouping trick

Group the terms in bunches that double in size.

- $\tfrac13 + \tfrac14$ is bigger than $\tfrac14 + \tfrac14 = \tfrac12$.
- $\tfrac15 + \tfrac16 + \tfrac17 + \tfrac18$ is bigger than $4 \times \tfrac18 = \tfrac12$.
- The next eight terms, $\tfrac19$ up to $\tfrac1{16}$, are each at least $\tfrac1{16}$. So they add to more than $8 \times \tfrac1{16} = \tfrac12$.

You can keep doing this forever. Each bunch is worth more than $\tfrac12$. So the sum is at least

$$1 + \tfrac12 + \tfrac12 + \tfrac12 + \cdots$$

and adding halves forever grows without end. You can pass 100 by adding enough bunches.

**Worked example.** What does the trick promise after 8 terms? The first term is 1, then $\tfrac12$, then two bunches each worth more than $\tfrac12$ ($\tfrac13+\tfrac14$ and $\tfrac15+\dots+\tfrac18$). So the sum of eight terms is more than $1 + \tfrac12 + \tfrac12 + \tfrac12 = 2.5$. The true value is $2.7179\ldots$, which is indeed larger.

The growth is very slow. It takes 12,367 terms before the total passes 10.

:::detailed
### The proof in symbols

Let $H_n = 1 + \tfrac12 + \cdots + \tfrac1n$. For each $k \ge 1$, the block of $2^{k-1}$ terms from $\tfrac1{2^{k-1}+1}$ to $\tfrac1{2^k}$ has each term at least $\tfrac1{2^k}$. So the block sums to at least $2^{k-1} \cdot \tfrac1{2^k} = \tfrac12$.

The first two terms give $1 + \tfrac12$, and blocks $k = 2, 3, \ldots$ add at least $\tfrac12$ each. Hence, by induction on $k$:

$$H_{2^k} \ge 1 + \frac{k}{2}.$$

Check small cases: $H_2 = 1.5 = 1 + \tfrac12$, $H_4 = 2.0833 \ge 2$, $H_8 = 2.7179 \ge 2.5$, $H_{16} = 3.3807 \ge 3$. The bound $1 + k/2$ is unbounded as $k$ grows, and $H_n$ increases with $n$, so $H_n \to \infty$. We say the series **diverges**. It is also known that $H_n$ grows like $\ln n$.

**Convergent versus divergent.** The terms $\tfrac1n \to 0$ is necessary for a series to converge but not sufficient. The harmonic series is the standard example. Compare $\sum \tfrac1{n^2}$, which converges.

**Oresme and the graphs.** Oresme's diagrams appear in works such as *Tractatus de configurationibus qualitatum et motuum*. They are not coordinate geometry in Descartes' sense (which came in the seventeenth century). Historians debate how much they should count as the invention of graphing. The mean speed rule was known to Oxford scholars (the Merton calculators) before Oresme, and Oresme's contribution was the geometric argument.

**Rediscovery.** Oresme's proof was apparently not widely known later. The divergence of the harmonic series was rediscovered in the seventeenth century (by Pietro Mengoli and then the Bernoulli brothers).

**Name.** Each term is the harmonic mean of its neighbours. Ancient Greeks linked such ratios to musical harmony.
:::

## Quick check

1. Is $\tfrac13 + \tfrac14$ bigger than $\tfrac12$? ||| Yes. It is $\tfrac7{12} \approx 0.583$, which is more than $0.5$.
2. A body speeds up steadily from rest to 8 m/s in 3 s. How far does it go? ||| Area of the triangle: $\tfrac12 \times 3 \times 8 = 12$ metres.
3. If pieces shrink toward zero, must the sum stay finite? ||| No. The harmonic series $1 + \tfrac12 + \tfrac13 + \cdots$ has shrinking pieces but grows without bound.
`,
  problems: [
    {
      id: "oresme-graphs-bunch",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $\tfrac13 + \tfrac14 - \tfrac12$. Give your answer as a decimal rounded to 3 places.`,
      answer: 0.083,
      tolerance: 0.001,
      hints: ["Use a common denominator of 12."],
      solution: md`$\tfrac13 + \tfrac14 = \tfrac4{12} + \tfrac3{12} = \tfrac7{12}$. Subtract $\tfrac6{12}$ to get $\tfrac1{12} \approx 0.083$. It is positive, so the bunch is bigger than $\tfrac12$.`,
    },
    {
      id: "oresme-graphs-distance",
      kind: "numeric",
      level: 1,
      prompt: md`A cart speeds up steadily from rest to 12 m/s in 5 s. Use the area of the triangle to find the distance in metres.`,
      answer: 30,
      unit: "m",
      hints: ["Triangle area is half base times height.", "Base is the time, height is the final speed."],
      solution: md`$\tfrac12 \times 5 \times 12 = 30$ metres. Equivalently, the average speed 6 m/s for 5 s gives 30 m.`,
    },
    {
      id: "oresme-graphs-misconception",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about $1 + \tfrac12 + \tfrac13 + \tfrac14 + \cdots$ is correct?`,
      options: [
        "It stops growing because the terms get smaller and smaller",
        "It adds up to exactly 2",
        "It grows without bound, though very slowly",
        "It oscillates between two values",
      ],
      correct: 2,
      hints: ["Group the terms as 1/3+1/4, then 1/5+...+1/8, and so on.", "Each group is worth more than 1/2."],
      solution: md`Oresme's grouping shows each bunch is worth more than $\tfrac12$, and there are endlessly many bunches. So the sum grows without bound. The sum 2 belongs to the geometric series $1 + \tfrac12 + \tfrac14 + \cdots$.`,
    },
    {
      id: "oresme-graphs-bound",
      kind: "symbolic",
      level: 3,
      prompt: md`Oresme's argument gives $H_{2^k} \ge L(k)$, where $H_n = 1 + \tfrac12 + \cdots + \tfrac1n$. Write the bound $L(k)$ used in the lesson.`,
      answer: "1+k/2",
      variables: ["k"],
      hints: ["The first term is 1 and the rest come in bunches.", "Each of the $k$ bunches is worth at least $\\tfrac12$."],
      solution: md`$H_{2^k}$ is $1$ plus the term $\tfrac12$ plus blocks worth at least $\tfrac12$ each, which in total is at least $1 + \tfrac k2$. For example, $H_8 \ge 1 + \tfrac32 = 2.5$.`,
    },
    {
      id: "oresme-graphs-eight",
      kind: "numeric",
      level: 2,
      prompt: md`What is the lowest total the grouping argument guarantees for $H_{8} = 1 + \tfrac12 + \cdots + \tfrac18$? Use the bound $1 + \tfrac k2$ with $8 = 2^k$.`,
      answer: 2.5,
      hints: ["Find $k$ with $2^k = 8$."],
      solution: md`$8 = 2^3$, so $k = 3$ and the bound is $1 + \tfrac32 = 2.5$. (The true value is about $2.718$.)`,
    },
    {
      id: "oresme-graphs-shape",
      kind: "choice",
      level: 1,
      prompt: md`On Oresme's picture of speed against time, what shape shows a speed that increases steadily from rest?`,
      options: ["A rectangle", "A triangle", "A circle", "A single point"],
      correct: 1,
      hints: ["The height starts at zero and grows in a straight line."],
      solution: md`Heights growing steadily from 0 form a triangle. Constant speed gives a rectangle.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Harmonic series", tex: "H_n = 1 + \\tfrac12 + \\tfrac13 + \\cdots + \\tfrac1n" },
      { name: "Oresme's bound", tex: "H_{2^k} \\ge 1 + \\tfrac{k}{2}" },
      { name: "Distance for steady change from rest", tex: "d = \\tfrac12\\, t\\, v_{\\text{final}}" },
    ],
    keyIdeas: [
      "A changing quantity can be drawn as heights over a base line; area stands for the total amount.",
      "Steady speed gives a rectangle; steadily increasing speed from rest gives a triangle.",
      "Terms shrinking toward zero do not guarantee a finite sum: the harmonic series diverges.",
    ],
    pitfalls: [
      "Do not confuse the harmonic series (diverges) with the geometric series 1 + 1/2 + 1/4 + ... (sums to 2).",
      "Oresme's pictures are not modern coordinate graphs; do not credit him with all of analytic geometry.",
    ],
  },
  glossary: [
    { term: "harmonic series", plain: "The endless sum 1 + 1/2 + 1/3 + 1/4 + ..., which grows without bound.", definition: "The series of reciprocals of the positive integers, $\\sum 1/n$, which diverges.", etymology: "From Greek harmonikos, 'skilled in music'; the name links to the harmonics of a vibrating string.", origin: "Oresme gave the earliest known proof of its divergence, c. 1360." },
    { term: "latitude of forms", plain: "Oresme's name for the height of a quality, such as speed, at each moment.", definition: "In medieval natural philosophy, the intensity of a quality, drawn as a height above a base line.", etymology: "Latin latitudo, 'breadth'; longitudo meant 'length'.", origin: "A medieval scholastic idea developed by Oresme in the fourteenth century." },
    { term: "mean speed rule", plain: "Steadily changing speed covers the same distance as the average speed held constant.", definition: "For uniformly changing speed, distance equals the average of the start and end speeds times the time.", origin: "Also called the Merton rule; stated by Oxford scholars in the 1330s, with a geometric proof by Oresme." },
    { term: "divergent series", plain: "An endless sum whose total grows past every number or never settles down.", definition: "A series whose partial sums have no finite limit.", etymology: "From Latin divergere, 'to bend away'." },
  ],
});
