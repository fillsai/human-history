import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "forcing-continuum",
  title: "Forcing and the Continuum Hypothesis",
  strand: "logic",
  era: "modern",
  year: 1963,
  yearNote: "Cohen, 1963.",
  origin: "Paul Cohen",
  prerequisites: ["zfc-set-theory", "goedel-incompleteness"],
  difficulty: 5,
  summary: "Independence from ZFC.",
  minutes: 35,
  objectives: [
    "Explain the continuum hypothesis and what it means for it to be independent of ZFC.",
    "Compute with finite conditions in the simplest picture of forcing.",
    "Use the results of Godel (1940) and Cohen (1963) without overstating them.",
  ],
  lesson: md`
> **In simple words.** The continuum hypothesis asks whether any size of infinity lies between the whole numbers and the points on a line. Kurt Godel showed in 1940 that the usual rules of set theory cannot disprove it. In 1963 Paul Cohen invented forcing and showed they cannot prove it either, so those rules do not settle it.

## Sizes of infinity

Two collections have the same size when you can pair their members one to one with nothing left over. The whole numbers $0, 1, 2, 3, \dots$ and the even numbers $0, 2, 4, 6, \dots$ have the same size: pair $n$ with $2n$.

Georg Cantor proved in the 1870s and 1890s that the points on a line are a strictly bigger infinity. No pairing of the whole numbers with the points of a line can use up every point. Cantor wrote $\aleph_0$ ("aleph-null") for the size of the whole numbers. The size of the line is called the **continuum**, and it equals $2^{\aleph_0}$, which is the number of ways to pick any collection of whole numbers.

A small case shows the pattern. A set with $n$ members has $2^n$ subsets. With 3 members there are $2^3 = 8$ subsets. For the whole numbers, the same idea gives $2^{\aleph_0}$ subsets.

## The question

The next bigger size after $\aleph_0$ is written $\aleph_1$. The question Cantor asked in 1878 is whether the continuum is exactly this next size:

$$2^{\aleph_0} = \aleph_1 ?$$

This is the **continuum hypothesis**, or CH. In words: is there any size of infinity strictly between the whole numbers and the line? David Hilbert put it first on his famous list of problems in 1900.

## The rules of the game

Mathematicians usually work inside ZFC, a standard list of rules, called axioms (statements accepted without proof), for sets. Almost all ordinary mathematics can be done in it.

Two results settled how CH relates to those rules. They assume ZFC itself is consistent (it never proves a contradiction). That cannot be proved from inside ZFC, thanks to Godel's second incompleteness theorem (a result saying a strong enough system cannot prove its own consistency).

- **Godel, 1938 to 1940.** He built a thin, tidy universe of sets in which ZFC holds and CH is true. So ZFC cannot disprove CH.
- **Cohen, 1963.** He built a universe in which ZFC holds and CH is false. So ZFC cannot prove CH.

Together: CH is **independent** of ZFC. This is like the parallel rule in geometry. You can keep it or drop it, and both ways give a good geometry.

## How forcing works, in a tiny picture

To get a new universe, Cohen started with a universe of sets and added one new object, then closed it up under the rules. The trick is to describe the new object by approximations, and to study what the approximations "force" to be true.

Here is the smallest version. Let the new object be an endless list of 0s and 1s, like a coin-flip record. A **condition** is a finite piece of information about it, such as "position 0 is 1, position 1 is 0, position 2 is 1". Conditions with the first $n$ positions filled in number $2^n$. For $n = 3$ that is 8 conditions.

One condition can be extended by another that says more. The new list is built by taking a chain of ever longer conditions whose union decides every position. Such a list is called **generic** when it is chosen to avoid any special pattern that could be spotted in the old universe.

Why is the generic list new? Take any list $r$ already in the old universe. Whatever finite condition we have, we can extend it so that it differs from $r$ at the next free position. So the generic list differs from every old list. It is a brand new real number.

Cohen did this not once but many times. He added more than $\aleph_1$ separate new lists at once, each different from all the others. The line now has at least $\aleph_2$ points, so CH fails in the new universe.

:::detailed
### Precise statements

**CH.** $2^{\aleph_0} = \aleph_1$. The generalised form (GCH) says $2^{\aleph_\alpha} = \aleph_{\alpha+1}$ for every ordinal $\alpha$.

**Godel (announced 1938, monograph 1940).** If ZF is consistent, so is ZFC + GCH. The model is the constructible universe $L$, built in stages where each set is definable from earlier ones.

**Cohen (1963).** If ZF is consistent, so is ZFC + $\neg$CH. He also showed that the axiom of choice is independent of ZF. Cohen received the Fields Medal in 1966 for this work.

**Reading these correctly.** The proofs are relative consistency proofs: they transform a model of ZFC into a model of ZFC + CH, or of ZFC + $\neg$CH. They do not show ZFC is consistent. If ZFC were inconsistent, everything would be provable and CH would be provable too.

### The forcing construction, sketched

Start with a countable transitive model $M$ of ZFC (a convenient technical device; the argument can be recast without one). A forcing poset is a partially ordered set $\mathbb P \in M$ of conditions. Cohen's example uses finite partial functions $p$ from $\omega_2 \times \omega$ to $\{0,1\}$, ordered by extension.

A set $D$ of conditions is dense if every condition has an extension in $D$. A filter $G$ is $M$-generic if it meets every dense set that lies in $M$. Such a $G$ exists since $M$ is countable. The extension $M[G]$ is the smallest model of ZFC containing $M$ and $G$.

The forcing theorem has two parts. Truth in $M[G]$ is decided by $G$: a statement holds in $M[G]$ exactly when some condition in $G$ forces it. And the forcing relation itself can be defined inside $M$. This is what lets us verify ZFC and $\neg$CH in $M[G]$ using only what we know in $M$.

For each $\alpha < \omega_2$, the generic $G$ gives a real number $c_\alpha$ (the $\alpha$-th row of the union). Density arguments show $c_\alpha \neq c_\beta$ when $\alpha \neq \beta$. The poset has the countable chain condition, which means no uncountable family of pairwise incompatible conditions exists. This ensures cardinals of $M$ are preserved, so $\omega_2^M$ is still $\aleph_2$ in $M[G]$, and $2^{\aleph_0} \ge \aleph_2$ there. If $M$ satisfies GCH, it equals $\aleph_2$.

### Beyond CH

Easton showed in 1970 that, for regular cardinals, the value of $2^\kappa$ can be almost anything consistent with a few basic constraints. One constraint is Konig's theorem, which forbids $2^{\aleph_0}$ from being $\aleph_\omega$.

### Where the debate stands

Independence does not make CH meaningless. Some set theorists (including Godel, who believed CH is false) argue that CH has a definite truth value and that new axioms may settle it. Others hold that CH has no single answer, much like the parallel postulate. No consensus exists.
:::

## Quick check

1. If a set has 5 members, how many subsets does it have? ||| $2^5 = 32$.
2. In the tiny forcing picture, how many conditions fix the first 4 positions? ||| Each position can be 0 or 1, so there are $2^4 = 16$ conditions.
3. Does the independence of CH mean that CH has no answer or that mathematics is broken? ||| No. It means ZFC alone does not decide it, assuming ZFC is consistent. People still debate whether new axioms should.
`,
  problems: [
    {
      id: "forcing-continuum-subsets",
      kind: "symbolic",
      level: 1,
      prompt: md`A set has $n$ members. Write the number of its subsets (collections of its members, including the empty one and the whole set) in terms of $n$.`,
      answer: "2^n",
      variables: ["n"],
      hints: ["Each member is either in a subset or out of it.", "Those choices are independent."],
      solution: md`Each of the $n$ members is in or out, giving $2\cdot 2\cdots 2 = 2^n$ subsets. This is the finite version of $2^{\aleph_0}$.`,
    },
    {
      id: "forcing-continuum-conditions",
      kind: "numeric",
      level: 1,
      prompt: md`In the tiny forcing picture, a condition fixes each of positions $0,1,2,3$ to 0 or 1. How many such conditions are there?`,
      answer: 16,
      hints: ["Each position has 2 choices."],
      solution: md`$2 \cdot 2 \cdot 2 \cdot 2 = 2^4 = 16$.`,
    },
    {
      id: "forcing-continuum-what-ch-says",
      kind: "choice",
      level: 1,
      prompt: md`What does the continuum hypothesis say?`,
      options: [
        "There is no infinity smaller than the whole numbers.",
        "The line has the same size as the whole numbers.",
        "No size of infinity lies strictly between the whole numbers and the line.",
        "ZFC is consistent.",
      ],
      correct: 2,
      hints: ["Cantor showed the line is strictly bigger than the whole numbers. What did he ask about the next size?"],
      solution: md`CH says $2^{\aleph_0} = \aleph_1$: nothing lies between the size of the whole numbers and the size of the line. The line is strictly larger than the whole numbers (Cantor), so option 2 is false. The consistency of ZFC is a separate matter.`,
    },
    {
      id: "forcing-continuum-who-showed-what",
      kind: "choice",
      level: 2,
      prompt: md`Assuming ZFC is consistent, which pair of facts is correct?`,
      options: [
        "Godel showed ZFC cannot prove CH; Cohen showed ZFC cannot disprove CH.",
        "Godel showed ZFC cannot disprove CH; Cohen showed ZFC cannot prove CH.",
        "Both showed ZFC proves CH.",
        "Both showed ZFC disproves CH.",
      ],
      correct: 1,
      hints: ["Godel's universe is one where CH is true.", "Cohen's universe is one where CH is false."],
      solution: md`In Godel's universe ZFC holds and CH is true, so ZFC cannot disprove CH. In Cohen's universe ZFC holds and CH is false, so ZFC cannot prove it. Together: CH is independent of ZFC.`,
    },
    {
      id: "forcing-continuum-years-gap",
      kind: "numeric",
      level: 2,
      prompt: md`Hilbert listed CH as his first problem in 1900. Cohen's independence result came in 1963. How many years passed between them?`,
      answer: 63,
      unit: "years",
      hints: ["Subtract 1900 from 1963."],
      solution: md`$1963 - 1900 = 63$ years.`,
    },
    {
      id: "forcing-continuum-consistency",
      kind: "choice",
      level: 3,
      prompt: md`Why do the Godel and Cohen results begin with "if ZFC is consistent"?`,
      options: [
        "Because CH is false.",
        "Because ZFC is known to be inconsistent.",
        "Because ZFC cannot prove its own consistency, and an inconsistent system would prove everything, including CH.",
        "Because forcing only works on finite sets.",
      ],
      correct: 2,
      hints: ["What would an inconsistent system prove?", "Recall Godel's second incompleteness theorem."],
      solution: md`If ZFC were inconsistent it would prove every statement, so CH would be provable and the independence claim would be false. By Godel's second incompleteness theorem ZFC cannot prove its own consistency, so the results are relative: they hold given that consistency.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Continuum hypothesis", tex: "2^{\\aleph_0} = \\aleph_1" },
      { name: "Subsets of an n-element set", tex: "|\\mathcal P(S)| = 2^{|S|}" },
      { name: "Conditions of length n", tex: "2^n \\text{ conditions fix the first } n \\text{ positions}" },
      { name: "Independence", tex: "\\text{Con(ZFC)} \\Rightarrow \\text{Con(ZFC+CH)} \\ \\text{and}\\ \\text{Con(ZFC+}\\neg\\text{CH)}" },
    ],
    keyIdeas: [
      "CH asks whether the size of the line is the very next infinity after the whole numbers.",
      "Godel (1940) made a model where CH holds; Cohen (1963) made one where it fails.",
      "Forcing builds a new model from finite approximations (conditions) and a generic object.",
      "Independence is relative to ZFC being consistent, and says nothing about CH having no truth value.",
    ],
    pitfalls: [
      "Independent does not mean false, meaningless or unprovable in every system.",
      "Cohen did not prove CH false. He proved ZFC cannot prove it.",
      "Do not forget the 'if ZFC is consistent' hypothesis.",
    ],
  },
  glossary: [
    { term: "continuum hypothesis", plain: "The claim that no size of infinity lies between the whole numbers and the points on a line.", definition: "The statement $2^{\\aleph_0} = \\aleph_1$.", etymology: "Latin continuum, 'something unbroken', from continere, 'to hold together'.", origin: "Posed by Georg Cantor in 1878; it was the first problem on Hilbert's 1900 list." },
    { term: "forcing", plain: "A method for building a new universe of sets by adding one new object, described through finite approximations.", definition: "A technique that extends a model of set theory by a generic object, with truth in the new model controlled by conditions in the old one.", origin: "Invented by Paul Cohen in 1963." },
    { term: "independent statement", plain: "A statement that the rules cannot prove and cannot disprove.", definition: "A sentence $\\varphi$ such that neither $\\varphi$ nor $\\neg\\varphi$ is provable from a given theory." },
    { term: "Cohen real", plain: "A new real number added by forcing, built from finite bits so that it differs from every old real number.", definition: "A real number (a 0-1 sequence) that is generic over a ground model for the poset of finite partial functions on the whole numbers.", origin: "Introduced by Paul Cohen in 1963 in his proof that CH is independent of ZFC; the name came later." },
  ],
});
