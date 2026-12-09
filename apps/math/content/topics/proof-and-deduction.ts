import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "proof-and-deduction",
  title: "Proof and Deductive Reasoning",
  strand: "logic",
  era: "greece",
  year: -500,
  yearNote: "Deductive proof emerges gradually in the 6th-5th centuries BCE; the date is a convention.",
  origin: "Greek geometers",
  prerequisites: ["thales-geometry"],
  difficulty: 2,
  summary: "What counts as a proof, direct and indirect, and why Greek mathematics changed the game.",
  minutes: 25,
  objectives: [
    "Explain what makes an argument a proof and why checking examples is not enough.",
    "Compute with a counterexample to show a claim is false.",
    "Use a direct proof and a proof by contradiction on simple claims.",
  ],
  lesson: md`
> **In simple words.** A proof is a chain of steps where each step must follow from things already accepted. If no link is weak, the final claim is certain, not just likely. Greek mathematicians began to demand this. One famous trick is proof by contradiction: assume the claim is false and show that this leads to nonsense.

## Likely is not the same as certain

Suppose you test a claim on ten cases and it works every time. Are you sure it is always true? Not yet. Many claims in mathematics work for a long run of cases and then fail.

Here is a famous one. Take a whole number $n$ and compute $n^2 + n + 41$. Try a few values:

$$n=0:\ 41,\quad n=1:\ 43,\quad n=2:\ 47,\quad n=3:\ 53,\quad n=4:\ 61.$$

All of these are prime numbers (numbers above 1 that only divide by 1 and themselves). The pattern keeps working for $n = 0, 1, 2, \dots, 39$. That is forty cases in a row.

Now try $n = 40$:

$$40^2 + 40 + 41 = 1600 + 40 + 41 = 1681 = 41 \times 41.$$

So 1681 is not prime, and the pattern breaks. A single example that breaks a claim is called a **counterexample**. One counterexample is enough to kill a claim. But no number of working examples can make it certain.

That is why mathematicians want proof. A proof covers every case at once.

## What is a proof?

A proof starts from things we already accept. These are definitions and basic facts called **axioms** (starting statements we agree to accept without proof). Each step must follow from earlier ones by a rule of logic everyone accepts. The last step is the claim we wanted.

The method of getting new facts from old ones by such steps is called **deduction**. If the starting facts are true and each step is valid, the result must be true.

Think of stepping stones across a river. Every stone has to be solid and within reach of the last one. If a single stone wobbles, you cannot trust the crossing.

## A direct proof, with letters

**Claim.** The sum of two odd numbers is always even.

Trying examples such as $3 + 5 = 8$ and $7 + 9 = 16$ is a good start. But we want to cover all pairs at once, so we use letters.

An even number is a number you can write as $2k$ for a whole number $k$. An odd number is one more than an even number, so it looks like $2k + 1$.

Take two odd numbers. Write the first as $2a + 1$ and the second as $2b + 1$, where $a$ and $b$ are whole numbers. Add them:

$$(2a+1) + (2b+1) = 2a + 2b + 2 = 2(a + b + 1).$$

This is 2 times a whole number, so it is even. Since $a$ and $b$ were arbitrary, the claim holds for every pair of odd numbers. $\blacksquare$

The box at the end ($\blacksquare$) marks the end of a proof. Older books write "Q.E.D.", short for the Latin *quod erat demonstrandum*, which means "which was to be shown".

## Proof by contradiction

Sometimes the best way is the **indirect** route. Assume the claim is false. Then follow the logic until you reach something impossible. If correct steps lead to an impossible result, the starting assumption must have been wrong.

**Claim.** There is no smallest positive fraction.

Suppose there were a smallest positive fraction, and call it $f$. Now look at $\dfrac f2$. This is also a positive fraction. But it is half of $f$, so it is smaller than $f$.

That contradicts the choice of $f$ as the smallest. So no smallest positive fraction can exist. $\blacksquare$

Each step was correct, so the only weak point was the assumption. That is how the method works.

> **Try it.** Try to prove: the sum of an even number and an odd number is odd. Write the even number as $2a$ and the odd number as $2b+1$, then add.

## Why the Greeks mattered

Egyptian and Babylonian scribes gave correct rules and worked examples. Surviving texts mostly give recipes, not arguments from basic facts. In Greece, mathematicians began to give reasons that anyone could check.

This change happened slowly during the 6th and 5th centuries BCE. Historians disagree about exactly when and how. The tradition credits Thales and Pythagoras with early steps. Many scholars think the habit of argument in Greek city life helped, though that is a theory.

A great landmark is Euclid's *Elements*, written around 300 BCE in Alexandria. It lists a few starting assumptions and then proves hundreds of results, each from the earlier ones. For over two thousand years it was the model of what a proof should look like.

:::detailed
### Direct, indirect and the logic behind them

A direct proof of "if $P$ then $Q$" assumes $P$ and derives $Q$. A proof by contradiction assumes $P$ and not $Q$, and derives a statement that is false (for instance, a statement and its denial). The method depends on the law of the excluded middle: every statement is either true or false. Some modern schools of logic, such as intuitionism, do not accept this law for all statements and are cautious about contradiction proofs of existence.

A related method is proof by contrapositive. The statement "if $P$ then $Q$" is equivalent to "if not $Q$ then not $P$". Sometimes the second form is easier to prove.

### Counterexamples and quantifiers

A claim of the form "for all $n$, $S(n)$ holds" is refuted by a single $n$ where $S(n)$ fails. A claim of the form "there exists an $n$ with $S(n)$" is proved by exhibiting one. This asymmetry explains why one example proves an existence claim but never a universal claim.

The polynomial $n^2+n+41$ is due to Euler. It gives primes for $n = 0, \dots, 39$ and fails at $n = 40$ and $n = 41$. No non-constant polynomial with whole-number coefficients can give a prime for every whole number $n$, which is a theorem.

### A second contradiction proof: infinitely many primes

Euclid's proof (Elements IX.20) is usually told this way. Suppose there were only finitely many primes, $p_1, p_2, \dots, p_k$. Form $N = p_1 p_2 \cdots p_k + 1$. Dividing $N$ by any $p_i$ leaves remainder 1, so no $p_i$ divides $N$. But $N > 1$ has some prime factor. That prime is not on the list, which contradicts the assumption that the list had every prime. Euclid himself argued from "any given finite number of primes" rather than assuming all of them, a slightly different framing, but the idea is the same.

### What the historical record says

Direct evidence for early Greek proof is thin. Our main sources are Proclus (5th century CE) and later commentators, who rely on Eudemus's lost history from the 4th century BCE. Some scholars point to the Eleatic philosophers, especially Parmenides and Zeno, as the source of the indirect style of argument. Others emphasise Greek geometry itself. The question is open, so the date in this lesson is a convention.

### Limits of proof

A proof is only as good as its starting points. Euclid's list of assumptions had gaps that were fixed by Hilbert around 1899. In the 20th century Gödel showed that in any consistent formal system rich enough for arithmetic, there are true statements it cannot prove. These later results refine the Greek idea. They do not replace it.
:::

## Quick check

1. A friend says $n^2 + n + 41$ is prime for every whole number $n$, because it works for $n = 0$ to $39$. How do you show the claim is false? ||| Give a counterexample: for $n = 40$ the value is $1681 = 41 \times 41$, which is not prime.
2. In a proof by contradiction, what do you assume at the start? ||| You assume the claim you want to prove is false, then show this leads to something impossible.
3. Why is checking many examples not a proof? ||| A claim can work for many cases and still fail for a later one. A proof covers every case at once.
`,
  problems: [
    {
      id: "proof-and-deduction-euler-3",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $n^2 + n + 41$ for $n = 5$.`,
      answer: 71,
      hints: ["Compute $5^2 = 25$ first.", "Then add 5 and 41."],
      solution: md`$5^2 + 5 + 41 = 25 + 5 + 41 = 71$. The number 71 is prime, so the pattern still holds at $n=5$.`,
    },
    {
      id: "proof-and-deduction-counterexample",
      kind: "numeric",
      level: 2,
      prompt: md`The claim "$n^2 + n + 41$ is prime for every whole number $n \ge 0$" is false. Find the smallest $n \ge 0$ that is a counterexample.`,
      answer: 40,
      hints: ["The first 40 values, from $n=0$ to $n=39$, are all prime.", "Try $n = 40$ and factor the result."],
      solution: md`For $n = 40$ we get $1600 + 40 + 41 = 1681 = 41^2$, which is not prime. It is known that all values for $n = 0, \dots, 39$ are prime, so 40 is the smallest counterexample.`,
    },
    {
      id: "proof-and-deduction-odd-sum",
      kind: "symbolic",
      level: 2,
      prompt: md`Two odd numbers are written $2a+1$ and $2b+1$. Write their sum in the form $2\times(\text{something})$. What is the expression in brackets, in terms of $a$ and $b$?`,
      answer: "a+b+1",
      variables: ["a", "b"],
      hints: ["Add the two expressions.", "Factor out the 2."],
      solution: md`$(2a+1)+(2b+1) = 2a+2b+2 = 2(a+b+1)$. The bracket is $a+b+1$, so the sum is even.`,
    },
    {
      id: "proof-and-deduction-which-proof",
      kind: "choice",
      level: 1,
      prompt: md`Which of these is a proof that the sum of two odd numbers is always even?`,
      options: [
        "We tested $1+3$, $5+7$ and $9+11$, and all sums were even.",
        "Write the numbers as $2a+1$ and $2b+1$; their sum is $2(a+b+1)$, which is even.",
        "Most people agree the sum is even, so it must be true.",
        "A computer checked a million pairs and found no failures.",
      ],
      correct: 1,
      hints: ["A proof must cover every possible pair."],
      solution: md`Only the second option covers all odd numbers at once, using letters. Examples, popular agreement and even a huge number of checks leave open the chance of a failure elsewhere.`,
    },
    {
      id: "proof-and-deduction-contradiction-start",
      kind: "choice",
      level: 2,
      prompt: md`You want to prove by contradiction that there is no largest whole number. What do you assume first?`,
      options: [
        "That there is a largest whole number, call it $N$.",
        "That there are infinitely many whole numbers.",
        "That $N+1$ is smaller than $N$.",
        "That every whole number is even.",
      ],
      correct: 0,
      hints: ["You assume the opposite of what you want to show."],
      solution: md`Assume a largest whole number $N$ exists. Then $N+1$ is a whole number larger than $N$, a contradiction. So no largest whole number exists.`,
    },
    {
      id: "proof-and-deduction-false-claim",
      kind: "choice",
      level: 3,
      prompt: md`Which single example disproves the claim "every prime number is odd"?`,
      options: ["3", "9", "15", "2"],
      correct: 3,
      hints: ["You need a prime that is not odd."],
      solution: md`The number 2 is prime and even, so it is a counterexample. The numbers 9 and 15 are odd but not prime, and 3 is an odd prime that fits the claim.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Even number", tex: "2k,\\ k \\text{ a whole number}" },
      { name: "Odd number", tex: "2k+1,\\ k \\text{ a whole number}" },
      { name: "Euler's prime-looking expression", tex: "n^2+n+41 \\ (\\text{prime for } n=0,\\dots,39;\\ \\text{not for } n=40)" },
    ],
    keyIdeas: [
      "Examples can suggest a claim but never prove it; one counterexample can disprove it.",
      "A proof is a chain of steps, each following from accepted starting facts or earlier steps.",
      "Proof by contradiction assumes the claim is false and derives something impossible.",
    ],
    pitfalls: [
      "Do not treat many working examples as a proof.",
      "Using letters means they must stand for any number, not one special number.",
      "Contradiction proofs show the assumption failed; check that the contradiction is real.",
    ],
  },
  glossary: [
    {
      term: "Deductive reasoning",
      plain: "Drawing conclusions that must be true if the starting facts are true, by steps of logic.",
      definition: "Reasoning in which the conclusion follows necessarily from the premises, so true premises and valid steps guarantee a true conclusion.",
      etymology: "Deduce comes from Latin deducere, to lead down or lead away.",
    },
    {
      term: "Proof by contradiction",
      plain: "A proof that assumes the claim is false and shows that this assumption leads to something impossible.",
      definition: "To prove statement $P$, assume not $P$ and derive a contradiction. Since valid steps cannot lead to a falsehood from truths, $P$ must hold. Also called reductio ad absurdum.",
      etymology: "Reductio ad absurdum is Latin for reduction to the absurd.",
    },
    {
      term: "Counterexample",
      plain: "One example that shows a general claim is false.",
      definition: "A specific case that satisfies the conditions of a universal claim but fails its conclusion, thereby disproving the claim.",
      etymology: "Counter- comes from Latin contra, against, so it is an example against the claim.",
    },
    {
      term: "Axioms of proof",
      plain: "Starting statements that we agree to accept so that a proof has somewhere to begin.",
      definition: "Basic assumptions that are not proved inside the system. Every other result in the system is derived from them.",
      etymology: "Axiom comes from Greek axioma, something thought worthy or accepted.",
    },
  ],
});
