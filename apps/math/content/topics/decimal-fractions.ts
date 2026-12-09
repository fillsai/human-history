import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "decimal-fractions",
  title: "Decimal Fractions",
  strand: "numbers",
  era: "transmission",
  year: 953,
  yearNote: "Al-Uqlidisi, Kitab al-Fusul fi al-Hisab al-Hindi, 952-953 CE; Chinese and later Stevin (1585) developed the idea independently.",
  origin: "Al-Uqlidisi",
  prerequisites: ["hindu-arabic-numerals","egyptian-fractions"],
  difficulty: 2,
  summary: "Extending place value to the right of the point.",
  minutes: 20,
  objectives: [
    "Explain how digits after the point stand for tenths, hundredths and thousandths.",
    "Compute the decimal form of a fraction and add and multiply decimals.",
    "Use place value to rewrite a decimal as a fraction.",
  ],
  lesson: md`
> **In simple words.** A decimal fraction carries the place-value idea past the units place, to parts smaller than one. Digits after the point mean tenths, hundredths and so on. This lets you write one and a half as 1.5 and do sums with parts as easily as with whole numbers.

## Place value, going to the right

In the number 253, each digit is worth ten times the digit on its right. The 2 means 200, the 5 means 50, and the 3 means 3.

What if we keep going right? Each step divides by ten instead of multiplying. After the ones place comes a **point**, and then the tenths place, the hundredths place, and so on:

$$2.53 = 2 + \frac{5}{10} + \frac{3}{100}.$$

So the 5 means five tenths and the 3 means three hundredths. It is like a ruler that keeps getting finer: after the whole centimetres you add millimetres, then tenths of millimetres.

The place values after the point are
$$\frac1{10},\quad \frac1{100},\quad \frac1{1000},\quad \dots$$

## Why decimals made sums easier

An ordinary fraction such as $\tfrac37$ is awkward. To add $\tfrac37 + \tfrac25$ you first find a common bottom number. With decimals you line up the points and add as for whole numbers:

$$\begin{array}{r} 2.35 \\ +\ 1.80 \\ \hline 4.15 \end{array}$$

Money and measuring work this way. One euro is 100 cents, and one metre is 100 centimetres. Each unit is a tenth or hundredth of the one above it.

Multiplication also works. To find $0.3 \times 0.4$, multiply $3 \times 4 = 12$. There are two digits after the point in total, so the answer is $0.12$. Check with fractions: $\tfrac{3}{10} \times \tfrac{4}{10} = \tfrac{12}{100}$.

Zeros at the end do nothing after the point. The numbers 0.5 and 0.50 are the same, because $\tfrac{5}{10} = \tfrac{50}{100}$.

## Turning a fraction into a decimal

To write $\tfrac34$ as a decimal, divide 3 by 4. A quick way is to make the bottom a power of ten: $\tfrac34 = \tfrac{75}{100} = 0.75$. For $\tfrac18$, multiply top and bottom by 125 to get $\tfrac{125}{1000} = 0.125$.

Some fractions never end. The fraction $\tfrac13$ is $0.3333\ldots$, with the 3 repeating forever. We write it with a bar over the 3: $0.\overline{3}$. A fraction ends exactly when, in lowest terms, its bottom number has no prime factors except 2 and 5.

> **Try it.** Write $\tfrac{7}{8}$ as a decimal. Since $\tfrac18 = 0.125$, seven of them make $7 \times 0.125 = 0.875$.

## A short history

The Greeks and Babylonians used sixty-based fractions for measuring. Chinese mathematicians used decimal units of length, weight and volume, and they used ideas like decimal fractions when extracting roots.

In Damascus, Abu'l-Hasan al-Uqlidisi wrote *Kitab al-Fusul fi al-Hisab al-Hindi* ("The Book of Chapters on Indian Arithmetic") in 952-953 CE. It uses digits after the units place for parts of a number, for example when halving repeatedly. This is among the earliest surviving uses of decimal fractions in the Islamic world.

Later, al-Samaw'al (in the twelfth century) and al-Kashi (about 1427) used them more fully. In Europe, the Flemish engineer Simon Stevin published *De Thiende* ("The Tenth") in 1585 and urged their use. Historians disagree about how much these developments were connected.

The dot or comma was not yet standard. Stevin wrote small circled numbers above digits to show the place. A point between the digits came into use around 1600.

:::detailed
### Precise statements

A finite decimal $d_0.d_1d_2\ldots d_n$ stands for $d_0 + \sum_{k=1}^n d_k 10^{-k}$, where each $d_k$ is a digit from 0 to 9. A real number can have an infinite decimal expansion, meaning the value is the limit of the finite truncations.

**Terminating versus repeating.** A fraction $p/q$ in lowest terms has a finite decimal expansion exactly when $q = 2^a 5^b$ for some $a, b \ge 0$. Every rational number has an expansion that either ends or repeats. The repeat length for $1/7$ is 6: $\tfrac17 = 0.\overline{142857}$.

**Two names for one number.** $0.\overline{9} = 1$. To see it, let $x = 0.999\ldots$. Then $10x = 9.999\ldots$, so $10x - x = 9$, so $9x = 9$ and $x = 1$. This is not a rounding trick. It reflects that the decimal system gives some numbers two expansions.

### Caveats

The attributions are not settled. Al-Uqlidisi's text is often described as the earliest surviving use of decimal fractions in Arabic, but some historians stress that his notation was not a fully developed system. Al-Kashi explained the full system with its rules around 1427, and Stevin (1585) is credited for making it popular in Europe. Dates before about the twelfth century for Chinese decimal fractions are debated.
:::

## Quick check

1. What does the 7 mean in 4.372? ||| It is in the hundredths place, so it means seven hundredths, $\tfrac{7}{100}$.
2. Write $\tfrac35$ as a decimal. ||| $\tfrac35 = \tfrac{6}{10} = 0.6$.
3. What is $0.2 \times 0.5$? ||| $2 \times 5 = 10$, with two digits after the point, so $0.10 = 0.1$.
`,
  problems: [
    {
      id: "decimal-fractions-frac-to-dec",
      kind: "numeric",
      level: 1,
      prompt: md`Write $\tfrac{3}{4}$ as a decimal.`,
      answer: 0.75,
      hints: ["Make the bottom number 100.", "Multiply top and bottom by 25."],
      solution: md`$\tfrac34 = \tfrac{75}{100} = 0.75$.`,
    },
    {
      id: "decimal-fractions-add",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $2.35 + 1.8$.`,
      answer: 4.15, tolerance: 0.001,
      hints: ["Line up the points; write 1.8 as 1.80."],
      solution: md`$2.35 + 1.80 = 4.15$.`,
    },
    {
      id: "decimal-fractions-mult",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $0.35 \times 0.4$.`,
      answer: 0.14, tolerance: 0.001,
      hints: ["Multiply $35 \\times 4$ as whole numbers.", "Count the digits after the point in both factors."],
      solution: md`$35 \times 4 = 140$. There are $2 + 1 = 3$ digits after the point in total, so the answer is $0.140 = 0.14$. Check: $\tfrac{35}{100}\cdot\tfrac{4}{10} = \tfrac{140}{1000}$.`,
    },
    {
      id: "decimal-fractions-seven-eighths",
      kind: "numeric",
      level: 2,
      prompt: md`Write $\tfrac{7}{8}$ as a decimal.`,
      answer: 0.875, tolerance: 0.001,
      hints: ["Start from $\\tfrac18 = 0.125$."],
      solution: md`$\tfrac78 = \tfrac{875}{1000} = 0.875$, since $7 \times 125 = 875$.`,
    },
    {
      id: "decimal-fractions-which-ends",
      kind: "choice",
      level: 3,
      prompt: md`Which fraction has a decimal expansion that ends (does not repeat forever)?`,
      options: [
        "$\\tfrac{1}{3}$",
        "$\\tfrac{1}{7}$",
        "$\\tfrac{3}{40}$",
        "$\\tfrac{5}{6}$",
      ],
      correct: 2,
      hints: ["Factor the bottom number. Only 2s and 5s allowed, in lowest terms."],
      solution: md`$40 = 2^3 \cdot 5$, so $\tfrac{3}{40} = 0.075$ ends. But $3$, $7$ and $6 = 2 \cdot 3$ involve factors 3 or 7, so the others repeat.`,
    },
    {
      id: "decimal-fractions-same",
      kind: "choice",
      level: 1,
      prompt: md`Which statement is true?`,
      options: [
        "$0.5 < 0.50$",
        "$0.5 = 0.50$",
        "$0.5 > 0.50$",
        "$0.50 = 0.05$",
      ],
      correct: 1,
      hints: ["Write both as fractions."],
      solution: md`$0.5 = \tfrac{5}{10} = \tfrac{50}{100} = 0.50$. A zero at the end after the point adds no value.`,
    },
    {
      id: "decimal-fractions-digits",
      kind: "symbolic",
      level: 3,
      prompt: md`The decimal $0.ab$ has tenths digit $a$ and hundredths digit $b$. Write its value as a single fraction in terms of $a$ and $b$.`,
      answer: "(10*a+b)/100",
      variables: ["a", "b"],
      hints: ["The tenths digit is worth $a/10$."],
      solution: md`$0.ab = \tfrac{a}{10} + \tfrac{b}{100} = \tfrac{10a + b}{100}$. For example, $0.37 = \tfrac{37}{100}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Place values", tex: "0.d_1 d_2 d_3 = \\tfrac{d_1}{10} + \\tfrac{d_2}{100} + \\tfrac{d_3}{1000}" },
      { name: "Decimal to fraction", tex: "0.ab = \\tfrac{10a + b}{100}" },
      { name: "Terminating test", tex: "\\tfrac pq \\text{ ends} \\iff q = 2^a 5^b \\ (\\text{lowest terms})" },
    ],
    keyIdeas: [
      "Each place after the point is ten times smaller than the one before it.",
      "Add decimals by lining up the points; multiply as whole numbers, then count digits after the point.",
      "Al-Uqlidisi (952-953 CE) gave an early surviving use; Stevin (1585) popularised it in Europe.",
      "Some fractions, like $\\tfrac13$, never end as decimals but repeat.",
    ],
    pitfalls: [
      "0.5 and 0.50 are the same number; 0.5 and 0.05 are not.",
      "Do not say 0.25 is bigger than 0.3 just because 25 is bigger than 3.",
      "Check the number of digits after the point when multiplying.",
    ],
  },
  glossary: [
    { term: "decimal fraction", plain: "A part of a whole written with digits after a point, as tenths, hundredths and so on.", definition: "A fraction whose denominator is a power of ten, written in place-value notation with digits after the decimal point.", etymology: "Latin decimus, 'tenth', from decem, 'ten'; fraction from Latin fractus, 'broken'.", origin: "Early surviving use by al-Uqlidisi, 952-953 CE; popularised in Europe by Stevin, 1585." },
    { term: "tenths place", plain: "The first spot after the point, worth one tenth of a unit.", definition: "The digit position immediately right of the decimal point; a digit d there is worth d/10." },
    { term: "repeating decimal", plain: "A decimal whose digits repeat forever in a pattern, like 0.333...", definition: "A decimal expansion that is eventually periodic; every rational number has one, and only rational numbers do." },
    { term: "De Thiende", plain: "Stevin's 1585 booklet that taught Europe to use decimal fractions.", definition: "Simon Stevin's short Flemish treatise 'The Tenth', explaining decimal fractions and urging their use in money, weights and measures.", etymology: "Flemish thiende, 'tenth'.", origin: "Simon Stevin, Leiden, 1585." },
  ],
});
