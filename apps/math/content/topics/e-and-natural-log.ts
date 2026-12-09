import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "e-and-natural-log",
  title: "The Number e",
  strand: "analysis",
  era: "calculus",
  year: 1683,
  yearNote: "Jacob Bernoulli found the limit in 1683 studying compound interest; Euler named it e in 1727.",
  origin: "Jacob Bernoulli, Euler",
  prerequisites: ["logarithms", "geometric-series"],
  difficulty: 3,
  summary: "Compound interest, continuous growth and the natural logarithm.",
  minutes: 30,
  objectives: [
    "Explain how e arises from compounding interest more and more often.",
    "Compute growth with the formula $A = Pe^{rt}$ and doubling times with $\\ln 2$.",
    "Use the natural logarithm as the inverse of $e^x$ to solve simple equations.",
  ],
  lesson: md`
> **In simple words.** Put money in a bank that pays interest. If the bank pays it more and more often, your money grows a little faster each time. But it never grows without limit. With 100 percent interest for one year, the total creeps up toward a fixed ceiling, about 2.718. That number is called $e$.

## Interest on interest

Suppose you put 1 dollar in a bank that pays 100 percent interest per year. That is a generous bank, but it makes the numbers easy.

If the interest is paid once at the end of the year, you have $1 + 1 = 2$ dollars.

Now suppose the bank pays half the interest (50 percent) after six months, and then 50 percent again at the end. The second payment is earned on the larger amount. After the first half you have $1.5$. After the second you have $1.5 \times 1.5 = 2.25$ dollars.

That is **compounding**: interest earns interest. With $n$ payments per year, each of size $\tfrac1n$, the final amount is

$$\left(1 + \frac1n\right)^n.$$

## What happens as n grows?

Here is a table you can check on a calculator.

| Payments per year $n$ | Amount $\left(1+\tfrac1n\right)^n$ |
|---|---|
| 1 (yearly) | 2.0000 |
| 2 | 2.2500 |
| 4 | 2.4414 |
| 12 (monthly) | 2.6130 |
| 365 (daily) | 2.7146 |
| 1,000,000 | 2.7183 |

The amounts rise, but more and more slowly. They never pass 3. The number they close in on is $e = 2.71828\ldots$ It goes on forever without a repeating pattern, like $\pi$.

Many people expect that paying interest every second would make you rich without limit. It does not. Each extra payment is tiny, and the gains shrink fast enough to settle at $e$.

## Another way to reach e

There is a second route to $e$. Add up the reciprocals of the factorials (the factorial $k!$ means $1\cdot2\cdot3\cdots k$):

$$e = 1 + 1 + \frac1{2} + \frac1{6} + \frac1{24} + \frac1{120} + \cdots$$

The first six terms give $2.71667$, already close to $2.71828$. This is much faster than the compound-interest table. Euler used this sum to compute $e$ to many digits.

## Continuous growth

Now allow any interest rate $r$ (as a decimal, so 5 percent is $0.05$) and any time $t$ in years. If the interest is paid continuously, an amount $P$ grows to

$$A = P\,e^{rt}.$$

Worked example. Put 1000 dollars at 5 percent for 10 years. Then $rt = 0.05 \times 10 = 0.5$, and

$$A = 1000\,e^{0.5} = 1000 \times 1.6487 = 1648.72 \text{ dollars}.$$

Compare yearly compounding: $1000 \times 1.05^{10} = 1628.89$ dollars. Continuous compounding gives a little more, but only a little.

## The natural logarithm

A **logarithm** (the power you must raise a base to, to get a given number) comes with a base. The **natural logarithm**, written $\ln$, is the one with base $e$. So $\ln x$ answers: "To what power must I raise $e$ to get $x$?"

Two facts follow right away. $\ln(e^x) = x$ and $e^{\ln x} = x$, so $\ln$ and $e^x$ undo each other. Also $\ln e = 1$ and $\ln 1 = 0$.

The natural logarithm helps when the unknown is in the exponent (the small raised number). How long does money take to double at 3.5 percent, paid continuously? We need $e^{0.035\,t} = 2$. Take $\ln$ of both sides: $0.035\,t = \ln 2 = 0.6931$. So $t = \tfrac{0.6931}{0.035} \approx 19.8$ years.

> **Try it.** Find the doubling time at 7 percent. Compute $\tfrac{0.6931}{0.07}$. You should get about 9.9 years, close to the old "rule of 70": divide 70 by the percent.

## Where the names come from

Jacob Bernoulli met the number in 1683. He was studying compound interest and asked what happens if the payments become more and more frequent. He saw that the amount stays between 2 and 3. He did not call it $e$.

Leonhard Euler began using the letter $e$ for it in the 1720s. His letter appears in a manuscript written about 1727 and became widely known after his book *Mechanica* of 1736.

:::detailed
### Precise statements

**Definition and limit.** $e = \lim_{n\to\infty}(1+\tfrac1n)^n$. One shows that the sequence is increasing and bounded above by 3, so it has a limit. The bound uses the binomial theorem: $(1+\tfrac1n)^n = \sum_{k=0}^n \binom nk n^{-k}$, and each term is at most $\tfrac1{k!}\le \tfrac1{2^{k-1}}$ for $k\ge1$, so the sum is below $1 + (1 + \tfrac12 + \tfrac14+\cdots)=3$ by the geometric series.

**Series.** $e = \sum_{k=0}^\infty \tfrac1{k!}$, and more generally $e^x = \sum_{k=0}^\infty \tfrac{x^k}{k!}$ for all real $x$. The limit $\lim (1+\tfrac xn)^n = e^x$ gives continuous compounding with $x = rt$.

**The natural logarithm as an area.** For $x>0$, one standard definition is $\ln x = \int_1^x \tfrac{dt}{t}$, the area under $y=1/t$ from 1 to $x$. With it, $\ln(ab)=\ln a+\ln b$, and $e$ is then defined as the number with $\ln e = 1$. The link between the hyperbola's area and logarithms was noticed in the 1640s, by Gregoire de Saint-Vincent and his pupil de Sarasa; the details of who first saw it are debated.

**Calculus fact.** $\tfrac{d}{dx}e^x = e^x$ and $\tfrac{d}{dx}\ln x = \tfrac1x$. This is the reason $e$ is called "natural": $e^x$ is the exponential whose slope at every point equals its own height.

**Irrational and transcendental.** Euler proved in 1737 that $e$ is irrational. Hermite proved in 1873 that it is transcendental, meaning it is not a root of any nonzero polynomial with whole-number coefficients.

**Caveat on history.** Bernoulli's 1683 problem is usually recorded as appearing in the *Journal des savants*; he found the bounds 2 and 3, not a value of $e$. Napier's logarithms of 1614 were not to base $e$, though they were related to it. Why Euler chose the letter $e$ is unknown; it is a guess that it stands for "exponential" and not for his own name.
:::

## Quick check

1. What does $\ln(e^5)$ equal? ||| $5$, because $\ln$ undoes $e^x$.
2. Does paying interest every second make the yearly total grow without limit at 100 percent? ||| No. The total approaches $e \approx 2.718$ and never passes 3.
3. Which equation gives the doubling time at rate $r$? ||| $e^{rt} = 2$, so $t = \tfrac{\ln 2}{r}$.
`,
  problems: [
    {
      id: "e-and-natural-log-monthly",
      kind: "numeric",
      level: 1,
      prompt: md`A bank pays 100 percent yearly interest in 12 equal monthly steps. Find the final amount for 1 dollar, $\left(1+\tfrac1{12}\right)^{12}$. Round to 2 decimals.`,
      answer: 2.61,
      tolerance: 0.01,
      hints: ["Compute $1+\\tfrac1{12} = 1.08333\\ldots$", "Raise it to the 12th power."],
      solution: md`$\left(\tfrac{13}{12}\right)^{12} \approx 2.6130$, so about $2.61$ dollars.`,
    },
    {
      id: "e-and-natural-log-limit",
      kind: "choice",
      level: 1,
      prompt: md`As $n$ grows without bound, what does $\left(1+\tfrac1n\right)^n$ do?`,
      options: ["It grows without any limit.", "It approaches 2.", "It approaches about 2.718.", "It approaches 1."],
      correct: 2,
      hints: ["Look at the table: 2, 2.25, 2.44, 2.61, 2.71, 2.718."],
      solution: md`The values increase but level off at $e = 2.71828\ldots$ They do not grow forever, and they have already passed 2 and 1.`,
    },
    {
      id: "e-and-natural-log-continuous",
      kind: "numeric",
      level: 2,
      prompt: md`Find $1000\,e^{0.05\times 10}$, the value in dollars of 1000 dollars at 5 percent paid continuously for 10 years. Round to 2 decimals.`,
      answer: 1648.72,
      tolerance: 0.01,
      hints: ["The exponent is $0.5$.", "$e^{0.5}\\approx 1.64872$."],
      solution: md`$1000\,e^{0.5} = 1000\times 1.648721\ldots = 1648.72$ dollars.`,
    },
    {
      id: "e-and-natural-log-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`An account starts with 500 dollars and earns 4 percent paid continuously. Write the amount after $t$ years.`,
      answer: "500*exp(0.04*t)",
      variables: ["t"],
      hints: ["Use $A = Pe^{rt}$.", "Here $P=500$ and $r=0.04$."],
      solution: md`$A = 500\,e^{0.04\,t}$.`,
    },
    {
      id: "e-and-natural-log-inverse",
      kind: "choice",
      level: 2,
      prompt: md`What is $\ln\!\left(e^{3}\right) + \ln 1$?`,
      options: ["$e^3$", "$4$", "$3$", "$0$"],
      correct: 2,
      hints: ["$\\ln$ undoes $e^x$.", "What is $\\ln 1$?"],
      solution: md`$\ln(e^3)=3$ and $\ln 1 = 0$, so the sum is $3$.`,
    },
    {
      id: "e-and-natural-log-doubling",
      kind: "numeric",
      level: 3,
      prompt: md`Money earns 3.5 percent paid continuously. Solve $e^{0.035\,t}=2$ for $t$ in years. Round to 1 decimal.`,
      answer: 19.8,
      tolerance: 0.05,
      hints: ["Take $\\ln$ of both sides.", "$\\ln 2 \\approx 0.6931$."],
      solution: md`$0.035\,t = \ln 2 = 0.693147$, so $t = 0.693147/0.035 = 19.80\ldots \approx 19.8$ years.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Definition of e", tex: "e = \\lim_{n\\to\\infty}\\left(1+\\frac1n\\right)^n \\approx 2.71828" },
      { name: "Series for e", tex: "e = \\sum_{k=0}^{\\infty}\\frac1{k!}" },
      { name: "Continuous growth", tex: "A = P\\,e^{rt}", note: "P start amount, r rate as a decimal, t time." },
      { name: "Inverse pair", tex: "\\ln(e^x)=x,\\quad e^{\\ln x}=x" },
      { name: "Doubling time", tex: "t = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}" },
    ],
    keyIdeas: [
      "More frequent compounding helps, but the total settles at e for 100 percent yearly interest.",
      "ln is the logarithm with base e and undoes e^x.",
      "Use ln to solve equations where the unknown is in the exponent.",
    ],
    pitfalls: [
      "Continuous compounding does not give unlimited growth in a fixed time.",
      "ln means base e, not base 10; ln 10 is about 2.303.",
    ],
  },
  glossary: [
    { term: "compound interest", plain: "Interest that is added to your money and then earns interest itself.", definition: "Interest calculated on the original amount plus all interest already added.", etymology: "Compound comes from Latin componere, 'to put together'.", origin: "Jacob Bernoulli studied its limiting case in 1683." },
    { term: "continuous compounding", plain: "Interest added so often that the payments blend into smooth, steady growth.", definition: "The limit of compounding $n$ times a year as $n\\to\\infty$, giving $A=Pe^{rt}$.", origin: "Follows from Bernoulli's 1683 limit." },
    { term: "natural logarithm", plain: "The power to which you raise e to get a given number.", definition: "The logarithm to base $e$, written $\\ln x$ and defined for $x>0$; equal to the area under $1/t$ from 1 to $x$.", etymology: "Natural from Latin naturalis; the Latin name logarithmus was coined by John Napier from Greek logos and arithmos, 'ratio number'.", origin: "The word 'natural' was attached to base-e logarithms in the 1600s." },
    { term: "Euler's number", plain: "Another name for e, the number close to 2.71828.", definition: "The constant $e=\\lim(1+1/n)^n=\\sum 1/k!$.", origin: "The letter e was introduced by Euler in the 1720s." },
  ],
});
