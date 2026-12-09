import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "russell-paradox",
  title: "Russell's Paradox",
  strand: "logic",
  era: "rigor",
  year: 1901,
  yearNote: "Discovered in 1901; published in 1903.",
  origin: "Bertrand Russell",
  prerequisites: ["cantor-set-theory","frege-predicate-logic"],
  difficulty: 4,
  summary: "A crack in naive set theory.",
  minutes: 25,
  objectives: [
    "Explain why the collection of all sets that do not contain themselves leads to a contradiction.",
    "Compute a diagonal set for a small example and see why it escapes a list.",
    "Use the idea of limiting set formation to explain how the paradox was avoided.",
  ],
  lesson: md`
> **In simple words.** Early set theory let you form the collection of all things with any property you liked. Russell asked about the collection of all collections that do not contain themselves. If it contains itself, it should not, and if it does not, it should. Both answers are impossible, so the rule for forming collections was broken.

## Collections of things

A **set** is a collection of things, such as the set of even numbers or the set of planets. The things inside are its **members**. We write $x \in A$ for "$x$ is a member of $A$".

In the 1870s and 1880s Georg Cantor built a rich theory of sets, including sets with infinitely many members. Around the same time Gottlob Frege, a German logician, tried to build all of arithmetic from pure logic. Both used a very natural rule, which we can call **naive comprehension**:

> For any property you can state, there is a set of exactly the things that have that property.

Want the set of red things? Fine. The set of numbers bigger than $10$? Fine. It seems harmless.

## Sets that contain themselves

Most sets do not contain themselves. The set of all cats is not a cat, so it is not a member of itself. The set of even numbers is not an even number.

But some collections look as if they might. "The set of everything that is not a cat" is not a cat either, so it is a member of itself. Whether or not you like such sets, the rule above allows them.

So sort every set into one of two kinds: ones that are members of themselves, and ones that are not. Call the second kind **ordinary**. The set of cats is ordinary.

## The paradox

Bertrand Russell, a young British philosopher and mathematician, asked about the collection $R$ of all ordinary sets:

$$R = \{\, x \mid x \notin x \,\}.$$

The naive rule says this set exists. Now ask: is $R$ a member of itself?

- Suppose $R \in R$. Then $R$ is one of the sets that are not members of themselves. So $R \notin R$. That is a contradiction.
- Suppose $R \notin R$. Then $R$ is an ordinary set, and $R$ contains all ordinary sets. So $R \in R$. That is also a contradiction.

Both answers fail. A rule that seems obviously fine produces something impossible. So the rule must be wrong.

## The barber

Russell gave a story to make this easier to feel. In a village, one barber shaves exactly the people who do not shave themselves. Who shaves the barber?

- If the barber shaves himself, he breaks the rule, because he only shaves people who do *not* shave themselves.
- If he does not shave himself, then the rule says he must shave him. But he does not.

There is no such barber. In the story the answer is easy: the village simply does not exist. With sets, the trouble is that the "village" was the foundation of mathematics itself.

## A small version: why a list always misses something

There is a similar argument that works for a list. It comes from Cantor, and Russell was studying it when he found his paradox. Take the set $\{1,2,3\}$. Give each number a set of numbers as a label:

- $1 \mapsto \{1, 2\}$
- $2 \mapsto \{3\}$
- $3 \mapsto \{1, 3\}$

Now build a new set $D$ of every number that is **not** a member of its own label.

- $1$ is in $\{1,2\}$, so $1 \notin D$.
- $2$ is not in $\{3\}$, so $2 \in D$.
- $3$ is in $\{1,3\}$, so $3 \notin D$.

So $D = \{2\}$. Is $D$ any of the labels? It is not $\{1,2\}$, not $\{3\}$ and not $\{1,3\}$. In fact $D$ differs from the label of each number $n$ on whether $n$ is a member. So $D$ is missing from the list. Applied to a "set of all sets", the same trick gives $R$.

> **Try it.** Change the labels to $1 \mapsto \{2\}$, $2 \mapsto \{2\}$, $3 \mapsto \varnothing$ (the empty set, with no members). Find $D$. You should find that it has two members.

## What happened next

Russell found the paradox in 1901 and wrote about it to Frege in June 1902. Frege was just finishing the second volume of his big work on arithmetic. He replied that the news left his work shaken, and he added a hurried appendix. Russell published the paradox in his book *The Principles of Mathematics* in 1903.

Mathematicians then agreed they had to state clear rules for sets. There were two main roads.

1. **Limit the rule.** Do not let any property define a set out of nothing. Allow only sets cut out of an existing set. This became the system called ZFC (Zermelo and Fraenkel, with the axiom of choice). Axioms (starting rules accepted without proof) such as *separation* say: given a set $A$ and a property, there is a set of the members of $A$ with that property. The collection $R$ of all ordinary sets is then simply not a set.
2. **Sort things into levels.** Russell's own fix, type theory, puts objects in a hierarchy so that a set can only contain things of a lower level. Then "$x \in x$" makes no sense.

:::detailed
### A closer look

**The derivation.** Let $R = \{x \mid x \notin x\}$. Naive comprehension gives, for all $y$, $y \in R \iff y \notin y$. Putting $y = R$ gives $R \in R \iff R \notin R$, which is a contradiction in classical logic. No further assumption is used, so the paradox shows the *comprehension scheme itself* is inconsistent.

**Cantor's theorem link.** Cantor's theorem says no function $f$ from a set $A$ onto its power set $\mathcal P(A)$ exists. The proof forms $D = \{a \in A \mid a \notin f(a)\}$. If $f(d) = D$ for some $d$, then $d \in D \iff d \notin f(d) = D$, a contradiction. Russell's set is what you get from $A = V$ (the universe of all sets) with $f$ the identity map. By ZFC separation, the same argument shows that no set contains every set: for any set $A$, the set $\{x \in A \mid x \notin x\}$ is not a member of $A$.

**Separation and ZFC.** Zermelo's 1908 axiomatisation uses *Aussonderung* (separation): for a set $A$ and property $\varphi$, $\{x \in A \mid \varphi(x)\}$ is a set. This does not prove ZFC consistent. It only blocks this derivation. Consistency of ZFC cannot be proved within ZFC if it is consistent (Gödel, 1931).

**Types.** Russell's ramified type theory appeared in the 1908 paper "Mathematical logic as based on the theory of types" and in the *Principia Mathematica* (Whitehead and Russell, 1910 to 1913). Other repairs include von Neumann–Bernays–Gödel set theory, which allows "classes" that are too big to be members, and Quine's *New Foundations*.

**Priority and caveats.** Ernst Zermelo is reported to have found the same contradiction independently, before Russell, and to have told Hilbert. The evidence is mainly a remark by Husserl and Zermelo's own later statements, so historians treat the exact date as uncertain. Russell's 1902 letter to Frege and Frege's reply are well documented. Frege's response, that the foundations of arithmetic were shaken, is paraphrased here from the letter and the appendix to the second volume of the *Grundgesetze der Arithmetik* (1903).

**Not a word game.** The paradox is stated in the language of first-order logic with one relation symbol $\in$, and it uses only the comprehension scheme and classical reasoning. Rejecting classical logic (for example, in paraconsistent systems) is another way out, but it is a minority path.
:::

## Quick check

1. Is the set of all cats a member of itself? ||| No. The set of all cats is not a cat, so it is not a member of itself.
2. In the barber story, why can the barber not exist? ||| If he shaves himself, he shaves someone who shaves himself, which the rule forbids. If he does not, the rule says he must shave himself. Either way is impossible.
3. How does the system ZFC avoid Russell's paradox? ||| It only lets you form a set by picking members out of a set you already have, so the collection of all ordinary sets is not a set.
`,
  problems: [
    {
      id: "russell-paradox-diagonal-size",
      kind: "numeric",
      level: 2,
      prompt: md`On $\{1,2,3,4\}$ the labels are $1 \mapsto \{2\}$, $2 \mapsto \{1,2\}$, $3 \mapsto \varnothing$, $4 \mapsto \{4\}$. Let $D$ be the set of all $n$ with $n \notin$ its label. How many members does $D$ have?`,
      answer: 2,
      hints: ["Check each number against its own label.", "Include $n$ only when it is not a member of its label."],
      solution: md`$1 \notin \{2\}$ so $1 \in D$. $2 \in \{1,2\}$ so $2 \notin D$. $3 \notin \varnothing$ so $3 \in D$. $4 \in \{4\}$ so $4 \notin D$. Thus $D = \{1,3\}$, which has $2$ members.`,
    },
    {
      id: "russell-paradox-self-member",
      kind: "choice",
      level: 1,
      prompt: md`Suppose $R$ is the set of all sets that are not members of themselves. What happens if we assume $R \in R$?`,
      options: [
        "Nothing, it is consistent.",
        "Then $R$ must be empty.",
        "Then $R$ is not a member of itself, so $R \\notin R$, a contradiction.",
        "Then $R$ contains every set.",
      ],
      correct: 2,
      hints: ["To be in $R$, a set must satisfy the defining property."],
      solution: md`Members of $R$ are exactly the sets that are not members of themselves. If $R \in R$, then $R$ has that property, so $R \notin R$. That contradicts the assumption.`,
    },
    {
      id: "russell-paradox-years",
      kind: "numeric",
      level: 1,
      prompt: md`Russell found the paradox in 1901 and published it in 1903. How many years passed between discovery and publication?`,
      answer: 2,
      hints: ["Subtract the years."],
      solution: md`$1903 - 1901 = 2$ years.`,
    },
    {
      id: "russell-paradox-power-set",
      kind: "symbolic",
      level: 2,
      prompt: md`A set has $n$ members. Cantor's argument shows that no list of its members' labels can cover all of its subsets. How many subsets does the set have, in terms of $n$?`,
      answer: "2^n",
      variables: ["n"],
      hints: ["Each member is either in or out of a subset."],
      solution: md`Each of the $n$ members is independently in or out, giving $2 \cdot 2 \cdots 2 = 2^n$ subsets.`,
    },
    {
      id: "russell-paradox-fix",
      kind: "choice",
      level: 3,
      prompt: md`Which change to the rules of set formation blocks Russell's paradox in ZFC?`,
      options: [
        "Banning all infinite sets.",
        "Declaring that every property defines a set, as before.",
        "Declaring that no set may have members.",
        "Allowing a set to be formed only by selecting members from an existing set with a given property.",
      ],
      correct: 3,
      hints: ["The collection of all ordinary sets was defined from nothing."],
      solution: md`The separation axiom lets you carve out the members of an existing set that have a property. Then $\{x \in A \mid x \notin x\}$ is a set, but it cannot be a member of $A$, and there is no set of all sets from which to carve out $R$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Russell's set", tex: "R = \\{\\, x \\mid x \\notin x \\,\\}" },
      { name: "The contradiction", tex: "R \\in R \\iff R \\notin R" },
      { name: "Separation (ZFC)", tex: "\\{\\, x \\in A \\mid \\varphi(x) \\,\\}" },
    ],
    keyIdeas: [
      "Naive comprehension said any property defines a set. Russell's set shows this leads to a contradiction.",
      "The paradox is the same diagonal trick that Cantor used to show no list covers all subsets.",
      "Modern set theory limits set formation (ZFC) or sorts objects into levels (type theory).",
      "Russell found it in 1901, wrote to Frege in 1902 and published it in 1903.",
    ],
    pitfalls: [
      "It is not just a word puzzle. It is a flaw in a natural rule for forming collections.",
      "ZFC does not prove itself consistent. It only blocks this particular derivation.",
    ],
  },
  glossary: [
    { term: "Russell's paradox", plain: "The contradiction that arises from the set of all sets that are not members of themselves.", definition: "The statement that $R = \\{x \\mid x \\notin x\\}$ satisfies $R \\in R \\iff R \\notin R$, so naive comprehension is inconsistent.", origin: "Found by Bertrand Russell in 1901, published in 1903." },
    { term: "naive comprehension", plain: "The rule that any property you can state defines a set of the things that have it.", definition: "The principle that for every formula $\\varphi(x)$ there is a set $\\{x \\mid \\varphi(x)\\}$." },
    { term: "axiom of separation", plain: "The rule that lets you pick out the members of an existing set that have a given property.", definition: "For every set $A$ and property $\\varphi$, the collection $\\{x \\in A \\mid \\varphi(x)\\}$ is a set.", etymology: "Zermelo's German name was Aussonderung, from aussondern, 'to single out'.", origin: "Ernst Zermelo, 1908." },
    { term: "type theory", plain: "A system that sorts objects into levels so that a set can only contain things from lower levels.", definition: "A foundation in which every object has a type, and membership is only allowed between adjacent levels.", origin: "Developed by Bertrand Russell, 1903 to 1910." },
  ],
});
