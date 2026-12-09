import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "peano-axioms",
  title: "Peano Axioms",
  strand: "logic",
  era: "rigor",
  year: 1889,
  yearNote: "Peano, 1889 (Dedekind published a similar set in 1888).",
  origin: "Giuseppe Peano",
  prerequisites: ["arithmetic-basics","al-karaji-induction"],
  difficulty: 3,
  summary: "Arithmetic from first principles.",
  minutes: 30,
  objectives: [
    "Explain what each of the Peano axioms says about the counting numbers.",
    "Compute sums and products using only the successor rules.",
    "Use the induction axiom to prove a simple formula for all numbers.",
  ],
  lesson: md`
> **In simple words.** Peano's axioms (starting rules accepted without proof) describe the counting numbers using almost nothing. There is a first number, and every number has exactly one next number. A final rule says that anything which starts true and passes along from each number to the next is true for all.

## What do we really need to know about numbers?

You have used numbers all your life. But what must be true of them so that all of arithmetic works? By the late 1800s mathematicians wanted a short, exact list. They wanted every fact about adding and multiplying to follow from that list, with no hidden assumptions.

The Italian mathematician Giuseppe Peano published such a list in 1889. The German mathematician Richard Dedekind had published a very similar one in 1888, and Peano said he had used Dedekind's work. So the credit is shared, though the list carries Peano's name.

## The rules

We use two ideas and no others: a starting number, written $0$, and a "next number" operation. The next number after $n$ is called the **successor** of $n$, written $S(n)$. In everyday terms, $S(n)$ is just $n+1$, but we do not assume that yet.

Here are the rules, in modern form.

1. $0$ is a number.
2. Every number $n$ has exactly one successor $S(n)$, and it is also a number.
3. $0$ is not the successor of any number.
4. Different numbers have different successors. If $S(m) = S(n)$ then $m = n$.
5. **Induction** (proving a claim for every number from a start and a step). Suppose a property is true of $0$. Suppose also that whenever it is true of $n$, it is true of $S(n)$. Then it is true of every number.

Peano's own list began at 1, not 0, and it also had rules about equality. Many books today start at 0 because it makes the sums neater.

## Picture: a line of dominoes

Rule 5 is the dominoes rule. If the first domino falls, and each falling domino knocks over the next, then every domino falls. Rules 1 to 4 say the dominoes stand in one endless row. They never loop back and never branch.

Why do we need rules 3 and 4? Picture a clock with the numbers $0,1,2,3,4$, where the successor of $4$ is $0$ again. Rules 1, 2 and 5 still hold there. But rule 3 fails, because $0$ is a successor. So rule 3 rules out the clock. Rule 4 rules out a path that starts at $0$ and then joins back to itself later.

## Building adding from successors

The names $1, 2, 3$ are short for $S(0)$, $S(S(0))$, $S(S(S(0)))$. Now we can define addition by two rules.

- $a + 0 = a$.
- $a + S(b) = S(a + b)$.

**Worked example: $2 + 3$.** Write $3 = S(2)$, then $2 = S(1)$, and so on.

$$2 + 3 = 2 + S(2) = S(2+2) = S(2 + S(1)) = S(S(2+1)) = S(S(2 + S(0))) = S(S(S(2+0))) = S(S(S(2))).$$

That is $S(S(S(2))) = 5$. So $2+3 = 5$ follows from the rules alone.

Multiplication is defined the same way:

- $a \cdot 0 = 0$.
- $a \cdot S(b) = a\cdot b + a$.

For example, $3 \cdot 2 = 3\cdot S(1) = 3\cdot 1 + 3 = (3\cdot 0 + 3) + 3 = 0 + 3 + 3 = 6$.

## Using the induction rule

Here is how rule 5 proves something for all numbers at once. Let us show that $0 + n = n$ for every $n$. Note that the rule $a + 0 = a$ gives $n + 0 = n$, but not yet $0 + n = n$.

1. **Start.** For $n = 0$ we need $0 + 0 = 0$. This is the first addition rule.
2. **Pass along.** Assume $0 + n = n$. Then $0 + S(n) = S(0 + n) = S(n)$, by the second addition rule and the assumption.

Both steps hold, so rule 5 says $0 + n = n$ for every number $n$. 

> **Try it.** Use the same two-step plan to show that the sum $1 + 2 + \cdots + n$ equals $\dfrac{n(n+1)}{2}$. Check that it holds for $n = 1$, then see what happens when you add the next term $n+1$.

:::detailed
### A closer look

**Models.** A structure with a starting element and a successor operation that obeys all five rules is called a model of the axioms. The ordinary counting numbers are one model. Dedekind proved in 1888 that, when induction is stated for every property of numbers (a statement about all subsets of the numbers), any two models are copies of each other. This is called categoricity (having only one model up to renaming). He also proved that functions can be defined by recursion (a rule that builds a value from the previous one), which justifies the definitions of $+$ and $\cdot$ above.

**First-order Peano arithmetic.** Today "Peano arithmetic" usually means a version in the language of first-order logic. Induction becomes a separate axiom for each property that can be written in that language. Then the theory is weaker in one way: there are strange "nonstandard" models that contain extra numbers larger than every ordinary number. This follows from the compactness theorem. That is the price of a system whose proofs a computer can check.

**Gödel.** In 1931 Kurt Gödel showed that, if first-order Peano arithmetic is consistent (does not prove a contradiction), there are statements about numbers that it can neither prove nor refute. This is the first incompleteness theorem. It applies to any consistent, mechanically checkable system strong enough to do arithmetic, not just Peano's.

**History caveats.** Peano's 1889 booklet was in Latin, titled Arithmetices principia, nova methodo exposita. It used a new symbolic notation that he had developed. Dedekind's work on the nature of numbers appeared in 1888. Peano's booklet cites Dedekind's work, so the two lists are related, not wholly independent. Earlier writers such as Grassmann (1861) had already defined addition and multiplication by recursion on the successor.

**Proof of the sum formula.** For $1+2+\cdots+n = \tfrac{n(n+1)}{2}$: at $n=1$ both sides equal 1. If it holds for $n$, then $\tfrac{n(n+1)}{2} + (n+1) = \tfrac{(n+1)(n+2)}{2}$, which is the formula for $n+1$.
:::

## Quick check

1. In Peano's rules, what is $2 + 2$ and how do you get it? ||| $2 + 2 = 2 + S(1) = S(2+1) = S(S(2+0)) = S(S(2)) = 4$.
2. Which rule is broken by a number system where $S(4) = 0$ with numbers $0,1,2,3,4$? ||| Rule 3: $0$ would then be the successor of $4$.
3. What are the two steps of an induction proof? ||| Show the property for the first number, then show that if it holds for $n$ it holds for $S(n)$.
`,
  problems: [
    {
      id: "peano-axioms-add",
      kind: "numeric",
      level: 1,
      prompt: md`Using $a + 0 = a$ and $a + S(b) = S(a+b)$, compute $2 + 3$.`,
      answer: 5,
      hints: ["Write $3$ as $S(2)$.", "Each use of the second rule moves one successor outside."],
      solution: md`$2 + 3 = S(2+2) = S(S(2+1)) = S(S(S(2+0))) = S(S(S(2))) = 5$.`,
    },
    {
      id: "peano-axioms-mult",
      kind: "numeric",
      level: 2,
      prompt: md`Using $a\cdot 0 = 0$ and $a\cdot S(b) = a\cdot b + a$, compute $3 \cdot 2$.`,
      answer: 6,
      hints: ["Write $2$ as $S(1)$, and $1$ as $S(0)$."],
      solution: md`$3\cdot 2 = 3\cdot 1 + 3$ and $3\cdot 1 = 3\cdot 0 + 3 = 3$. So $3\cdot 2 = 3 + 3 = 6$.`,
    },
    {
      id: "peano-axioms-rule3",
      kind: "choice",
      level: 1,
      prompt: md`Which rule stops the numbers $0,1,2,3$ from looping back with $S(3) = 0$?`,
      options: [
        "Every number has exactly one successor.",
        "$0$ is not the successor of any number.",
        "The induction rule.",
        "$0$ is a number.",
      ],
      correct: 1,
      hints: ["In the loop, what is $0$ the successor of?"],
      solution: md`With $S(3) = 0$, the number $0$ would be a successor. Rule 3 forbids this.`,
    },
    {
      id: "peano-axioms-injective",
      kind: "choice",
      level: 2,
      prompt: md`Take the system with numbers $0, 1, 2, \ldots$ where $S(0)=1$ and $S(n) = 2$ for every $n \ge 1$. Which rule fails?`,
      options: [
        "Rule 3: $0$ is not a successor.",
        "Rule 2: every number has one successor.",
        "Rule 4: different numbers have different successors.",
        "Rule 1: $0$ is a number.",
      ],
      correct: 2,
      hints: ["Compare $S(1)$ and $S(2)$."],
      solution: md`$S(1) = 2 = S(2)$ but $1 \ne 2$. So two different numbers share a successor, which rule 4 forbids.`,
    },
    {
      id: "peano-axioms-induction-step",
      kind: "symbolic",
      level: 2,
      prompt: md`In proving $1+2+\cdots+n = \dfrac{n(n+1)}{2}$ by induction, assume it holds for $n$. Write the sum up to $n+1$ as $\dfrac{n(n+1)}{2} + (n+1)$, then simplify it to a single expression in $n$.`,
      answer: "(n+1)(n+2)/2",
      variables: ["n"],
      hints: ["Factor out $n+1$.", "$\\tfrac n2 + 1 = \\tfrac{n+2}{2}$."],
      solution: md`$\dfrac{n(n+1)}{2} + (n+1) = (n+1)\left(\dfrac n2 + 1\right) = \dfrac{(n+1)(n+2)}{2}$. This is the formula with $n+1$ in place of $n$.`,
    },
    {
      id: "peano-axioms-power",
      kind: "numeric",
      level: 3,
      prompt: md`Define powers by $a^0 = 1$ and $a^{S(b)} = a^b \cdot a$. Compute $2^3$.`,
      answer: 8,
      hints: ["$2^3 = 2^2\\cdot 2$.", "Work down to $2^0$."],
      solution: md`$2^1 = 1\cdot 2 = 2$, $2^2 = 2\cdot 2 = 4$, $2^3 = 4\cdot 2 = 8$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Addition", tex: "a + 0 = a,\\qquad a + S(b) = S(a+b)" },
      { name: "Multiplication", tex: "a\\cdot 0 = 0,\\qquad a\\cdot S(b) = a\\cdot b + a" },
      { name: "Induction", tex: "\\bigl(P(0)\\ \\land\\ \\forall n\\,(P(n)\\Rightarrow P(S(n)))\\bigr)\\ \\Rightarrow\\ \\forall n\\,P(n)" },
    ],
    keyIdeas: [
      "Five rules: a first number, successors, 0 is not a successor, different numbers have different successors, and induction.",
      "Addition and multiplication are defined from successor by recursion; facts like 2 + 3 = 5 are then proved, not assumed.",
      "Induction has two steps: the start, and the step from n to S(n).",
    ],
    pitfalls: [
      "Peano's own list began at 1 and also had rules about equality; modern lists often start at 0.",
      "Proving the property for a few numbers is not induction; the step must work for every n.",
    ],
  },
  glossary: [
    { term: "Peano axioms", plain: "The short list of starting rules, accepted without proof, from which the arithmetic of counting numbers follows.", definition: "Rules for a first number and a successor operation, plus induction; an axiom is a statement taken as given.", etymology: "Greek axioma, 'something thought worthy', from axios, 'worthy'.", origin: "Published by Peano in 1889; Dedekind gave a similar list in 1888." },
    { term: "successor", plain: "The number that comes right after a given number.", definition: "The result $S(n)$ of the successor operation applied to $n$; informally $n+1$.", etymology: "Latin succedere, 'to come after'." },
    { term: "induction axiom", plain: "A way to prove something for all numbers by proving a first case and a step from each case to the next.", definition: "The principle that a property holding for $0$ and passing from $n$ to $S(n)$ holds for all numbers.", etymology: "Latin inducere, 'to lead in'." },
    { term: "Peano arithmetic", plain: "The theory of the counting numbers built from the Peano rules.", definition: "The system of the successor axioms, recursive definitions of $+$ and $\\cdot$, and induction, usually in first-order logic.", origin: "Named for Giuseppe Peano, who published the axioms in 1889." },
  ],
});
