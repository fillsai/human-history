import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "zfc-set-theory",
  title: "ZFC Set Theory",
  strand: "logic",
  era: "rigor",
  year: 1908,
  yearNote: "Zermelo, 1908; Fraenkel's replacement axiom, 1922; the name ZFC, 1930s.",
  origin: "Zermelo, Fraenkel",
  prerequisites: ["russell-paradox"],
  difficulty: 5,
  summary: "The standard foundations.",
  minutes: 30,
  objectives: [
    "Explain how ZFC avoids Russell's paradox.",
    "Compute with sets built from the empty set, including power sets.",
    "Use the separation rule to carve a subset out of a set you already have.",
  ],
  lesson: md`
> **In simple words.** ZFC is a short list of rules for building sets, starting from nothing. You may only make new sets from sets you already have. There is no set of all sets, so Russell's paradox cannot happen.

## Why we needed new rules

A **set** is a collection of things, such as $\{1, 2, 3\}$. In the late 1800s, Georg Cantor used sets freely. Anyone could form "the set of all things with property P."

In 1901 Bertrand Russell asked about $R$, the set of all sets that are not members of themselves. Is $R$ a member of itself? If yes, then by its own rule it is not. If no, then by its own rule it is. Either answer is impossible.

This is **Russell's paradox** (a self-contradicting argument). It showed that the free rule for making sets had to go. In 1908 Ernst Zermelo proposed a careful list of replacement rules. Abraham Fraenkel, and also Thoralf Skolem, improved it in 1922. The result is called **ZFC**: Zermelo, Fraenkel, and C for the axiom of choice.

## Axioms: the starting rules

An **axiom** is a starting rule that we accept without proof. ZFC has about ten. Here they are in plain words.

- **Extensionality.** Two sets are equal when they have the same members.
- **Empty set.** There is a set with no members, written $\varnothing$ or $\{\}$.
- **Pairing.** For any $a$ and $b$ there is a set $\{a, b\}$.
- **Union.** The members of the members of a set can be gathered into one set.
- **Power set.** For any set $A$, the collection of all its subsets is a set, written $\mathcal P(A)$.
- **Infinity.** There is a set that contains $\varnothing$ and, with each member $x$, also contains $x \cup \{x\}$. This gives infinite sets.
- **Separation.** From a set $A$ and a property $P$, you can form $\{x \in A : P(x)\}$.
- **Replacement.** If you swap each member of a set for something else by a clear rule, the results form a set.
- **Foundation.** No set contains itself, and there are no endless downward chains of membership.
- **Choice.** From any collection of non-empty sets you can pick one member from each.

## Building numbers from nothing

Start with nothing: $0 = \varnothing$. Then let each new number be the set of all the earlier ones.

$$0 = \{\}, \quad 1 = \{0\} = \{\{\}\}, \quad 2 = \{0, 1\}, \quad 3 = \{0, 1, 2\}.$$

The number $n$ is a set with exactly $n$ members. The next number after $n$ is $n \cup \{n\}$. This idea is due to John von Neumann (1923). Every whole number is made only from the empty set and braces.

## Counting subsets: the power set

Take $A = \{a, b\}$. Its subsets are $\varnothing$, $\{a\}$, $\{b\}$ and $\{a,b\}$. So $\mathcal P(A)$ has 4 members.

A set with $n$ members has $2^n$ subsets. For each member you choose in or out, and there are $n$ choices, each with 2 options. So $\{a,b,c\}$ has $2^3 = 8$ subsets.

Power sets can be stacked. $\mathcal P(\varnothing) = \{\varnothing\}$ has 1 member. Then $\mathcal P(\mathcal P(\varnothing))$ has $2^1 = 2$ members: $\varnothing$ and $\{\varnothing\}$. That is the set called 2 above.

## How ZFC escapes Russell

The key is **separation**. It never lets you form "all sets with property P." It only lets you pick the members of a set $A$ that you already have.

Try Russell's idea inside a given set $A$. Form $R_A = \{x \in A : x \notin x\}$. Is $R_A$ a member of $A$? Suppose it is. Then $R_A \in R_A$ exactly when $R_A \notin R_A$, which is impossible. So $R_A$ is not in $A$.

This works for every $A$. So no set contains everything, and there is no set of all sets. The paradox turns into a proof that the universe is too big to be a set.

> **Try it.** List all subsets of $\{1, 2, 3\}$ and count them. You should get 8. Now apply separation to $A = \{1,2,3,4,5,6\}$ with the property "is even." You get the set $\{2, 4, 6\}$.

:::detailed
### A closer look

**What the axioms do not claim.** The axioms are not proved true. They are chosen starting points, and nobody has found a contradiction in ZFC. By Gödel's second incompleteness theorem, if ZFC is consistent, it cannot prove its own consistency.

**Language.** ZFC is usually written in first-order logic with one relation symbol $\in$. Separation and replacement are axiom schemes: one axiom for each formula $P$. Zermelo's 1908 version of separation spoke of a "definite" property without saying exactly what that meant. The first-order reading is usually credited to Skolem (1922), and Fraenkel gave an independent version about the same time.

**Replacement.** Without replacement, one cannot prove that the set $\{\omega, \mathcal P(\omega), \mathcal P(\mathcal P(\omega)), \ldots\}$ exists, and one cannot build all the von Neumann ordinals. Replacement was added in 1922 for this reason.

**Choice.** The axiom of choice is equivalent to Zermelo's well-ordering theorem (every set can be well ordered) and to Zorn's lemma. Zermelo used it in 1904. Gödel (1938) showed it is consistent with the other axioms (called ZF), and Cohen (1963) showed it is independent of them, assuming ZF is consistent.

**Foundation and ordinals.** Foundation rules out sets like $x = \{x\}$. Von Neumann's construction makes each ordinal the set of all smaller ordinals, which is the pattern above. Cardinality of sets is then measured by the least ordinal in bijection with them, using choice.

**The name.** Zermelo-Fraenkel set theory with choice was called ZFC in the 1930s and later. Exact dates for the shorthand are not firm, so treat the decade as approximate.

**Worked check of Russell's argument.** Suppose $R_A \in A$. By definition of $R_A$, $R_A \in R_A \iff (R_A \in A \text{ and } R_A \notin R_A)$. With $R_A \in A$ this reads $R_A \in R_A \iff R_A \notin R_A$, a contradiction. So $R_A \notin A$.
:::

## Quick check

1. How many subsets does a 5-member set have? ||| $2^5 = 32$.
2. Which ZFC rule stops us forming "the set of all sets that are not members of themselves"? ||| Separation. It only picks members out of a set you already have, so you cannot form a set from a property alone.
3. Write the number 2 as a set built from the empty set. ||| $2 = \{\varnothing, \{\varnothing\}\}$.
`,
  problems: [
    {
      id: "zfc-set-theory-subsets-five",
      kind: "numeric",
      level: 1,
      prompt: md`How many subsets does a set with 5 members have (counting the empty set and the set itself)?`,
      answer: 32,
      hints: ["For each member there are two choices: in or out.", "Multiply: $2 \\times 2 \\times 2 \\times 2 \\times 2$."],
      solution: md`Each of the 5 members is either in or out, so there are $2^5 = 32$ subsets.`,
    },
    {
      id: "zfc-set-theory-russell-block",
      kind: "choice",
      level: 2,
      prompt: md`Which feature of ZFC blocks Russell's argument?`,
      options: [
        "You can only separate a subset out of a set you already have.",
        "Every set is proved to contain itself.",
        "Every property is allowed to define a set.",
        "Sets are not allowed to have members.",
      ],
      correct: 0,
      hints: ["Naive set theory let any property define a set. What does ZFC change?"],
      solution: md`Separation only forms $\{x \in A : P(x)\}$ from an existing set $A$. So "the set of all $x$ with $x \notin x$" cannot be formed, and there is no set of all sets.`,
    },
    {
      id: "zfc-set-theory-power-power",
      kind: "numeric",
      level: 2,
      prompt: md`Let $X = \{a\}$. How many members does $\mathcal P(\mathcal P(X))$ have?`,
      answer: 4,
      hints: ["First find $\\mathcal P(X)$ and count it.", "Then take the power set of that."],
      solution: md`$\mathcal P(X) = \{\varnothing, \{a\}\}$ has 2 members. So $\mathcal P(\mathcal P(X))$ has $2^2 = 4$ members.`,
    },
    {
      id: "zfc-set-theory-von-neumann-two",
      kind: "choice",
      level: 1,
      prompt: md`In von Neumann's construction of numbers from the empty set, which set is the number 2?`,
      options: [
        "$\\{\\varnothing\\}$",
        "$\\{\\{\\varnothing\\}\\}$",
        "$\\{\\varnothing, \\{\\varnothing\\}\\}$",
        "$\\varnothing$",
      ],
      correct: 2,
      hints: ["Each number is the set of all smaller numbers.", "$0 = \\varnothing$ and $1 = \\{\\varnothing\\}$."],
      solution: md`$2 = \{0, 1\} = \{\varnothing, \{\varnothing\}\}$. Option 1 is the number 1, and option 4 is the number 0.`,
    },
    {
      id: "zfc-set-theory-power-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A set has $n$ members. Write the number of members of its power set in terms of $n$.`,
      answer: "2^n",
      variables: ["n"],
      hints: ["For each member, choose in or out."],
      solution: md`There are 2 choices for each of the $n$ members, so $\mathcal P(A)$ has $2^n$ members.`,
    },
    {
      id: "zfc-set-theory-double-power-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`A set $A$ has $n$ members. Write the number of members of $\mathcal P(\mathcal P(A))$ in terms of $n$.`,
      answer: "2^(2^n)",
      variables: ["n"],
      hints: ["$\\mathcal P(A)$ has $2^n$ members.", "Apply the power set rule again, with $2^n$ in place of $n$."],
      solution: md`$\mathcal P(A)$ has $2^n$ members. The power set of a set with $m = 2^n$ members has $2^m$ members, so $\mathcal P(\mathcal P(A))$ has $2^{2^n}$.`,
    },
    {
      id: "zfc-set-theory-status",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about the ZFC axioms is correct?`,
      options: [
        "They are chosen starting points, and no contradiction from them has been found.",
        "They have been proved true from pure logic.",
        "They were proved consistent by ZFC itself in 1931.",
        "They were published by Cantor in 1874.",
      ],
      correct: 0,
      hints: ["Recall the explanation in the closer-look section about Gödel's second theorem."],
      solution: md`Axioms are accepted without proof. No contradiction is known, but if ZFC is consistent it cannot prove that itself (Gödel's second incompleteness theorem). Zermelo's list is from 1908, not Cantor's 1874 paper.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Separation", tex: "\\{x\\in A : P(x)\\}" },
      { name: "Size of a power set", tex: "|\\mathcal P(A)| = 2^{|A|}" },
      { name: "Von Neumann successor", tex: "n+1 = n\\cup\\{n\\},\\quad 0=\\varnothing" },
      { name: "Russell set inside A", tex: "R_A=\\{x\\in A : x\\notin x\\}\\ \\Rightarrow\\ R_A\\notin A" },
    ],
    keyIdeas: [
      "ZFC builds every set from the empty set using a small list of axioms.",
      "Separation picks subsets from existing sets; it never forms a set from a property alone.",
      "There is no set of all sets, which is how Russell's paradox is avoided.",
    ],
    pitfalls: [
      "The axioms are not proved true; they are accepted starting points.",
      "Do not confuse a member with a subset: $1 \\in \\{1,2\\}$ but $\\{1\\} \\subseteq \\{1,2\\}$.",
    ],
  },
  glossary: [
    { term: "ZFC", plain: "The standard list of rules for building sets, used as the base of modern mathematics.", definition: "Zermelo-Fraenkel set theory together with the axiom of choice.", origin: "Zermelo proposed the system in 1908 and Fraenkel added replacement in 1922; the abbreviation came later." },
    { term: "power set", plain: "The set of all subsets of a given set.", definition: "For a set A, the set P(A) of all subsets of A, including the empty set and A." },
    { term: "axiom of choice", plain: "The rule that lets you pick one member from each set in a collection of non-empty sets.", definition: "For any family of non-empty sets there is a function choosing one element from each.", origin: "Used and made explicit by Zermelo in 1904." },
  ],
});
