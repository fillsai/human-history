import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "lebesgue-measure",
  title: "Measure and the Lebesgue Integral",
  strand: "analysis",
  era: "rigor",
  year: 1902,
  yearNote: "Lebesgue, 1902.",
  origin: "Henri Lebesgue",
  prerequisites: ["riemann-integral", "cantor-set-theory"],
  difficulty: 5,
  summary: "Integration for wilder functions.",
  minutes: 35,
  objectives: [
    "Explain how Lebesgue measure gives a length to messy sets of points, and why countable sets get length zero.",
    "Compute the Lebesgue integral of a step-like function by sorting inputs by output value.",
    "Use the rational numbers to show a function that Riemann's method cannot integrate but Lebesgue's can.",
  ],
  lesson: md`
> **In simple words.** Riemann's integral cuts the input line into thin strips and adds up their areas. Lebesgue's integral instead sorts the inputs by how tall the graph is there, then measures how much input gives each height. To do that he needed a way to give a "length" to very messy sets of points.

## Two ways to count a pile of coins

Suppose you pour out a pile of coins and want the total value. One way is to add them in the order they lie: a dime, a penny, a quarter, a dime, and so on. Another way is to sort them first. You count how many pennies, how many dimes, how many quarters, then multiply each count by its value and add.

Both ways give the same total for an ordinary pile. Riemann's integral (a way to find the area under a graph) works like the first method. It walks along the input line from left to right. Lebesgue's integral works like the second method. It sorts the inputs by height.

## What "length" must mean

To sort inputs by height, you need the length of the group of inputs that share a height. For a single interval from $a$ to $b$ the length is $b-a$. But the group can be wild. It might be all the fractions between 0 and 1, or a dust of points with gaps everywhere.

Lebesgue (building on Émile Borel's earlier work) defined a **measure**: a rule that gives a size to such sets. The size of an interval $[a,b]$ is $b-a$. Sizes of separate pieces add up, even for countably many pieces. Here **countable** means you can list the pieces one after another, like first, second, third, and so on.

## Points have no length, and neither do fractions

A single point has measure 0. A list of points $q_1, q_2, q_3, \ldots$ also has measure 0, however long the list. Here is why, for the fractions between 0 and 1.

The fractions can be listed, because they are countable. Pick a tiny number $\varepsilon$, such as 0.001. Cover $q_1$ with an interval of length $\varepsilon/2$, cover $q_2$ with an interval of length $\varepsilon/4$, cover $q_3$ with one of length $\varepsilon/8$, and so on. The total length of all the covers is at most

$$\frac{\varepsilon}{2}+\frac{\varepsilon}{4}+\frac{\varepsilon}{8}+\cdots=\varepsilon.$$

You can choose $\varepsilon$ as small as you like. So the fractions fit inside covers of total length as small as you wish. Their measure is 0.

The Cantor set (the dust left after you keep removing middle thirds) also has measure 0. You remove lengths $\tfrac13+\tfrac29+\tfrac4{27}+\cdots=1$ from an interval of length 1, so nothing is left. Yet it has as many points as the whole line. Measure zero does not mean empty.

## A function Riemann cannot handle

Define $f(x)=1$ when $x$ is a fraction and $f(x)=0$ when it is not. This jagged function jumps between 1 and 0 in every tiny interval. Riemann's thin strips never settle down. Every strip contains both fractions and non-fractions, so the strips' tops can be 1 or 0, and the two estimates never meet.

Lebesgue sorts instead. The input values with height 1 are the fractions, which have measure 0. The input values with height 0 are all the rest, which have measure 1. So

$$\int_0^1 f = 1\cdot 0 + 0 \cdot 1 = 0.$$

The symbol $\int$ marks the integral, the exact area under a graph. Here the area comes out as 0, which feels right: the "tall" part is only a dust of points.

## A fully worked sorting example

Let $f(x)=3$ for $0\le x<2$, $f(x)=5$ for $2\le x<3$, and $f(x)=0$ elsewhere. The inputs with height 3 form an interval of measure 2. The inputs with height 5 form an interval of measure 1. Then

$$\int f = 3\cdot 2 + 5\cdot 1 = 11.$$

The same recipe works for any function that takes finitely many values on measurable pieces. For other functions, Lebesgue squeezes them between such simple functions from below, and takes the best total.

> **Try it.** Take $f(x)=x^2$ on $[0,1]$. The inputs where $f(x)>\tfrac14$ are those with $x>\tfrac12$, so they have measure $\tfrac12$. Now find the measure of the inputs where $f(x)>\tfrac19$. In general, for height $t$ the answer is $1-\sqrt t$.

## Why this mattered

By 1902 analysts faced functions too jagged for Riemann's rule. They also faced limits of nice functions that were not nice. Under Riemann's rule, the limit of integrable functions might fail to be integrable at all. Lebesgue's integral repaired this, and it later gave probability its foundation, since a probability is just a measure of total size 1.

:::detailed
### Precise statements and history

**Outer measure.** For any set $E\subseteq\mathbb R$, the Lebesgue outer measure is
$$m^*(E)=\inf\Big\{\sum_{k}(b_k-a_k) : E\subseteq \bigcup_k (a_k,b_k)\Big\},$$
the infimum over all countable covers by open intervals. The covering argument above shows $m^*(\mathbb Q\cap[0,1])=0$. A set $E$ is Lebesgue measurable if it splits every test set additively (the Carathéodory condition, from 1914). Measurable sets are closed under complements and countable unions, and $m$ is countably additive on them.

**The integral.** For a non-negative measurable $f$, the Lebesgue integral is the supremum of $\sum c_i\, m(A_i)$ over simple functions $\sum c_i 1_{A_i}\le f$. Equivalently, by the "layer cake" formula, $\int f=\int_0^\infty m(\{f>t\})\,dt$. For $f(x)=x^2$ on $[0,1]$ the layer at height $t\in[0,1]$ has measure $1-\sqrt t$, so $\int_0^1 x^2dx=\int_0^1(1-\sqrt t)\,dt=1-\tfrac23=\tfrac13$, matching the Riemann value.

**Agreement and improvement.** Every Riemann-integrable function on $[a,b]$ is Lebesgue integrable with the same value. A bounded function is Riemann integrable exactly when its set of discontinuities has Lebesgue measure zero (the Lebesgue criterion). The indicator of the rationals is discontinuous everywhere, so it fails the criterion, yet its Lebesgue integral is 0.

**Convergence theorems.** The monotone convergence and dominated convergence theorems say that, under mild conditions, a limit can move inside the integral. These are the main practical gain over Riemann's integral. They are stated here but not proved.

**What is not measurable.** Using the axiom of choice, Vitali (1905) built a set of reals with no consistent length. So "every set has a length" is false, and the word "measurable" is necessary. Without choice, models exist where every set of reals is measurable (Solovay, 1970, with an extra large-cardinal assumption).

**History caveat.** Lebesgue presented his ideas in a 1901 note and in his 1902 thesis "Intégrale, longueur, aire". Borel's 1898 work on measure for countable unions of intervals was a key precursor. Credit is usually split in this way, and the exact dates of first statements vary in the sources.
:::

## Quick check

1. What is the Lebesgue measure of the set of all fractions in $[0,1]$? ||| It is 0. Fractions are countable, so they can be covered by intervals of total length as small as you like.
2. Let $f=2$ on a set of measure 4 and $f=0$ elsewhere. What is $\int f$? ||| $2\cdot 4=8$.
3. Why does Riemann's method fail for the function that is 1 on fractions and 0 on other numbers? ||| Every thin strip contains both fractions and non-fractions, so the upper and lower estimates never meet.
`,
  problems: [
    {
      id: "lebesgue-measure-union",
      kind: "numeric",
      level: 1,
      prompt: md`Find the Lebesgue measure of $[0,1]\cup[2,2.5]\cup\{7\}$.`,
      answer: 1.5,
      hints: ["The intervals do not overlap, so add their lengths.", "A single point has measure 0."],
      solution: md`The pieces are disjoint. Their sizes are $1$, $0.5$ and $0$. The total is $1+0.5+0=1.5$.`,
    },
    {
      id: "lebesgue-measure-cover",
      kind: "numeric",
      level: 2,
      prompt: md`To cover a list of points $q_1,q_2,\ldots$ you use an interval of length $0.3/2^n$ around $q_n$, for $n=1,2,3,\ldots$ forever. What is the total length of all the intervals?`,
      answer: 0.3,
      hints: ["Factor out 0.3.", "$\\tfrac12+\\tfrac14+\\tfrac18+\\cdots=1$."],
      solution: md`The total is $0.3\left(\tfrac12+\tfrac14+\tfrac18+\cdots\right)=0.3\cdot 1=0.3$.`,
    },
    {
      id: "lebesgue-measure-dirichlet",
      kind: "choice",
      level: 2,
      prompt: md`Let $f(x)=1$ if $x$ is a fraction and $f(x)=0$ otherwise, for $x\in[0,1]$. What is its Lebesgue integral?`,
      options: ["$1$", "$\\tfrac12$", "$0$", "It does not exist for any method"],
      correct: 2,
      hints: ["What is the measure of the set where $f=1$?", "The set where $f=0$ contributes $0\\cdot 1$."],
      solution: md`The set where $f=1$ is the fractions, with measure 0. So $\int f=1\cdot0+0\cdot1=0$. The Riemann integral does not exist, but the Lebesgue integral does.`,
    },
    {
      id: "lebesgue-measure-sorting",
      kind: "symbolic",
      level: 2,
      prompt: md`A function equals $c$ on a set of measure $m$, equals $d$ on a set of measure $n$, and is $0$ elsewhere. Write its Lebesgue integral in terms of $c,d,m,n$.`,
      answer: "c*m+d*n",
      variables: ["c", "d", "m", "n"],
      hints: ["Multiply each height by the measure of the inputs with that height."],
      solution: md`Sort by height. The height-$c$ part gives $c\,m$, the height-$d$ part gives $d\,n$, and the rest gives $0$. The integral is $cm+dn$.`,
    },
    {
      id: "lebesgue-measure-cantor",
      kind: "choice",
      level: 3,
      prompt: md`At stage $k$ of building the Cantor set you remove $2^{k-1}$ middle-third intervals, each of length $3^{-k}$, from $[0,1]$. What is the measure of the Cantor set?`,
      options: ["$\\tfrac13$", "$\\tfrac12$", "$1$", "$0$"],
      correct: 3,
      hints: ["Add the removed lengths: $\\sum_{k\\ge1}2^{k-1}/3^k$.", "It is a geometric series."],
      solution: md`The removed total is $\sum_{k\ge1}\tfrac{2^{k-1}}{3^k}=\tfrac13\cdot\tfrac{1}{1-2/3}=1$. So what remains has measure $1-1=0$.`,
    },
    {
      id: "lebesgue-measure-layers",
      kind: "numeric",
      level: 3,
      prompt: md`For $f(x)=x^2$ on $[0,1]$, the set where $f(x)>t$ has measure $1-\sqrt t$ for $0\le t\le1$. The Lebesgue integral equals $\int_0^1(1-\sqrt t)\,dt$. Compute it, rounded to 2 decimals.`,
      answer: 0.33,
      tolerance: 0.01,
      hints: ["$\\int_0^1 \\sqrt t\\,dt=\\tfrac23$."],
      solution: md`$\int_0^1 1\,dt=1$ and $\int_0^1\sqrt t\,dt=\tfrac23$. So the result is $1-\tfrac23=\tfrac13\approx0.33$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Length of an interval", tex: "m([a,b]) = b-a" },
      { name: "Integral of a simple function", tex: "\\int \\sum_i c_i 1_{A_i} = \\sum_i c_i\\, m(A_i)" },
      { name: "Layer-cake formula", tex: "\\int f = \\int_0^\\infty m(\\{f>t\\})\\,dt \\quad (f\\ge 0)" },
    ],
    keyIdeas: [
      "Lebesgue sorts inputs by output height; Riemann slices the input line.",
      "Measure extends length to messy sets and is additive over countably many disjoint pieces.",
      "Countable sets, such as the fractions, have measure zero; so does the Cantor set.",
    ],
    pitfalls: [
      "Measure zero does not mean empty: the Cantor set has measure 0 and uncountably many points.",
      "Not every set of reals is measurable; the proof of that uses the axiom of choice.",
    ],
  },
  glossary: [
    { term: "Lebesgue measure", plain: "A rule that gives a length to very messy sets of points on the line.", definition: "The countably additive extension of interval length to the measurable subsets of the real line.", origin: "Developed by Henri Lebesgue around 1901-1902, building on Émile Borel's earlier work." },
    { term: "null set", plain: "A set of points with total length zero, even if it has infinitely many points.", definition: "A set of Lebesgue measure zero: it can be covered by intervals of total length less than any chosen positive number.", etymology: "From German Nullmenge, built on Latin nullus, 'none'." },
    { term: "Lebesgue integral", plain: "An area under a graph found by sorting the inputs by height and measuring each group.", definition: "The integral defined from measure, as the supremum of integrals of simple functions lying below the function.", origin: "Introduced by Henri Lebesgue in his 1902 thesis." },
  ],
});
