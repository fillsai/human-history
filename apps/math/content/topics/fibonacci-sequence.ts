import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fibonacci-sequence",
  title: "Fibonacci Numbers",
  strand: "discrete",
  era: "renaissance",
  year: 1202,
  yearNote: "The sequence appears in Indian prosody (Virahanka, c. 700 CE; Hemachandra, c. 1150) before Fibonacci (1202).",
  origin: "Leonardo of Pisa; earlier Indian prosody",
  prerequisites: ["fibonacci-liber-abaci"],
  difficulty: 2,
  summary: "The rabbit sequence, recurrence and the golden ratio.",
  minutes: 25,
  objectives: [
    "Explain how each Fibonacci number is built from the two before it.",
    "Compute Fibonacci numbers, partial sums and ratios of neighbours.",
    "Use the rule to count rhythm patterns and to see why the ratios approach the golden ratio.",
  ],
  lesson: md`
> **In simple words.** Start with 1 and 1. Each next number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13 and on. Leonardo of Pisa met it in a rabbit puzzle. Indian poets had counted the same numbers earlier. Divide a number by the one before it, and the answer settles near 1.618, called the golden ratio.

## The rabbit puzzle

In *Liber Abaci* Leonardo asks how many pairs of rabbits there will be after a year. The rules are simple and made up for the puzzle.

- You start with one newborn pair.
- A pair needs one month to grow up.
- From then on, every month a grown pair produces one new pair.
- No rabbit ever dies.

Count the pairs month by month with these rules.

| Month | Newborn pairs | Grown pairs | Total |
|---|---|---|---|
| 0 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 |
| 2 | 1 | 1 | 2 |
| 3 | 1 | 2 | 3 |
| 4 | 2 | 3 | 5 |
| 5 | 3 | 5 | 8 |

Notice that the new total always equals the last total plus the one before it. Why? Every pair that was there last month is still there. On top of that, each pair that was already grown two months ago has produced a newborn pair.

## The rule

Write $F_n$ for the $n$-th Fibonacci number, with $F_1 = 1$ and $F_2 = 1$. Then

$$F_{n+2} = F_{n+1} + F_n.$$

A rule that builds each term from earlier terms is called a **recurrence**. The list begins

$$1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ 55,\ 89,\ 144,\ \ldots$$

So the pairs after month $n$ in our table number $F_{n+1}$. The exact count Leonardo gives for a year depends on how the first month is counted, so we do not rely on it here.

> **Try it.** Continue 1, 1, 2, 3, 5, 8, 13. What comes next? Then check: $8 + 13 = 21$.

## Poets got there first

The same numbers appear in Sanskrit poetry, centuries before Leonardo. Poets studied the rhythm of verse, a subject called **prosody**. A short syllable lasts 1 beat and a long one lasts 2 beats. How many ways can you fill $n$ beats?

Take $n = 4$. The patterns, with S for short and L for long, are SSSS, LSS, SLS, SSL and LL. That is 5 patterns, which is $F_5$.

The reason is the same recurrence. A pattern for $n$ beats ends either with a short syllable (leaving $n-1$ beats) or a long one (leaving $n-2$ beats). So the count for $n$ is the count for $n-1$ plus the count for $n-2$. Virahanka (around 700 CE) and Hemachandra (around 1150) wrote about this counting. The details of what each of them stated are worth checking in a good history source.

## Ratios and the golden ratio

Divide each number by the one before it.

| Pair | Ratio |
|---|---|
| $2/1$ | 2 |
| $3/2$ | 1.5 |
| $5/3$ | 1.667 |
| $8/5$ | 1.6 |
| $13/8$ | 1.625 |
| $21/13$ | 1.615 |
| $34/21$ | 1.619 |
| $55/34$ | 1.618 |

The ratios bounce above and below a value close to 1.618. That value is called the **golden ratio** and is written $\varphi$. Its exact value is

$$\varphi = \frac{1 + \sqrt5}{2} \approx 1.6180339887.$$

Here is why. Suppose the ratios settle at some number $r$. Since $F_{n+2}/F_{n+1} = 1 + F_n/F_{n+1}$, in the long run $r = 1 + \tfrac1r$. Multiply by $r$ to get $r^2 = r + 1$. The positive solution of this equation is $\varphi$.

## Don't over-believe the hype

The numbers do appear in nature. For example, the spirals of seeds in some sunflowers often count as neighbouring Fibonacci numbers. But many claims, such as "every shell or face follows the golden ratio", are exaggerated or false. Be careful with claims that lack careful measurement.

:::detailed
### More precise facts

**Indexing.** Some authors start with $F_0 = 0$ and $F_1 = 1$. The numbers after that are the same, so $F_n$ for $n \ge 1$ is unchanged. We use $F_1 = F_2 = 1$.

**Two useful identities.** Both can be proved by induction (a proof method that works step by step from a base case).

- Sum: $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$. For example, $1+1+2+3+5 = 12 = F_7 - 1 = 13 - 1$.
- Cassini's identity: $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$. For $n = 5$ this is $8 \cdot 3 - 5^2 = -1$. Giovanni Domenico Cassini noted it in 1680.

**Closed form.** The golden ratio and its partner $\psi = \tfrac{1-\sqrt5}{2}$ are the two roots of $x^2 = x + 1$. Then

$$F_n = \frac{\varphi^n - \psi^n}{\sqrt5}.$$

This is called Binet's formula after Jacques Binet (1843), though Euler and de Moivre knew it earlier. Since $|\psi| < 1$, the term $\psi^n$ shrinks fast, so $F_n$ is the whole number nearest to $\varphi^n/\sqrt5$.

**Why the ratios converge.** The ratio $F_{n+1}/F_n = \dfrac{\varphi^{n+1} - \psi^{n+1}}{\varphi^n - \psi^n}$ tends to $\varphi$, because $(\psi/\varphi)^n \to 0$. The informal argument above assumed the limit exists. Binet's formula proves that it does.

**The name.** Leonardo was not called Fibonacci in his lifetime. The name became common in the nineteenth century. The sequence was apparently first called the Fibonacci sequence by Édouard Lucas, although the earlier history of the name is not fully settled.

**History.** The Indian prosody tradition (Pingala, Virahanka, Gopala, Hemachandra) studied these counts. Historians differ on which of these authors first stated the rule clearly. Leonardo's rabbit problem is a separate and independent appearance of the numbers in Europe.
:::

## Quick check

1. What is the next number after 21, 34, 55? ||| $34 + 55 = 89$.
2. How many ways are there to fill 3 beats with short (1 beat) and long (2 beat) syllables? ||| 3 ways: SSS, LS, SL. This is $F_4 = 3$.
3. What equation does the golden ratio satisfy? ||| $x^2 = x + 1$. Its positive solution is $\tfrac{1+\sqrt5}{2}$.
`,
  problems: [
    {
      id: "fibonacci-sequence-tenth",
      kind: "numeric",
      level: 1,
      prompt: md`With $F_1 = F_2 = 1$ and $F_{n+2} = F_{n+1} + F_n$, find $F_{10}$.`,
      answer: 55,
      hints: ["List the numbers: 1, 1, 2, 3, 5, ...", "$F_8 = 21$ and $F_9 = 34$."],
      solution: md`The list is $1, 1, 2, 3, 5, 8, 13, 21, 34, 55$. So $F_{10} = 34 + 21 = 55$.`,
    },
    {
      id: "fibonacci-sequence-rhythm",
      kind: "choice",
      level: 2,
      prompt: md`In how many ways can you fill $5$ beats using short syllables (1 beat) and long syllables (2 beats), where order matters?`,
      options: ["5", "6", "8", "10"],
      correct: 2,
      hints: ["Use the rule: count for $n$ equals count for $n-1$ plus count for $n-2$.", "Counts for 1, 2, 3, 4 beats are 1, 2, 3, 5."],
      solution: md`The counts are $1, 2, 3, 5$ for $1$ to $4$ beats. For $5$ beats, add the last two: $5 + 3 = 8$. This is $F_6 = 8$.`,
    },
    {
      id: "fibonacci-sequence-ratio",
      kind: "numeric",
      level: 2,
      prompt: md`Find $F_{12}/F_{11}$ and round to 2 decimals. (Use $F_{11} = 89$.)`,
      answer: 1.62,
      tolerance: 0.01,
      hints: ["Find $F_{12} = F_{11} + F_{10}$.", "$F_{10} = 55$."],
      solution: md`$F_{12} = 89 + 55 = 144$. Then $144/89 \approx 1.6180$, which rounds to $1.62$. It is very close to $\varphi \approx 1.618$.`,
    },
    {
      id: "fibonacci-sequence-sum",
      kind: "numeric",
      level: 2,
      prompt: md`Find $F_1 + F_2 + \cdots + F_8$.`,
      answer: 54,
      hints: ["Add 1, 1, 2, 3, 5, 8, 13, 21.", "Or use the identity: the sum equals $F_{10} - 1$."],
      solution: md`$1+1+2+3+5+8+13+21 = 54$. This matches $F_{10} - 1 = 55 - 1 = 54$.`,
    },
    {
      id: "fibonacci-sequence-rule",
      kind: "symbolic",
      level: 1,
      prompt: md`Let $a = F_n$ and $b = F_{n+1}$. Write $F_{n+2}$ in terms of $a$ and $b$.`,
      answer: "a+b",
      variables: ["a", "b"],
      hints: ["Use the recurrence."],
      solution: md`The rule says each term is the sum of the two before it, so $F_{n+2} = F_{n+1} + F_n = b + a$.`,
    },
    {
      id: "fibonacci-sequence-claim",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about Fibonacci numbers is correct?`,
      options: [
        "Leonardo of Pisa was the first person ever to write down the sequence",
        "Every spiral shell in nature follows the golden ratio exactly",
        "Ratios of neighbouring terms get closer and closer to $\\tfrac{1+\\sqrt5}{2}$",
        "The sequence grows by adding the same amount each month",
      ],
      correct: 2,
      hints: ["Recall the Indian prosody history.", "Check the actual growth: does the amount added stay constant?"],
      solution: md`Indian poets counted these numbers earlier, many natural claims are exaggerated, and the sequence grows by a rising amount (about a factor of $1.618$ per step). Only the statement about ratios is correct.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Recurrence", tex: "F_{n+2} = F_{n+1} + F_n,\\quad F_1 = F_2 = 1" },
      { name: "Golden ratio", tex: "\\varphi = \\frac{1+\\sqrt5}{2},\\quad \\varphi^2 = \\varphi + 1" },
      { name: "Sum of the first n", tex: "F_1 + \\cdots + F_n = F_{n+2} - 1" },
      { name: "Binet's formula", tex: "F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt5},\\quad \\psi = \\frac{1-\\sqrt5}{2}" },
    ],
    keyIdeas: [
      "Each Fibonacci number is the sum of the two before it.",
      "The same numbers count rhythm patterns of short and long syllables, a fact known in India before 1202.",
      "Ratios of neighbours approach the golden ratio, about 1.618.",
    ],
    pitfalls: [
      "Check your indexing: some books start at F_0 = 0.",
      "Many claims that the golden ratio appears everywhere in art and nature are exaggerated.",
    ],
  },
  glossary: [
    { term: "recurrence", plain: "A rule that builds each number in a list from the ones before it.", definition: "A formula giving a term of a sequence in terms of earlier terms, together with starting values.", etymology: "From Latin recurrere, 'to run back'." },
    { term: "prosody", plain: "The study of the rhythm and sound patterns in verse.", definition: "The part of poetry study that deals with metre, such as long and short syllables.", etymology: "From Greek prosoidia, a 'song sung to music' or 'accent'." },
    { term: "golden ratio", plain: "The number about 1.618 that the ratios of neighbouring Fibonacci numbers approach.", definition: "The positive solution of $x^2 = x + 1$, equal to $(1+\\sqrt5)/2$.", origin: "Euclid studied the same proportion as 'extreme and mean ratio'. The name 'golden ratio' became popular much later, in the nineteenth century." },
    { term: "Cassini's identity", plain: "A neat rule linking three neighbouring Fibonacci numbers.", definition: "$F_{n+1}F_{n-1} - F_n^2 = (-1)^n$.", origin: "Noted by Giovanni Domenico Cassini in 1680." },
  ],
});
