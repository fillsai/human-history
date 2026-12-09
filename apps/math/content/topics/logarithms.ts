import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "logarithms",
  title: "Logarithms",
  strand: "analysis",
  era: "calculus",
  year: 1614,
  yearNote: "Napier, 1614; Briggs's base-10 tables 1617; Burgi computed independently c. 1600.",
  origin: "John Napier, Henry Briggs",
  prerequisites: ["geometric-series","symbolic-algebra"],
  difficulty: 3,
  summary: "Turning multiplication into addition.",
  minutes: 30,
  objectives: [
    "Explain a logarithm as a power and why it turns products into sums.",
    "Compute products and quotients using logarithm values and the three laws.",
    "Use logarithms to count digits and to solve equations where the unknown is a power.",
  ],
  lesson: md`
> **In simple words.** A logarithm (the power you must raise a base number to, to get a given number) turns multiplication into addition. Since $100 = 10^2$ and $1000 = 10^3$, multiplying them just means adding the powers 2 and 3. Before machines, people looked these powers up in printed tables and saved months of work.

## Powers, and asking the question backwards

You already know that $10^3$ means $10 \times 10 \times 10 = 1000$. The small raised number is called the **exponent** (the number of times the base is multiplied by itself).

A **logarithm** asks the question the other way round. "What power of 10 gives 1000?" The answer is 3, and we write

$$\log_{10} 1000 = 3.$$

Read this as "the log, base 10, of 1000 is 3". The same idea works for any base. Since $2^6 = 64$, we have $\log_2 64 = 6$. In general, $\log_b N = x$ means exactly that $b^x = N$.

Logarithms do not have to be whole numbers. Since 10 to the power 0.5 is the square root of 10, which is about 3.162, we get $\log_{10} 3.162 \approx 0.5$.

## The big trick: products become sums

Take $100 \times 1000$. Write each as a power of 10:

$$100 \times 1000 = 10^2 \times 10^3 = 10^{2+3} = 10^5 = 100000.$$

Multiplying meant adding the powers. In logarithm language, $\log_{10}(100 \times 1000) = 2 + 3$. This always works, because of the rule for powers $b^x \cdot b^y = b^{x+y}$. The three laws are

$$\log_b(MN) = \log_b M + \log_b N, \qquad \log_b\frac{M}{N} = \log_b M - \log_b N, \qquad \log_b(M^k) = k\log_b M.$$

Division becomes subtraction. Taking a power becomes multiplying by a small number. Hard operations turn into easy ones.

## Why this mattered in 1614

Astronomers in the early 1600s had to multiply numbers with seven or eight digits, again and again. One slip ruined a whole night of work. Writing out each product by hand could take hours.

The Scottish landowner John Napier published tables of logarithms in 1614. A user could look up the logarithm of each number, add them, and look up the answer backwards. Adding is far quicker than multiplying.

Think of a staircase. Counting the steps is easier than measuring the height of every step and combining the heights. The logarithm is the step count.

## A worked example with a table

Suppose your table says $\log_{10} 12 = 1.07918$ and $\log_{10} 25 = 1.39794$. Let us find $12 \times 25$ without multiplying.

1. Add the logarithms: $1.07918 + 1.39794 = 2.47712$.
2. Split it as $2 + 0.47712$. The whole part 2 just means "times 100".
3. Look up which number has logarithm $0.47712$. The table says it is 3.
4. So the product is $3 \times 100 = 300$.

Check: $12 \times 25 = 300$. It works.

In the same way, $\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx 0.30103 + 0.47712 = 0.77815$.

> **Try it.** Use $\log_{10} 2 \approx 0.301$. Find $\log_{10} 8$ without a table by writing $8 = 2^3$. Then guess how many digits $2^{10} = 1024$ has, and check.

## Counting digits and solving for powers

The whole part of $\log_{10} N$ tells you the size of $N$. If $\log_{10} N = 6.02$, then $N$ is a little over $10^6$, so it has 7 digits. A number with $d$ digits has a logarithm between $d-1$ and $d$.

For example $2^{20}$: its log is $20 \times 0.30103 = 6.0206$. So $2^{20}$ has 7 digits. It is 1048576.

Logarithms also solve equations where the unknown is a power. To solve $3^x = 20$, take logs of both sides: $x \log_{10} 3 = \log_{10} 20$. So $x = 1.30103 / 0.47712 \approx 2.73$.

## Briggs and the base-10 tables

Napier's first tables were built in a slightly odd way, so they did not give $\log 10 = 1$. The English mathematician Henry Briggs visited Napier in Scotland, and they agreed that base 10 would be much more convenient. Briggs published base-10 tables soon after, and a large table in 1624.

Later, logarithms led to the **slide rule**, a ruler marked in logarithmic steps so that sliding it adds lengths and so multiplies numbers. Engineers used it until pocket calculators arrived in the 1970s.

:::detailed
### How Napier thought about it

Napier did not use bases or exponents as we do. He imagined one point moving along a line at a steady speed, so equal times give equal distances. A second point moved along another line with speed proportional to the distance it still had left. The logarithm of the second point's distance was tied to the time.

So his logarithms link an arithmetic progression (steady steps) to a geometric progression (each step shrinks by the same factor). In modern terms, Napier's logarithm of $y$, for $y$ near $10^7$, is close to $10^7 \ln(10^7 / y)$. Note that it goes down as the number goes up, and it is not the same as the natural logarithm or base 10. Historians describe it as closely related to, but not identical with, the natural logarithm. The base $e$ came to be understood later.

Napier called his invention a "logarithm", from Greek *logos* (ratio, reckoning) and *arithmos* (number). The Swiss clockmaker Jost Burgi found logarithms independently around 1600, but he published his tables in 1620, after Napier. The comparison of arithmetic and geometric progressions was already known earlier, for example to Michael Stifel in the 1540s.

### Proof of the product law

Let $M = b^x$ and $N = b^y$, so $x = \log_b M$ and $y = \log_b N$. Then

$$MN = b^x b^y = b^{x+y},$$

and by the definition of logarithm, $\log_b(MN) = x + y$. The quotient law is the same argument with $b^x / b^y = b^{x-y}$. For the power law, $M^k = (b^x)^k = b^{kx}$.

### Change of base and what is not covered

Since $b^x = N$ gives $x \ln b = \ln N$, we get $\log_b N = \ln N / \ln b$. So tables for one base serve all bases. Here we only dealt with positive $M$ and $N$, because a base-10 power of a real number is always positive. Defining $\log_b x$ for all real $x > 0$ in a rigorous way (instead of by picture and tables) needs real exponents, covered in the lessons on $e$ and the natural logarithm.
:::

## Quick check

1. What is $\log_{10} 100000$? ||| $10^5 = 100000$, so the logarithm is 5.
2. If $\log_{10} 2 \approx 0.301$ and $\log_{10} 5 \approx 0.699$, what is $\log_{10} 10$ from adding them? ||| $0.301 + 0.699 = 1$, which matches $2 \times 5 = 10$ and $\log_{10} 10 = 1$.
3. Does $\log_{10}(a + b)$ equal $\log_{10} a + \log_{10} b$? ||| No. Adding logs gives the log of the product, $\log_{10}(ab)$, not of the sum.
`,
  problems: [
    {
      id: "logarithms-base2",
      kind: "numeric",
      level: 1,
      prompt: md`Find $\log_2 64$.`,
      answer: 6,
      hints: ["Ask: what power of 2 equals 64?", "Double 2 repeatedly: 2, 4, 8, 16, 32, 64."],
      solution: md`$2^6 = 64$, so $\log_2 64 = 6$.`,
    },
    {
      id: "logarithms-from-table",
      kind: "numeric",
      level: 2,
      prompt: md`Given $\log_{10} 2 \approx 0.301$, estimate $\log_{10} 8$. Round to 3 decimals.`,
      answer: 0.903,
      tolerance: 0.01,
      hints: ["Write $8 = 2^3$.", "Use $\\log(M^k) = k\\log M$."],
      solution: md`$\log_{10} 8 = \log_{10} 2^3 = 3 \times 0.301 = 0.903$.`,
    },
    {
      id: "logarithms-digits",
      kind: "numeric",
      level: 3,
      prompt: md`Using $\log_{10} 2 \approx 0.30103$, how many digits does $2^{20}$ have?`,
      answer: 7,
      hints: ["Compute $20 \\times 0.30103$.", "A number with $d$ digits has $\\log_{10}$ between $d-1$ and $d$."],
      solution: md`$\log_{10} 2^{20} = 20 \times 0.30103 = 6.0206$. It lies between 6 and 7, so the number has 7 digits (indeed $2^{20} = 1048576$).`,
    },
    {
      id: "logarithms-solve-power",
      kind: "numeric",
      level: 1,
      prompt: md`Solve $3^x = 81$.`,
      answer: 4,
      hints: ["Which power of 3 is 81?"],
      solution: md`$3^4 = 81$, so $x = 4$. Equivalently $x = \log_3 81 = 4$.`,
    },
    {
      id: "logarithms-law-choice",
      kind: "choice",
      level: 2,
      prompt: md`Which statement is true for all positive $M$ and $N$?`,
      options: [
        "$\\log_{10}(M+N) = \\log_{10} M + \\log_{10} N$",
        "$\\log_{10}(M N) = \\log_{10} M \\cdot \\log_{10} N$",
        "$\\log_{10}(M N) = \\log_{10} M + \\log_{10} N$",
        "$\\log_{10}(M/N) = \\log_{10} M / \\log_{10} N$",
      ],
      correct: 2,
      hints: ["Test with $M = 10$, $N = 100$."],
      solution: md`The product law says logarithms of a product add. With $M=10$, $N=100$: $\log(1000) = 3 = 1 + 2$. The other options fail on this example, for instance $\log(110) \ne 3$.`,
    },
    {
      id: "logarithms-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $u = \log_{10} x$ and $v = \log_{10} y$. Write $\log_{10}(x^2 y)$ in terms of $u$ and $v$.`,
      answer: "2*u+v",
      variables: ["u", "v"],
      hints: ["Split the product first, then the power."],
      solution: md`$\log_{10}(x^2 y) = \log_{10} x^2 + \log_{10} y = 2u + v$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Definition", tex: "\\log_b N = x \\iff b^x = N" },
      { name: "Product and quotient laws", tex: "\\log_b(MN)=\\log_b M+\\log_b N,\\quad \\log_b\\tfrac{M}{N}=\\log_b M-\\log_b N" },
      { name: "Power law", tex: "\\log_b(M^k)=k\\log_b M" },
      { name: "Change of base", tex: "\\log_b N=\\frac{\\ln N}{\\ln b}" },
    ],
    keyIdeas: [
      "A logarithm is an exponent: it is the answer to 'what power gives this number?'.",
      "Products become sums, quotients become differences, powers become multiples.",
      "Tables let early astronomers replace long multiplication by addition and lookup.",
      "Briggs and Napier agreed on base 10; Burgi found the idea independently.",
    ],
    pitfalls: [
      "$\\log(a+b)$ is not $\\log a + \\log b$.",
      "Logs are only defined for positive numbers.",
      "$\\log(M)\\cdot\\log(N)$ is not $\\log(MN)$.",
    ],
  },
  glossary: [
    {
      term: "Logarithm",
      plain: "The power you raise a base number to in order to get a given number.",
      definition: "For $b>0$, $b\\ne1$ and $N>0$, $\\log_b N$ is the number $x$ with $b^x=N$.",
      etymology: "From Greek logos (ratio, reckoning) and arithmos (number).",
      origin: "Coined by John Napier, published in 1614.",
    },
    {
      term: "Common logarithm",
      plain: "A logarithm that uses 10 as its base, handy for our ten-digit number system.",
      definition: "The logarithm to base 10, written $\\log_{10}$. Its whole part tells the size of a number as a power of ten.",
      origin: "Developed by Henry Briggs, who agreed the base with Napier; first tables around 1617.",
    },
    {
      term: "Logarithm table",
      plain: "A printed list of numbers beside their logarithms, used to look up values by hand.",
      definition: "A table pairing numbers with their logarithms to many decimal places, used to multiply by adding.",
      origin: "Napier's tables appeared in 1614; Briggs's base-10 tables followed from 1617.",
    },
    {
      term: "Slide rule",
      plain: "A ruler with logarithmic scales that you slide to multiply two numbers by adding lengths.",
      definition: "A calculating device whose scales are spaced by logarithms, so sliding one scale along another adds logarithms and multiplies numbers.",
      origin: "Developed in the decades after Napier's tables; William Oughtred is traditionally credited with early forms in the 1620s.",
    },
  ],
});
