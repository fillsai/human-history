import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "zeno-paradoxes",
  title: "Zeno's Paradoxes",
  strand: "analysis",
  era: "greece",
  year: -450,
  yearNote: "Zeno of Elea flourished c. 450 BCE; the paradoxes survive through Aristotle's account.",
  origin: "Zeno of Elea",
  prerequisites: ["arithmetic-basics", "proof-and-deduction"],
  difficulty: 3,
  summary: "Motion, infinity and sums of infinitely many parts.",
  minutes: 30,
  objectives: [
    "Explain the dichotomy and Achilles arguments and what they seem to show.",
    "Compute the sum of a geometric progression such as $\\frac12+\\frac14+\\frac18+\\cdots$ and the meeting time in Achilles' race.",
    "Use infinite sums to say where the arguments go wrong, and state what is still debated.",
  ],
  lesson: md`
> **In simple words.** Zeno of Elea asked how anything can ever arrive anywhere. To cross a room you must first cover half the way, then half of what is left, then half again, forever. That looks like infinitely many jobs. His puzzles forced thinkers to treat motion and endless sums very carefully.

## Who was Zeno?

Zeno lived in Elea, a Greek city in southern Italy, around 450 BCE. He was a follower of Parmenides, who taught that reality is one unchanging whole and that change and motion are illusions.

Zeno wrote no book that survives. We know his arguments mostly from Aristotle, who described them in his *Physics* about a century later, and from later commentators. Plato also wrote about Zeno, though his account is a dialogue and not a record. Aristotle gives the wording, so the exact form of the originals is uncertain.

Zeno's aim, as far as we can tell, was not to make fun of mathematics. He wanted to defend Parmenides by showing that ordinary ideas of motion lead to absurd results.

## The dichotomy

You want to walk 1 metre to a wall. Before you reach it, you must reach the halfway point. Then you must get to the point halfway through what remains. Then halfway again.

The distances you must cover are

$$\frac12,\ \frac14,\ \frac18,\ \frac1{16},\ \dots$$

There is no last step, because after each one there is still a gap. Zeno concludes that you must finish infinitely many tasks in a finite time, which seems impossible. So, he says, you can never get started, or never arrive.

## Adding up the pieces

Let us add the pieces and see what happens. After one step you have walked $\frac12$. After two, $\frac12 + \frac14 = \frac34$. After three, $\frac34 + \frac18 = \frac78$.

The pattern is easy. After $n$ steps the distance left is $\frac1{2^n}$, so the distance walked is $1 - \frac1{2^n}$.

| Steps | Walked | Left |
| --- | --- | --- |
| 1 | $\frac12$ | $\frac12$ |
| 2 | $\frac34$ | $\frac14$ |
| 5 | $\frac{31}{32}$ | $\frac1{32}$ |
| 10 | $\frac{1023}{1024}$ | $\frac1{1024}$ |

The gap shrinks below any size you name, so the total of all the pieces is exactly 1. The sum of infinitely many pieces can be a normal finite number. That is the key idea behind the modern answer.

A picture helps. Take a square of area 1. Shade half, then half of what is left, then half of that. The shaded parts fill the whole square, and nothing is left over.

## Achilles and the tortoise

The fast runner Achilles races a slow tortoise that has a head start. Zeno says Achilles can never catch up. When he reaches where the tortoise was, the tortoise has moved a little way ahead. When he reaches that new spot, it has moved again. This repeats forever.

**Worked example.** Achilles runs at 10 m/s. The tortoise crawls at 1 m/s and starts 100 m ahead.

- Achilles runs 100 m to the tortoise's start. The tortoise is now 10 m ahead.
- Achilles runs 10 m. The tortoise is now 1 m ahead.
- Then 1 m, then 0.1 m, then 0.01 m, and so on.

The distances Achilles runs add up to

$$100 + 10 + 1 + 0.1 + \cdots = 111.111\ldots = \frac{1000}{9}\ \text{m}.$$

The times add up too. The first leg takes 10 s, the next 1 s, then 0.1 s, and so on. Total time: $10 + 1 + 0.1 + \cdots = 11.111\ldots = \frac{100}{9}$ s.

Check with simple algebra. They meet when $10t = 100 + t$, so $9t = 100$ and $t = \frac{100}{9} \approx 11.11$ s. The infinite sum and the equation agree. Achilles catches the tortoise after about 11.11 s.

> **Try it.** Walk toward a wall. Mark halfway, then halfway again, a few times. Notice how the marks bunch up and how the pieces get tiny. Do you ever stop moving? Or do the infinitely many marks fit into one walk?

## The arrow and the stadium

Two more arguments are reported. In the **arrow**, an arrow in flight occupies one place at each single instant, so it is at rest at that instant. If it is at rest at every instant, how can it ever move?

In the **stadium**, rows of bodies pass each other at different speeds. Aristotle's report is hard to follow, and scholars still argue about what the original point was.

The arrow poses a deeper problem than the sums do. Modern mathematics answers it by defining speed over an interval of time, not at a frozen instant. We return to this below.

:::detailed
### The geometric series

A geometric series (a sum where each term is the same multiple of the one before) is

$$a + ar + ar^2 + ar^3 + \cdots.$$

The partial sum of the first $n$ terms is $S_n = a\,\dfrac{1 - r^n}{1 - r}$ for $r \neq 1$. This follows from $S_n - rS_n = a - ar^n$. When $|r| < 1$, the term $r^n$ shrinks toward 0 as $n$ grows, and the partial sums approach a **limit** (a number the partial sums get as close to as we like and stay close to). Then

$$a + ar + ar^2 + \cdots = \frac{a}{1-r}, \qquad |r| < 1.$$

For the dichotomy, $a = r = \frac12$, so the sum is $\frac{1/2}{1/2} = 1$. For Achilles' distances, $a = 100$ and $r = \frac1{10}$, so the sum is $\frac{100}{9/10} = \frac{1000}{9}$.

### What the mathematics does and does not settle

Aristotle answered Zeno by separating a potential infinity (a line can always be divided further) from an actual infinity (infinitely many finished parts). He also noted that the time taken is divided in the same way as the distance, so a finite time can hold infinitely many sub-intervals.

The modern account defines the sum of an infinite list as the limit of its partial sums. That idea was made rigorous in the 19th century, notably by Cauchy and Weierstrass. With it, the sums above are exactly 1 and $\frac{1000}{9}$.

Some philosophers argue that this settles the mathematics but not the whole puzzle. They ask whether an infinite number of separate tasks can be completed in order, one after another (a "supertask"). The question is still discussed. The honest summary is that the calculation is secure, and the philosophical reading is debated.

### The arrow and the calculus

In calculus, the velocity at an instant is defined as the limit of distance over time as the time interval shrinks. So an arrow has a speed at each instant even though it moves through no distance in that instant. This definition resolves the arrow within the standard theory, though it depends on seeing motion as a property of how position changes over times, not of a single instant.

### Historical notes

Aristotle's four arguments of motion are the dichotomy, Achilles, the arrow and the stadium. Simplicius, a commentator of the 6th century CE, preserves some fragments quoted from Zeno himself, mostly about plurality. The dating of Zeno's work comes from Plato's *Parmenides*, a dialogue whose historical accuracy is doubted by many scholars.
:::

## Quick check

1. In the dichotomy, how much of the 1 metre remains after 5 halvings? ||| $\frac1{2^5} = \frac1{32}$ of a metre.
2. What do $\frac12 + \frac14 + \frac18 + \cdots$ add up to? ||| They add up to exactly 1, since the distance still left shrinks below any size.
3. Why do we say we know Zeno's arguments only second-hand? ||| His own writing is lost. We rely on Aristotle's report and later commentators.
`,
  problems: [
    {
      id: "zeno-paradoxes-partial-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Add the first five pieces of the dichotomy: $\frac12 + \frac14 + \frac18 + \frac1{16} + \frac1{32}$. Give a decimal (rounded to 3 decimals).`,
      answer: 0.96875,
      tolerance: 0.001,
      hints: ["After $n$ pieces the distance walked is $1 - \\frac1{2^n}$."],
      solution: md`The sum is $1 - \dfrac1{32} = \dfrac{31}{32} = 0.96875 \approx 0.969$.`,
    },
    {
      id: "zeno-paradoxes-achilles-time",
      kind: "numeric",
      level: 2,
      prompt: md`Achilles runs at 10 m/s and a tortoise at 1 m/s, with the tortoise starting 100 m ahead. After how many seconds does Achilles catch it? Round to 2 decimal places.`,
      answer: 11.11,
      tolerance: 0.01,
      unit: "s",
      hints: ["They meet when both have run to the same point.", "Solve $10t = 100 + t$."],
      solution: md`Achilles' position is $10t$; the tortoise's is $100 + t$. Setting them equal gives $9t = 100$, so $t = \frac{100}{9} \approx 11.11$ s.`,
    },
    {
      id: "zeno-paradoxes-third",
      kind: "numeric",
      level: 3,
      prompt: md`Find the exact value of $\frac13 + \frac19 + \frac1{27} + \frac1{81} + \cdots$ (it goes on forever). Give a decimal.`,
      answer: 0.5,
      hints: ["Each term is one third of the one before.", "Use $\\frac{a}{1-r}$ with $a = \\frac13$ and $r = \\frac13$."],
      solution: md`The sum is $\dfrac{1/3}{1 - 1/3} = \dfrac{1/3}{2/3} = \dfrac12$.`,
    },
    {
      id: "zeno-paradoxes-geometric",
      kind: "symbolic",
      level: 3,
      prompt: md`For a ratio $r$ with $|r|<1$, the infinite sum $a + ar + ar^2 + \cdots$ has a closed form. Write it in terms of $a$ and $r$.`,
      answer: "a/(1-r)",
      variables: ["a", "r"],
      hints: ["Subtract $rS$ from $S$ and watch most terms cancel."],
      solution: md`Let $S = a + ar + ar^2 + \cdots$. Then $rS = ar + ar^2 + \cdots$, so $S - rS = a$. Hence $S = \dfrac{a}{1-r}$.`,
    },
    {
      id: "zeno-paradoxes-remaining",
      kind: "symbolic",
      level: 2,
      prompt: md`After $n$ halvings of a 1-metre walk, how much distance is left? Write it in terms of $n$.`,
      answer: "1/2^n",
      variables: ["n"],
      hints: ["Each halving cuts the remaining distance in half."],
      solution: md`After $n$ halvings the remaining distance is $\left(\tfrac12\right)^n = \dfrac1{2^n}$ metres.`,
    },
    {
      id: "zeno-paradoxes-conclusion",
      kind: "choice",
      level: 1,
      prompt: md`What does modern mathematics say about the dichotomy?`,
      options: [
        "Infinitely many pieces always add up to infinity, so motion is impossible.",
        "Infinitely many shrinking pieces can add up to a finite total, so the walk has a finite length and a finite time.",
        "The pieces do not add up to anything, so the question is meaningless.",
        "Zeno's distances are wrong, because the first step is not half.",
      ],
      correct: 1,
      hints: ["Compute $\\frac12 + \\frac14 + \\frac18 + \\cdots$ for a few terms."],
      solution: md`The pieces add up to exactly 1. Infinitely many pieces can have a finite sum when they shrink fast enough. Some philosophers still debate the "supertask" question, but the arithmetic is settled.`,
    },
    {
      id: "zeno-paradoxes-source",
      kind: "choice",
      level: 2,
      prompt: md`How do we know about Zeno's paradoxes?`,
      options: [
        "From Zeno's own surviving book, preserved in full.",
        "Mainly from Aristotle's report in his Physics, and later commentators.",
        "From Euclid's Elements, which lists them as theorems.",
        "From Babylonian clay tablets.",
      ],
      correct: 1,
      hints: ["Zeno left no surviving complete work."],
      solution: md`Zeno's book is lost. Aristotle (about a century later) described the arguments in his Physics, and later writers such as Simplicius add some detail.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Dichotomy partial sum", tex: "\\frac12+\\frac14+\\cdots+\\frac1{2^n}=1-\\frac1{2^n}" },
      { name: "Geometric series (|r|<1)", tex: "a+ar+ar^2+\\cdots=\\frac{a}{1-r}" },
      { name: "Finite geometric sum", tex: "a+ar+\\cdots+ar^{n-1}=a\\,\\frac{1-r^n}{1-r}" },
      { name: "Catch-up time", tex: "t=\\frac{\\text{head start}}{v_\\text{fast}-v_\\text{slow}}" },
    ],
    keyIdeas: [
      "Infinitely many shrinking pieces can add up to a finite total.",
      "Zeno's arguments are known through Aristotle and later writers, not his own text.",
      "The arrow argument is answered by defining speed over an interval of time, using limits.",
    ],
    pitfalls: [
      "Zeno did not prove motion is impossible; he showed that common ideas of it lead to puzzles.",
      "An infinite sum does not always give a finite value; the pieces must shrink fast enough.",
      "The philosophical question about completing infinite tasks is not fully closed by the calculation.",
    ],
  },
  glossary: [
    {
      term: "Zeno's dichotomy",
      plain: "The argument that to cross any distance you must first cover half, then half the rest, forever.",
      definition: "One of Zeno's arguments against motion. It splits a journey into infinitely many halves, seeming to require infinitely many tasks.",
      etymology: "Dichotomy comes from Greek dicha, in two, and tome, a cutting.",
      origin: "Zeno of Elea (about 450 BCE), as reported by Aristotle.",
    },
    {
      term: "Achilles and the tortoise",
      plain: "The puzzle that a fast runner can never catch a slower one with a head start.",
      definition: "Zeno's argument that Achilles must always first reach where the tortoise was, and by then it has moved on.",
      origin: "Zeno of Elea; preserved by Aristotle in the Physics.",
    },
    {
      term: "Supertask",
      plain: "An imagined job made of infinitely many steps that are all finished in a limited time.",
      definition: "A process consisting of infinitely many sequential actions completed in a finite time, as in Zeno's dichotomy.",
      origin: "The word was coined by the philosopher James F. Thomson in the 1950s.",
    },
  ],
});
