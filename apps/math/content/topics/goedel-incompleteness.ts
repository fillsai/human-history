import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "goedel-incompleteness",
  title: "Gödel's Incompleteness Theorems",
  strand: "logic",
  era: "modern",
  year: 1931,
  yearNote: "Goedel, 1931.",
  origin: "Kurt Gödel",
  prerequisites: ["zfc-set-theory","peano-axioms"],
  difficulty: 5,
  summary: "Limits of formal proof.",
  minutes: 35,
  objectives: [
    "Explain what the two incompleteness theorems say and which conditions they need.",
    "Compute the Gödel number of a short string of symbols using prime powers.",
    "Use the self-reference idea to explain why a sentence can say it is unprovable.",
  ],
  lesson: md`
> **In simple words.** Kurt Gödel showed that any fixed rulebook for arithmetic, if it is strong enough and does not contradict itself, leaves some true statements about whole numbers unprovable. Such a rulebook also cannot prove that it is free of contradictions. The rules must be ones a computer could list and check.

## The dream of a complete rulebook

Around 1900 many mathematicians hoped to write down a short list of rules from which every true statement about numbers could be proved. The starting rules would be axioms. An **axiom** is a statement we accept without proof. A **proof** would then be a chain of steps, each following by a fixed logical rule.

A rulebook of this kind is called a **formal system**. It has a fixed alphabet of symbols, fixed rules for forming sentences, a fixed list of starting axioms, and fixed rules for moving from one sentence to the next.

Two properties would make such a system ideal.

- **Consistent**: it never proves both a statement and its opposite.
- **Complete**: for every sentence, it proves the sentence or proves its opposite.

Gödel's 1931 paper showed that for arithmetic you cannot have both, provided the system is strong enough and its axioms can be listed by a computer program.

## Turning sentences into numbers

Gödel's key trick was to let arithmetic talk about itself. He gave every symbol a number, and then gave every string of symbols one single number, now called its **Gödel number**.

Here is a small version. Give the symbol $0$ the number 1, the symbol $S$ (meaning "the next number") the number 2, and the symbol $=$ the number 3. To encode the string $0=0$, read off the numbers $1, 3, 1$. Then use the first primes $2, 3, 5$ as bases and the numbers as powers:

$$2^1 \cdot 3^3 \cdot 5^1 = 2 \cdot 27 \cdot 5 = 270.$$

Every whole number factors into primes in only one way. So from 270 you can recover the string: $270 = 2^1\cdot 3^3 \cdot 5^1$ gives $1, 3, 1$, which is $0=0$. A proof, being a list of sentences, can be turned into a number in the same way.

Now a statement like "the number $n$ codes a valid proof of the sentence with code $m$" is itself a statement about whole numbers. A formal system for arithmetic can express it.

## A sentence that talks about itself

Gödel used a clever construction, sometimes called the diagonal trick. It builds a sentence $G$ with this property. $G$ says, in effect, "the sentence with my Gödel number cannot be proved in this system."

Now ask whether the system proves $G$.

- If the system proves $G$, then $G$ is false, because $G$ says it is unprovable. So the system proves something false. A system that proves only true things about numbers cannot do this.
- If the system does not prove $G$, then what $G$ says is true. So $G$ is a true statement the system cannot prove.

Gödel's argument is more careful than this. It needs only that the system is consistent (with a small extra condition in his original version). The conclusion is the **first incompleteness theorem**. A theorem is a statement that has been proved. This one says a consistent, listable, strong enough system always has a true sentence it cannot prove.

## The second theorem

Consistency itself can be written as a sentence about numbers. The sentence says "no number codes a proof of $0=1$." The **second incompleteness theorem** says a consistent system of this kind cannot prove that sentence about itself.

This is a limit on proving safety from the inside. To trust a system, you need to argue from outside it, using ideas that may go beyond the system.

> **Try it.** With the codes $0\to1$, $S\to2$, $=\to3$, find the Gödel number of the string $S0=S0$. The numbers are $2,1,3,2,1$ and the bases are $2,3,5,7,11$. Then say how you would decode your answer.

## What the theorems do not say

They do not say that nothing in mathematics can be proved. Almost all everyday mathematics is proved without trouble. They do not say that truth is unknowable or that mathematics is inconsistent.

They apply to systems whose axioms can be listed by a program. The set of all true statements of arithmetic is complete, but no program can list it, so the theorems do not apply to it.

The unprovable sentences also change with the system. Add $G$ as a new axiom and you get a stronger system, which then has its own unprovable sentence.

:::detailed
### A closer look

**Precise first theorem (Gödel 1931, Rosser 1936).** Let $T$ be a consistent, effectively axiomatized (recursively enumerable) theory that interprets a small fragment of arithmetic such as Robinson arithmetic $Q$. Then there is a sentence $R_T$ in the language of arithmetic such that $T \nvdash R_T$ and $T \nvdash \neg R_T$. Gödel's original 1931 argument produced a sentence $G_T$ and needed the stronger assumption of $\omega$-consistency (if $T$ proves $\exists x\,\varphi(x)$ then it does not prove $\neg\varphi(n)$ for every numeral $n$) to show $T \nvdash \neg G_T$. Rosser's 1936 trick removed that assumption by using a sentence saying "if there is a proof of me, there is a shorter proof of my negation".

**Truth of $G_T$.** If $T$ is consistent then $T\nvdash G_T$, and $G_T$ says exactly that, so $G_T$ is true in the standard model of arithmetic. This uses an informal step: we know $T$ is consistent only by assumption.

**Diagonal lemma.** For every formula $\varphi(x)$ with one free variable there is a sentence $\psi$ such that $T \vdash \psi \leftrightarrow \varphi(\ulcorner\psi\urcorner)$, where $\ulcorner\psi\urcorner$ is the numeral for the Gödel number of $\psi$. Taking $\varphi(x)$ to be $\neg\mathrm{Prov}_T(x)$ gives $G_T$. The formula $\mathrm{Prov}_T(x)$ is $\exists y\,\mathrm{Proof}_T(y,x)$, where $\mathrm{Proof}_T$ is a computable (hence arithmetically definable) relation.

**Second theorem.** Let $\mathrm{Con}(T)$ be the sentence $\neg\mathrm{Prov}_T(\ulcorner 0=1\urcorner)$. If $T$ is consistent and satisfies the Hilbert-Bernays-Löb derivability conditions (true of Peano arithmetic and of ZFC), then $T \nvdash \mathrm{Con}(T)$. Gödel announced this in 1931 and sketched it; the full proof was first published by Hilbert and Bernays in 1939. The statement is sensitive to how $\mathrm{Prov}_T$ is written down. Unnatural formulations of consistency can be provable, so the theorem is stated for the standard formulation.

**Consequences and limits.** ZFC, which contains Peano arithmetic, is covered if it is consistent. Gentzen proved in 1936 that Peano arithmetic is consistent, using induction up to the countable ordinal $\varepsilon_0$. This does not conflict with the second theorem, because that principle is not provable inside Peano arithmetic. Tarski's theorem on the undefinability of truth is a close relative: no formula of arithmetic defines truth for arithmetic. Presburger arithmetic (no multiplication) is complete and decidable, so strength matters. Gödel's theorems also give the undecidability of the halting problem as a relative, shown by Turing in 1936.

**History caveats.** Gödel's results were announced in 1930 and published in 1931 as "Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I". The common summary that they "ended Hilbert's programme" is disputed; many historians say they ended the hope for a finitary consistency proof of the strongest kind, while parts of the programme continued as proof theory. Mathematical examples of unprovable statements that are not self-referential, such as the Paris-Harrington principle (1977), came later and are not covered here.
:::

## Quick check

1. Under the code $0\to1$, $S\to2$, $=\to3$, which string has Gödel number $2^3\cdot3^1 = 24$? ||| The exponents are 3 and 1, which read $=$ then $0$, so the string is $=0$ (not a sensible sentence, but a valid string of symbols).
2. Does the first theorem say mathematics is inconsistent? ||| No. It says a consistent, listable, strong enough system leaves some true sentence unprovable.
3. What does the second theorem say about proving a system's own consistency? ||| A consistent system of this kind cannot prove its own consistency.
`,
  problems: [
    {
      id: "goedel-incompleteness-code-zero-eq-zero",
      kind: "numeric",
      level: 1,
      prompt: md`Use the codes $0\to1$, $S\to2$, $=\to3$ and bases $2,3,5,\ldots$ Find the Gödel number of the string $0=0$.`,
      answer: 270,
      hints: ["The string reads $1, 3, 1$.", "Compute $2^1\\cdot3^3\\cdot5^1$."],
      solution: md`The symbol numbers are $1,3,1$. So the code is $2^1\cdot3^3\cdot5^1 = 2\cdot27\cdot5 = 270$.`,
    },
    {
      id: "goedel-incompleteness-first-meaning",
      kind: "choice",
      level: 1,
      prompt: md`Which statement best describes Gödel's first incompleteness theorem?`,
      options: [
        "No statement about whole numbers can ever be proved.",
        "Arithmetic is inconsistent.",
        "A consistent, listable system strong enough for arithmetic leaves some true sentence unprovable.",
        "Every true statement of arithmetic has a proof in some system.",
      ],
      correct: 2,
      hints: ["The theorem needs three conditions: consistency, strength, and listable axioms.", "It does not say mathematics is broken."],
      solution: md`The theorem is about a particular system. If it is consistent, has axioms a program can list, and is strong enough for arithmetic, then some true sentence is not provable in it.`,
    },
    {
      id: "goedel-incompleteness-code-s0-eq-s0",
      kind: "numeric",
      level: 2,
      prompt: md`With the codes $0\to1$, $S\to2$, $=\to3$ and bases $2,3,5,7,11$, find the Gödel number of the string $S0=S0$.`,
      answer: 808500,
      hints: ["The string reads $2,1,3,2,1$.", "Compute $2^2\\cdot3^1\\cdot5^3\\cdot7^2\\cdot11^1$ step by step."],
      solution: md`The code is $2^2\cdot3^1\cdot5^3\cdot7^2\cdot11^1 = 4\cdot3\cdot125\cdot49\cdot11$. First $4\cdot3 = 12$, then $12\cdot125 = 1500$, then $1500\cdot49 = 73500$, then $73500\cdot11 = 808500$.`,
    },
    {
      id: "goedel-incompleteness-second",
      kind: "choice",
      level: 2,
      prompt: md`What does the second incompleteness theorem say about a consistent system like Peano arithmetic?`,
      options: [
        "It cannot prove the sentence that says it is consistent.",
        "It is inconsistent.",
        "It can prove its own consistency but nothing else.",
        "It proves every true sentence about numbers.",
      ],
      correct: 0,
      hints: ["Consistency can be written as a sentence about numbers.", "The theorem is a limit on what the system proves about itself."],
      solution: md`If the system is consistent, it does not prove its own consistency sentence. The other options contradict the theorems or the assumption.`,
    },
    {
      id: "goedel-incompleteness-code-pair",
      kind: "symbolic",
      level: 2,
      prompt: md`A string has two symbols with numbers $a$ and $b$. Using bases $2$ and $3$, write its Gödel number in terms of $a$ and $b$.`,
      answer: "2^a*3^b",
      variables: ["a", "b"],
      hints: ["The first symbol's number is the power of the first base 2.", "The second symbol's number is the power of 3."],
      solution: md`The code is $2^a\cdot3^b$. Unique prime factorisation lets you recover $a$ and $b$.`,
    },
    {
      id: "goedel-incompleteness-true-arith",
      kind: "choice",
      level: 3,
      prompt: md`The set of all true statements of arithmetic is complete and consistent. Why does the first theorem not contradict this?`,
      options: [
        "Because arithmetic truths are not about whole numbers.",
        "Because that set is not strong enough to express addition.",
        "Because the theorem only applies to systems with no axioms.",
        "Because no computer program can list that set, so it is not an effectively axiomatized system.",
      ],
      correct: 3,
      hints: ["Recall the three conditions the theorem needs.", "One condition is that a program can list the axioms."],
      solution: md`The theorem needs axioms that a program can list. The set of all true arithmetic sentences cannot be listed by any program, so the theorem does not apply to it.`,
    },
    {
      id: "goedel-incompleteness-decode",
      kind: "numeric",
      level: 3,
      prompt: md`A string of symbols has Gödel number $360$, using bases $2,3,5,\ldots$ in order. Add up the symbol numbers in the string.`,
      answer: 6,
      hints: ["Factor $360$ into prime powers.", "$360 = 8\\cdot45 = 8\\cdot9\\cdot5$."],
      solution: md`$360 = 2^3\cdot3^2\cdot5^1$, so the symbol numbers are $3, 2, 1$. Their sum is $3+2+1 = 6$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Gödel numbering", tex: "\\ulcorner s_1 s_2\\cdots s_k \\urcorner = 2^{c_1}\\cdot 3^{c_2}\\cdots p_k^{c_k}", note: "c_i is the number given to symbol s_i; p_k is the k-th prime." },
      { name: "Gödel sentence", tex: "T \\vdash G \\leftrightarrow \\neg\\mathrm{Prov}_T(\\ulcorner G\\urcorner)" },
      { name: "Second theorem", tex: "T \\text{ consistent} \\Rightarrow T \\nvdash \\mathrm{Con}(T)" },
    ],
    keyIdeas: [
      "Sentences and proofs can be turned into numbers, so arithmetic can speak about proofs.",
      "A self-referring sentence says that it is unprovable in the system.",
      "The theorems need: consistency, enough arithmetic, and axioms a program can list.",
      "Consistency cannot be proved by the system itself, but stronger systems can sometimes prove it.",
    ],
    pitfalls: [
      "It does not say that mathematics is uncertain or that nothing can be proved.",
      "The unprovable sentence depends on the system; a stronger system may prove it.",
      "The theorems do not apply to systems whose axioms cannot be listed by a program.",
    ],
  },
  glossary: [
    { term: "Gödel number", plain: "A single whole number that stands for a string of symbols or a proof.", definition: "The number assigned to a formula or proof by a fixed coding, such as prime powers.", origin: "Introduced by Kurt Gödel in his 1931 paper." },
    { term: "formal system", plain: "A rulebook with fixed symbols, starting statements and step rules for proving things.", definition: "A language together with axioms and inference rules, so that proofs can be checked mechanically.", etymology: "Latin forma, 'shape, form'." },
    { term: "consistency", plain: "The property of never proving both a statement and its opposite.", definition: "A theory is consistent if there is no sentence A with both A and not-A provable.", etymology: "Latin consistere, 'to stand together'." },
    { term: "incompleteness", plain: "The property of leaving some sentence that can be neither proved nor disproved.", definition: "A theory is incomplete if some sentence in its language is neither provable nor refutable in it.", etymology: "Latin in-, 'not' + completus, 'filled up'." },
  ],
});
