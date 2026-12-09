import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "model-theory",
  title: "Model Theory",
  strand: "logic",
  era: "modern",
  year: 1936,
  yearNote: "Tarski's truth definition 1933; Mal'cev's compactness theorem 1936; the name is later (1950s).",
  origin: "Tarski, Mal'cev",
  prerequisites: ["frege-predicate-logic","goedel-incompleteness"],
  difficulty: 5,
  summary: "Truth in structures.",
  minutes: 35,
  objectives: [
    "Explain what it means for a sentence to be true in one structure and false in another.",
    "Compute whether a simple sentence holds in a small structure by checking every case.",
    "Use the compactness idea to see why rules about numbers also describe strange extra structures.",
  ],
  lesson: md`
> **In simple words.** Model theory studies the link between sentences and the worlds where they are true. One sentence can be true in one world and false in another. The big surprise is that rules about the ordinary numbers also fit strange, bigger worlds.

## Sentences and worlds

A **structure** is a collection of things together with some relations between them. A relation is a yes-or-no test on the things. Here are three small examples.

- The whole numbers $0, 1, 2, 3, \dots$ with the test "is smaller than", written $<$.
- All whole numbers, including negatives, with the same test $<$.
- Four people at a party, with the test "knows".

A **sentence** is a statement built from these tests, the words "for every" and "there is", and the words "and", "or", "not". For example, "for every $x$ there is a $y$ with $y < x$" says that every thing has something below it.

Whether this sentence is true depends on the world. In the whole numbers starting at 0, it is false, because nothing is below 0. In the whole numbers with negatives, it is true, because $x - 1$ is below $x$.

So a sentence alone does not say "true" or "false". It says "true here" or "false there". Learning which sentences hold in which structures is the heart of model theory.

## Checking a sentence by hand

In a small structure you can test a sentence by trying every case. Take the three things $1, 2, 3$ and the relation $R$ that holds for the pairs $(1,2)$, $(2,3)$ and $(3,1)$. Think of arrows $1 \to 2 \to 3 \to 1$.

Test the sentence "every thing has an arrow leaving it". For $x = 1$ the arrow goes to 2. For $x = 2$ it goes to 3. For $x = 3$ it goes to 1. All three pass, so the sentence is true.

Now delete the arrow $3 \to 1$. Then $x = 3$ has no arrow leaving it, so the sentence fails. A single bad case is enough to make "for every" false. A single good case is enough to make "there is" true.

## Models

A **model** of a list of sentences is a structure where every sentence on the list is true. Rules of arithmetic, the rules of a group, and the rules of a dense order are all lists of sentences. Their models are the structures that obey the rules.

A list of rules can have many different models. The rule list for "an order with no first thing, no last thing, and always something in between" is true in the fractions $\mathbb{Q}$. It is also true in the real numbers $\mathbb{R}$. Those two worlds look different, yet no sentence of this kind can tell them apart.

## What counts as a sentence

Model theory usually studies sentences of **first-order logic**. In these sentences, "for every" and "there is" range over the things in the structure, never over sets of things. This choice is the reason for the surprises below.

Alfred Tarski gave a precise definition of "true in a structure". It was published in Polish in 1933. The idea is plain: "for every $x$, ..." is true if it holds when $x$ is replaced by each thing in turn. "There is an $x$ such that ..." is true if at least one thing works.

## Strange worlds for ordinary rules

Here is the famous surprise. Write down every true sentence about the ordinary whole numbers. This list is huge. Now add a new name $c$ and the sentences "$c > 0$", "$c > 1$", "$c > 2$", and so on forever.

Does some structure satisfy the whole enlarged list? Take any finite part of it. It mentions only $c > 0, \dots, c > K$ for some biggest $K$. The ordinary numbers satisfy this part if we let $c = K + 1$.

The **compactness theorem** (a proved statement) says that if every finite part of a list has a model, then the whole list has a model. Anatoly Mal'cev stated and proved it in full generality in 1936. So there is a structure that obeys every true sentence about the whole numbers, and it contains a number $c$ bigger than $0, 1, 2, 3, \dots$ all at once.

Such a $c$ is not an ordinary number. It is "infinitely large". Yet every first-order sentence true of the ordinary numbers is true of this bigger world too. First-order sentences cannot rule it out.

> **Try it.** In the whole numbers, find the smallest value of $c$ that makes "$c > 0$", "$c > 1$", ..., "$c > 4$" all true. Then try "$c > 0$" up to "$c > 99$". You get 5 and 100. Each longer list needs a bigger $c$, yet each finite list has an answer. That is exactly what compactness needs.

## What this teaches

First-order rules describe their worlds only up to a point. The rules cannot say "this world has only finitely many things" in a way that works for every size. They cannot say "this is the standard counting numbers and nothing else".

Mathematicians use this in two ways. They build odd worlds on purpose, for example numbers with infinitely large and infinitely small parts, which is the base for nonstandard analysis. And they learn exactly how far a language can reach.

:::detailed
### Precise definitions

A **signature** is a set of relation, function and constant symbols, each with a fixed number of inputs. A **structure** $\mathcal{A}$ for it has a non-empty domain $A$ and an interpretation of every symbol. A **first-order sentence** is a formula with no free variables, built from atomic formulas using $\neg, \wedge, \vee, \to, \forall, \exists$ and equality.

Tarski's definition of $\mathcal{A} \models \varphi$ goes by induction on the formula. For example, $\mathcal{A} \models \forall x\, \varphi(x)$ holds exactly when $\mathcal{A} \models \varphi(a)$ for every $a \in A$. The same recursion handles $\exists$ and the connectives.

A **theory** is a set of sentences. $\mathcal{A}$ is a model of $T$ if $\mathcal{A} \models \varphi$ for all $\varphi \in T$. The **theory of a structure**, $\mathrm{Th}(\mathcal{A})$, is the set of all sentences true in it. Two structures with the same theory are called **elementarily equivalent**.

### Compactness

**Statement.** A set $T$ of first-order sentences has a model if and only if every finite subset of $T$ has a model.

**Sketch via completeness.** Suppose $T$ has no model. By Gödel's completeness theorem, $T$ proves a contradiction. A proof is a finite object, so it uses only finitely many sentences of $T$. That finite subset has no model, since proofs are sound.

Historically, Gödel obtained the result for countable languages in his 1930 completeness work, and Mal'cev proved the general case in 1936. The sketch above is a standard modern argument. Mal'cev's original argument is not reproduced here.

### Nonstandard models of arithmetic

Let $T = \mathrm{Th}(\mathbb{N}, 0, 1, +, \cdot, <) \cup \{c > \underline{k} : k \in \mathbb{N}\}$, where $\underline{k}$ is the numeral for $k$ and $c$ is a new constant. Each finite subset is satisfied in $\mathbb{N}$ by reading $c$ as a large enough number. By compactness $T$ has a model $\mathcal{M}$. Its reduct to the original symbols is elementarily equivalent to $\mathbb{N}$ but not isomorphic to it, because $c^{\mathcal{M}}$ is above every standard number. Skolem found nonstandard models of arithmetic by a different route in 1934.

Connection to Gödel: Peano arithmetic has nonstandard models, and the Gödel sentence of the theory is false in some of them, even though it is true in $\mathbb{N}$ (if the theory is consistent). This is consistent with, and illustrates, the incompleteness theorem.

### Löwenheim-Skolem

If a countable first-order theory has an infinite model, it has models of every infinite size. In particular, the theory of the real numbers has a countable model.
### A worked elementary-equivalence fact

$(\mathbb{Q}, <)$ and $(\mathbb{R}, <)$ satisfy the same first-order sentences. One standard proof uses that any two countable dense linear orders without endpoints are isomorphic (Cantor's back-and-forth argument), together with the Löwenheim-Skolem theorem and a completeness test due to Łoś and Vaught. They are not isomorphic, since one is countable and the other is not. And the statement "every non-empty bounded set has a least upper bound" separates them, but it quantifies over sets, so it is not first-order.

### What is not proved here

This lesson does not prove the completeness theorem, back-and-forth, or the Łoś-Vaught test. The phrase "model theory" as the name of a field is later than 1936. It is usually dated to the 1950s, and Tarski's school was central to it.
:::

## Quick check

1. Is "every thing has something below it" true in the whole numbers $0,1,2,\dots$ with $<$? ||| No. Nothing is below 0, so the sentence fails.
2. Why is one bad case enough to make "for every $x$, ..." false? ||| The sentence claims the property holds for each thing. A single thing without the property is a counterexample.
3. What does the compactness theorem say in plain words? ||| If every finite part of a list of sentences can be made true in some structure, then the whole list can be made true in one structure.
`,
  problems: [
    {
      id: "model-theory-count-pairs",
      kind: "numeric",
      level: 1,
      prompt: md`The structure has things $1,2,3,4,5$ and the relation $x < y$. For how many ordered pairs $(x,y)$ is "$x < y$" true?`,
      answer: 10,
      hints: ["Count, for each $x$, the number of larger $y$ in the list.", "For $x=1$ there are 4, for $x=2$ there are 3, and so on."],
      solution: md`The counts are $4+3+2+1+0 = 10$. Equivalently, we choose 2 different things from 5 and put the smaller first: $\binom{5}{2} = 10$.`,
    },
    {
      id: "model-theory-below-sentence",
      kind: "choice",
      level: 1,
      prompt: md`Which structure makes the sentence "for every $x$ there is a $y$ with $y < x$" true?`,
      options: [
        "The whole numbers $0, 1, 2, 3, \\dots$ with $<$",
        "The set $\\{1,2,3\\}$ with $<$",
        "All whole numbers, including negatives, with $<$",
        "The set $\\{0\\}$ with $<$",
      ],
      correct: 2,
      hints: ["Look for a thing with nothing below it.", "In which options does every thing have something below it?"],
      solution: md`With negatives, $y = x - 1$ works for every $x$. In the other three structures there is a smallest thing (0, 1 and 0 respectively), and nothing is below it.`,
    },
    {
      id: "model-theory-dense-sentence",
      kind: "choice",
      level: 2,
      prompt: md`The sentence is: for all $x,y$ with $x<y$ there is a $z$ with $x<z<y$. In which structure is it false?`,
      options: [
        "The fractions $\\mathbb{Q}$ with $<$",
        "The whole numbers $\\mathbb{Z}$ with $<$",
        "The real numbers $\\mathbb{R}$ with $<$",
        "The positive fractions with $<$",
      ],
      correct: 1,
      hints: ["Try $x = 3$ and $y = 4$ in each structure.", "Is there a whole number strictly between 3 and 4?"],
      solution: md`In $\mathbb{Z}$, take $x=3$, $y=4$: no whole number lies strictly between. So the sentence fails. In $\mathbb{Q}$, $\mathbb{R}$ and the positive fractions the midpoint $\tfrac{x+y}{2}$ is always in the structure.`,
    },
    {
      id: "model-theory-arrow-test",
      kind: "numeric",
      level: 2,
      prompt: md`The structure has things $1,2,3$ and the relation $R$ with pairs $(1,2)$ and $(2,3)$ only. For how many things $x$ is "there is a $y$ with $R(x,y)$" true?`,
      answer: 2,
      hints: ["Check each of the three things separately.", "Which things have an arrow leaving them?"],
      solution: md`$x=1$ works with $y=2$, and $x=2$ works with $y=3$. For $x=3$ there is no pair starting at 3. So exactly 2 things pass.`,
    },
    {
      id: "model-theory-compactness-c",
      kind: "numeric",
      level: 2,
      prompt: md`In the ordinary whole numbers, what is the smallest value of $c$ for which all of "$c>0$", "$c>1$", ..., "$c>9$" are true?`,
      answer: 10,
      hints: ["The strictest sentence is $c > 9$.", "The smallest whole number bigger than 9 is the answer."],
      solution: md`All the sentences hold exactly when $c > 9$, since that one implies the others. The smallest whole number above 9 is $10$. This is how each finite part of the list in the compactness argument gets a model.`,
    },
    {
      id: "model-theory-pairs-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`The structure has $n$ different things and the relation $x < y$ (a strict order, where every two different things are comparable). Write the number of ordered pairs $(x,y)$ for which $x<y$ is true, in terms of $n$.`,
      answer: "n*(n-1)/2",
      variables: ["n"],
      hints: ["There are $n(n-1)$ ordered pairs of different things.", "Exactly half of them have the first thing smaller."],
      solution: md`There are $n(n-1)$ ordered pairs with $x \ne y$. For each pair of different things exactly one of $(x,y)$ and $(y,x)$ has $x<y$. So the count is $\tfrac{n(n-1)}{2}$.`,
    },
    {
      id: "model-theory-compactness-meaning",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about the compactness theorem for first-order logic is correct?`,
      options: [
        "A list of sentences has a model if every finite part of it has a model.",
        "Every first-order sentence true in the whole numbers is true in only one structure.",
        "It proves that the whole numbers are the only model of arithmetic.",
        "It says every list of sentences has a model.",
      ],
      correct: 0,
      hints: ["Compactness turns a statement about finite parts into one about the whole list.", "Does it promise anything about lists that are contradictory?"],
      solution: md`Compactness says: if every finite subset has a model then the whole set has a model. It does not say that every list has a model, and it is the reason first-order arithmetic has extra, nonstandard models, so the whole numbers are not the only one.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Truth in a structure", tex: "\\mathcal{A} \\models \\varphi", note: "The sentence is true in the structure." },
      { name: "Model of a theory", tex: "\\mathcal{A} \\models T \\iff \\mathcal{A} \\models \\varphi \\text{ for all } \\varphi \\in T" },
      { name: "Compactness", tex: "T \\text{ has a model} \\iff \\text{every finite } T_0 \\subseteq T \\text{ has a model}" },
      { name: "Elementary equivalence", tex: "\\mathcal{A} \\equiv \\mathcal{B} \\iff \\mathrm{Th}(\\mathcal{A}) = \\mathrm{Th}(\\mathcal{B})" },
    ],
    keyIdeas: [
      "A sentence is true or false only relative to a structure.",
      "A model of a list of sentences is a structure that makes all of them true.",
      "Compactness builds a structure from the fact that each finite part has one.",
      "First-order rules about the whole numbers also have strange nonstandard models.",
    ],
    pitfalls: [
      "Asking whether a sentence is true without saying in which structure.",
      "Thinking that rules about numbers must describe only the ordinary numbers.",
      "Mixing first-order sentences (quantifying over things) with statements about sets of things, which can say more.",
    ],
  },
  glossary: [
    { term: "first-order structure", plain: "A collection of things together with relations and operations on them, in which sentences can be true or false.", definition: "A non-empty domain with an interpretation of each symbol of a signature as a relation, function or constant on it." },
    { term: "compactness theorem", plain: "If every finite part of a list of sentences can be satisfied, the whole list can be satisfied at once.", definition: "A set of first-order sentences has a model if and only if each of its finite subsets has a model.", origin: "Gödel proved the countable case in 1930; Mal'cev proved the general case in 1936." },
    { term: "nonstandard model of arithmetic", plain: "A world that obeys every true first-order sentence about whole numbers yet contains an infinitely large number.", definition: "A model of the first-order theory of the natural numbers that is not isomorphic to the natural numbers.", origin: "Skolem found such models in 1934." },
    { term: "elementary equivalence", plain: "Two structures are elementarily equivalent when exactly the same first-order sentences are true in both.", definition: "Structures A and B with Th(A) = Th(B)." },
  ],
});
