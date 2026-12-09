import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "prime-number-theorem",
  title: "The Prime Number Theorem",
  strand: "discrete",
  era: "rigor",
  year: 1896,
  yearNote: "Hadamard and de la Vallee Poussin independently, 1896; conjectured by Gauss and Legendre c. 1800.",
  origin: "Hadamard, de la Vallée Poussin",
  prerequisites: ["riemann-zeta"],
  difficulty: 5,
  summary: "How primes thin out.",
  minutes: 30,
  objectives: [
    "Explain what the prime number theorem says about how many primes lie below a given number.",
    "Compute the estimate $x/\\ln x$ and the average gap between primes near $x$, and compare them with true counts.",
    "Use the density $1/\\ln x$ to estimate primes in a short range, and say what the theorem does not tell you.",
  ],
  lesson: md`
> **In simple words.** Primes get rarer as numbers grow, but they never stop. The prime number theorem (a fact that has been proved) says exactly how fast they thin out. The count of primes up to $N$ is close to $N$ divided by $\ln N$, where $\ln$ is the natural logarithm (a slowly growing number).

## Counting primes

A prime is a whole number bigger than 1 whose only divisors are 1 and itself. The primes begin $2,3,5,7,11,13,\ldots$. Euclid proved over 2000 years ago that the list never ends.

Let $\pi(x)$ stand for the number of primes up to $x$. This has nothing to do with the circle number $3.14\ldots$; it is just a name. Counting by computer gives:

| $x$ | $\pi(x)$ |
|---|---|
| 10 | 4 |
| 100 | 25 |
| 1,000 | 168 |
| 10,000 | 1,229 |
| 100,000 | 9,592 |
| 1,000,000 | 78,498 |

Look at the share of primes. Among the first 10 numbers, 4 are prime. Up to 100, one in 4. Up to 1000, about one in 6. Up to a million, about one in 12.7. The primes are thinning out.

## The pattern: dividing by $\ln x$

The natural logarithm $\ln x$ (the power to which you raise the number $e\approx2.718$ to get $x$) grows very slowly. It is about $4.6$ for $x=100$, $6.9$ for $x=1000$ and $13.8$ for $x=1{,}000{,}000$.

The prime number theorem says the count of primes up to $x$ is close to $\dfrac{x}{\ln x}$. Test it at $x=1000$:

$$\frac{1000}{\ln 1000}\approx\frac{1000}{6.908}\approx 144.8,$$

while the true count is $168$. The estimate is low by about 14%. At $x=1{,}000{,}000$ the estimate is $\tfrac{10^6}{13.8155}\approx 72{,}382$ against the true $78{,}498$. That is low by under 8%.

The precise statement is about ratios. The ratio $\pi(x)\big/\tfrac{x}{\ln x}$ gets closer and closer to 1 as $x$ grows. At $x=100$ the ratio is $25/21.7\approx1.15$. At $x=10^6$ it is about $1.084$.

> **Try it.** Use $x/\ln x$ to estimate the number of primes below 10,000, given that $\ln 10{,}000\approx9.21$. Compare your answer with the true count, 1,229.

## Gaps between primes

If a randomly chosen number near $x$ is prime about $1$ time in $\ln x$, then the average distance between neighbouring primes near $x$ is about $\ln x$.

Near one million, $\ln x\approx13.8$. So on average you must check about 14 numbers to hit a prime. Near $10^9$, the average gap is $\ln 10^9\approx20.7$. The gaps grow, but very slowly.

This is only an average. Primes such as 11 and 13 sit two apart, and there are also long gaps with no primes at all. The theorem says nothing about where one particular prime lies.

## Who found it

Gauss and Legendre studied tables of primes around the year 1800 and guessed the pattern. Gauss later wrote that he had noticed it as a teenager, so his guess may be older than his first publications. Chebyshev, around 1850, proved the count is trapped between two fixed multiples of $x/\ln x$, but could not show the ratio approaches 1.

Riemann's 1859 paper linked the primes to the zeta function (a function built from the sum $1+2^{-s}+3^{-s}+\cdots$). In 1896, Hadamard and de la Vallée Poussin each proved the theorem independently, using this idea.

:::detailed
### A closer look

**Statement.** Writing $f(x)\sim g(x)$ for $f(x)/g(x)\to1$, the prime number theorem says $\pi(x)\sim\dfrac{x}{\ln x}$ as $x\to\infty$. An equivalent form is $p_n\sim n\ln n$ for the $n$-th prime $p_n$.

**Better approximation.** The logarithmic integral $\operatorname{li}(x)=\int_2^x\dfrac{dt}{\ln t}$ approximates $\pi(x)$ much better than $x/\ln x$. For example, $\operatorname{li}(10^6)$ is about $78{,}628$, within about $130$ of $\pi(10^6)=78{,}498$. The relative error of $x/\ln x$ is only of order $1/\ln x$, which shrinks slowly.

**Why zeta.** Euler's product $\zeta(s)=\sum_{n\ge1}n^{-s}=\prod_p(1-p^{-s})^{-1}$ (for real part of $s$ above 1) encodes the primes. Riemann showed that $\pi(x)$ can be written with a sum over the zeros of $\zeta$ in the complex plane (the explicit formula). The proofs of 1896 show that $\zeta(s)$ has no zero on the line with real part exactly $1$. That step is the crux, and from it one derives the asymptotic by complex analysis. Neither this step nor the complex-analytic argument is proved here.

**Error and the Riemann hypothesis.** The Riemann hypothesis, still unproved, says all nontrivial zeros of $\zeta$ lie on the line with real part $1/2$. It is equivalent to the bound $|\pi(x)-\operatorname{li}(x)|=O(\sqrt x\ln x)$. The best unconditional error bounds are much weaker, so the theorem is known, but the sharpest version of its accuracy is not.

**Earlier work and attributions.** Legendre proposed formulas of the form $x/(A\ln x+B)$ around 1798–1808. Gauss's remark about the density $1/\ln x$ comes from a letter of 1849, written decades after the fact, so its date rests on his own recollection. Chebyshev (1848–1852) showed constants $c_1<1<c_2$ with $c_1x/\ln x<\pi(x)<c_2x/\ln x$ for large $x$ and proved Bertrand's postulate (a prime always lies between $n$ and $2n$). Hadamard and de la Vallée Poussin published in 1896, and their papers appeared independently.

**Elementary proofs.** In 1949 Selberg and Erdős gave proofs of the theorem without complex analysis, although such proofs are not simple. There was a well-known dispute over priority between them.

**What it does not say.** It gives no formula for the $n$-th prime and no rule for where the next prime is. It describes density only on average, and $x/\ln x$ stays below $\pi(x)$ for every $x\ge17$ (a known result).
:::

## Quick check

1. About how many primes are there below 1000, according to $x/\ln x$ with $\ln1000\approx6.908$? ||| About $1000/6.908\approx145$ (the true count is 168).
2. About how far apart are neighbouring primes near 1,000,000? ||| About $\ln(10^6)\approx13.8$ apart on average.
3. Does the theorem tell you the next prime after 1000? ||| No. It only describes how many primes there are on average, not where any one prime is.
`,
  problems: [
    {
      id: "prime-number-theorem-estimate-1000",
      kind: "numeric",
      level: 1,
      prompt: md`Use $x/\ln x$ with $x=1000$ to estimate the number of primes up to 1000. Round to 1 decimal place.`,
      answer: 144.8,
      tolerance: 0.05,
      hints: ["$\\ln 1000\\approx 6.9078$.", "Divide 1000 by 6.9078."],
      solution: md`$1000/\ln1000=1000/6.9078\approx144.8$. The true count is 168, so the estimate is low.`,
    },
    {
      id: "prime-number-theorem-ratio-100",
      kind: "numeric",
      level: 2,
      prompt: md`The true count of primes up to 100 is 25. Compute the ratio $\pi(100)\big/\tfrac{100}{\ln100}$, rounded to 2 decimal places.`,
      answer: 1.15,
      tolerance: 0.01,
      hints: ["$\\ln100\\approx4.6052$, so $100/\\ln100\\approx21.71$.", "Divide 25 by 21.71."],
      solution: md`$100/\ln100\approx21.715$. The ratio is $25/21.715\approx1.1513$, which rounds to $1.15$.`,
    },
    {
      id: "prime-number-theorem-meaning",
      kind: "choice",
      level: 1,
      prompt: md`What does the prime number theorem say?`,
      options: [
        "Every even number above 2 is a sum of two primes.",
        "There are infinitely many primes that are twins (differ by 2).",
        "The number of primes up to $x$ is close to $x/\\ln x$ when $x$ is large.",
        "The $n$-th prime is always exactly $n\\ln n$.",
      ],
      correct: 2,
      hints: ["The theorem is about how many primes there are on average."],
      solution: md`The theorem says $\pi(x)$ is close to $x/\ln x$, in the sense that the ratio tends to 1. The first two options are the Goldbach and twin prime problems, which remain unproved. The fourth is false since $p_n\sim n\ln n$ is only an approximation.`,
    },
    {
      id: "prime-number-theorem-misreading",
      kind: "choice",
      level: 2,
      prompt: md`Which of these can the prime number theorem NOT tell you?`,
      options: [
        "Whether 1,000,003 is prime.",
        "About how many primes there are below 10,000,000.",
        "Roughly how far apart neighbouring primes are near 1,000,000.",
        "That the share of primes among the numbers up to $x$ tends to zero.",
      ],
      correct: 0,
      hints: ["The theorem describes averages, not single numbers."],
      solution: md`The theorem describes how many primes there are on average. It cannot decide whether a particular number is prime. The other three are consequences of the estimate $x/\ln x$.`,
    },
    {
      id: "prime-number-theorem-short-range",
      kind: "symbolic",
      level: 2,
      prompt: md`Near a large number $x$, a random number is prime with chance about $1/\ln x$. Enter the expected number of primes in a short range of $h$ consecutive numbers starting near $x$, in terms of $h$ and $x$.`,
      answer: "h/ln(x)",
      variables: ["h", "x"],
      hints: ["Multiply the number of candidates by the chance each is prime."],
      solution: md`There are $h$ numbers, and each is prime with chance about $1/\ln x$. So the expected count is $h/\ln x$. For example, among 1000 numbers near $10^6$ we expect about $1000/13.8\approx72$ primes.`,
    },
    {
      id: "prime-number-theorem-relative-error",
      kind: "numeric",
      level: 3,
      prompt: md`At $x=10^6$ the true count is $\pi(x)=78{,}498$, and $x/\ln x\approx72{,}382$. By what percentage is the estimate below the true count? Give the answer as a percentage rounded to 1 decimal place (for example, 3.2).`,
      answer: 7.8,
      tolerance: 0.05,
      hints: ["Compute the difference $78{,}498-72{,}382$.", "Divide the difference by the true count and multiply by 100."],
      solution: md`The difference is $78{,}498-72{,}382=6{,}116$. Then $6116/78498\approx0.0779$, which is $7.8\%$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Prime number theorem", tex: "\\pi(x)\\sim\\frac{x}{\\ln x}", note: "The ratio of the two sides tends to 1 as $x\\to\\infty$." },
      { name: "Average gap near $x$", tex: "\\text{gap}\\approx\\ln x" },
      { name: "Expected primes in a short range", tex: "\\frac{h}{\\ln x}" },
      { name: "Logarithmic integral", tex: "\\operatorname{li}(x)=\\int_2^x\\frac{dt}{\\ln t}", note: "A closer approximation to $\\pi(x)$ than $x/\\ln x$." },
    ],
    keyIdeas: [
      "Primes thin out: near $x$, about one number in $\\ln x$ is prime.",
      "The theorem is about the ratio of $\\pi(x)$ to $x/\\ln x$ tending to 1.",
      "It was guessed from tables around 1800 and proved in 1896 using the zeta function.",
    ],
    pitfalls: [
      "The theorem says nothing about where a particular prime is, only about averages.",
      "Close in ratio does not mean close in difference: $x/\\ln x$ is off by thousands at $x=10^6$ even though the ratio is near 1.",
    ],
  },
  glossary: [
    { term: "prime counting function", plain: "The number of primes that are at most a given number.", definition: "$\\pi(x)$, the number of primes $p\\le x$.", etymology: "The symbol $\\pi$ is the Greek letter p, for 'prime'.", origin: "The notation $\\pi(x)$ was popularized by Landau (1909); earlier uses exist." },
    { term: "logarithmic integral", plain: "A smooth curve that follows the number of primes more closely than $x/\\ln x$ does.", definition: "$\\operatorname{li}(x)=\\int_2^x dt/\\ln t$.", origin: "Gauss's density $1/\\ln t$ for primes, noted in his later recollection, leads to this integral." },
    { term: "Bertrand's postulate", plain: "A prime always lies between any whole number and its double.", definition: "For every integer $n>1$ there is a prime $p$ with $n<p<2n$.", origin: "Conjectured by Bertrand in 1845 and proved by Chebyshev in 1852." },
  ],
});
