import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "type-theory",
  title: "Type Theory and Proof Assistants",
  strand: "logic",
  era: "modern",
  year: 1972,
  yearNote: "Martin-Lof's type theory 1972; de Bruijn's Automath, 1967.",
  origin: "Martin-Löf, de Bruijn",
  prerequisites: ["lambda-calculus"],
  difficulty: 5,
  summary: "Proofs as programs.",
  minutes: 35,
  objectives: [
    "Explain what a type is and read a typing judgment such as $f : A \\to B$.",
    "Compute how many values a type has from the sizes of its parts.",
    "Use the proofs-as-programs dictionary to turn a simple proof into a typed program.",
  ],
  lesson: md`
> **In simple words.** Type theory sorts every object into a kind, called its type, and its rules forbid nonsense such as adding a number to a word. In Martin-Löf's version, a proof is a program, and checking a proof means checking that the program has the right type.

## Types as labelled drawers

In a kitchen, forks go in the fork drawer and spoons go in the spoon drawer. A rule like that catches mistakes before cooking starts.

Type theory does the same for mathematics and for programs. Every object has a **type**, which says what kind of thing it is. We write $x : A$ for "$x$ has type $A$".

- $3 : \mathbb N$ means 3 is a natural number.
- $\text{true} : \text{Bool}$ means true is a yes/no value.
- $f : A \to B$ means $f$ is a function (a rule that turns each input of type $A$ into an output of type $B$).

The rules are strict. If $f : A \to B$ and $x : A$, then the application $f\,x$ has type $B$. But $f$ applied to something of the wrong type is rejected, before anything is computed.

**Worked example.** Let $f$ be the rule "add 1" on natural numbers, so $f : \mathbb N \to \mathbb N$. Then $f\,2 : \mathbb N$ and it computes to 3. Now try $f\,\text{true}$. The input should have type $\mathbb N$ but has type Bool, so a type checker refuses it as a mistake.

## Counting values of a type

Think of a type as a collection of possible values. Some types are small enough to count.

- Bool has 2 values: true and false. Call this size 2.
- A pair type $A \times B$ holds one value of each, so it has (size of $A$) times (size of $B$) values.
- A sum type $A + B$ holds a value of $A$ or a value of $B$, so it has (size of $A$) plus (size of $B$) values.
- A function type $A \to B$ has (size of $B$) to the power (size of $A$) values, because each input gets its own choice of output. This counts functions that give an answer for every input.

**Worked example.** Bool $\times$ Bool has $2 \cdot 2 = 4$ values. Bool $\to$ Bool has $2^2 = 4$ functions: always true, always false, the identity, and "flip". Bool $\to$ (Bool $\times$ Bool) has $4^2 = 16$ functions.

> **Try it.** How many functions go from a type with 3 values to Bool? Each of the 3 inputs gets one of 2 outputs, so there are $2^3 = 8$ of them.

## Proofs as programs

Here is the surprising part. A logical statement can be read as a type, and a proof of the statement is a value of that type. This idea is called the **Curry–Howard correspondence**.

| Logic | Type |
|---|---|
| A implies B | function type $A \to B$ |
| A and B | pair type $A \times B$ |
| A or B | sum type $A + B$ |
| false (no proof exists) | the empty type, with no values |

**Worked example 1.** The statement "A implies A" is the type $A \to A$. A value of that type is the identity function, which returns its input. So the identity function is a proof that A implies A.

**Worked example 2.** The statement "A and B implies B and A" is the type $A \times B \to B \times A$. A proof is the function that takes a pair $(a, b)$ and returns $(b, a)$. To give this proof, you needed to reorder the two parts. That is exactly what the logical argument does.

**Worked example 3.** The rule *modus ponens* says: if A implies B, and A holds, then B holds. As a program, it takes a function $f : A \to B$ and a value $a : A$, and returns $f\,a : B$. This is just function application.

So checking a proof means checking that a program has the type it claims. A computer can do that mechanically, and the answer is certain relative to the rules.

## Dependent types and proof assistants

In simple type theory the type of an output does not depend on the input. Martin-Löf's type theory allows **dependent types**, where the type may depend on a value. For example, "a list of length $n$" is a different type for each number $n$. This lets types express statements like "for every $n$, something holds".

Per Martin-Löf circulated his intuitionistic type theory in 1972. Earlier, from 1967, Nicolaas de Bruijn began a project called Automath, a language for writing mathematics so that a computer could check it. Today, proof assistants such as Lean, Rocq (formerly called Coq) and Agda are built around ideas of this kind.

A proof assistant checks a proof. It does not usually invent one. A person writes the steps, perhaps with help from automatic tools, and the checker accepts the result only if every step is correct.

:::detailed
**Simply typed lambda calculus.** Types are built from base types with $\to$. Terms are variables, abstractions $\lambda x{:}A.\,t$ and applications $t\,s$. Typing rules:

$$\frac{x : A \in \Gamma}{\Gamma \vdash x : A}\qquad \frac{\Gamma, x : A \vdash t : B}{\Gamma \vdash \lambda x{:}A.\,t : A \to B}\qquad \frac{\Gamma \vdash f : A \to B \quad \Gamma \vdash a : A}{\Gamma \vdash f\,a : B}$$

Church introduced simple types in 1940. Every well-typed term of this calculus reaches a normal form (strong normalization). A consequence is that terms like the fixed-point combinator Y cannot be typed, so general recursion is not available without extra rules.

**Curry–Howard.** Curry noticed the link between combinators and implication logic in the 1930s and 1950s. Howard wrote a note in 1969 (published in 1980) extending it to natural deduction. Types correspond to propositions, terms to proofs, and normalization of terms to simplification of proofs. The identity $\lambda x{:}A.\,x : A \to A$ proves $A \to A$, and $\lambda p{:}A\times B.\,(\pi_2 p, \pi_1 p) : A\times B \to B\times A$ proves commutativity of "and".

**Dependent types.** Martin-Löf's theory has the type formers $\Pi_{x:A} B(x)$ (dependent function, read as "for all $x$ in $A$, $B(x)$") and $\Sigma_{x:A} B(x)$ (dependent pair, read as "there exists $x$ in $A$ with $B(x)$"). The family of identity types $a =_A b$ expresses equality. These proofs are constructive: a proof of "there exists" carries a witness.

**History caveats.** Russell introduced a type hierarchy in 1908 to avoid his paradox, and Church's simple types (1940) are a separate development. Martin-Löf's 1972 theory was distributed as a preprint and published in 1998. An early version with a type of all types was shown inconsistent by Girard (Girard's paradox, 1972), and later versions avoided this with a hierarchy of universes. Lean uses a dependent type theory that is related to the Calculus of Constructions (Coquand and Huet, 1988). Isabelle/HOL, by contrast, is based on simple type theory.

**Limits.** By Gödel's second incompleteness theorem, a theory strong enough for arithmetic cannot prove its own consistency. So a proof assistant is trusted relative to a small kernel that checks the rules, not absolutely. Deciding whether a statement has a proof is undecidable in general, so proof assistants cannot find all proofs automatically.
:::

## Quick check

1. In type notation, what does $x : A$ say? ||| It says that $x$ is a value of type $A$.
2. How many values does Bool $+$ Bool have? ||| $2 + 2 = 4$.
3. Which type states "A implies A", and what is a proof of it? ||| The type $A \to A$. The identity function is a proof.
`,
  problems: [
    {
      id: "type-theory-identity-choice",
      kind: "choice",
      level: 1,
      prompt: md`Under proofs-as-programs, which program is a proof of "A implies A"?`,
      options: [
        "A function that ignores its input and returns a fixed value of another type",
        "The identity function, which returns its input unchanged",
        "A pair of two values of type A",
        "A function that returns a boolean",
      ],
      correct: 1,
      hints: ["The statement is the type $A \\to A$.", "Which function takes an A and gives back an A for every A?"],
      solution: md`The statement "A implies A" is the type $A \to A$. The identity function $\lambda x.\,x$ has exactly this type for any $A$, so it is a proof.`,
    },
    {
      id: "type-theory-function-count",
      kind: "numeric",
      level: 2,
      prompt: md`How many functions are there from Bool to $\text{Bool} \times \text{Bool}$? Count functions that give an output for each input.`,
      answer: 16,
      hints: ["Bool $\\times$ Bool has 4 values.", "Each of the 2 inputs gets one of 4 outputs."],
      solution: md`Bool $\times$ Bool has $2 \cdot 2 = 4$ values. A function picks one of 4 outputs for each of the 2 inputs, giving $4^2 = 16$ functions.`,
    },
    {
      id: "type-theory-sum-pair-count",
      kind: "numeric",
      level: 2,
      prompt: md`How many values does the type $(\text{Bool} + \text{Bool}) \times \text{Bool}$ have?`,
      answer: 8,
      hints: ["Bool $+$ Bool has $2 + 2$ values.", "A pair multiplies the sizes."],
      solution: md`Bool $+$ Bool has $2 + 2 = 4$ values. Pairing with Bool multiplies by 2, giving $4 \cdot 2 = 8$.`,
    },
    {
      id: "type-theory-assistant-choice",
      kind: "choice",
      level: 1,
      prompt: md`What does a proof assistant such as Lean mainly do?`,
      options: [
        "It checks that each step of a proof given by a person follows the rules.",
        "It discovers new theorems on its own and proves them.",
        "It guarantees that mathematics is free from every possible contradiction.",
        "It replaces types with numbers.",
      ],
      correct: 0,
      hints: ["Think about what a type checker does with a program."],
      solution: md`A proof assistant checks proofs written by people, perhaps with automatic help for small steps. It does not generally find proofs on its own, and by Gödel's second theorem it cannot prove that its own foundations are consistent.`,
    },
    {
      id: "type-theory-count-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`A type $A$ has $a$ values and a type $B$ has $b$ values. Write the number of functions $A \to B$ as a formula in $a$ and $b$.`,
      answer: "b^a",
      variables: ["a", "b"],
      hints: ["Each of the $a$ inputs gets an independent choice of one of $b$ outputs."],
      solution: md`There are $b$ choices for each of the $a$ inputs, so $b \cdot b \cdots b$ with $a$ factors, which is $b^a$.`,
    },
    {
      id: "type-theory-and-choice",
      kind: "choice",
      level: 2,
      prompt: md`In the Curry–Howard dictionary, which type corresponds to the statement "A and B"?`,
      options: ["The function type $A \\to B$", "The sum type $A + B$", "The empty type", "The pair type $A \\times B$"],
      correct: 3,
      hints: ["To prove \"A and B\" you must supply a proof of A and a proof of B."],
      solution: md`A proof of "A and B" consists of a proof of $A$ together with a proof of $B$, which is a pair. So "and" corresponds to the pair type $A \times B$. The function type matches "implies" and the sum type matches "or".`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Typing judgment", tex: "x : A", note: "x has type A." },
      { name: "Function application", tex: "\\frac{f : A \\to B \\qquad a : A}{f\\,a : B}" },
      { name: "Counting values of a type", tex: "|A \\times B| = |A||B|,\\quad |A + B| = |A| + |B|,\\quad |A \\to B| = |B|^{|A|}", note: "For finite types and functions defined on every input." },
    ],
    keyIdeas: [
      "A type says what kind of thing an object is, and typing rules reject nonsense before anything runs.",
      "Curry–Howard: propositions are types, proofs are programs, implication is the function type.",
      "Dependent types let a type depend on a value, which allows precise statements about numbers and data.",
      "Proof assistants check proofs; they do not usually find them.",
    ],
    pitfalls: [
      "Do not read $x : A$ as a division or a ratio; it means 'x has type A'.",
      "A checked proof is only as trustworthy as the rules and the small checking kernel.",
      "Counting formulas such as $|B|^{|A|}$ apply to finite types and total functions.",
    ],
  },
  glossary: [
    { term: "type", plain: "A label that says what kind of thing an object is, such as number or word.", definition: "In type theory, a classification of terms; every term has a type, written x : A.", etymology: "From Greek typos, 'blow, impression, model'.", origin: "Russell used types in 1908 to avoid his paradox; Church added simple types to the lambda calculus in 1940." },
    { term: "Curry–Howard correspondence", plain: "The match that treats statements as types and their proofs as programs.", definition: "A correspondence between propositions and types, proofs and terms, and proof simplification and computation.", origin: "Named for Haskell Curry and William Howard; Howard's note dates from 1969 and was published in 1980." },
    { term: "dependent type", plain: "A type that is allowed to depend on a particular value.", definition: "A type family B(x) indexed by values x of another type; for example, lists of length n.", origin: "Central to Per Martin-Löf's type theory, which he circulated in 1972." },
    { term: "proof assistant", plain: "A computer program that checks, step by step, that a proof follows the rules.", definition: "Software built on a formal logic that verifies proofs given by a user.", origin: "Early examples include de Bruijn's Automath, begun in 1967." },
  ],
});
