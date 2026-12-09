import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "cantor-set-theory",
  title: "Cantor and Infinite Sets",
  strand: "logic",
  era: "rigor",
  year: 1874,
  yearNote: "Cantor, 1874 (uncountability of the reals).",
  origin: "Georg Cantor",
  prerequisites: ["real-numbers-dedekind"],
  difficulty: 4,
  summary: "Some infinities are bigger than others.",
  minutes: 30,
  objectives: [
    "Explain how pairing off items compares the sizes of infinite collections.",
    "Compute a pairing that shows the whole numbers and the even numbers are the same size.",
    "Use the diagonal argument to show that the real numbers cannot be listed.",
  ],
  lesson: md`
> **In simple words.** To compare two collections you do not have to count them. You just try to pair them off one for one. By this test the whole numbers and the even numbers are the same size. In 1874 Cantor showed that the real numbers are a strictly bigger infinity.

## Comparing without counting

A theatre has every seat taken and nobody standing. Then the number of people equals the number of seats. You know this without counting either one, because each person has exactly one seat and each seat has exactly one person.

Cantor used this pairing test for endless collections too. Two collections have the **same size** when you can pair every member of one with exactly one member of the other, with none left over on either side. Such a perfect pairing is called a **bijection**.

For finite collections this agrees with counting. For endless ones it gives surprises.

## Whole numbers and even numbers match

The whole numbers are $1, 2, 3, 4, \dots$ The even numbers are $2, 4, 6, 8, \dots$ It looks like the evens are only half as many. But pair them like this:

$$1 \leftrightarrow 2,\quad 2 \leftrightarrow 4,\quad 3 \leftrightarrow 6,\quad n \leftrightarrow 2n.$$

Every whole number $n$ gets exactly one even number $2n$. Every even number is hit exactly once, by half of itself. Nothing is left over. By Cantor's test, the two collections are the same size.

A collection that can be paired off with $1, 2, 3, \dots$ is called **countable** (meaning its members can be put in a list with a first, second, third, and so on). The integers are countable too. List them as $0, 1, -1, 2, -2, 3, -3, \dots$ In this list the number $-3$ is in seventh place.

## Even the fractions can be listed

The fractions seem far more crowded than the whole numbers. Between any two there are infinitely many more. Yet Cantor showed in the early 1870s that they can be listed.

Make a grid with the fraction $\tfrac pq$ in row $p$ and column $q$. Walk along the diagonals: $\tfrac11$, then $\tfrac12, \tfrac21$, then $\tfrac13, \tfrac22, \tfrac31$, and so on. Skip any fraction that repeats a value already seen. Every positive fraction appears at some finite step. So the positive fractions are countable.

## The real numbers cannot be listed

Now the surprise. Suppose someone claims to list all the real numbers between 0 and 1, written as decimals. Here is how Cantor-style reasoning beats any such list. This is the **diagonal argument**.

Look at a pretend list:

| Place | Number |
|---|---|
| 1 | 0.**1**234... |
| 2 | 0.5**6**78... |
| 3 | 0.90**1**2... |

Build a new number from the diagonal digits (the bold ones: 1, 6, 1). Change each digit with this rule: use 5 in place of any digit that is not 5, and use 4 in place of a 5. The bold digits 1, 6, 1 become 5, 5, 5. The new number begins 0.555...

The new number differs from entry 1 in its first digit, from entry 2 in its second digit, from entry 3 in its third digit, and so on forever. So it matches no entry on the list. Yet it is a real number between 0 and 1. The list was not complete.

Since this works against every list, no list can hold all real numbers. The real numbers are **uncountable**. They form a bigger infinity than the whole numbers.

> **Try it.** Suppose the first four entries of a list have these digits on the diagonal: 2, 5, 9, 5. Use the rule above. The new number starts 0.5454... Check that it differs from each of the four entries.

## Infinities in many sizes

Cantor went further. For any collection $S$, the collection of all its sub-collections is strictly bigger than $S$. If $S$ has 3 members, there are $2^3 = 8$ sub-collections. For an endless $S$ the same idea gives a never-ending staircase of bigger and bigger infinities.

Mathematicians had avoided infinity as a finished thing since the Greeks. Cantor showed that it can be handled carefully, and that it comes in different sizes. This opened the way to modern set theory.

:::detailed
### Precise statements and history

**Cardinality.** Two sets $A$ and $B$ have the same cardinality, written $|A| = |B|$, if there is a bijection $A \to B$. Write $|A| \le |B|$ if there is an injection (a one-to-one map) from $A$ into $B$. The Schröder–Bernstein theorem says $|A| \le |B|$ and $|B| \le |A|$ together give $|A| = |B|$. It was proved by Bernstein and by Schröder in the 1890s, and Dedekind had an earlier proof.

**Countable sets.** $\mathbb N$, $\mathbb Z$ and $\mathbb Q$ all have the same cardinality, called $\aleph_0$ (aleph-null). A countable union of countable sets is countable, which uses a choice of enumerations and, in general, a form of the axiom of countable choice.

**The diagonal argument, exactly.** Suppose $r_1, r_2, r_3, \dots$ lists reals in $(0,1)$ with decimal expansions $r_n = 0.d_{n1}d_{n2}\dots$ not ending in all 9s. Define $x = 0.e_1e_2e_3\dots$ with $e_n = 5$ if $d_{nn} \ne 5$ and $e_n = 4$ if $d_{nn} = 5$. Digits 4 and 5 avoid the case of two expansions of one number, such as $0.4999\dots = 0.5000\dots$ Then $x$ differs from each $r_n$ in the $n$th digit and in value, so $x$ is not on the list.

**What Cantor did in 1874.** His first uncountability proof, published in 1874 in a paper on real algebraic numbers (roots of polynomials with whole-number coefficients), did not use the diagonal argument. It used nested intervals. In the same paper he showed that the algebraic numbers are countable, so since the reals are not, non-algebraic (transcendental) numbers exist. The diagonal argument is from 1891.

**Cantor's theorem.** For any set $S$ there is no surjection (a map hitting everything) from $S$ onto its power set $\mathcal P(S)$. Proof: given $f: S \to \mathcal P(S)$, let $D = \{x \in S : x \notin f(x)\}$. If $D = f(d)$ for some $d$, then $d \in D$ exactly when $d \notin D$, which is a contradiction. So $|S| < |\mathcal P(S)|$, and for a finite set $|\mathcal P(S)| = 2^{|S|}$.

**The continuum.** The set $\mathbb R$ has cardinality $2^{\aleph_0}$, often called $\mathfrak c$. The continuum hypothesis says no cardinality lies strictly between $\aleph_0$ and $\mathfrak c$. Cantor could not prove it. Gödel (1940) showed it cannot be disproved from the standard axioms of set theory (ZFC), and Cohen (1963) showed it cannot be proved from them, assuming ZFC is consistent.

**History caveats.** Cantor's ideas met strong resistance from some contemporaries, notably Kronecker. Accounts of the controversy are sometimes exaggerated, and historians still debate how severe it was.
:::

## Quick check

1. Which whole number does the pairing $n \leftrightarrow 2n$ match with the even number 10? ||| 5, since $2 \cdot 5 = 10$.
2. A set has 4 members. How many sub-collections does it have? ||| $2^4 = 16$, counting the empty collection and the whole set.
3. Why does the diagonal number not appear anywhere on the list? ||| It differs from the $n$th entry in the $n$th digit, so it differs from every entry.
`,
  problems: [
    {
      id: "cantor-set-theory-integer-position",
      kind: "numeric",
      level: 1,
      prompt: md`The integers are listed as $0, 1, -1, 2, -2, 3, -3, \dots$ with 0 in place 1. In which place does $-3$ appear?`,
      answer: 7,
      hints: ["Write out the list and count.", "Positions: 0 is 1st, 1 is 2nd, $-1$ is 3rd, and so on."],
      solution: md`The list is $0\,(1),\ 1\,(2),\ -1\,(3),\ 2\,(4),\ -2\,(5),\ 3\,(6),\ -3\,(7)$. So $-3$ is in place 7.`,
    },
    {
      id: "cantor-set-theory-odd-pairing",
      kind: "symbolic",
      level: 2,
      prompt: md`Pair the whole number $n$ ($n = 1, 2, 3, \dots$) with the $n$th odd number $1, 3, 5, \dots$ Write the odd number matched with $n$, using the letter $n$.`,
      answer: "2n-1",
      variables: ["n"],
      hints: ["For $n = 1$ you want 1, for $n = 2$ you want 3."],
      solution: md`The $n$th odd number is $2n - 1$: it gives $1, 3, 5, \dots$ for $n = 1, 2, 3$. So the odd numbers are the same size as the whole numbers. In the app's syntax this is 2n-1.`,
    },
    {
      id: "cantor-set-theory-power-set",
      kind: "numeric",
      level: 1,
      prompt: md`A set has 5 members. How many sub-collections does it have, counting the empty one and the whole set?`,
      answer: 32,
      hints: ["Each member is either in a sub-collection or not."],
      solution: md`Each of the 5 members is in or out, giving $2^5 = 32$ sub-collections.`,
    },
    {
      id: "cantor-set-theory-diagonal-number",
      kind: "numeric",
      level: 2,
      prompt: md`A list begins $0.\mathbf 1234\ldots$, $0.5\mathbf 678\ldots$, $0.90\mathbf 12\ldots$. Build a number from the diagonal digits 1, 6, 1: use 5 in place of any digit that is not 5, and 4 in place of a 5. Enter the first three decimal digits as the decimal number $0.d_1d_2d_3$.`,
      answer: 0.555,
      tolerance: 0.0001,
      hints: ["None of the diagonal digits is 5."],
      solution: md`Digits 1, 6, 1 are all different from 5, so each becomes 5. The new number starts 0.555.`,
    },
    {
      id: "cantor-set-theory-which-countable",
      kind: "choice",
      level: 2,
      prompt: md`Which collection is NOT countable?`,
      options: [
        "The whole numbers",
        "The fractions",
        "The even numbers",
        "The real numbers between 0 and 1",
      ],
      correct: 3,
      hints: ["Recall which collection the diagonal argument defeats."],
      solution: md`The whole numbers, the even numbers and the fractions can all be listed. The real numbers between 0 and 1 cannot, by the diagonal argument.`,
    },
    {
      id: "cantor-set-theory-evens-misconception",
      kind: "choice",
      level: 1,
      prompt: md`The pairing $n \leftrightarrow 2n$ shows that the whole numbers and even numbers are the same size. What is the best reading of this?`,
      options: [
        "The even numbers are half as many as the whole numbers.",
        "For endless collections, a part can be the same size as the whole.",
        "The even numbers are not really infinite.",
        "The pairing leaves out the odd numbers by mistake.",
      ],
      correct: 1,
      hints: ["Is any whole number or even number left without a partner?"],
      solution: md`Every whole number and every even number gets exactly one partner, so they are the same size. The odd numbers are not a mistake; they are simply not needed. This is a feature of infinite collections that finite ones do not have.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Even-number pairing", tex: "n\\leftrightarrow 2n" },
      { name: "Number of sub-collections of a finite set", tex: "|\\mathcal P(S)|=2^{|S|}" },
      { name: "Cantor's theorem", tex: "|S|<|\\mathcal P(S)|" },
      { name: "Size of the countable infinity", tex: "|\\mathbb N|=\\aleph_0" },
    ],
    keyIdeas: [
      "Two collections have the same size when their members can be paired off exactly.",
      "The whole numbers, integers, even numbers and fractions are all countable.",
      "The real numbers are uncountable, shown by the diagonal argument.",
      "Every set is strictly smaller than the collection of its sub-collections.",
    ],
    pitfalls: [
      "Infinity is not one size: the reals are a strictly larger infinity than the whole numbers.",
      "For endless collections a part can be the same size as the whole; that is not a contradiction.",
      "In the diagonal argument, avoid digits 0 and 9 in the new number, since 0.4999... equals 0.5.",
    ],
  },
  glossary: [
    { term: "Bijection (one-to-one correspondence)", plain: "A perfect pairing in which each member of one collection gets exactly one partner in the other.", definition: "A function that is both injective and surjective.", origin: "The word bijection is a 20th-century term (often credited to the Bourbaki group); Cantor spoke of one-to-one correspondence." },
    { term: "Countable set", plain: "A collection whose members can be put in an endless list with a first, second and third member.", definition: "A set that is finite or in bijection with the natural numbers.", etymology: "From English count, from Latin computare." },
    { term: "Uncountable set", plain: "An infinite collection too big to be put in any list.", definition: "An infinite set with no bijection to the natural numbers; the real numbers are the standard example.", origin: "Shown for the real numbers by Cantor in 1874." },
    { term: "Diagonal argument", plain: "A way to build a number that differs from the first entry in digit one, the second in digit two, and so on.", definition: "Cantor's 1891 construction showing no list of real numbers is complete.", origin: "Cantor, 1891; his earlier 1874 proof used nested intervals instead." },
    { term: "Aleph-null", plain: "The size of the whole numbers, the smallest infinity.", definition: "The cardinality of the natural numbers, written $\\aleph_0$.", etymology: "Aleph is the first letter of the Hebrew alphabet.", origin: "Cantor used the aleph notation from the 1890s." },
  ],
});
