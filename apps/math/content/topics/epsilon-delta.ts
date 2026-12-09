import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "epsilon-delta",
  title: "Epsilon–Delta Analysis",
  strand: "analysis",
  era: "rigor",
  year: 1861,
  yearNote: "Weierstrass' lectures from c. 1861; Cauchy (1821) had verbal versions.",
  origin: "Karl Weierstrass",
  prerequisites: ["cauchy-limits"],
  difficulty: 4,
  summary: "Rigorous limits with no infinitesimals.",
  minutes: 35,
  objectives: [
    "Explain the epsilon–delta definition of a limit as a challenge game.",
    "Compute a valid delta for a given epsilon for linear and quadratic functions.",
    "Use the definition to tell a true limit claim from a false one.",
  ],
  lesson: md`
> **In simple words.** Saying a function gets close to a value needs care. The epsilon–delta way turns it into a game. You name any small error size. I must then find how close the input has to be so the output stays within your error. If I can always win, the limit is real.

## The problem with "gets close"

Early calculus (the maths of change) said things like "as $x$ gets close to 2, the value $3x + 1$ gets close to 7". That sounds fine, but it is vague. How close is "close"? Does it ever arrive? Critics in the 1700s attacked talk of quantities that were nearly zero but not quite.

The cure, built up in the 1800s, was to say it with plain numbers and no mystery. Cauchy gave wordy versions in 1821. Karl Weierstrass, in lectures from around 1861, made the idea sharp with two small gaps. The first gap is called **epsilon**, written $\varepsilon$. It is the tolerance for the output. The second gap is called **delta**, written $\delta$. It is how close the input must be.

## The challenge game

Let $f$ be a function, and let $a$ and $L$ be numbers. We want to say that $f(x)$ gets close to $L$ as $x$ gets close to $a$. We write $\lim_{x \to a} f(x) = L$. The game goes like this.

1. You pick any tolerance $\varepsilon > 0$, as small as you like.
2. I must answer with a number $\delta > 0$.
3. I win if every $x$ with $0 < |x - a| < \delta$ has $|f(x) - L| < \varepsilon$.

If I have a winning answer for every tolerance you can name, the limit is $L$. The symbol $|x - a|$ means the distance between $x$ and $a$ on the number line. The condition $0 < |x - a|$ says that $x$ is not equal to $a$. The value at $a$ itself does not matter.

Think of an inspector who says a part must be within one hair of the right size. The factory must then show how precisely its machine has to be set. A tighter hair means a more careful setting.

## Worked example: a straight line

Show that $\lim_{x \to 2} (3x + 1) = 7$.

We need $|f(x) - L| = |(3x+1) - 7| = |3x - 6| = 3|x - 2|$ to be less than $\varepsilon$. That happens when $|x - 2| < \varepsilon / 3$. So I answer $\delta = \varepsilon / 3$.

Check it with a real number. If you pick $\varepsilon = 0.6$, I answer $\delta = 0.2$. Then any $x$ within 0.2 of 2, say $x = 2.1$, gives $3(2.1) + 1 = 7.3$. This is $0.3$ from 7, which is less than $0.6$. It works.

## Worked example: a curve

Show that $\lim_{x \to 3} x^2 = 9$.

Here $|x^2 - 9| = |x - 3|\,|x + 3|$. The factor $|x - 3|$ is the one we control. The factor $|x+3|$ is not constant, so we trap it first. Agree to use $\delta \le 1$. Then $2 < x < 4$, so $5 < x + 3 < 7$ and $|x + 3| < 7$. Therefore

$$|x^2 - 9| < 7\,|x - 3|.$$

This is less than $\varepsilon$ if $|x - 3| < \varepsilon/7$. So choose $\delta = \min(1, \varepsilon/7)$, the smaller of the two numbers.

Check: for $\varepsilon = 0.07$, we get $\delta = \min(1, 0.01) = 0.01$. Take $x = 3.01$. Then $x^2 = 9.0601$, which is $0.0601$ from 9, below $0.07$. It works.

> **Try it.** Pick your own $\varepsilon$ for $3x + 1$ at $x = 2$, say $\varepsilon = 0.03$. Find $\delta = \varepsilon/3$. Then test a point just inside it, like $x = 2.009$, and check the output is within 0.03 of 7.

## The limit need not be reached

A common mistake is to think the game says the function reaches $L$. It does not. Take

$$f(x) = \frac{x^2 - 1}{x - 1}.$$

This is undefined at $x = 1$. For every $x \ne 1$ we can simplify it to $x + 1$. So $|f(x) - 2| = |x - 1|$, and the choice $\delta = \varepsilon$ wins the game. The limit at 1 is 2, even though $f(1)$ does not exist.

## When the game cannot be won

Let $f(x) = 0$ for $x < 0$ and $f(x) = 1$ for $x \ge 0$. Does $f$ have a limit as $x \to 0$? Suppose someone claims the limit is $L$. Choose $\varepsilon = \tfrac12$. Whatever $\delta$ I choose, there are points just left of 0 where $f = 0$ and points just right of 0 where $f = 1$. Both would have to lie within $\tfrac12$ of $L$. That is impossible, because the two values are 1 apart. So no limit exists. The tolerance $\tfrac12$ is a challenge no $\delta$ can meet.

## Continuity

A function is **continuous** at $a$ when $\lim_{x\to a} f(x) = f(a)$. In words, you can keep the output as close as you like to $f(a)$ by keeping the input close enough to $a$. A line and $x^2$ are continuous everywhere. The step function above is not continuous at 0.

:::detailed
### More precise statements

**The definition.** $\lim_{x\to a} f(x) = L$ means

$$\forall \varepsilon > 0\ \exists \delta > 0\ \forall x:\ 0 < |x-a| < \delta \Rightarrow |f(x) - L| < \varepsilon.$$

The order of the quantifiers matters. The $\delta$ may depend on $\varepsilon$ and on $a$, but it must be chosen before $x$. Swapping them gives a much stronger and usually false statement.

**Negation.** The limit is not $L$ exactly when $\exists \varepsilon>0\ \forall\delta>0\ \exists x$ with $0<|x-a|<\delta$ and $|f(x)-L|\ge\varepsilon$. This is the shape of the step-function argument: the bad $\varepsilon$ is fixed first, and for every $\delta$ a bad $x$ exists.

**Why the choice $\delta=\min(1,\varepsilon/7)$ works.** If $|x-3|<\delta$ then $|x-3|<1$, giving $|x+3|<7$, and also $|x-3|<\varepsilon/7$. Then $|x^2-9| = |x-3||x+3| < \tfrac{\varepsilon}{7}\cdot 7 = \varepsilon$.

**Combining limits.** To show that $\lim (f+g) = L + M$ when $\lim f = L$ and $\lim g = M$, use $\varepsilon/2$ for each. Take $\delta_1$ for $f$ and $\delta_2$ for $g$, and set $\delta = \min(\delta_1, \delta_2)$. Then $|(f+g)(x) - (L+M)| \le |f(x)-L| + |g(x)-M| < \varepsilon/2 + \varepsilon/2 = \varepsilon$ by the triangle inequality.

**Uniqueness.** A function cannot have two different limits $L \ne L'$ at $a$. If it did, take $\varepsilon = |L-L'|/2$. A point close enough to $a$ would be within $\varepsilon$ of both, which is impossible by the triangle inequality.

**Uniform continuity.** If one $\delta$ works for every point $a$ at once for a given $\varepsilon$, the function is uniformly continuous. The function $x^2$ on the whole real line is continuous but not uniformly continuous, because the needed $\delta$ shrinks as $a$ grows. On a closed bounded interval, every continuous function is uniformly continuous.

**Sequences.** An equivalent form: $\lim_{x\to a} f(x) = L$ if and only if $f(x_n) \to L$ for every sequence $x_n \to a$ with $x_n \ne a$. The convergence of $x_n \to L$ is itself an epsilon statement: for each $\varepsilon$ there is an $N$ with $|x_n - L| < \varepsilon$ for all $n \ge N$.

**History and credit.** Bolzano (1817) and Cauchy (Cours d'analyse, 1821) gave definitions of limit and continuity in terms of "as small as one wishes", and Cauchy's proofs sometimes used inequalities in an epsilon style. The fully quantified form with both $\varepsilon$ and $\delta$ is generally credited to Weierstrass's teaching in Berlin from the late 1850s and 1860s, and it spread mainly through his students' notes and papers. Historians debate how much each author contributed, so the credit is best stated as a sequence of steps rather than one inventor.

**Infinitesimals.** This definition removes the need for numbers that are "infinitely small". In the 1960s, Abraham Robinson showed that infinitesimals can also be made fully rigorous, in non-standard analysis. The two approaches give the same results for ordinary calculus.
:::

## Quick check

1. For $f(x) = 3x + 1$ at $a = 2$ with $\varepsilon = 0.3$, what $\delta$ works? ||| $\delta = \varepsilon/3 = 0.1$. Then $|x-2| < 0.1$ gives $|3x - 6| < 0.3$.
2. Does the limit of $\dfrac{x^2-1}{x-1}$ as $x \to 1$ need the function to be defined at 1? ||| No. The limit only looks at $x$ near 1 but not equal to 1. Here the limit is 2.
3. In the game, who picks $\varepsilon$ and who picks $\delta$? ||| The challenger picks $\varepsilon$ first. You then pick $\delta$, which may depend on $\varepsilon$.
`,
  problems: [
    {
      id: "epsilon-delta-linear",
      kind: "numeric",
      level: 1,
      prompt: md`For $f(x) = 3x + 1$ near $a = 2$ (limit $L = 7$) and $\varepsilon = 0.6$, find the largest $\delta$ that guarantees $|f(x) - 7| < \varepsilon$.`,
      answer: 0.2,
      hints: ["$|f(x) - 7| = 3|x - 2|$.", "Solve $3|x-2| < 0.6$."],
      solution: md`$3|x - 2| < 0.6$ means $|x - 2| < 0.2$. So $\delta = 0.2$ is the largest choice that works.`,
    },
    {
      id: "epsilon-delta-slope5",
      kind: "numeric",
      level: 1,
      prompt: md`For $f(x) = 5x - 2$ near $a = 1$ (limit $L = 3$) and $\varepsilon = 0.1$, find the largest $\delta$ that works.`,
      answer: 0.02,
      hints: ["Compute $|f(x) - 3|$ and factor out $|x - 1|$."],
      solution: md`$|f(x) - 3| = |5x - 5| = 5|x - 1|$. We need $5|x-1| < 0.1$, so $|x - 1| < 0.02$. Thus $\delta = 0.02$.`,
    },
    {
      id: "epsilon-delta-square",
      kind: "numeric",
      level: 2,
      prompt: md`For $f(x) = x^2$ near $a = 3$ (limit 9), use the choice $\delta = \min(1, \varepsilon/7)$ from the lesson. What is $\delta$ when $\varepsilon = 0.07$?`,
      answer: 0.01,
      hints: ["Compute $\\varepsilon/7$, then take the smaller of it and 1."],
      solution: md`$\varepsilon/7 = 0.07/7 = 0.01$. The smaller of $1$ and $0.01$ is $0.01$.`,
    },
    {
      id: "epsilon-delta-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`For $f(x) = 4x + 3$ near any point $a$, a good choice is $\delta = c\,t$, where $t$ stands for $\varepsilon$. Write $\delta$ as an expression in $t$.`,
      answer: "t/4",
      variables: ["t"],
      hints: ["$|f(x) - f(a)| = 4|x - a|$.", "We need $4|x - a| < t$."],
      solution: md`$|f(x) - f(a)| = 4|x-a|$, which is below $t$ when $|x - a| < t/4$. So $\delta = t/4$.`,
    },
    {
      id: "epsilon-delta-quantifiers",
      kind: "choice",
      level: 2,
      prompt: md`In the definition of $\lim_{x \to a} f(x) = L$, which order of choices is correct?`,
      options: [
        "Pick $\\delta$ first, then pick $\\varepsilon$ depending on it",
        "Pick $\\varepsilon$ first, then find a $\\delta$ that depends on it",
        "Pick $x$ first, then pick $\\varepsilon$ and $\\delta$",
        "Pick $\\delta$ and $\\varepsilon$ at the same time with $\\delta = \\varepsilon$ always",
      ],
      correct: 1,
      hints: ["Who moves first in the game?"],
      solution: md`The challenger names any $\varepsilon > 0$ first. Then you find a $\delta$, which may depend on $\varepsilon$. Finally $x$ is any point within $\delta$ of $a$.`,
    },
    {
      id: "epsilon-delta-removable",
      kind: "choice",
      level: 2,
      prompt: md`What is $\lim_{x \to 1} \dfrac{x^2 - 1}{x - 1}$?`,
      options: ["It does not exist because the function is undefined at 1", "0", "1", "2"],
      correct: 3,
      hints: ["For $x \\ne 1$, factor the top: $x^2 - 1 = (x-1)(x+1)$."],
      solution: md`For $x \ne 1$ the fraction equals $x + 1$. As $x$ nears 1, this nears 2. The limit ignores the value at $x = 1$ itself, so the limit is 2.`,
    },
    {
      id: "epsilon-delta-step",
      kind: "choice",
      level: 3,
      prompt: md`Let $f(x) = 0$ for $x < 0$ and $f(x) = 1$ for $x \ge 0$. Which tolerance $\varepsilon$ shows that $f$ has no limit at $0$?`,
      options: ["$\\varepsilon = 2$", "$\\varepsilon = \\tfrac12$", "$\\varepsilon = 5$", "No tolerance works, because the limit exists"],
      correct: 1,
      hints: ["The two sides differ by 1, so the tolerance must be smaller than the gap allows."],
      solution: md`Points just left of 0 give 0, and points just right give 1. A claimed limit $L$ cannot be within $\tfrac12$ of both. So $\varepsilon = \tfrac12$ defeats every $\delta$. A tolerance like 2 or 5 is too loose to break anything.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Epsilon–delta definition", tex: "\\forall\\varepsilon>0\\ \\exists\\delta>0:\\ 0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\varepsilon" },
      { name: "Linear function f(x) = mx + c", tex: "\\delta=\\frac{\\varepsilon}{|m|}" },
      { name: "Quadratic at a = 3", tex: "\\delta=\\min\\left(1,\\frac{\\varepsilon}{7}\\right)" },
      { name: "Continuity at a", tex: "\\lim_{x\\to a}f(x)=f(a)" },
    ],
    keyIdeas: [
      "The challenger names epsilon (the output tolerance); you answer with delta (the input closeness).",
      "Delta may depend on epsilon, and on the point a.",
      "The limit ignores the value at x = a itself.",
      "To get a delta for a curve, first bound the extra factor, for example by assuming delta is at most 1.",
    ],
    pitfalls: [
      "The limit does not say that the function reaches L.",
      "Do not choose delta before epsilon is given.",
      "A single failing epsilon is enough to show a limit does not exist.",
    ],
  },
  glossary: [
    { term: "epsilon (tolerance)", plain: "A small positive number that says how much error is allowed in the output.", definition: "In the definition of a limit, the arbitrary positive bound ε on |f(x) − L|.", etymology: "Epsilon is the fifth letter of the Greek alphabet, meaning 'bare e'.", origin: "Used as the small quantity in limit arguments by Cauchy and Weierstrass in the nineteenth century." },
    { term: "delta (closeness)", plain: "A small positive number that says how close the input must be to the target point.", definition: "In the definition of a limit, the positive bound δ on |x − a| chosen after ε.", etymology: "Delta is the fourth letter of the Greek alphabet; the capital Δ is shaped like a river delta." },
    { term: "epsilon–delta definition", plain: "A way to say a limit exists using a challenge game with a tolerance and a closeness.", definition: "lim f(x) = L at a if for every ε > 0 there is δ > 0 such that 0 < |x − a| < δ implies |f(x) − L| < ε.", origin: "The fully quantified form is generally credited to Weierstrass's lectures from about 1861, building on Cauchy and Bolzano." },
    { term: "continuity at a point", plain: "A function whose output stays close to f(a) whenever the input stays close to a.", definition: "A function f is continuous at a if the limit of f(x) as x tends to a equals f(a).", etymology: "Latin continuus, 'hanging together', from continere, 'to hold together'." },
  ],
});
