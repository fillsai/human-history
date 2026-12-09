import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "boolean-logic",
  title: "Boolean Algebra",
  strand: "logic",
  era: "enlightenment",
  year: 1847,
  yearNote: "Boole, The Mathematical Analysis of Logic, 1847.",
  origin: "George Boole",
  prerequisites: ["aristotle-logic", "symbolic-algebra"],
  difficulty: 3,
  summary: "Logic as algebra of 0 and 1.",
  minutes: 28,
  objectives: [
    "Explain how true and false can be written as 1 and 0 so that logic follows algebra.",
    "Compute AND, OR and NOT of statements using multiplication and subtraction.",
    "Use the algebra to check a law of logic such as De Morgan's law.",
  ],
  lesson: md`
> **In simple words.** George Boole showed that reasoning can be done like algebra. Let 1 stand for true and 0 stand for false. Then AND works like multiplication, and NOT $x$ works like $1 - x$. His book of 1847 began this idea.

## Logic with letters

Since Aristotle, logic was written in words. A chain of "if this, then that" sentences is hard to check when it gets long. Algebra solved a similar problem for numbers. Boole asked whether logic could use algebra too.

Take a statement that is either true or false, such as "the lamp is on". We give it a letter, say $x$. Then we give it a value: $x = 1$ if the statement is true and $x = 0$ if it is false.

Be careful here. The symbols 1 and 0 are not the usual numbers of counting in this setting. They are only labels for true and false. We just happen to be allowed to add and multiply them.

## AND is multiplication

Take two statements, $x$ and $y$. The statement "$x$ AND $y$" is true only when both are true. Now multiply:

| $x$ | $y$ | $x \cdot y$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

The product is 1 exactly when both are 1. So AND is just multiplication.

Think of two light switches in a row. The lamp lights only when both switches are on. If switch $x$ is on (1) and switch $y$ is off (0), then $1 \cdot 0 = 0$ and the lamp stays dark.

## NOT is one minus

The statement "NOT $x$" is true when $x$ is false, and false when $x$ is true. The algebra for that is

$$\text{NOT } x = 1 - x.$$

If $x = 1$, then $1 - x = 0$. If $x = 0$, then $1 - x = 1$. It flips the value.

## OR from the other two

"$x$ OR $y$" is true when at least one of them is true. This includes the case when both are true. Plain addition does not quite work, since $1 + 1 = 2$, which is not a label we allow. Fix it by taking away the overlap:

$$x \text{ OR } y = x + y - xy.$$

Check the cases. With $x = 1$ and $y = 1$ we get $1 + 1 - 1 = 1$. With $x = 1$ and $y = 0$ we get $1 + 0 - 0 = 1$. With both 0 we get 0.

## A worked example

Let $x$ be true (1) and $y$ be false (0). Work out "$x$ AND (NOT $y$)".

- NOT $y$ is $1 - 0 = 1$.
- Then $x$ AND (NOT $y$) is $1 \cdot 1 = 1$.

So the statement is true. Now a harder one. Let $x = 1$, $y = 1$ and $z = 0$. Is "($x$ AND $y$) OR $z$" true?

- $x$ AND $y$ is $1 \cdot 1 = 1$.
- OR with $z$: $1 + 0 - 1\cdot 0 = 1$.

It is true. Notice that you never needed words. You only did arithmetic.

> **Try it.** Let $x = 1$ and $y = 0$. Work out "NOT ($x$ AND $y$)". You should get 1. Then try $x = 1$ and $y = 1$, and you should get 0.

## A law you can check by algebra

One law says: "NOT ($x$ AND $y$)" means the same as "(NOT $x$) OR (NOT $y$)". Let us check it with algebra.

The left side is $1 - xy$. For the right side, put $a = 1 - x$ and $b = 1 - y$. Then $a + b - ab$ is

$$(1-x) + (1-y) - (1-x)(1-y) = 2 - x - y - (1 - x - y + xy) = 1 - xy.$$

Both sides are the same, so the law holds. This is the kind of check Boole had in mind. It works the same way for every choice of values.

## Why it mattered

Boole believed that the laws of thought could be put in mathematical form. A century later, his algebra became the language of computer circuits. A switch is on or off, and a wire carries a high or low signal. Claude Shannon showed in 1937 that networks of switches follow the same rules.

:::detailed
### What Boole actually did

George Boole (1815 to 1864) was an English mathematician who taught at Queen's College, Cork. His short book *The Mathematical Analysis of Logic* appeared in 1847. A longer work, *An Investigation of the Laws of Thought*, followed in 1854. In 1847 Augustus De Morgan also published a major book on logic, and the two men's work is often discussed together.

Boole first worked with **classes**, meaning collections of things. If $x$ is the class of red things and $y$ is the class of round things, then $xy$ is the class of things that are both. The symbol 1 is the class of everything and 0 is the class with nothing in it. The reading of 1 and 0 as true and false is how the system is usually presented today. Boole reached it by treating propositions through the times when they hold, so the two readings are closely linked.

### The one special law

Ordinary algebra has the rule $x \cdot x = x^2$. Boole's algebra adds the law $x^2 = x$. Only 0 and 1 solve $x^2 = x$, which is why it forces the values to be true or false. Rewriting it gives $x(1 - x) = 0$. In words: nothing is both $x$ and NOT $x$. This is a version of the law of non-contradiction from Aristotle.

Boole's own "+" was careful. He used it for joining classes that do not overlap. The formula $x + y - xy$ for OR is the modern, inclusive form, which later logicians such as Jevons and Peirce moved toward. For the exclusive "one or the other but not both" we get $x + y - 2xy$, which is $x + y$ with the overlap removed twice.

### De Morgan's laws

The law we checked has a partner: NOT ($x$ OR $y$) equals (NOT $x$) AND (NOT $y$). In algebra, $1 - (x + y - xy) = (1-x)(1-y)$, since expanding the right side gives $1 - x - y + xy$. Both laws are named after De Morgan, who stated them in the 1840s. Versions in words are much older and appear in medieval logic.

### From algebra to circuits

In his 1937 master's thesis (published 1938), Claude Shannon showed that series switches act as AND and parallel switches act as OR. Any such network can be simplified using the laws of this algebra. That link is why people speak of "Boolean" logic in hardware and software today. Predicates and quantifiers, which need more than this algebra, came later with Frege.
:::

## Quick check

1. Let $x = 1$ and $y = 0$. What is $x$ AND $y$? ||| It is $1 \cdot 0 = 0$, which is false.
2. What is NOT $x$ if $x = 0$? ||| $1 - 0 = 1$, so it is true.
3. Let $x = 1$ and $y = 1$. What is $x$ OR $y$ using $x + y - xy$? ||| $1 + 1 - 1 = 1$, so it is true.
`,
  problems: [
    {
      id: "boolean-logic-and-not",
      kind: "numeric",
      level: 1,
      prompt: md`Let $x = 1$ (true) and $y = 0$ (false). Compute $x \text{ AND } (\text{NOT } y)$ using multiplication and $1 - y$.`,
      answer: 1,
      hints: ["First compute NOT $y$ as $1 - y$.", "Then multiply by $x$."],
      solution: md`NOT $y = 1 - 0 = 1$. So $x \cdot 1 = 1\cdot 1 = 1$, which is true.`,
    },
    {
      id: "boolean-logic-and-meaning",
      kind: "choice",
      level: 1,
      prompt: md`With 1 for true and 0 for false, which arithmetic operation matches "$x$ AND $y$"?`,
      options: ["Adding $x + y$", "Multiplying $x \\cdot y$", "Subtracting $x - y$", "Taking $1 - x - y$"],
      correct: 1,
      hints: ["When is the answer 1? Test all four pairs of 0 and 1."],
      solution: md`The product $xy$ is 1 only when both $x$ and $y$ are 1, just like AND. The sum $x+y$ can be 2, and the others can be negative.`,
    },
    {
      id: "boolean-logic-or-value",
      kind: "numeric",
      level: 2,
      prompt: md`Let $x = 1$, $y = 1$ and $z = 0$. Compute $(x \text{ AND } y) \text{ OR } z$, using $a \text{ OR } b = a + b - ab$.`,
      answer: 1,
      hints: ["First compute $x \\cdot y$.", "Then use the OR formula with $a = xy$ and $b = z$."],
      solution: md`$xy = 1$. Then $1 + 0 - 1\cdot 0 = 1$, which is true.`,
    },
    {
      id: "boolean-logic-or-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write "$x$ OR $y$" as an algebra expression in $x$ and $y$. Use the version that is 1 when both are 1.`,
      answer: "x+y-x*y",
      variables: ["x", "y"],
      hints: ["Adding gives 2 when both are 1.", "Subtract the overlap $xy$."],
      solution: md`$x \text{ OR } y = x + y - xy$. Check: with $x=y=1$ it is $1+1-1=1$.`,
    },
    {
      id: "boolean-logic-de-morgan",
      kind: "choice",
      level: 2,
      prompt: md`Which statement always has the same truth value as NOT ($x$ AND $y$)?`,
      options: [
        "(NOT $x$) AND (NOT $y$)",
        "$x$ OR $y$",
        "NOT $x$ AND $y$, meaning (NOT $x$) AND $y$",
        "(NOT $x$) OR (NOT $y$)",
      ],
      correct: 3,
      hints: ["NOT ($x$ AND $y$) is $1 - xy$.", "Test $x = 1$, $y = 0$ on each option."],
      solution: md`NOT ($x$ AND $y$) is $1 - xy$, and $(1-x)+(1-y)-(1-x)(1-y)=1-xy$ as well. The first option fails at $x=1,y=0$: it gives 0, but NOT ($1\cdot0$) is 1.`,
    },
    {
      id: "boolean-logic-not-and-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`Write "NOT ($x$ AND $y$)" as an algebra expression in $x$ and $y$.`,
      answer: "1-x*y",
      variables: ["x", "y"],
      hints: ["AND is $xy$.", "NOT of a value $v$ is $1 - v$."],
      solution: md`AND gives $xy$, and NOT turns it into $1 - xy$.`,
    },
    {
      id: "boolean-logic-count",
      kind: "numeric",
      level: 3,
      prompt: md`Among the 8 ways to give $x$, $y$, $z$ each a value of 0 or 1, how many make "$x$ AND ($y$ OR $z$)" true?`,
      answer: 3,
      hints: ["$x$ must be 1.", "Count the pairs $(y, z)$ that are not both 0."],
      solution: md`We need $x = 1$. Of the four pairs $(y,z)$, three have at least one 1: $(0,1)$, $(1,0)$, $(1,1)$. So 3 assignments work.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "AND", tex: "x\\wedge y = xy" },
      { name: "NOT", tex: "\\neg x = 1 - x" },
      { name: "OR", tex: "x\\vee y = x + y - xy" },
      { name: "Boole's special law", tex: "x^2 = x \\iff x(1-x)=0" },
      { name: "De Morgan's laws", tex: "\\neg(x\\wedge y)=\\neg x\\vee\\neg y,\\quad \\neg(x\\vee y)=\\neg x\\wedge\\neg y" },
    ],
    keyIdeas: [
      "Write true as 1 and false as 0; then logic follows algebra.",
      "AND is multiplication, NOT is $1 - x$, and OR is $x + y - xy$.",
      "Laws of logic can be checked by algebra or by trying all 0 and 1 values.",
    ],
    pitfalls: [
      "OR is not plain addition: $1 + 1$ must give 1, not 2.",
      "The symbols 1 and 0 here are labels for true and false, not counting numbers.",
    ],
  },
  glossary: [
    { term: "Boolean algebra", plain: "The algebra of true and false, where 1 means true and 0 means false.", definition: "A system of values 0 and 1 with operations AND, OR and NOT that obey laws such as x^2 = x and De Morgan's laws.", origin: "Based on the work of George Boole, 1847 and 1854; named after him." },
    { term: "truth value", plain: "The label true or false that a statement has.", definition: "One of the two values, true (1) or false (0), assigned to a statement." },
    { term: "De Morgan's laws", plain: "Two rules that tell you how NOT changes AND into OR and OR into AND.", definition: "NOT (x AND y) = (NOT x) OR (NOT y), and NOT (x OR y) = (NOT x) AND (NOT y).", origin: "Named after Augustus De Morgan, who stated them in the 1840s; older versions in words exist." },
    { term: "logic gate", plain: "A tiny electronic part that does AND, OR or NOT on signals.", definition: "A circuit element that computes a Boolean operation on its input signals." },
  ],
});
