import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "babylonian-square-roots",
  title: "Square Roots the Babylonian Way",
  strand: "numbers",
  era: "rivers",
  year: -1800,
  yearNote: "YBC 7289, Old Babylonian, c. 1800-1600 BCE.",
  origin: "Old Babylonian (YBC 7289)",
  prerequisites: ["babylonian-sexagesimal"],
  difficulty: 2,
  summary: "Iterative averaging that approximates √2 to six digits.",
  minutes: 25,
  objectives: [
    "Explain what the tablet YBC 7289 shows and what its famous number means.",
    "Compute better and better guesses for a square root by averaging.",
    "Use the rule to check how fast the guesses improve.",
  ],
  lesson: md`
> **In simple words.** A square root of a number is what you multiply by itself to get that number. The Babylonian method makes a guess, divides the number by the guess, and averages the two. Repeat, and each round gives more correct digits.

## A square with a number on it

A small clay disc called YBC 7289 sits in the Yale Babylonian Collection. It shows a square with its two diagonals drawn in. The side is marked 30. Along one diagonal there are two sets of numbers, written in base 60.

The top number reads $1;24,51,10$. The semicolon plays the role of a decimal point, and each later place is worth one sixtieth of the one before. In modern decimals,

$$1 + \frac{24}{60} + \frac{51}{3600} + \frac{10}{216000} \approx 1.414212963.$$

This is a very good value for $\sqrt{2}$, the number that multiplies by itself to give 2. The true value begins $1.41421356$. So the scribe was right to about six decimal places.

The second number reads $42;25,35$, about 42.426389. It equals $30 \times 1.414212963$. That fits geometry: the diagonal of a square is $\sqrt{2}$ times its side, and the side here is 30.

## What a square root is

The **square root** of a number $S$ is the number that gives $S$ when you multiply it by itself. We write it $\sqrt{S}$. For example $\sqrt{9} = 3$, because $3 \times 3 = 9$.

Some square roots are whole numbers and many are not. No whole number or fraction multiplies by itself to give exactly 2. So $\sqrt{2}$ can only be approximated, as closely as we like.

## The averaging idea

Here is a simple way to see the trick. Suppose you want $\sqrt{S}$ and you have a guess $x$.

- If $x$ is too small, then $S / x$ is too big. 
- If $x$ is too big, then $S / x$ is too small.

The product of $x$ and $S/x$ is exactly $S$. So the true root sits between them. Take the average of the two, and you land closer than either one.

The rule is

$$x_{\text{new}} = \frac{x + S/x}{2}.$$

It is like adjusting a shower. Too hot, turn it down. Too cold, turn it up. You settle in between.

## A worked example: the root of 9

Let $S = 9$ and begin with the poor guess $x = 4$.

First, $9/4 = 2.25$. The guess 4 is too big and 2.25 is too small. The average is $(4 + 2.25)/2 = 3.125$.

Repeat with $x = 3.125$. Now $9/3.125 = 2.88$, and the average is $(3.125 + 2.88)/2 = 3.0025$.

After only two rounds the answer 3.0025 is already within 0.003 of the true value 3.

## A worked example: the root of 2

Let $S = 2$ and start with $x = 1.5$.

1. $2/1.5 = 1.3333$, so the average is $1.41667$. As a fraction this is $17/12$.
2. $2 \div (17/12) = 24/17$. The average of $17/12$ and $24/17$ is $577/408 \approx 1.4142157$.
3. One more round gives about $1.4142135624$, which is correct to ten decimal places.

Each round roughly doubles the number of correct digits. That is why a few rounds are enough.

> **Try it.** Find $\sqrt{16}$ starting from the guess 8. Divide 16 by 8, then average the result with 8. Do it twice and see how close you get.

## How did the scribe get the tablet's number?

No tablet tells us the method. But here is a neat fact. Start from $17/12$, which is $1;25$ in base 60. One averaging round gives $577/408$. Written in base 60, that is $1;24,51,10,35,\dots$. The whole part and the first three places after the semicolon match YBC 7289.

This suggests that scribes may have used an averaging method like this one. It is only a suggestion. We have no text that spells out the steps for this tablet, so historians stay cautious.

:::detailed
### Why each round roughly doubles the correct digits

Let $x$ be a guess for $\sqrt{S}$ and let $r = \sqrt{S}$. Write $x = r(1+\varepsilon)$, where $\varepsilon$ is the relative error. Then

$$\frac{x + S/x}{2} = \frac{r(1+\varepsilon) + r/(1+\varepsilon)}{2} = r\cdot\frac{(1+\varepsilon)^2 + 1}{2(1+\varepsilon)} = r\left(1 + \frac{\varepsilon^2}{2(1+\varepsilon)}\right).$$

So the new relative error is $\varepsilon^2 / (2(1+\varepsilon))$. For $\varepsilon > -1$ this is never negative, so after the first step every guess is at or above $r$. Once $\varepsilon$ is small, the new error is about $\varepsilon^2/2$: the error is squared, which roughly doubles the number of correct digits.

Check with $\sqrt{2}$: the guess $1.5$ has $\varepsilon \approx 0.0607$. The new error is about $0.0607^2/(2 \times 1.0607) \approx 0.00174$, and indeed $17/12 = 1.41667$ is about 0.17 percent above $1.41421$.

### Same rule as Newton's method

This is the special case of Newton's method for solving $x^2 - S = 0$, which was described in modern calculus many centuries later. Calling it "Babylonian" or "Heron's method" names a historical practice, not a claim that the Babylonians had calculus.

### Caveats about YBC 7289

The tablet is dated to the Old Babylonian period, roughly 1800 to 1600 BCE. It is a school-style disc with only two numbers and a diagram. Some scholars think the value may have come from a standard list of constants. The idea that a scribe reached $1;24,51,10$ by averaging is attractive, but a hypothesis.

### Exactness

The method never reaches $\sqrt{2}$ exactly. Each guess is a fraction, and $\sqrt{2}$ is irrational, so no fraction equals it. The scribe's value $1;24,51,10$ is close but not exact. Its error is about $6 \times 10^{-7}$.
:::

## Quick check

1. Start with the guess 4 for $\sqrt{9}$. What is the next guess from the averaging rule? ||| $9/4 = 2.25$, and the average of 4 and 2.25 is 3.125.
2. The side of a square is 30. Using $\sqrt{2} \approx 1.414213$, about how long is the diagonal? ||| $30 \times 1.414213 \approx 42.4264$.
3. Why does the rule average a guess with $S$ divided by that guess? ||| Their product is $S$, so if one is too big the other is too small. The true root lies between them.
`,
  problems: [
    {
      id: "babylonian-square-roots-sqrt9",
      kind: "numeric",
      level: 1,
      prompt: md`Find the next guess for $\sqrt{9}$ from the starting guess $x = 4$ using $\frac{x + 9/x}{2}$.`,
      answer: 3.125,
      tolerance: 0.001,
      hints: ["First compute $9/4$.", "Average 4 and the result."],
      solution: md`$9/4 = 2.25$ and $(4 + 2.25)/2 = 3.125$.`,
    },
    {
      id: "babylonian-square-roots-sqrt16",
      kind: "numeric",
      level: 1,
      prompt: md`Start with the guess $x = 8$ for $\sqrt{16}$. What is the next guess?`,
      answer: 5,
      hints: ["Compute $16/8$.", "Average 8 and your result."],
      solution: md`$16/8 = 2$ and $(8 + 2)/2 = 5$. A second round gives $(5 + 3.2)/2 = 4.1$.`,
    },
    {
      id: "babylonian-square-roots-two",
      kind: "numeric",
      level: 2,
      prompt: md`Start with $x = 1.5$ for $\sqrt{2}$ and do two rounds of averaging. Give the result rounded to 4 decimal places.`,
      answer: 1.4142,
      tolerance: 0.0001,
      hints: ["Round 1 gives $17/12 \\approx 1.41667$.", "Round 2: average $17/12$ and $2 \\div (17/12) = 24/17$."],
      solution: md`Round 1: $(1.5 + 1.3333)/2 = 17/12$. Round 2: $(17/12 + 24/17)/2 = 577/408 \approx 1.41422$, which rounds to $1.4142$.`,
    },
    {
      id: "babylonian-square-roots-which-rule",
      kind: "choice",
      level: 2,
      prompt: md`Which formula gives the next guess for $\sqrt{S}$ from the guess $x$?`,
      options: ["$\\dfrac{x + S/x}{2}$", "$\\dfrac{x + S}{2}$", "$\\dfrac{S}{2x}$", "$x^2 - S$"],
      correct: 0,
      hints: ["The rule averages the guess with the number you get when you divide $S$ by the guess."],
      solution: md`The new guess is the average of $x$ and $S/x$, that is $\frac{x + S/x}{2}$. The other options do not keep the answer between $x$ and $S/x$.`,
    },
    {
      id: "babylonian-square-roots-diagonal",
      kind: "numeric",
      level: 2,
      prompt: md`YBC 7289 gives $\sqrt{2} \approx 1;24,51,10 \approx 1.414213$. A square has side 30. Find the diagonal, rounded to 4 decimal places.`,
      answer: 42.4264,
      tolerance: 0.001,
      hints: ["The diagonal of a square is $\\sqrt{2}$ times its side."],
      solution: md`$30 \times 1.414213 = 42.42639 \approx 42.4264$. The tablet writes this as $42;25,35$.`,
    },
    {
      id: "babylonian-square-roots-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`To find $\sqrt{n}$ from a guess $x$, the Babylonian rule gives the next guess. Write it as an expression in $x$ and $n$.`,
      answer: "(x+n/x)/2",
      variables: ["x", "n"],
      hints: ["Average $x$ with $n/x$."],
      solution: md`The next guess is $\dfrac{x + n/x}{2}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Babylonian averaging step", tex: "x_{\\text{new}} = \\dfrac{x + S/x}{2}" },
      { name: "YBC 7289 value of the square root of 2", tex: "1;24,51,10 \\approx 1.414213" },
      { name: "Diagonal of a square", tex: "d = \\sqrt{2}\\, s" },
    ],
    keyIdeas: [
      "If a guess is too small, S divided by the guess is too big, and the true root lies between them.",
      "Averaging them gives a better guess; repeating it gives more correct digits each time.",
      "YBC 7289 shows the value 1;24,51,10 for the square root of 2, good to about six decimal places.",
    ],
    pitfalls: ["The answer is not found in one step: you repeat the averaging.", "Do not claim the tablet proves the averaging method: it only shows the result."],
  },
  glossary: [
    { term: "YBC 7289", plain: "A Babylonian clay disc showing a square, its diagonals and a very close value for the square root of 2.", definition: "An Old Babylonian tablet in the Yale Babylonian Collection (catalogue number 7289) with the sexagesimal value 1;24,51,10 for √2 and the number 30 for the side.", origin: "Named for its number in the Yale Babylonian Collection; its mathematics was studied by Neugebauer and Sachs in the 1940s." },
    { term: "square root", plain: "The number that gives the original number when you multiply it by itself.", definition: "For S ≥ 0, the non-negative number r with r × r = S, written √S.", etymology: "'Root' translates Latin radix; the idea is the 'base' of a square." },
    { term: "Heron's method", plain: "Another name for the averaging method, after a Greek writer who described it much later.", definition: "The iteration x → (x + S/x)/2 for approximating √S, also called the Babylonian method; it is Newton's method for x² = S.", origin: "Described by Hero of Alexandria in the 1st century CE; the Babylonian use is inferred, not documented." },
  ],
});
