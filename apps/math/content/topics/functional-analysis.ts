import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "functional-analysis",
  title: "Functional Analysis",
  strand: "analysis",
  era: "modern",
  year: 1932,
  yearNote: "Banach, Theorie des operations lineaires, 1932.",
  origin: "Stefan Banach",
  prerequisites: ["hilbert-spaces","metric-spaces"],
  difficulty: 5,
  summary: "Analysis on spaces of functions.",
  minutes: 35,
  objectives: [
    "Explain how a whole function can be treated as a single point with a size and a distance.",
    "Compute the distance between two functions using the maximum norm and the square norm.",
    "Use the fixed-point idea to find the answer of a simple equation by repeated steps.",
  ],
  lesson: md`
> **In simple words.** Functional analysis treats whole functions as single points in a big space. You can ask how far apart two functions are and whether a list of functions settles down to one. Stefan Banach's 1932 book gathered these ideas into a clear theory.

## Functions as points

On a number line, a point is one number. In the plane, a point is two numbers. Now think of a whole function, such as $f(x) = x$ on the stretch from $x=0$ to $x=1$. To describe it fully you need infinitely many numbers, one for each $x$.

Functional analysis makes a bold choice: treat the whole function $f$ as one **point** in a space of functions. Then a list of functions $f_1, f_2, f_3, \ldots$ is a list of points, and we can ask whether it closes in on a target.

This is useful because many equations ask for an unknown function. Heat flow and waves are examples. If we can show the right list of approximations settles down, we get an answer.

## Size and distance for functions

To measure distance we need a **norm**, a rule that gives each function a size. The distance between $f$ and $g$ is the size of $f - g$.

There are many sensible norms. Take the functions $f(x) = x$ and $g(x) = x^2$ on $0 \le x \le 1$. Their difference is $x - x^2$.

**The maximum norm** uses the largest gap. The gap $x - x^2 = x(1-x)$ is biggest at $x = \tfrac12$, where it equals $\tfrac14$. So the distance is $0.25$. This norm says two functions are close when they are close at every single $x$.

**The square norm** uses the average gap in a squared sense. Its distance is $\sqrt{\int_0^1 (x-x^2)^2\,dx}$. An integral (the area under a curve) of $x^2 - 2x^3 + x^4$ gives

$$\frac13 - \frac12 + \frac15 = \frac{10 - 15 + 6}{30} = \frac1{30}.$$

So the distance is $\sqrt{1/30} \approx 0.183$. The two norms give different numbers, and different ideas of "close".

## No holes: Banach spaces

A list of points **converges** (settles down to a target) when the points get closer and closer to some point. A list is called a **Cauchy sequence** when its points bunch together, with gaps shrinking toward zero.

A space is **complete** if every bunching-together list has a target inside the space. A complete space with a norm is a **Banach space**. The real numbers are one. So is the space of continuous functions on $[0,1]$ with the maximum norm.

Completeness is what lets us say that an answer exists, without having to write it down.

## Repeated steps find an answer

Banach proved a famous result about this. Call a rule $T$ a **contraction** if it always shrinks distances by a fixed factor smaller than 1. In a complete space, a contraction has exactly one point that it does not move. Starting anywhere and applying $T$ again and again leads to that point.

Here is a worked example with plain numbers. Let $T(x) = \tfrac12 x + 1$. Start at $x_0 = 0$.

- $x_1 = T(0) = 1$
- $x_2 = T(1) = 1.5$
- $x_3 = T(1.5) = 1.75$
- $x_4 = T(1.75) = 1.875$

The values close in on $2$. Check: $T(2) = 1 + 1 = 2$, so 2 is the fixed point. Each step halves the distance to 2: the errors are $2, 1, 0.5, 0.25, 0.125$.

The same idea works when the unknown is a function. The repeated rule is then a way to build a better function from a worse one. This is how many equations are shown to have exactly one answer.

> **Try it.** Let $T(x) = \tfrac13 x + 4$. Start at $x_0 = 0$ and compute $x_1, x_2, x_3$. Then solve $x = \tfrac13 x + 4$ and compare.

## What came before Banach

Around 1900 mathematicians such as Vito Volterra and David Hilbert studied equations whose unknown is a function. Maurice Fréchet introduced abstract distance spaces in 1906. Frigyes Riesz and others studied spaces of functions in the 1900s and 1910s. Banach, working in Lwów, Poland, gave the norm-based theory in his 1920–22 work and his 1932 book *Théorie des opérations linéaires*. Hans Hahn and Norbert Wiener worked on closely related ideas at about the same time, and historians credit several people with shaping the subject.

:::detailed
### A closer look

**Definitions.** A *normed space* is a real or complex vector space $X$ with a norm $\|\cdot\|$ satisfying $\|x\| = 0 \iff x = 0$, $\|\lambda x\| = |\lambda|\,\|x\|$ and the triangle inequality $\|x+y\| \le \|x\| + \|y\|$. It is a *Banach space* if the metric $d(x,y) = \|x-y\|$ is complete. A Hilbert space is a Banach space whose norm comes from an inner product, but many Banach spaces are not of this kind. Examples: $C[0,1]$ with the sup norm $\|f\|_\infty = \max|f|$; $\ell^p$ and $L^p$ for $1 \le p \le \infty$ with $\|f\|_p = (\int |f|^p)^{1/p}$. The space $C[0,1]$ with the $L^2$ norm is a normed space that is not complete, so completeness depends on the norm chosen.

**Bounded operators.** A linear map $A: X \to Y$ is continuous if and only if it is bounded, meaning $\|Ax\| \le C\|x\|$ for some $C$. The smallest such $C$ is the operator norm $\|A\|$. Differentiation $d/dx$ on $C^1[0,2\pi]$ with the sup norm is not bounded: $f_n(x) = \sin(nx)$ has $\|f_n\|_\infty = 1$ but $\|f_n'\|_\infty = n$. This unboundedness is why differential operators need extra care and why domains matter.

**The four classical theorems.** For Banach spaces:
- *Hahn-Banach* (Hahn 1927, Banach 1929): a bounded linear functional on a subspace extends to the whole space with the same norm. It guarantees many functionals.
- *Uniform boundedness* (Banach-Steinhaus, 1927): a family of bounded operators on a Banach space that is pointwise bounded is bounded in norm.
- *Open mapping*: a bounded linear map between Banach spaces that is onto maps open sets to open sets.
- *Closed graph*: a linear map between Banach spaces whose graph is closed is bounded.
The last three rest on the Baire category theorem, which needs completeness.

**Banach fixed-point theorem (1922).** If $(M,d)$ is a nonempty complete metric space and $T: M \to M$ satisfies $d(Tx,Ty) \le q\,d(x,y)$ with $q < 1$, then $T$ has exactly one fixed point $x^*$, and $d(x_n, x^*) \le \dfrac{q^n}{1-q}\,d(x_1, x_0)$ for the iterates $x_{n+1} = Tx_n$. For the worked example $T(x) = \tfrac12x+1$ we have $q = \tfrac12$. In fact $x_n - 2 = -2\cdot 2^{-n}$ exactly. The Picard-Lindelöf existence theorem for ordinary differential equations is a standard application on $C[a,b]$.

**What is not claimed here.** No proofs are given. The weak topologies, dual spaces and spectral theory, which make up much of the subject, are not covered. The 1932 book's role as a first systematic treatment is the usual account; earlier papers by Banach and others (for example Banach's 1922 thesis) contain the central definitions.
:::

## Quick check

1. What is the distance between $f(x)=x$ and $g(x)=x^2$ in the maximum norm on $[0,1]$? ||| The largest gap of $x - x^2$ is at $x = \tfrac12$ and equals $\tfrac14 = 0.25$.
2. What does it mean for a space to be complete? ||| Every list of points whose gaps shrink to zero has a target point that is inside the space.
3. Find the fixed point of $T(x) = \tfrac13 x + 4$. ||| Solve $x = \tfrac13 x + 4$, so $\tfrac23 x = 4$ and $x = 6$.
`,
  problems: [
    {
      id: "functional-analysis-fixed-point",
      kind: "numeric",
      level: 1,
      prompt: md`Find the point $x$ that the rule $T(x) = \tfrac13 x + 4$ leaves unchanged, meaning $T(x) = x$.`,
      answer: 6,
      hints: ["Set $x = \\tfrac13 x + 4$.", "Move the $\\tfrac13 x$ term to the left side."],
      solution: md`$x = \tfrac13 x + 4$ gives $\tfrac23 x = 4$, so $x = 6$. Check: $T(6) = 2 + 4 = 6$.`,
    },
    {
      id: "functional-analysis-sup-distance",
      kind: "numeric",
      level: 1,
      prompt: md`On $0 \le x \le 1$, find the distance between $f(x)=x$ and $g(x)=x^2$ in the maximum norm. Give a decimal.`,
      answer: 0.25,
      hints: ["The distance is the largest value of $|x - x^2|$.", "$x - x^2$ is largest at $x = \\tfrac12$."],
      solution: md`$x - x^2 = x(1-x)$ is $\ge 0$ on $[0,1]$ and largest at $x=\tfrac12$, where it equals $\tfrac14$. So the distance is $0.25$.`,
    },
    {
      id: "functional-analysis-banach-def",
      kind: "choice",
      level: 1,
      prompt: md`What is a Banach space?`,
      options: [
        "Any space of functions with a distance between them.",
        "A complete space with a norm, so every bunching-together sequence has a limit inside it.",
        "A space where every two points are at distance 1.",
        "A space whose norm always comes from an inner product.",
      ],
      correct: 1,
      hints: ["There are two ingredients: a norm and completeness."],
      solution: md`A Banach space is a normed vector space that is complete. The last option describes a Hilbert space, which is a special kind of Banach space.`,
    },
    {
      id: "functional-analysis-l2-distance",
      kind: "numeric",
      level: 2,
      prompt: md`Find the square-norm distance $\sqrt{\int_0^1 (x - x^2)^2\,dx}$ between $f(x)=x$ and $g(x)=x^2$. Round to 2 decimals.`,
      answer: 0.18,
      tolerance: 0.01,
      hints: ["Expand $(x-x^2)^2 = x^2 - 2x^3 + x^4$.", "Integrate term by term: $\\tfrac13 - \\tfrac12 + \\tfrac15$."],
      solution: md`$\int_0^1 (x^2 - 2x^3 + x^4)\,dx = \tfrac13 - \tfrac12 + \tfrac15 = \tfrac1{30}$. The distance is $\sqrt{1/30} \approx 0.1826$, so about $0.18$.`,
    },
    {
      id: "functional-analysis-fixed-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`For a constant $r$ with $|r|<1$ and a constant $c$, the rule $T(x) = rx + c$ has one fixed point. Write it in terms of $r$ and $c$.`,
      answer: "c/(1-r)",
      variables: ["r", "c"],
      hints: ["Set $x = rx + c$.", "Collect the $x$ terms: $x(1-r) = c$."],
      solution: md`From $x = rx + c$ we get $x(1-r) = c$, so $x = \dfrac{c}{1-r}$. For $r = \tfrac12$, $c = 1$ this gives $2$.`,
    },
    {
      id: "functional-analysis-unbounded-diff",
      kind: "choice",
      level: 3,
      prompt: md`On functions on $[0, 2\pi]$ with the maximum norm, $f_n(x) = \sin(nx)$ has size 1, but its derivative $n\cos(nx)$ has size $n$. What does this show?`,
      options: [
        "Differentiation shrinks every function.",
        "Differentiation is not a bounded operator in this norm: no fixed $C$ gives $\\|f'\\| \\le C\\|f\\|$.",
        "The functions $\\sin(nx)$ are not continuous.",
        "The space of continuous functions is not complete in the maximum norm.",
      ],
      correct: 1,
      hints: ["A bounded operator has $\\|Af\\| \\le C\\|f\\|$ for one constant $C$.", "Here the ratio $\\|f_n'\\|/\\|f_n\\|$ equals $n$."],
      solution: md`The ratio of the derivative's size to the function's size is $n$, which has no upper limit as $n$ grows. So no single $C$ works, and differentiation is unbounded in the maximum norm.`,
    },
    {
      id: "functional-analysis-contraction-error",
      kind: "numeric",
      level: 3,
      prompt: md`For $T(x) = \tfrac12 x + 1$ the fixed point is $2$. Start at $x_0 = 0$ and apply $T$ five times to get $x_5$. How far is $x_5$ from $2$?`,
      answer: 0.0625,
      tolerance: 0.001,
      hints: ["Each step halves the distance to the fixed point.", "The starting distance is $2$."],
      solution: md`Since $T(x) - 2 = \tfrac12 (x - 2)$, the error halves each step. After 5 steps the error is $2\cdot(\tfrac12)^5 = \tfrac{2}{32} = 0.0625$. Indeed $x_5 = 1.9375$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Maximum norm", tex: "\\|f\\|_\\infty = \\max_{a\\le x\\le b} |f(x)|" },
      { name: "Square norm", tex: "\\|f\\|_2 = \\left(\\int_a^b |f(x)|^2\\,dx\\right)^{1/2}" },
      { name: "Operator norm", tex: "\\|A\\| = \\sup_{\\|x\\|\\le 1} \\|Ax\\|" },
      { name: "Contraction", tex: "d(Tx,Ty) \\le q\\,d(x,y),\\quad q<1", note: "Then T has exactly one fixed point in a complete space." },
    ],
    keyIdeas: [
      "A function can be treated as a single point in a space, with a norm giving size and distance.",
      "Different norms give different ideas of closeness for the same functions.",
      "Completeness means no holes, and it is what makes existence arguments work.",
      "A contraction on a complete space has exactly one fixed point, found by repeated steps.",
    ],
    pitfalls: [
      "Function spaces cannot be pictured like a room; they have infinitely many directions.",
      "Completeness depends on the norm: continuous functions are complete with the maximum norm but not with the square norm.",
      "Every Hilbert space is a Banach space, but not the other way round.",
    ],
  },
  glossary: [
    { term: "Banach space", plain: "A space of objects with a size and distance that has no holes.", definition: "A complete normed vector space.", origin: "Named for Stefan Banach, who studied these spaces in the early 1920s." },
    { term: "norm", plain: "A rule that gives each object in a space a size.", definition: "A function assigning to each vector a non-negative length, with scaling and triangle properties.", etymology: "Latin norma, 'carpenter's square, rule'." },
    { term: "complete normed space", plain: "A space with sizes in which every list of points that bunches together has a target inside.", definition: "A normed vector space in which every Cauchy sequence converges; this is a Banach space.", etymology: "Latin completus, 'filled up'." },
    { term: "contraction", plain: "A rule that always pulls any two points closer by a fixed fraction.", definition: "A map T with d(Tx,Ty) ≤ q d(x,y) for a constant q < 1.", etymology: "Latin contrahere, 'to draw together'." },
    { term: "fixed point", plain: "A point that a rule leaves exactly where it is.", definition: "A point x with T(x) = x." },
  ],
});
