import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "nonstandard-analysis",
  title: "Nonstandard Analysis",
  strand: "logic",
  era: "modern",
  year: 1960,
  yearNote: "Robinson, 1960.",
  origin: "Abraham Robinson",
  prerequisites: ["model-theory", "cauchy-limits"],
  difficulty: 5,
  summary: "Rigorous infinitesimals.",
  minutes: 30,
  objectives: [
    "Explain what a hyperreal number, an infinitesimal and the standard part are.",
    "Compute a derivative using an infinitesimal and the standard part.",
    "Use the transfer principle correctly and say what it does not allow.",
  ],
  lesson: md`
> **In simple words.** Nonstandard analysis adds new numbers to the number line. Some are infinitesimal (positive, yet smaller than every ordinary positive number). Others are bigger than every ordinary whole number. In 1960 Abraham Robinson used logic to show this is consistent, so the old language of tiny quantities becomes exact.

## The old problem with tiny quantities

When Newton and Leibniz built calculus (the maths of change), they talked about quantities that were "vanishingly small". To find how fast $x^2$ changes, they changed $x$ by a tiny amount $h$ and wrote

$$\frac{(x+h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h.$$

Then they threw the leftover $h$ away. But was $h$ zero or not? If $h$ is zero, you cannot divide by it. If $h$ is not zero, you cannot just drop it. Bishop Berkeley mocked these vanishing amounts in 1734 as "ghosts of departed quantities".

In the nineteenth century, Cauchy and Weierstrass fixed this with limits, and the ghosts were banished.
About 1960, Abraham Robinson found another way. He showed that the ghosts can be real numbers after all, inside a bigger number system that is perfectly consistent.

## New numbers on the line

The ordinary real numbers are the points of the number line. Robinson's bigger system is called the **hyperreal numbers**. It contains every real number, plus new numbers of two kinds.

- An **infinitesimal** is a number $\varepsilon$ that is not zero but is smaller than every ordinary positive number. So $0 < \varepsilon < \tfrac1n$ for $n = 1, 2, 3, \dots$ without end.
- An **infinite** number is bigger than every ordinary whole number. If $\varepsilon$ is infinitesimal and positive, then $H = \tfrac1\varepsilon$ is infinite.

Think of a microscope on the number line. Next to the ordinary number 3 you now see a whole crowd of neighbours such as $3 + \varepsilon$ and $3 - 2\varepsilon$. They are all different numbers, yet each is closer to 3 than any ordinary distance you can name.

The arithmetic is what you would hope for:

- An infinitesimal plus an infinitesimal is infinitesimal.
- An ordinary number times an infinitesimal is infinitesimal. So $5\varepsilon$ and $\varepsilon^2$ are infinitesimal.
- The reciprocal of a nonzero infinitesimal is infinite.

Two hyperreal numbers are **infinitely close** when their difference is infinitesimal. We write $a \approx b$.

## The standard part

Every hyperreal number that is not infinite is infinitely close to exactly one ordinary real number. That real number is called its **standard part**, written $\operatorname{st}(x)$. It is like rounding off the infinitesimal fuzz.

For example, $\operatorname{st}(3 + \varepsilon) = 3$ and $\operatorname{st}(7 - 4\varepsilon^2) = 7$.

## A derivative with no limits

The slope of a curve is called a **derivative** (the exact rate of change). Robinson's recipe is the one Newton and Leibniz wanted: take an infinitesimal step $\varepsilon$, compute the slope, and keep the standard part.

$$f'(x) = \operatorname{st}\!\left(\frac{f(x+\varepsilon) - f(x)}{\varepsilon}\right).$$

**Worked example.** Take $f(x) = x^2$ at the ordinary point $x = 3$. Because $\varepsilon \neq 0$, dividing by it is allowed.

$$\frac{(3+\varepsilon)^2 - 3^2}{\varepsilon} = \frac{6\varepsilon + \varepsilon^2}{\varepsilon} = 6 + \varepsilon.$$

The number $6 + \varepsilon$ is not exactly 6, but its standard part is 6. So the slope of $x^2$ at 3 is 6, which matches $2x$ at $x = 3$.

The two steps are now honest. First divide, because $\varepsilon$ is not zero. Then take the standard part, which throws away only an infinitesimal.

> **Try it.** Do the same for $f(x) = x^2$ at $x = 5$. You should get $10 + \varepsilon$, and its standard part is 10.

## Why this is allowed: transfer

You may worry that the new numbers break the old rules. The key fact is the **transfer principle**. In rough words: a statement about numbers, written in the plain language of logic, is true for the ordinary reals exactly when it is true for the hyperreals.

For example, "for every number $x$, $x + 0 = x$" is true in both systems. So is "if $x \neq 0$ then $x$ has a reciprocal". That is why you can calculate with $\varepsilon$ as if it were an ordinary number.

There is a catch. The statement must talk about numbers, not about every possible collection of numbers. The detailed section below explains why.

## Where it came from

Robinson was a logician. He built the hyperreals using ideas from model theory (the study of what mathematical structures satisfy given statements). One route uses the compactness theorem (a result saying that if every finite part of a list of statements has a model, so does the whole list).

Add a new symbol $c$ to the language of the reals together with the statements $c > 1$, $c > 2$, $c > 3$, and so on. Any finite batch is satisfied by taking $c$ large. So by compactness there is a model where $c$ is bigger than every ordinary whole number, and $\tfrac1c$ is infinitesimal.

Nonstandard analysis proves the same ordinary results as the limit approach. Which one to use is largely taste.

:::detailed
### Precise statements

**Hyperreals.** The hyperreal field $^{*}\mathbb R$ is an ordered field that properly contains $\mathbb R$. It is not Archimedean: it has a positive $\varepsilon$ with $\varepsilon < \tfrac1n$ for every ordinary whole number $n \ge 1$. Some hyperreals exceed every real number.

**Standard part theorem.** If $x \in {}^*\mathbb R$ is finite (that is, $|x| < r$ for some real $r$), there is a unique real $\operatorname{st}(x)$ with $x - \operatorname{st}(x)$ infinitesimal. The proof uses the completeness of $\mathbb R$: take the least upper bound of the real numbers below $x$.

**Derivative.** If $f$ is a real function and $x$ is real, then $f$ is differentiable at $x$ with derivative $L$ exactly when $\operatorname{st}\bigl(\tfrac{{}^*f(x+\varepsilon)-f(x)}{\varepsilon}\bigr) = L$ for every nonzero infinitesimal $\varepsilon$. Here $^{*}f$ is the natural extension of $f$ to the hyperreals. The "every" matters: one infinitesimal is not enough.

**Transfer (Łoś-style form).** A sentence of first-order logic about $\mathbb R$ (with names for the functions and relations we use) is true in $\mathbb R$ if and only if its starred version is true in $^{*}\mathbb R$.

**What transfer does not cover.** The statement "every nonempty bounded set of numbers has a least upper bound" quantifies over all sets of numbers, which is not first-order about the numbers themselves. In $^{*}\mathbb R$ it fails for some sets. The set of infinitesimals is bounded above by 1 but has no least upper bound. It works only for *internal* sets, the ones that arise from the starring construction. Mixing up internal and external sets is the most common error.

### Constructing the hyperreals

One standard construction is the ultrapower. Take all infinite lists $(a_1, a_2, a_3, \dots)$ of real numbers. Fix a nonprincipal ultrafilter $\mathcal U$ on the whole numbers: a rule that calls each set of positions "large" or "small", so that the large sets are closed under overlap, exactly one of a set and its complement is large, and no finite set is large. Call two lists equal when they agree on a large set of positions.

The list $(1, \tfrac12, \tfrac13, \dots)$ then gives a positive infinitesimal, because for each $n$ it is below $\tfrac1n$ from position $n+1$ onward, a large set. Los's theorem says a statement holds in the ultrapower exactly when it holds on a large set of positions, which gives transfer.

The existence of a nonprincipal ultrafilter needs some form of the axiom of choice (weaker than full choice, but not provable in ZF alone). No explicit hyperreal can be written down in the way $\pi$ can.

### History and attribution

Robinson announced the idea in 1960 and developed it in the early 1960s, with his book *Non-standard Analysis* following in 1966. Leibniz's infinitesimals and Hewitt's earlier ultrapowers (1948) are precursors; historians debate how closely Robinson's system matches what Leibniz meant.

### What it buys

A conservation theorem says that an ordinary statement provable with nonstandard methods is also provable in ordinary set theory. So the method adds convenience, not new power over ZFC.
:::

## Quick check

1. If $\varepsilon$ is a positive infinitesimal, is $\varepsilon^2$ bigger than $\varepsilon$, smaller than $\varepsilon$, or equal? ||| Smaller. Since $0 < \varepsilon < 1$, multiplying by $\varepsilon$ makes it smaller, and $\varepsilon^2$ is still positive and infinitesimal.
2. What is $\operatorname{st}(4 + 3\varepsilon)$? ||| It is 4, because $3\varepsilon$ is infinitesimal and the standard part drops it.
3. Why can you divide by $\varepsilon$ when finding a slope? ||| Because $\varepsilon$ is infinitesimal but not zero, so division is allowed. Only afterwards do you take the standard part.
`,
  problems: [
    {
      id: "nonstandard-analysis-slope-x2",
      kind: "numeric",
      level: 1,
      prompt: md`Let $\varepsilon$ be a nonzero infinitesimal and $f(x) = x^2$. Compute $\operatorname{st}\!\left(\dfrac{f(5+\varepsilon) - f(5)}{\varepsilon}\right)$.`,
      answer: 10,
      hints: ["Expand $(5+\\varepsilon)^2$.", "After dividing by $\\varepsilon$ you get a real number plus an infinitesimal."],
      solution: md`$(5+\varepsilon)^2 - 25 = 10\varepsilon + \varepsilon^2$. Dividing by $\varepsilon$ gives $10 + \varepsilon$. Its standard part is $10$.`,
    },
    {
      id: "nonstandard-analysis-positive-infinitesimal",
      kind: "choice",
      level: 1,
      prompt: md`Let $\varepsilon$ be a positive infinitesimal. Which of these is also a positive infinitesimal?`,
      options: ["$10^{-100}$", "$\\varepsilon^2$", "$\\dfrac{1}{\\varepsilon}$", "$1 + \\varepsilon$"],
      correct: 1,
      hints: ["An infinitesimal is smaller than every ordinary positive number.", "Is $10^{-100}$ an ordinary real number?"],
      solution: md`$10^{-100}$ is an ordinary positive real number, so it is not infinitesimal. $\tfrac1\varepsilon$ is infinite, and $1+\varepsilon$ is close to 1. But $\varepsilon^2$ is positive and smaller than $\varepsilon$, so it is a positive infinitesimal.`,
    },
    {
      id: "nonstandard-analysis-slope-x3",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $x$ be an ordinary real number and $\varepsilon$ a nonzero infinitesimal. Find $\operatorname{st}\!\left(\dfrac{(x+\varepsilon)^3 - x^3}{\varepsilon}\right)$ as an expression in $x$.`,
      answer: "3*x^2",
      variables: ["x"],
      hints: ["Expand $(x+\\varepsilon)^3 = x^3 + 3x^2\\varepsilon + 3x\\varepsilon^2 + \\varepsilon^3$.", "Divide each term by $\\varepsilon$, then drop infinitesimal terms."],
      solution: md`$(x+\varepsilon)^3 - x^3 = 3x^2\varepsilon + 3x\varepsilon^2 + \varepsilon^3$. Dividing by $\varepsilon$ gives $3x^2 + 3x\varepsilon + \varepsilon^2$. The last two terms are infinitesimal, so the standard part is $3x^2$.`,
    },
    {
      id: "nonstandard-analysis-ratio",
      kind: "numeric",
      level: 2,
      prompt: md`Let $\varepsilon$ be a nonzero infinitesimal. Compute $\operatorname{st}\!\left(\dfrac{5\varepsilon^2 + 2\varepsilon}{\varepsilon}\right)$.`,
      answer: 2,
      hints: ["Divide each term on top by $\\varepsilon$."],
      solution: md`The fraction equals $5\varepsilon + 2$. Since $5\varepsilon$ is infinitesimal, the standard part is $2$.`,
    },
    {
      id: "nonstandard-analysis-infinite-ratio",
      kind: "numeric",
      level: 3,
      prompt: md`Let $H$ be a positive infinite hyperreal number. Compute $\operatorname{st}\!\left(\dfrac{3H^2 + H}{H^2 + 5}\right)$.`,
      answer: 3,
      hints: ["Divide the top and bottom by $H^2$.", "$\\tfrac1H$ and $\\tfrac{1}{H^2}$ are infinitesimal."],
      solution: md`Dividing top and bottom by $H^2$ gives $\dfrac{3 + 1/H}{1 + 5/H^2}$. The terms $\tfrac1H$ and $\tfrac5{H^2}$ are infinitesimal, so the standard part is $\tfrac{3}{1} = 3$.`,
    },
    {
      id: "nonstandard-analysis-standard-part-fact",
      kind: "choice",
      level: 3,
      prompt: md`Let $x$ be a finite (not infinite) hyperreal number. Which statement is true?`,
      options: [
        "$x$ is infinitely close to infinitely many different real numbers.",
        "$x$ is infinitely close to no real number in general.",
        "$x$ is infinitely close to exactly one real number.",
        "$x$ must itself be a real number.",
      ],
      correct: 2,
      hints: ["Think of the standard part.", "Two different reals cannot be infinitely close, since their gap is an ordinary positive number."],
      solution: md`The standard part theorem says a finite hyperreal has exactly one real number infinitely close to it. It need not be real itself: $3+\varepsilon$ is finite but not real. Two different reals differ by an ordinary positive amount, so they cannot both be infinitely close to $x$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Positive infinitesimal", tex: "0 < \\varepsilon < \\tfrac1n \\ \\text{ for all } n = 1, 2, 3, \\dots" },
      { name: "Derivative via standard part", tex: "f'(x) = \\operatorname{st}\\!\\left(\\frac{f(x+\\varepsilon)-f(x)}{\\varepsilon}\\right)" },
      { name: "Infinitely close", tex: "a \\approx b \\iff a - b \\text{ is infinitesimal}" },
      { name: "Infinite numbers", tex: "H = \\tfrac1\\varepsilon \\text{ is infinite when } \\varepsilon \\text{ is a nonzero infinitesimal}" },
    ],
    keyIdeas: [
      "The hyperreals contain the reals plus infinitesimals and infinite numbers, and they obey the same first-order rules.",
      "Every finite hyperreal has a unique standard part, the real number infinitely close to it.",
      "Derivatives: divide by a nonzero infinitesimal first, then take the standard part.",
      "Transfer carries first-order statements between the reals and the hyperreals.",
    ],
    pitfalls: [
      "Do not treat an infinitesimal as zero before dividing by it. It is nonzero.",
      "Transfer does not apply to arbitrary collections of numbers: the set of infinitesimals has no least upper bound.",
      "No nonzero real number is infinitesimal; the new numbers live only in the larger system.",
    ],
  },
  glossary: [
    { term: "hyperreal number", plain: "A number from a larger system than the real line, which includes tiny and giant numbers as well as all ordinary ones.", definition: "An element of an ordered field $^{*}\\mathbb R$ that extends the real numbers and contains infinitesimal and infinite elements.", etymology: "Greek hyper, 'over, beyond' + real.", origin: "The word hyperreal is generally credited to Edwin Hewitt, in 1948." },
    { term: "standard part", plain: "The ordinary real number that a finite hyperreal number is infinitely close to.", definition: "For finite $x$, the unique real $\\operatorname{st}(x)$ with $x - \\operatorname{st}(x)$ infinitesimal." },
    { term: "transfer principle", plain: "A rule saying that statements of a certain logical form are true for the real numbers exactly when they are true for the hyperreal numbers.", definition: "A first-order sentence holds in $\\mathbb R$ if and only if its starred version holds in $^{*}\\mathbb R$." },
    { term: "ultrafilter", plain: "A rule that sorts every set of positions into large or small, so that exactly one of a set and its complement is large.", definition: "A maximal filter on a set; on the whole numbers, a nonprincipal ultrafilter contains no finite sets and is used to build the hyperreals.", etymology: "Latin ultra, 'beyond' + filter, from Medieval Latin filtrum, 'felt'." },
  ],
});
