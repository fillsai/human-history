import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "metric-spaces",
  title: "Metric Spaces",
  strand: "topology",
  era: "rigor",
  year: 1906,
  yearNote: "Frechet, 1906.",
  origin: "Maurice Fréchet",
  prerequisites: ["epsilon-delta"],
  difficulty: 4,
  summary: "Distance in the abstract.",
  minutes: 30,
  objectives: [
    "Explain the three rules that make a distance rule a metric.",
    "Compute distances between points and between functions under different metrics.",
    "Use a distance to define balls and limits in a space that is not the ordinary line.",
  ],
  lesson: md`
> **In simple words.** A distance rule can be defined for many kinds of objects, not only points on a map. Three fair rules are enough. Fréchet saw in 1906 that these rules are all you need to talk about closeness and limits.

## What is distance, really?

On a number line, the distance between $x$ and $y$ is $|x-y|$. In the plane, you can measure with a ruler. But we also talk about distance in other ways. A taxi in a city cannot cut through buildings. It must follow the streets. A bird can fly straight. Both are fair ways to say "how far".

Mathematicians asked what any good distance must have in common. They found three rules. A rule $d(x,y)$ that gives a number for every pair of objects is called a **metric** (a distance rule) if it obeys:

1. $d(x,y)\ge0$, and $d(x,y)=0$ only when $x=y$. Nothing is closer to you than you.
2. $d(x,y)=d(y,x)$. The distance there equals the distance back.
3. $d(x,z)\le d(x,y)+d(y,z)$. A detour through a third point is never shorter. This is the **triangle inequality**.

A set together with a metric is called a **metric space**.

## One pair of points, three distances

Take the points $A=(1,2)$ and $B=(4,6)$ in the plane. Walk across 3 units east and 4 units north.

- **Straight line (bird).** $d_2=\sqrt{3^2+4^2}=5$.
- **Taxi (city blocks).** $d_1=|4-1|+|6-2|=3+4=7$.
- **Biggest single step.** $d_\infty=\max(3,4)=4$.

All three satisfy the three rules. So the plane is a metric space in three different ways. The answers differ, because the word "distance" was never one fixed thing.

## A rule that is not a metric

Try $d(x,y)=(x-y)^2$ on the number line. Rules 1 and 2 hold. Check rule 3 with $x=0$, $y=1$, $z=2$. Then $d(0,2)=4$, but $d(0,1)+d(1,2)=1+1=2$. The direct trip is longer than the detour, so rule 3 fails. This is not a metric.

## Balls and closeness

Once you have a metric, you can draw a **ball**: all points within distance $r$ of a center. In the plane with the bird's metric, a ball is a disc. With the taxi metric, a ball of radius 1 around the origin is a diamond with corners at $(\pm1,0)$ and $(0,\pm1)$. Its edge is where $|x|+|y|=1$.

A **limit** now makes sense. A list of points $x_1,x_2,\ldots$ approaches $x$ when the distances $d(x_n,x)$ shrink toward 0. This is the same idea as the epsilon-delta definition. Here epsilon (a tiny positive number) is how close you demand to get, and delta says how near the inputs must be, with $|x-y|$ replaced by $d(x,y)$. In this way, the idea of nearness is used far beyond numbers.

## Distance between functions

Here is the case that mattered to analysts. Take two continuous functions $f$ and $g$ on $[0,1]$. Define their distance as the biggest vertical gap:

$$d(f,g)=\max_{0\le x\le1}|f(x)-g(x)|.$$

For $f(x)=x$ and $g(x)=x^2$, the gap is $x-x^2$. It is largest at $x=\tfrac12$, where it equals $\tfrac12-\tfrac14=\tfrac14$. So $d(f,g)=\tfrac14$. Two functions are close when their graphs stay close everywhere.

> **Try it.** Compare the taxi distance and the straight-line distance from $(0,0)$ to $(3,4)$. Then try $(0,0)$ to $(5,0)$. The two answers agree only when you move along a single axis.

:::detailed
### Details, examples and history

**Checking rule 3 for the taxi metric.** In one coordinate, $|a-c|\le|a-b|+|b-c|$ holds because $|s+t|\le|s|+|t|$. Sum this over the two coordinates to get $d_1(P,R)\le d_1(P,Q)+d_1(Q,R)$.

**The name.** The triangle inequality in this form goes back to Euclid, Elements I.20, which says that two sides of a triangle together exceed the third. The Euclidean metric satisfies it by Cauchy–Schwarz.

**Other examples.**
- The discrete metric: $d(x,y)=1$ for $x\ne y$ and $0$ otherwise. A ball of radius $\tfrac12$ around $x$ contains only $x$, and a sequence converges only if it is eventually constant.
- Words of equal length, with $d$ the number of positions where they differ (the Hamming distance).
- The supremum metric on bounded continuous functions: convergence in this metric is uniform convergence.

**Why it matters.** Many theorems about limits and continuity need only the three rules. A function $f$ between metric spaces is continuous at $a$ when for every $\varepsilon>0$ there is $\delta>0$ with $d(x,a)<\delta\Rightarrow d(f(x),f(a))<\varepsilon$. Completeness (every Cauchy sequence converges) and compactness (every sequence has a convergent subsequence) are then definable. The rational numbers with the usual metric are not complete: the Newton iterates $1,\tfrac32,\tfrac{17}{12},\ldots$ for $\sqrt2$ form a Cauchy sequence of fractions whose limit is not a fraction.

**History caveat.** Maurice Fréchet introduced abstract spaces with a distance in his 1906 doctoral thesis, studying limits for sets of functions. His term was not "metric space". That name is usually credited to Felix Hausdorff (1914), who also built the general notion of topology. Fréchet and Hausdorff worked at about the same time, and the sources divide credit in different ways.
:::

## Quick check

1. Find the taxi distance between $(0,0)$ and $(3,4)$. ||| $|3|+|4|=7$.
2. Which rule fails for $d(x,y)=(x-y)^2$? ||| The triangle inequality: $d(0,2)=4>d(0,1)+d(1,2)=2$.
3. Is the distance between two functions $f,g$ ever negative under the max-gap metric? ||| No. It is a maximum of non-negative numbers $|f(x)-g(x)|$, and it is 0 only if $f=g$.
`,
  problems: [
    {
      id: "metric-spaces-taxi",
      kind: "numeric",
      level: 1,
      prompt: md`Find the taxi distance $d_1$ between $(1,2)$ and $(4,6)$.`,
      answer: 7,
      hints: ["Add the horizontal and vertical differences."],
      solution: md`$d_1=|4-1|+|6-2|=3+4=7$.`,
    },
    {
      id: "metric-spaces-max",
      kind: "numeric",
      level: 1,
      prompt: md`Find the max distance $d_\infty=\max(|x_1-y_1|,|x_2-y_2|)$ between $(-1,5)$ and $(3,2)$.`,
      answer: 4,
      hints: ["Compute each coordinate difference in absolute value."],
      solution: md`The differences are $|-1-3|=4$ and $|5-2|=3$. The maximum is $4$.`,
    },
    {
      id: "metric-spaces-fail",
      kind: "choice",
      level: 2,
      prompt: md`Which of these is NOT a metric on the real numbers?`,
      options: ["$d(x,y)=|x-y|$", "$d(x,y)=(x-y)^2$", "$d(x,y)=\\min(1,|x-y|)$", "$d(x,y)=2|x-y|$"],
      correct: 1,
      hints: ["Test the triangle inequality with $0,1,2$."],
      solution: md`For $(x-y)^2$ we get $d(0,2)=4>d(0,1)+d(1,2)=2$, so the triangle inequality fails. The other three are metrics.`,
    },
    {
      id: "metric-spaces-sup",
      kind: "numeric",
      level: 2,
      prompt: md`On $[0,1]$ use $d(f,g)=\max|f(x)-g(x)|$. Find $d(f,g)$ for $f(x)=x$ and $g(x)=x^2$.`,
      answer: 0.25,
      hints: ["Maximise $x-x^2$ on $[0,1]$.", "The maximum of $x-x^2$ occurs at $x=\\tfrac12$."],
      solution: md`$x-x^2\ge0$ on $[0,1]$, and $x-x^2=\tfrac14-(x-\tfrac12)^2$. Its largest value is $\tfrac14$, reached at $x=\tfrac12$.`,
    },
    {
      id: "metric-spaces-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`For $x\ge1$ and $y\ge1$, write the taxi distance $d_1\big((x,y),(1,1)\big)$ as an expression in $x$ and $y$.`,
      answer: "x+y-2",
      variables: ["x", "y"],
      hints: ["Both differences are non-negative, so drop the absolute values."],
      solution: md`$d_1=|x-1|+|y-1|=(x-1)+(y-1)=x+y-2$.`,
    },
    {
      id: "metric-spaces-discrete",
      kind: "choice",
      level: 3,
      prompt: md`In a space with the discrete metric ($d=1$ for different points, $0$ for equal points), what is the ball of radius $\tfrac12$ around a point $p$?`,
      options: ["The whole space", "Only the point $p$ itself", "The empty set", "All points except $p$"],
      correct: 1,
      hints: ["Which points $x$ have $d(x,p)<\\tfrac12$?"],
      solution: md`The only distance below $\tfrac12$ is $0$, which happens only for $x=p$. So the ball is $\{p\}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Three rules of a metric", tex: "d(x,y)\\ge0,\\ \\ d(x,y)=d(y,x),\\ \\ d(x,z)\\le d(x,y)+d(y,z)" },
      { name: "Taxi and max metrics in the plane", tex: "d_1=|x_1-y_1|+|x_2-y_2|,\\quad d_\\infty=\\max(|x_1-y_1|,|x_2-y_2|)" },
      { name: "Open ball", tex: "B(p,r)=\\{x: d(x,p)<r\\}" },
    ],
    keyIdeas: [
      "A metric needs only three rules: zero only for equal points, symmetry, and the triangle inequality.",
      "The same set can carry many metrics, with different balls and different distances.",
      "Limits and continuity can be defined from any metric, so they apply to spaces of functions.",
    ],
    pitfalls: [
      "Distance does not have to be a straight line; taxi distance also counts.",
      "Squaring a distance usually breaks the triangle inequality.",
    ],
  },
  glossary: [
    { term: "metric space", plain: "A set of objects together with a fair way to measure the distance between any two of them.", definition: "A set $X$ with a function $d:X\\times X\\to[0,\\infty)$ satisfying positivity, symmetry and the triangle inequality.", etymology: "Greek metron, 'measure'.", origin: "Introduced by Maurice Fréchet in 1906; the name 'metric space' is usually credited to Felix Hausdorff (1914)." },
    { term: "triangle inequality", plain: "Going straight from A to C is never longer than going through a stop at B.", definition: "$d(x,z)\\le d(x,y)+d(y,z)$ for all points $x,y,z$.", origin: "Euclid proved the geometric form for triangles in Elements, Book I, Proposition 20." },
    { term: "taxi metric", plain: "A distance that adds the east-west and north-south steps, like driving along city blocks.", definition: "On the plane, $d_1(P,Q)=|x_1-y_1|+|x_2-y_2|$.", origin: "Also called the Manhattan distance, after the street grid of Manhattan." },
    { term: "open ball", plain: "All the points that are closer than some set distance to a chosen center.", definition: "$B(p,r)=\\{x: d(x,p)<r\\}$." },
  ],
});
