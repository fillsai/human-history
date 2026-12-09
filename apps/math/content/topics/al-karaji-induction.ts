import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "al-karaji-induction",
  title: "Al-Karaji and Early Induction",
  strand: "discrete",
  era: "transmission",
  year: 1000,
  yearNote: "Al-Karaji, c. 1000 CE; the argument is an early form of induction, not a modern formulation.",
  origin: "Al-Karaji",
  prerequisites: ["al-khwarizmi-algebra"],
  difficulty: 3,
  summary: "Algebra of polynomials, binomial coefficients and an early inductive argument.",
  minutes: 28,
  objectives: [
    "Explain why a pattern seen in a few cases is not yet a proof, and how a chain of steps fixes this.",
    "Compute rows of the triangle of binomial coefficients and use them to expand $(a+b)^n$.",
    "Use a step-by-step (inductive) argument to prove that the sum of the first $n$ odd numbers is $n^2$.",
  ],
  lesson: md`
> **In simple words.** Al-Karaji worked with expressions built from powers of an unknown, and he found patterns in the numbers inside them. To show a pattern goes on forever, he used an early form of induction (proving a rule for every step by showing it passes to the next). It was not yet the modern version.

## Patterns are not proofs

Add the first few odd numbers:

$$1 = 1, \quad 1+3 = 4, \quad 1+3+5 = 9, \quad 1+3+5+7 = 16.$$

The totals are $1, 4, 9, 16$, which are the squares $1^2, 2^2, 3^2, 4^2$. It looks as if the first $n$ odd numbers always add to $n^2$.

But looking at four cases does not prove it for all numbers. Some patterns hold for a long time and then break. We need an argument that covers every case without checking each one.

## The domino idea

Think of a long line of dominoes. Two facts make every one fall:

1. The first domino falls.
2. Whenever one domino falls, it knocks over the next.

We do not need to watch each one. Facts 1 and 2 are enough. This is called **induction**, and it is the key tool for proving that something is true for every counting number.

## Worked proof: odd numbers add to squares

**Claim.** $1 + 3 + 5 + \cdots + (2n-1) = n^2$.

**First domino.** For $n = 1$ the sum is just 1, and $1^2 = 1$. ✓.

**Each knocks the next.** Suppose the claim is true for some $n$. So the first $n$ odd numbers add to $n^2$. The next odd number is $2n + 1$. Add it:

$$n^2 + (2n+1) = n^2 + 2n + 1 = (n+1)^2.$$

That is exactly the claim for $n + 1$. So if it holds at one step, it holds at the next. Together with the first domino, it holds for every $n$: $1$, then $2$, then $3$, and so on without end.

> **Try it.** Use the claim to add the first 10 odd numbers without adding them one by one. The answer is $10^2 = 100$.

## Al-Karaji's algebra

Al-Karaji (died about 1029) lived and worked in Baghdad. His main algebra books were *al-Fakhri* and *al-Badi'*. He built on al-Khwarizmi, but went further. He treated expressions with higher powers of the unknown as objects that can be added, subtracted and multiplied, much like numbers. This is the start of the algebra of **polynomials** (sums of multiples of powers of an unknown). He allowed powers well beyond the cube and described how to multiply them.

His writings on the triangle of binomial coefficients are lost. We know of them through later authors, mainly al-Samaw'al (twelfth century), who quotes him. Historians therefore speak with care about exactly what he did.

## The triangle of binomial numbers

When you expand $(a+b)^n$, the numbers in front of each term follow a pattern. Look at the first few powers:

$$(a+b)^2 = a^2 + 2ab + b^2$$
$$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$$
$$(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$

The numbers in front are $1,2,1$ then $1,3,3,1$ then $1,4,6,4,1$. Each row is built from the one above: every number is the sum of the two numbers above it, and each row begins and ends with 1.

The next row is $1,5,10,10,5,1$. So $(a+b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$. The same rule holds forever, and that fact can be shown by induction.

The triangle is named after Pascal in the West, but it was known in India, China and the Islamic world much earlier.

:::detailed
### What the rule says exactly

Write $\binom{n}{k}$ for the coefficient of $a^{n-k}b^k$ in $(a+b)^n$. The pattern is Pascal's rule:

$$\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k}, \qquad \binom n0 = \binom nn = 1.$$

The proof is a one-step induction. Multiply $(a+b)^n$ by $(a+b)$. Each term $\binom nk a^{n-k}b^k$ contributes once to $a^{n+1-k}b^k$ (times $a$) and once to $a^{n-k}b^{k+1}$ (times $b$). The new coefficient of $a^{n+1-k}b^k$ is therefore $\binom{n}{k} + \binom{n}{k-1}$. So the rule for row $n$ passes to row $n+1$.

### Sum of cubes

A related fact is $1^3 + 2^3 + \cdots + n^3 = \left(\tfrac{n(n+1)}{2}\right)^2$. For $n = 4$: $1 + 8 + 27 + 64 = 100 = 10^2$. The induction step uses $\left(\tfrac{n(n+1)}{2}\right)^2 + (n+1)^3 = \left(\tfrac{(n+1)(n+2)}{2}\right)^2$.

### What was and was not induction

The modern principle (Peano, Dedekind, 1880s) says: if a statement holds for 1, and holding for $n$ implies holding for $n+1$, then it holds for all $n$. Al-Karaji's argument, as reported by al-Samaw'al, shows a statement for $n = 1$ and shows how to get from one case to the next, but it does not state a general principle. Roshdi Rashed calls it an early induction; other historians are more cautious. Writers such as Maurolico (1575) and Pascal (1654) later stated the method more clearly.
:::

## Quick check

1. In the domino picture, what are the two facts needed? ||| The first domino falls, and each falling domino knocks over the next.
2. What is $1 + 3 + 5 + 7 + 9 + 11$? ||| Six odd numbers, so $6^2 = 36$.
3. What is the row of the triangle after $1,4,6,4,1$? ||| Add neighbours: $1,5,10,10,5,1$.
`,
  problems: [
    {
      id: "al-karaji-induction-odd-sum",
      kind: "numeric",
      level: 1,
      prompt: md`Use the pattern for odd numbers to find $1 + 3 + 5 + \cdots + 39$ (the first 20 odd numbers).`,
      answer: 400,
      hints: ["How many odd numbers are there from 1 to 39?", "The sum of the first $n$ odd numbers is $n^2$."],
      solution: md`The odd numbers $1, 3, \ldots, 39$ are $2n - 1$ for $n = 1, \ldots, 20$. So there are 20 of them, and the sum is $20^2 = 400$.`,
    },
    {
      id: "al-karaji-induction-coefficient",
      kind: "numeric",
      level: 2,
      prompt: md`What is the coefficient of $a^2 b^3$ in the expansion of $(a+b)^5$?`,
      answer: 10,
      hints: ["The row for the fifth power is built from $1,4,6,4,1$ by adding neighbours."],
      solution: md`The row is $1, 5, 10, 10, 5, 1$. The term $a^2b^3$ is the fourth entry (powers of $b$ go $0,1,2,3$), which is 10.`,
    },
    {
      id: "al-karaji-induction-row-sum",
      kind: "numeric",
      level: 3,
      prompt: md`Add all the numbers in the row $1,6,15,20,15,6,1$ of the triangle.`,
      answer: 64,
      hints: ["Put $a = b = 1$ in $(a+b)^6$."],
      solution: md`Taking $a = b = 1$ in $(a+b)^6$ gives $2^6 = 64$. Check: $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64$.`,
    },
    {
      id: "al-karaji-induction-cubes",
      kind: "numeric",
      level: 3,
      prompt: md`Compute $1^3 + 2^3 + 3^3 + 4^3 + 5^3$.`,
      answer: 225,
      hints: ["Add cubes directly: 1, 8, 27, 64, 125.", "Or compare with $(1+2+3+4+5)^2$."],
      solution: md`$1 + 8 + 27 + 64 + 125 = 225 = 15^2$, and $15 = 1+2+3+4+5$.`,
    },
    {
      id: "al-karaji-induction-sum-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Give a formula in $n$ for $1 + 2 + 3 + \cdots + n$.`,
      answer: "n*(n+1)/2",
      variables: ["n"],
      hints: ["Pair the first and last terms: $1 + n$, $2 + (n-1)$, and so on."],
      solution: md`There are $n$ terms, and pairing first with last gives $\tfrac n2$ pairs each worth $n+1$. So the sum is $\tfrac{n(n+1)}{2}$. Check: $n = 4$ gives $10$.`,
    },
    {
      id: "al-karaji-induction-step",
      kind: "symbolic",
      level: 2,
      prompt: md`In the induction proof that the first $n$ odd numbers add to $n^2$, the step adds the next odd number $2n+1$ to $n^2$. Write the result as a single square in $n$.`,
      answer: "(n+1)^2",
      variables: ["n"],
      hints: ["Expand $n^2 + 2n + 1$ and recognise the pattern."],
      solution: md`$n^2 + (2n+1) = n^2 + 2n + 1 = (n+1)^2$, which is the claim for $n+1$.`,
    },
    {
      id: "al-karaji-induction-concept",
      kind: "choice",
      level: 2,
      prompt: md`Why is checking $n = 1, 2, 3, 4, 5$ not a proof that a rule holds for all $n$?`,
      options: [
        "Checking a few cases can never show a rule is true for the cases not checked.",
        "Small numbers do not count as examples.",
        "Induction only works for even numbers.",
        "A rule can only be proved by a computer.",
      ],
      correct: 0,
      hints: ["A rule might hold for many cases and then fail."],
      solution: md`A finite list of checks leaves infinitely many cases untested. Induction fills the gap by proving the first case and also proving that each case passes to the next.`,
    },
    {
      id: "al-karaji-induction-missing",
      kind: "choice",
      level: 1,
      prompt: md`An induction proof shows the rule for $n = 1$ but never shows that "true for $n$" gives "true for $n+1$". What is missing?`,
      options: [
        "The first domino.",
        "The step that each falling domino knocks over the next.",
        "A computer check.",
        "The value of $n$.",
      ],
      correct: 1,
      hints: ["Think of the two facts about dominoes."],
      solution: md`The first domino falls, but nothing links one case to the next. Without the linking step, the proof only covers $n = 1$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Sum of first n odd numbers", tex: "1 + 3 + 5 + \\cdots + (2n-1) = n^2" },
      { name: "Pascal's rule", tex: "\\binom{n+1}{k} = \\binom{n}{k-1} + \\binom{n}{k}" },
      { name: "Binomial expansion", tex: "(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k" },
      { name: "Sum of cubes", tex: "1^3 + 2^3 + \\cdots + n^3 = \\left(\\tfrac{n(n+1)}{2}\\right)^2" },
    ],
    keyIdeas: [
      "A pattern in a few cases is not a proof.",
      "Induction needs a first case and a step from $n$ to $n+1$.",
      "Each entry of the binomial triangle is the sum of the two above it.",
      "Al-Karaji's argument is an early form of induction, known through al-Samaw'al; it is not the modern statement.",
    ],
    pitfalls: [
      "Proving the first case alone, or the step alone, is not enough.",
      "In the step, assume the rule for $n$ only; do not assume it for $n+1$.",
      "Do not say al-Karaji stated the modern principle; historians disagree on how close he came.",
    ],
  },
  glossary: [
    { term: "mathematical induction", plain: "A way to prove a rule for every counting number by proving a first case and a step from each case to the next.", definition: "A proof method: show the statement for the base case, and show that its truth for n implies its truth for n+1; then it holds for all n from the base onward.", etymology: "Latin inducere, 'to lead in'.", origin: "Early forms in al-Karaji (c. 1000 CE, via al-Samaw'al); clearer statements by Maurolico (1575) and Pascal (1654); modern axioms by Dedekind and Peano (1880s)." },
    { term: "base case", plain: "The first domino: the starting case you check in an induction proof.", definition: "The initial statement (often n = 1) verified directly in an inductive proof." },
    { term: "inductive step", plain: "The proof that if the rule holds for one number, it must also hold for the next number.", definition: "In an inductive proof, the implication from the statement for n to the statement for n + 1.", origin: "Al-Karaji's school used chains of such steps for particular cases; the general principle was stated clearly much later." },
  ],
});
