import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "hilbert-foundations",
  title: "Hilbert's Axioms and Programme",
  strand: "logic",
  era: "rigor",
  year: 1899,
  yearNote: "Grundlagen der Geometrie, 1899; the programme was announced 1900-1922.",
  origin: "David Hilbert",
  prerequisites: ["euclid-elements","non-euclidean-geometry"],
  difficulty: 4,
  summary: "Axiomatics without hidden assumptions.",
  minutes: 30,
  objectives: [
    "Explain why Euclid's Elements needed a more complete list of starting rules.",
    "Compute with a small finite geometry to check which incidence rules it satisfies.",
    "Use the idea of a model to show that one rule cannot be proved from others.",
  ],
  lesson: md`
> **In simple words.** Euclid's geometry looked perfect for two thousand years, yet it quietly used facts that were never written down. In 1899 David Hilbert published a full list of starting rules for geometry, so that nothing is left to the pictures. Later he asked whether all of mathematics could be shown to be free of contradictions.

## The hidden assumptions

Euclid's *Elements* (about 300 BCE) begins with a few starting rules, called axioms (rules accepted without proof). From them it proves hundreds of facts. For a very long time this was the model of careful thinking.

But look closely at the very first proof. Euclid draws a circle around each end of a line segment. The two circles cross at a point, and that point is the top of an equilateral triangle (one with three equal sides). Why must the circles cross? Euclid never says. He relies on the picture.

The same thing happens with the idea of "between". Euclid uses it freely: a point lies between two others, or a line enters a triangle through one side and must leave through another. None of this was ever listed as a rule. The German mathematician Moritz Pasch pointed out such gaps in 1882 and added a rule about lines and triangles.

After the discovery of non-Euclidean geometry, this mattered more. If a picture can lead you to a false belief about parallel lines, you cannot trust pictures. The proofs themselves must carry all the weight.

## Hilbert's rulebook

In 1899 Hilbert published *Grundlagen der Geometrie* ("Foundations of Geometry"). It starts from three kinds of things, called points, lines and planes, and from relations between them. It never says what a point *is*. It only says which rules points obey.

The rules come in five groups.

- **Incidence**: which points lie on which lines. Two different points lie on exactly one line.
- **Order**: what "between" means. This group includes Pasch's rule.
- **Congruence** (matching in size and shape): when two segments or angles are equal.
- **Parallels**: through a point off a line there is exactly one line that never meets it.
- **Continuity**: there are no "holes" in a line. This is what makes Euclid's two circles actually cross.

The idea is like turning a game played by habit into one with a full rulebook, where even obvious moves must be written down.

## Rules without pictures: a tiny geometry

Hilbert's method has a surprising consequence. If the rules say nothing about what points are, then anything that obeys the rules is a valid geometry. Such a thing is called a **model**. A story says that Hilbert once remarked that the results should still hold if the words point, line and plane were replaced by table, chair and mug. The exact wording is hard to confirm, but the idea is his.

Here is a model you can check by hand. Take four "points" $A, B, C, D$. Let a "line" be any pair of points. So the lines are $AB, AC, AD, BC, BD, CD$. That makes $\binom{4}{2} = 6$ lines.

Check the incidence rule: any two different points lie on exactly one line. Yes, the pair itself is that line.

Now check the parallel rule. Take the line $AB$ and the point $C$. The lines through $C$ are $CA$, $CB$ and $CD$. The line $CA$ meets $AB$ at $A$. The line $CB$ meets $AB$ at $B$. The line $CD$ has no point in common with $AB$. So there is exactly **one** line through $C$ that misses $AB$. The parallel rule holds.

Now change the model: use only three points $A, B, C$ and the three lines $AB, BC, CA$. Take line $AB$ and point $C$. Both lines through $C$ meet $AB$. So there are **zero** parallels. The parallel rule fails, while the incidence rule still holds.

This is a small version of a big idea. The incidence rule alone cannot prove that a parallel exists. One model where the parallel rule fails is enough to show it.

> **Try it.** Use five points and let every pair be a line. Count the lines. Then take one line and a point off it, and count how many lines through the point miss the line. You should get $10$ lines and a number of parallels bigger than one.

## Hilbert's programme

Hilbert did not stop at geometry. At the International Congress of Mathematicians in Paris in 1900 he gave a famous list of 23 open problems. The second asked for a proof that the rules of arithmetic can never lead to a contradiction.

Why was this urgent? Hilbert had shown that geometry is consistent *if* arithmetic of the real numbers is. But around 1901 Bertrand Russell found a contradiction in a natural way of building sets. Mathematics needed a firm base.

In the 1920s Hilbert and his students set out a plan, now called **Hilbert's programme**. The plan had three steps.

1. Write mathematics in a strict symbolic language, with every rule of reasoning listed.
2. Treat proofs as finite strings of symbols that can be studied like objects.
3. Prove, using only very safe and simple reasoning, that no such string ends in a contradiction such as $0 = 1$.

The hope was to settle the matter once and for all. In 1931 Kurt Gödel proved results that showed the plan could not work in its original form. We return to this in the detailed part below.

:::detailed
### A closer look

**The axiom groups.** The first edition (1899) listed a little over twenty axioms in five groups: incidence (called "connection"), order, parallels, congruence and continuity. The count and the exact form changed in later editions, so "the" Hilbert axioms differ slightly by edition. The continuity group has the Archimedean axiom (any segment is exceeded by a large enough multiple of a small one). A completeness axiom (the line cannot be extended without breaking other axioms) was added in editions after the first; I am not certain of the exact edition.

**Pasch's axiom.** If a line enters a triangle through one side, and does not pass through a vertex, it leaves through another side. In Euclid this is used silently.

**What the book proves.** Hilbert built a model of the axioms from coordinates in a field of numbers. If real number arithmetic is consistent, so is the geometry. By using other number systems, he also showed that several axioms (such as the parallel axiom and the Archimedean axiom) are independent of the rest. He also built a plane geometry in which Desargues's theorem fails, so that theorem cannot be proved from the plane axioms alone.

**Axioms and truth.** For Hilbert an axiom system is acceptable when it is consistent and does its job. It need not be "self-evident". This view is often called formalism, but Hilbert's own position was more nuanced than the slogan. The famous letter exchange with Frege (1899 to 1900) shows Frege objecting that axioms must be true statements about definite things.

**The programme and Gödel.** The programme asked for a proof of consistency of arithmetic by *finitary* methods, meaning methods that handle only concrete finite objects. Gödel's second incompleteness theorem (1931) says that a consistent system strong enough for basic arithmetic, with a checkable list of axioms, cannot prove its own consistency. This rules out the original goal if the finitary methods are formalised inside that same system. Gentzen proved the consistency of Peano arithmetic in 1936, using a principle (transfinite induction up to a countable ordinal called $\varepsilon_0$) that goes beyond finitary reasoning. Historians and logicians still debate just how far the original aims were defeated and how far they were reshaped into proof theory.

**Caveat.** Stories about Hilbert, including the table, chair and mug remark, come from recollections by others and are best treated as traditional.
:::

## Quick check

1. Name one fact Euclid used in his first proof without listing it as a rule. ||| That two circles whose centres are close enough must cross at a point. This needs a rule about continuity.
2. In the model with four points where every pair is a line, how many lines go through the point $C$ and miss the line $AB$? ||| Exactly one, the line $CD$. The lines $CA$ and $CB$ both meet $AB$.
3. Which problem on Hilbert's 1900 list asked for a proof that arithmetic is free of contradictions? ||| The second problem.
`,
  problems: [
    {
      id: "hilbert-foundations-count-lines-4",
      kind: "numeric",
      level: 1,
      prompt: md`A geometry has $4$ points, and every pair of different points forms its own line. How many lines does it have?`,
      answer: 6,
      hints: ["Each line is a pair of points.", "List the pairs: $AB, AC, AD, BC, BD, CD$."],
      solution: md`The number of pairs chosen from $4$ points is $\binom{4}{2} = \tfrac{4\cdot 3}{2} = 6$.`,
    },
    {
      id: "hilbert-foundations-pasch-group",
      kind: "choice",
      level: 1,
      prompt: md`Pasch's rule about a line entering a triangle belongs to which of Hilbert's groups of axioms?`,
      options: ["Incidence", "Order", "Congruence", "Continuity"],
      correct: 1,
      hints: ["Pasch's rule is about what lies between what."],
      solution: md`The rule says that a line that enters a triangle through one side must leave through another. This is a statement about "between", so it belongs to the order group.`,
    },
    {
      id: "hilbert-foundations-count-lines-5",
      kind: "numeric",
      level: 2,
      prompt: md`A geometry has $5$ points, and every pair of different points forms its own line. Each line has exactly $2$ points. How many lines go through one chosen point?`,
      answer: 4,
      hints: ["A line through the chosen point is fixed by choosing its second point.", "How many other points are there?"],
      solution: md`Each line through the chosen point is the pair of that point with one of the other $4$ points. So there are $4$ lines.`,
    },
    {
      id: "hilbert-foundations-model-parallels",
      kind: "choice",
      level: 2,
      prompt: md`A geometry has $3$ points $A,B,C$ and the $3$ lines $AB$, $BC$, $CA$. How many lines through $C$ miss the line $AB$?`,
      options: ["Exactly one", "Two", "Zero", "Infinitely many"],
      correct: 2,
      hints: ["List the lines through $C$.", "Does each one share a point with $AB$?"],
      solution: md`The lines through $C$ are $CA$ and $CB$. The first meets $AB$ at $A$ and the second meets it at $B$. So none misses $AB$, and the answer is zero.`,
    },
    {
      id: "hilbert-foundations-count-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`A geometry has $n$ points and every pair of different points forms its own line. Write the number of lines in terms of $n$.`,
      answer: "n*(n-1)/2",
      variables: ["n"],
      hints: ["Count ordered pairs first.", "Each line was counted twice."],
      solution: md`There are $n(n-1)$ ordered pairs of different points. Each line is counted twice, once for each order, so the number of lines is $\tfrac{n(n-1)}{2}$.`,
    },
    {
      id: "hilbert-foundations-model-use",
      kind: "choice",
      level: 3,
      prompt: md`What does a model in which the incidence rules hold but the parallel rule fails show?`,
      options: [
        "That Euclid's geometry is contradictory.",
        "That the incidence rules are false.",
        "That every geometry has no parallels.",
        "That the parallel rule cannot be proved from the incidence rules alone.",
      ],
      correct: 3,
      hints: ["If a proof from the incidence rules existed, it would hold in every model of them."],
      solution: md`Any proof from the incidence rules would be true in every model of those rules. The three-point model satisfies them but has no parallels, so the parallel rule cannot be proved from them alone.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Lines in a geometry with n points where every pair is a line", tex: "\\binom{n}{2} = \\frac{n(n-1)}{2}" },
      { name: "Incidence rule", tex: "P \\neq Q \\implies \\text{exactly one line contains } P \\text{ and } Q" },
    ],
    keyIdeas: [
      "Euclid's proofs used facts about order and continuity that he never listed. Hilbert's 1899 book listed them.",
      "The rules do not say what points and lines are, so any structure that obeys them is a model.",
      "A model in which one rule fails shows that the rule cannot be proved from the others.",
      "Hilbert's programme (1920s) aimed to prove arithmetic consistent with safe finite methods. Gödel's 1931 theorems limited this aim.",
    ],
    pitfalls: [
      "Axioms are not required to be obvious truths. They are starting rules that must be consistent and useful.",
      "A model showing consistency is relative: it shows the geometry is consistent if arithmetic is.",
    ],
  },
  glossary: [
    { term: "Hilbert's axioms", plain: "A full list of starting rules for geometry, written so that no picture is needed in any proof.", definition: "The system of axioms for Euclidean geometry in five groups (incidence, order, congruence, parallels, continuity), first published in 1899.", origin: "David Hilbert, Grundlagen der Geometrie, 1899." },
    { term: "Pasch's axiom", plain: "If a line enters a triangle through one side, it must leave through another side.", definition: "An order axiom stating that a line meeting one side of a triangle, and missing all three vertices, meets exactly one other side.", origin: "Moritz Pasch, 1882." },
    { term: "model of axioms", plain: "Any collection of objects that obeys all the rules of an axiom system.", definition: "A structure, with chosen meanings for the undefined terms, in which every axiom of the system is true." },
    { term: "Hilbert's programme", plain: "The plan to put all of mathematics into strict symbols and prove it can never lead to a contradiction.", definition: "The research plan of Hilbert and his school in the 1920s to prove the consistency of mathematics by finitary methods; Gödel's incompleteness theorems of 1931 limited it.", origin: "Developed by Hilbert, Bernays and Ackermann in the 1920s." },
  ],
});
