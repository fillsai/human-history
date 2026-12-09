import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "cauchy-limits",
  title: "Limits and Continuity (Cauchy)",
  strand: "analysis",
  era: "enlightenment",
  year: 1821,
  yearNote: "Cauchy, Cours d'analyse, 1821.",
  origin: "Augustin-Louis Cauchy",
  prerequisites: ["taylor-series","differentiation-rules"],
  difficulty: 4,
  summary: "The beginning of rigorous analysis.",
  minutes: 30,
  objectives: [
    "Explain what it means for a value to approach a limit, and for a function to be continuous.",
    "Compute a limit and find how close x must be to meet a given tolerance.",
    "Use the gap-and-tolerance idea to test whether a function or sequence behaves as claimed.",
  ],
  lesson: md`
> **In simple words.** Cauchy asked what it really means to get closer and closer to a number. His answer: a value approaches a target if you can make the gap as small as you like. A curve is unbroken (continuous) if a tiny change in the input makes only a tiny change in the output.

## The problem: calculus worked, but nobody could say why

By 1800, calculus (the maths of change and of areas) gave right answers about planets, pendulums and heat. Yet its key words were fuzzy. People spoke of "infinitely small" amounts and of values that "approach" others. Nobody agreed on what these phrases meant exactly.

In 1821 Augustin-Louis Cauchy published a textbook for his students at the École Polytechnique in Paris. It was called *Cours d'analyse*. In it he tried to say precisely what a **limit** is. A limit is the value that something gets closer and closer to.

His idea, in modern wording: a quantity approaches a fixed value $L$ if the gap between them can be made smaller than any size you name.

## Approaching is not touching

Look at the numbers $\tfrac12, \tfrac23, \tfrac34, \tfrac45, \ldots$ The $n$-th number is $\tfrac{n}{n+1} = 1 - \tfrac{1}{n+1}$. The numbers climb toward 1 but never equal it.

Play a game. A challenger names a tolerance, a size of gap, for example $0.001$. You must find a place in the list after which every number is closer to 1 than that.

The gap at step $n$ is $\tfrac{1}{n+1}$. It is smaller than $0.001$ when $n+1 > 1000$, so from $n = 1000$ onward. If the challenger asks for $0.000001$, you pick a later place. You can always answer, so we say the limit is 1.

Notice that 1 is never reached. The limit is where the list is heading, and you can say exactly where that is without ever arriving.

## Limits of a function

Now ask what happens to a function $f(x)$ when $x$ gets close to a number $a$. Take

$$f(x) = \frac{x^2 - 1}{x - 1}.$$

At $x = 1$ this is $\tfrac00$, which has no meaning. But for every $x$ that is not 1, we can cancel: $f(x) = \tfrac{(x-1)(x+1)}{x-1} = x + 1$. As $x$ gets close to 1, $f(x)$ gets close to 2. We write $\lim_{x \to 1} f(x) = 2$.

The limit asks only what happens *near* $a$, not *at* $a$. That is why it still makes sense here, even though $f(1)$ is undefined.

## Continuity: no jumps, no holes

A function is **continuous** at $a$ when its value at $a$ matches its limit there. Cauchy put it in words like these: a tiny change in $x$ produces only a tiny change in $f(x)$.

Worked example. Let $f(x) = 3x + 1$ and $a = 2$, so $f(2) = 7$. The challenger wants $f(x)$ within $0.03$ of 7. We need $|f(x) - 7| = |3x - 6| = 3|x - 2| < 0.03$. That holds when $|x - 2| < 0.01$.

So for tolerance $0.03$ we can answer with closeness $0.01$. For any tolerance $t$, the answer is closeness $\tfrac t3$. Since we can always answer, $f$ is continuous at 2.

Now take a step function: $f(x) = 0$ for $x < 0$ and $f(x) = 1$ for $x \ge 0$. Near 0 the output jumps by 1. If the tolerance is $\tfrac12$, no closeness works, because points just left of 0 give 0 and points at 0 give 1. So this function is not continuous at 0.

> **Try it.** Let $f(x) = 5x - 2$ and $a = 1$. Find how close $x$ must be to 1 so that $f(x)$ is within $0.1$ of $f(1)$. (Answer: closer than $0.02$, because $|f(x) - 3| = 5|x-1|$.)

## Why this mattered

With this idea, results about change could be proved from clear definitions. Cauchy also gave a test for when an infinite list settles down: its terms must eventually all be very close to each other. This test is named after him. His book began the work of putting calculus on firm ground.

Cauchy's own wording still used "infinitely small" quantities. The fully inequality-based version, with a tolerance and a closeness in every step, took shape later in the 1800s, notably in the lectures of Karl Weierstrass.

:::detailed
### Precise statements

**Limit of a function.** $\lim_{x\to a} f(x) = L$ means: for every $\varepsilon > 0$ there is a $\delta > 0$ such that $0 < |x - a| < \delta$ implies $|f(x) - L| < \varepsilon$.

**Continuity at $a$.** $f$ is continuous at $a$ if $f(a)$ is defined and $\lim_{x\to a} f(x) = f(a)$. Equivalently: for every $\varepsilon > 0$ there is a $\delta > 0$ with $|x - a| < \delta \Rightarrow |f(x) - f(a)| < \varepsilon$.

**Limit of a sequence.** $a_n \to L$ means: for every $\varepsilon > 0$ there is $N$ such that $n \ge N$ implies $|a_n - L| < \varepsilon$. For $a_n = \tfrac{n}{n+1}$ and $L = 1$, take $N > \tfrac1\varepsilon - 1$.

**A nonlinear example.** Show $f(x) = x^2$ is continuous at $a = 2$. We have $|x^2 - 4| = |x - 2|\,|x + 2|$. If $|x - 2| < 1$, then $|x + 2| < 5$. So choose $\delta = \min(1, \varepsilon/5)$. Then $|x - 2| < \delta$ gives $|x^2 - 4| < 5 \cdot \varepsilon/5 = \varepsilon$.

**Cauchy sequences.** A sequence is a Cauchy sequence if for every $\varepsilon > 0$ there is $N$ with $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$. Cauchy stated in 1821 that such a sequence of real numbers converges. A full proof needs a precise construction of the real numbers (completeness). That came later, with Dedekind, Cantor and Weierstrass. The idea of this criterion also appears in Bolzano's work of 1817.

**Honest history.** Cauchy did not write the modern $\varepsilon$-$\delta$ definition in the form above. He used the language of variables that become "infinitely small" (variables with limit 0), and some of his proofs use inequalities with $\varepsilon$ and $\delta$ in practice. Historians still discuss how close his methods were to the modern ones. Credit for the standard static $\varepsilon$-$\delta$ style is usually given to Weierstrass and his students.

**A famous slip.** In 1821 Cauchy stated that a convergent series of continuous functions has a continuous sum. Abel pointed out a counterexample in 1826: for $|x| < \pi$,

$$\sin x - \tfrac12 \sin 2x + \tfrac13 \sin 3x - \cdots = \tfrac x2,$$

yet at $x = \pi$ every term is 0, so the sum is 0 there, while the values just left of $\pi$ approach $\tfrac\pi2$. The sum jumps. The statement was later repaired by adding a condition, uniform convergence, studied by Stokes, Seidel and Weierstrass in the 1840s and 1850s.

**Not covered here.** Limits at infinity, one-sided limits, and the theorems that follow from continuity (the intermediate value theorem and the extreme value theorem) need the completeness of the real numbers and are not proved here.
:::

## Quick check

1. What is $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$? ||| For $x \ne 3$ the fraction equals $x + 3$, so the limit is $6$, even though the expression is undefined at $x = 3$.
2. Does the list $\tfrac12, \tfrac23, \tfrac34, \ldots$ ever equal its limit 1? ||| No. Every term is below 1. The limit is the target the terms approach, and it need not be reached.
3. Is the step function ($0$ for $x<0$, $1$ for $x \ge 0$) continuous at 0? ||| No. A tiny change in $x$ across 0 changes the output by a full 1, so it jumps.
`,
  problems: [
    {
      id: "cauchy-limits-factor",
      kind: "numeric",
      level: 1,
      prompt: md`Find $\displaystyle\lim_{x\to 2}\frac{x^2-4}{x-2}$.`,
      answer: 4,
      hints: ["The value at $x=2$ is $\\tfrac00$, so cancel a common factor first.", "$x^2-4=(x-2)(x+2)$."],
      solution: md`For $x\ne2$, $\dfrac{x^2-4}{x-2}=\dfrac{(x-2)(x+2)}{x-2}=x+2$. As $x\to2$ this approaches $4$. The limit is $4$.`,
    },
    {
      id: "cauchy-limits-meaning",
      kind: "choice",
      level: 1,
      prompt: md`What does it mean to say $\lim_{x\to a} f(x) = L$?`,
      options: [
        "$f(a)$ must exist and be equal to $L$ exactly.",
        "$f(x)$ can be made as close to $L$ as you like by taking $x$ near $a$.",
        "$f(x)$ takes the value $L$ for some $x$ that is not $a$.",
        "$f$ has no jumps and no holes anywhere on its graph.",
      ],
      correct: 1,
      hints: ["Does the limit depend on the value at $a$ itself?", "Think of the tolerance game."],
      solution: md`The limit describes behaviour *near* $a$: any tolerance around $L$ can be met by taking $x$ close enough to $a$ (and $x\ne a$). It does not require $f(a)=L$, and it is not the same as continuity everywhere.`,
    },
    {
      id: "cauchy-limits-delta-numeric",
      kind: "numeric",
      level: 2,
      prompt: md`Let $f(x)=3x+1$ and $a=2$. What is the largest $\delta$ such that $|x-2|<\delta$ guarantees $|f(x)-f(2)|<0.06$?`,
      answer: 0.02,
      hints: ["Compute $f(2)$.", "$|f(x)-7| = 3|x-2|$."],
      solution: md`$f(2)=7$ and $|f(x)-7|=|3x-6|=3|x-2|$. We need $3|x-2|<0.06$, so $|x-2|<0.02$. The largest $\delta$ is $0.02$.`,
    },
    {
      id: "cauchy-limits-delta-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $f(x)=5x-2$ and $a=1$. For a tolerance $t>0$, the largest $\delta$ with $|x-1|<\delta \Rightarrow |f(x)-f(1)|<t$ is an expression in $t$. Give it.`,
      answer: "t/5",
      variables: ["t"],
      hints: ["$f(1)=3$.", "$|f(x)-3|=5|x-1|$."],
      solution: md`$|f(x)-f(1)|=|5x-5|=5|x-1|$. This is below $t$ exactly when $|x-1|<\tfrac t5$. So $\delta=\tfrac t5$.`,
    },
    {
      id: "cauchy-limits-sequence-n",
      kind: "numeric",
      level: 3,
      prompt: md`For the list $a_n=\dfrac{n}{n+1}$ (limit 1), find the smallest whole number $N$ such that $|a_n-1|<0.001$ for every $n\ge N$.`,
      answer: 1000,
      hints: ["$|a_n-1|=\\dfrac{1}{n+1}$.", "The inequality is strict: you need $\\dfrac1{n+1}<0.001$."],
      solution: md`$|a_n-1|=\dfrac1{n+1}<0.001$ means $n+1>1000$, so $n>999$, i.e. $n\ge1000$. Check: at $n=999$ the gap is exactly $0.001$, which is not less than $0.001$. So $N=1000$.`,
    },
    {
      id: "cauchy-limits-discontinuity",
      kind: "choice",
      level: 3,
      prompt: md`Which function is NOT continuous at $x=0$?`,
      options: [
        "$f(x)=|x|$",
        "$f(x)=x^2+1$",
        "$f(x)=0$ for $x\\le 0$ and $f(x)=1$ for $x>0$",
        "$f(x)=3x$",
      ],
      correct: 2,
      hints: ["Check whether values just right of 0 stay near the value at 0."],
      solution: md`The first, second and fourth functions change only slightly when $x$ changes slightly. The third equals $0$ at $0$ and to the left, but $1$ for every $x>0$, however small. With tolerance $\tfrac12$ no closeness works, so it is discontinuous at 0.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Limit of a function", tex: "\\lim_{x\\to a} f(x)=L \\iff \\forall \\varepsilon>0\\ \\exists \\delta>0:\\ 0<|x-a|<\\delta \\Rightarrow |f(x)-L|<\\varepsilon" },
      { name: "Continuity at a", tex: "\\lim_{x\\to a} f(x)=f(a)" },
      { name: "Cauchy sequence", tex: "\\forall \\varepsilon>0\\ \\exists N:\\ m,n\\ge N \\Rightarrow |a_m-a_n|<\\varepsilon" },
    ],
    keyIdeas: [
      "A limit is about what happens near a point, not at it; the value may be undefined or different.",
      "Say it as a game: for any tolerance you name, there is a closeness that meets it.",
      "Continuous means a small change in the input gives only a small change in the output.",
      "Cauchy's 1821 book began the rigorous rebuilding of calculus; the modern inequality style was completed later, notably by Weierstrass.",
    ],
    pitfalls: [
      "Approaching a number does not mean reaching it.",
      "Cancelling a factor like $x-1$ is allowed only for $x\\ne1$; the limit still ignores the point itself.",
      "A formula having a value at $a$ does not make it continuous at $a$; the value must match the limit.",
    ],
  },
  glossary: [
    { term: "limit of a function", plain: "The value that the outputs get closer and closer to as the input nears a chosen point.", definition: "L is the limit of f at a if for every tolerance epsilon > 0 there is a closeness delta > 0 such that 0 < |x - a| < delta gives |f(x) - L| < epsilon.", etymology: "Latin limes, 'boundary, border'.", origin: "Cauchy's 1821 Cours d'analyse set out a definition in words that became the basis of the modern one." },
    { term: "continuous function", plain: "A function with no jumps or holes, where a tiny change in the input gives only a tiny change in the output.", definition: "f is continuous at a if the limit of f at a exists and equals f(a); continuous means continuous at every point of its domain.", etymology: "Latin continuus, 'hanging together', from continere, 'to hold together'.", origin: "Cauchy defined continuity in 1821 using infinitely small changes of the variable; the inequality form came later." },
    { term: "Cauchy sequence", plain: "A list of numbers whose terms eventually all lie very close to one another.", definition: "A sequence (a_n) such that for every epsilon > 0 there is N with |a_m - a_n| < epsilon for all m, n at least N. In the real numbers, such a sequence converges.", origin: "Named for Cauchy, who stated this test in the Cours d'analyse of 1821; Bolzano had a similar idea in 1817." },
    { term: "infinitesimal", plain: "A quantity imagined to be smaller than any ordinary positive number yet not zero.", definition: "In older calculus, an 'infinitely small' quantity. Cauchy treated it as a variable whose limit is 0; modern analysis replaces it with epsilon-delta statements.", etymology: "Modern Latin infinitesimus, built from Latin infinitus, 'unbounded, endless'." },
  ],
});
