import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "frege-predicate-logic",
  title: "Predicate Logic",
  strand: "logic",
  era: "rigor",
  year: 1879,
  yearNote: "Begriffsschrift, 1879.",
  origin: "Gottlob Frege",
  prerequisites: ["boolean-logic","aristotle-logic"],
  difficulty: 4,
  summary: "Quantifiers and formal proofs.",
  minutes: 35,
  objectives: [
    "Explain what quantifiers are and why the order of 'for every' and 'there is' matters.",
    "Compute whether quantified statements are true over a small domain.",
    "Use the negation rules to turn 'not for every' into 'there is a counterexample'.",
  ],
  lesson: md`
> **In simple words.** Frege's 1879 book gave logic a full written language. Its key new tools are the words "for every" and "there is", known as quantifiers. They can be stacked, so you can say that every number has a bigger one. With a fixed list of rules for writing proofs, a proof could be checked step by step like a sum.

## What older logic could not say

Aristotle's logic, which you met earlier, handles patterns like "All men are mortal" and "Some men are Greek". Each sentence has one subject and one property. That works for many everyday arguments. But real mathematics has sentences like this one: "For every number there is a bigger number". Such a sentence has layers, and Aristotle's patterns have no way to build it.

In 1879 the German mathematician Gottlob Frege published a short book called the Begriffsschrift ("concept-script"). In it he built a precise written language for reasoning. He wanted mathematics to rest on logic with no gaps. Every step of a proof would be spelled out, so nothing could hide in "it is obvious".

## Predicates and quantifiers

A **predicate** (a statement with a blank in it) is written like $P(x)$. For example, $P(x)$ could mean "$x$ is even". Put in $x = 4$ and you get a statement that is true. Put in $x = 7$ and you get a false one.

The two tools that turn a blank into a full statement are the **quantifiers**.

- $\forall x\, P(x)$ reads "for every $x$, $P(x)$". The symbol $\forall$ is an upside-down A for "all".
- $\exists x\, P(x)$ reads "there is an $x$ with $P(x)$". The symbol $\exists$ is a backwards E for "exists".

We always say where $x$ comes from. That collection is called the **domain**. Take the domain $\{1,2,3,4,5,6\}$ and let $P(x)$ mean "$x$ is even". Then $\exists x\,P(x)$ is true because $2$ works. But $\forall x\,P(x)$ is false, because $1$ fails.

Frege's own pages used a strange two-dimensional drawing, not these symbols. The $\forall$ and $\exists$ signs came in later, from other logicians in the following decades.

## Stacking quantifiers: order matters

Now use a predicate with two blanks. Let $L(x,y)$ mean "$y$ is the mother of $x$". Compare two sentences.

- $\forall x\,\exists y\; L(x,y)$: everyone has a mother. This is true.
- $\exists y\,\forall x\; L(x,y)$: there is one person who is everybody's mother. This is false.

The same symbols in a different order say very different things. In the first, the mother $y$ may change from person to person. In the second, one single $y$ has to work for everyone.

Numbers show it too. Over the domain of all counting numbers $0, 1, 2, \ldots$ let $G(x,y)$ mean "$y > x$".

- $\forall x\,\exists y\; (y > x)$ is true: whatever $x$ you pick, take $y = x+1$.
- $\exists y\,\forall x\; (y > x)$ is false: no single $y$ is bigger than every number, including itself.

> **Try it.** Say in words what $\exists x\,\forall y\,(x \le y)$ means over the counting numbers $0, 1, 2, \ldots$. Is it true? Which $x$ would you pick?

## Negating a quantified statement

How do you show "every swan is white" is false? You need only find one black swan. This is the pattern.

$$\neg\,\forall x\,P(x) \ \text{ is the same as } \ \exists x\,\neg P(x),$$
$$\neg\,\exists x\,P(x) \ \text{ is the same as } \ \forall x\,\neg P(x).$$

The sign $\neg$ means "not". So the opposite of "for every" is "there is a counterexample". The opposite of "there is" is "for every, it fails".

Worked example. The statement "every number in $\{2,3,5,7\}$ is odd" is false. Its negation is "there is a number in the list that is not odd". That is true, because of $2$.

## Rules for checking proofs

Frege also set out a small, fixed list of rules for moving from one line of a proof to the next. One of them is **modus ponens**: from "$A$" and "if $A$ then $B$", conclude "$B$". Another lets you go from a statement about an arbitrary $x$ to "for every $x$". Because the rules are fixed and look only at the shape of the lines, a proof can be checked step by step, like a sum. In principle a machine could do the checking.

## What came after

Frege hoped to build all of arithmetic from logic. In 1902 Bertrand Russell wrote to him that the system in Frege's later book had a contradiction. Frege's project failed in its original form. But his language was kept, and it became the standard way to state mathematics. It sits under the logic of computers, proof checkers and the modern study of what can be proved.

:::detailed
### A closer look

**Syntax and meaning.** Modern first-order logic builds formulas from predicate symbols, variables, the connectives $\neg, \land, \lor, \to$ and the quantifiers $\forall, \exists$. A formula is true or false in a structure, which is a domain plus a meaning for each symbol. The statement $\forall x\,\exists y\,(y>x)$ is true in the structure of the natural numbers with the usual order. In the structure $\{0,1,2,3\}$ with the usual order it is false, because $x=3$ has no bigger partner.

**Why order matters, precisely.** From $\exists y\,\forall x\,R(x,y)$ you can always derive $\forall x\,\exists y\,R(x,y)$, but not the other way. A single $y$ working for all $x$ certainly gives a $y$ for each $x$. The reverse fails with $R(x,y)$ meaning $y>x$ over the naturals. Allowing the choice to depend on $x$ is exactly the difference. This pattern is the same as the one in the definition of a limit, where swapping quantifiers gives a different concept.

**Duality.** The two negation rules above show $\forall$ and $\exists$ are linked in the way "and" and "or" are linked by De Morgan's laws. Over a finite domain $\{d_1,\dots,d_n\}$, $\forall x\,P(x)$ means $P(d_1)\land\cdots\land P(d_n)$ and $\exists x\,P(x)$ means $P(d_1)\lor\cdots\lor P(d_n)$.

**What Frege's book contained.** The Begriffsschrift gave a formal language with a logic of conditionals and negation and with quantifiers, and a short list of inference rules. Frege's calculus also allowed quantifying over properties, which makes it a form of second-order logic. It is often regarded as the first formal system of this kind. In the same period Charles Sanders Peirce and his students independently developed quantifier notation, so the credit for the idea is shared. The Begriffsschrift was not widely read at first, and its odd diagram notation is not used today.

**Completeness and limits.** In 1929 Kurt Gödel proved the completeness theorem for first-order logic: every statement true in all structures can be proved by the standard rules. In 1936 Church and Turing showed there is no general procedure that decides which first-order statements are provable. So proofs can be checked mechanically, but finding them cannot be fully automated.

**Russell's paradox.** The contradiction Russell found in 1902 came from Frege's Basic Law V in the Grundgesetze der Arithmetik, which says that two properties have the same extension (the collection of things with that property) exactly when they apply to the same things. It lets you form "the collection of all collections that are not members of themselves". The Begriffsschrift of 1879 did not contain that law.
:::

## Quick check

1. Over the domain $\{1,2,3\}$, is $\forall x\,(x > 1)$ true? ||| No. The value $x = 1$ is a counterexample.
2. Write the negation of "there is a prime number that is even" without using "not" in front of a quantifier ||| Every prime number is odd (that is, not even). This is the negation rule for $\exists$, and it is false because $2$ is an even prime.
3. Does $\forall x\,\exists y\,(y > x)$ mean the same as $\exists y\,\forall x\,(y > x)$ over the counting numbers? ||| No. The first is true, since $y = x+1$ works. The second is false, because no single number is bigger than every number.
`,
  problems: [
    {
      id: "frege-predicate-logic-order",
      kind: "choice",
      level: 2,
      prompt: md`Over the counting numbers $0, 1, 2, \ldots$, which statement is TRUE?`,
      options: [
        "$\\exists y\\,\\forall x\\,(y > x)$",
        "$\\forall x\\,\\exists y\\,(y > x)$",
        "$\\exists x\\,\\forall y\\,(y > x)$",
        "$\\forall x\\,\\forall y\\,(y > x)$",
      ],
      correct: 1,
      hints: ["For the first option, could one $y$ beat every $x$, including itself?", "Try $y = x + 1$."],
      solution: md`The option $\forall x\,\exists y\,(y>x)$ is true: take $y = x+1$. Option 1 fails since no $y$ exceeds itself. Option 3 fails since $y=x$ gives a counterexample. Option 4 fails with $x=y$.`,
    },
    {
      id: "frege-predicate-logic-negate",
      kind: "choice",
      level: 1,
      prompt: md`What is the negation of $\forall x\,P(x)$?`,
      options: [
        "$\\forall x\\,\\neg P(x)$",
        "$\\neg\\exists x\\,\\neg P(x)$",
        "$\\exists x\\,\\neg P(x)$",
        "$\\exists x\\,P(x)$",
      ],
      correct: 2,
      hints: ["How do you disprove 'every swan is white'?"],
      solution: md`To show "for every $x$, $P(x)$" is false, one counterexample is enough. So the negation is $\exists x\,\neg P(x)$.`,
    },
    {
      id: "frege-predicate-logic-count-primes",
      kind: "numeric",
      level: 1,
      prompt: md`Domain $\{1,2,\ldots,10\}$. Let $P(x)$ mean "$x$ is prime". For how many values of $x$ is $P(x)$ true?`,
      answer: 4,
      hints: ["Is 1 a prime?"],
      solution: md`The primes up to 10 are $2, 3, 5, 7$, so there are $4$. The number $1$ is not prime.`,
    },
    {
      id: "frege-predicate-logic-squares",
      kind: "numeric",
      level: 2,
      prompt: md`Domain $\{1,2,\ldots,20\}$. Let $Q(x)$ be the statement $\exists y\,(y\cdot y = x)$ with $y$ a counting number. For how many $x$ in the domain is $Q(x)$ true?`,
      answer: 4,
      hints: ["Which numbers up to 20 are perfect squares?"],
      solution: md`$Q(x)$ holds exactly for perfect squares: $1, 4, 9, 16$. The next square, $25$, is outside the domain. So the count is $4$.`,
    },
    {
      id: "frege-predicate-logic-pairs",
      kind: "symbolic",
      level: 3,
      prompt: md`Domain $\{1,2,\ldots,n\}$. The statement $x<y$ is true for some pairs $(x,y)$. Write, in terms of $n$, how many pairs $(x,y)$ in the domain have $x<y$.`,
      answer: "n(n-1)/2",
      variables: ["n"],
      hints: ["There are $n^2$ ordered pairs in total.", "Remove the $n$ pairs with $x=y$, then split the rest into $x<y$ and $x>y$."],
      solution: md`There are $n^2$ ordered pairs. Of these, $n$ have $x = y$. The remaining $n^2 - n$ split evenly between $x<y$ and $x>y$. So the count is $\dfrac{n^2-n}{2} = \dfrac{n(n-1)}{2}$. For $n=3$: $(1,2),(1,3),(2,3)$, which is $3$.`,
    },
    {
      id: "frege-predicate-logic-translate",
      kind: "choice",
      level: 1,
      prompt: md`Let $S(x)$ mean "$x$ is a square number" and $E(x)$ mean "$x$ is even". Which formula says "some square number is even"?`,
      options: [
        "$\\forall x\\,(S(x)\\to E(x))$",
        "$\\exists x\\,(S(x)\\land E(x))$",
        "$\\exists x\\,(S(x)\\to E(x))$",
        "$\\forall x\\,(S(x)\\land E(x))$",
      ],
      correct: 1,
      hints: ["'Some' needs a witness that has BOTH properties."],
      solution: md`"Some square is even" claims there is an $x$ that is a square and even, which is $\exists x\,(S(x)\land E(x))$. The conditional version in option 3 is too weak: it is true as soon as one non-square exists.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Universal quantifier", tex: "\\forall x\\,P(x)", note: "For every x in the domain, P(x) holds." },
      { name: "Existential quantifier", tex: "\\exists x\\,P(x)", note: "For at least one x in the domain, P(x) holds." },
      { name: "Negation rules", tex: "\\neg\\forall x\\,P(x)\\equiv\\exists x\\,\\neg P(x),\\qquad \\neg\\exists x\\,P(x)\\equiv\\forall x\\,\\neg P(x)" },
      { name: "Order of quantifiers", tex: "\\exists y\\,\\forall x\\,R(x,y)\\ \\Rightarrow\\ \\forall x\\,\\exists y\\,R(x,y)" },
    ],
    keyIdeas: [
      "A predicate becomes a statement once each blank is bound by a quantifier or given a value.",
      "Order matters: for every x there is a y is not the same as there is a y for every x.",
      "Negating flips the quantifier and negates the inside.",
    ],
    pitfalls: [
      "Do not swap quantifiers freely; only the one direction in the sheet is always valid.",
      "Say 'some A is B' with and, not with if-then.",
      "Always state the domain: truth can change with it.",
    ],
  },
  glossary: [
    { term: "quantifier", plain: "A phrase such as 'for every' or 'there is' that says how many things a statement is about.", definition: "A symbol, $\\forall$ or $\\exists$, that binds a variable over a domain.", etymology: "Latin quantus, 'how much, how many'." },
    { term: "predicate", plain: "A statement with a blank in it that becomes true or false once the blank is filled.", definition: "A property or relation $P(x)$ of objects in a domain.", etymology: "Latin praedicare, 'to proclaim, to declare'." },
    { term: "Begriffsschrift", plain: "Frege's 1879 book that set out a precise written language for logic.", definition: "German for 'concept-script': Gottlob Frege's formal language for pure thought, published at Halle in 1879.", etymology: "German Begriff, 'concept' + Schrift, 'writing'." },
    { term: "logical domain", plain: "The collection of things that the words 'for every' and 'there is' talk about.", definition: "The non-empty set over which the variables of a formula range." },
  ],
});
