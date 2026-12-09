import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "knot-theory",
  title: "Knot Theory and the Jones Polynomial",
  strand: "topology",
  era: "modern",
  year: 1984,
  yearNote: "Jones polynomial, 1984.",
  origin: "Vaughan Jones",
  prerequisites: ["topology-surfaces", "group-theory"],
  difficulty: 4,
  summary: "Classifying tangled loops.",
  minutes: 30,
  objectives: [
    "Explain when two knots count as the same and why a diagram is not the knot.",
    "Compute with three-colourings to prove that the trefoil is not the unknot.",
    "Use the Jones polynomial of a knot to tell two knots apart.",
  ],
  lesson: md`
> **In simple words.** Knot theory asks when two tangled loops of string are really the same. You may bend and stretch them but never cut them. A true knot, such as the trefoil, can never be turned into a plain loop. In 1984 Vaughan Jones found a new tool, a polynomial (a sum of powers of an unknown, like $3x^2 + 1$) that is the same for equal knots.

## What is a knot?

Take a piece of string, tie a knot in it, and then glue the two ends together. The result is a **knot** in the mathematician's sense: a closed loop in space.

Two knots are the **same** if you can move one into the other by bending, stretching and sliding, without cutting and without passing the string through itself. The plain loop with no tangle is called the **unknot**.

The simplest real knot is the **trefoil**. It looks like a three-leaf clover tied in a string. Another is the **figure-eight knot**. Neither can be undone into the unknot. But how can anyone prove that? Wiggling a string in every possible way takes forever.

## Diagrams and the problem with them

To study a knot we draw it on paper, as a **diagram**. Wherever the string passes over or under itself, we draw a **crossing**, with a small gap in the string that goes under.

The same knot has endlessly many diagrams. A loose twist added to a loop adds a crossing and does not change the knot. So a messy drawing does not mean a complicated knot. The unknot can be drawn with 50 crossings.

In the 1920s, Kurt Reidemeister proved a key fact. James Alexander and Garland Briggs found it independently. Two diagrams show the same knot exactly when a series of three simple local moves turns one into the other. These are now called the **Reidemeister moves**. They are a twist, a slide of one strand over another, and a slide of a strand across a crossing.

This gives a method for telling knots apart. Find a quantity that does not change under any of the three moves. Such a quantity is called an **invariant** (a quantity that stays the same for the same knot). If two diagrams have different values, they are different knots.

## A first invariant: three-colouring

Here is a rule you can try with coloured pencils. An **arc** is a stretch of string from one place where it goes under to the next place where it goes under. Colour each arc with one of three colours, say red, green or blue, so that

- at every crossing, the three arcs that meet there are either all the same colour or all different colours, and
- at least two colours are used.

If you can do this, the knot is called **tricolourable**.

**The trefoil.** The standard trefoil diagram has 3 crossings and 3 arcs. At each crossing, all three arcs meet: the over-strand and the two ends of the under-strand. Colour the three arcs red, green and blue. At every crossing the three colours are all different, so the rule holds. The trefoil is tricolourable.

**The unknot.** A plain circle has no crossings and just 1 arc. It can only get one colour, so it cannot use two colours. The unknot is not tricolourable.

Now the key step. Each Reidemeister move keeps tricolourability: a diagram can be coloured in the allowed way before the move exactly when it can afterwards. So tricolourability depends on the knot, not on the drawing. The trefoil has it and the unknot does not, so **the trefoil is not the unknot**.

> **Try it.** Count the colourings of the trefoil if you drop the "at least two colours" rule. Three of them use a single colour. The other colourings use all three colours, and there are $3 \times 2 \times 1 = 6$ ways to assign them. That gives $3 + 6 = 9$ in total.

This invariant is weak. The figure-eight knot is not tricolourable, yet it is different from the unknot. So tricolouring cannot tell those two apart. We need stronger tools.

## The Jones polynomial

Vaughan Jones was working on a different part of mathematics, the study of certain algebras of operators (a field called von Neumann algebras). In 1984 he noticed that a structure there could be used to attach a polynomial to any knot. The polynomial is written $V(t)$ and is called the **Jones polynomial**.

It comes with a recipe that can be used on any diagram, and the answer does not depend on the diagram you pick. Some values:

| Knot | Jones polynomial $V(t)$ |
|---|---|
| Unknot | $1$ |
| Trefoil (one of the two mirror versions) | $t + t^3 - t^4$ |
| Figure-eight | $t^2 - t + 1 - t^{-1} + t^{-2}$ |

The three polynomials are different, so the three knots are different.

**A worked example.** Put $t = -1$ in each polynomial. For the unknot, $V(-1) = 1$. For the trefoil, $V(-1) = -1 - 1 - 1 = -3$. For the figure-eight, every term becomes $+1$, so $V(-1) = 5$. Taking absolute values gives 1, 3 and 5. These numbers are known as the **determinant** of the knot, and they match the tricolouring story: a knot is tricolourable exactly when 3 divides the determinant. That fits with the trefoil (3 divides 3) and the figure-eight (3 does not divide 5).

## A one-way test

Jones gave a way to say two knots are different. It does not say when two knots are equal.

- If two knots have **different** Jones polynomials, the knots are different.
- If they have the **same** polynomial, you cannot conclude anything. Some different knots share a Jones polynomial.

This is the fingerprint idea. Different fingerprints mean different people. Matching fingerprints do not prove they are the same person.

Whether any non-trivial knot has the same polynomial as the unknot is a famous open question. It can also tell a knot from its mirror image. The trefoil and its mirror have polynomials $V(t)$ and $V(1/t)$, and these differ. An older invariant, the Alexander polynomial from 1928, could not do this.

## Why it caught the attention of physicists

In 1988 Edward Witten explained the Jones polynomial using ideas from quantum field theory, a branch of physics. Jones received the Fields Medal in 1990.

:::detailed
### Definitions, the skein relation and a computation

**Precise setting.** A knot is a smooth (or polygonal) embedding $S^1 \to \mathbb{R}^3$. Two knots are *equivalent* when there is an ambient isotopy of $\mathbb{R}^3$ taking one to the other. Reidemeister's theorem says that two diagrams represent equivalent knots exactly when they are related by planar isotopy and a finite sequence of Reidemeister moves R1, R2, R3. A *knot invariant* is a function on equivalence classes, and to check one defined from diagrams it is enough to check invariance under the three moves.

**Why tricolourability is invariant.** One checks each of R1, R2 and R3. Each move changes the diagram only inside a small disc, and in each of the finitely many cases a legal colouring before the move gives a legal colouring after it, with the same colours outside the disc. We do not write out the cases here.

**The Jones polynomial via the skein relation.** For an oriented link diagram, $V$ is the unique Laurent polynomial in $t^{1/2}$ with $V(\text{unknot}) = 1$ and
$$t^{-1} V(L_+) - t\, V(L_-) = \bigl(t^{1/2} - t^{-1/2}\bigr)\, V(L_0).$$
Here $L_+$, $L_-$ and $L_0$ are three diagrams that agree except at one crossing: a positive crossing, a negative crossing, and the smoothed crossing.

**Computation for the Hopf link and the trefoil.** For the positive Hopf link $H$, switching one crossing gives the 2-component unlink, with $V = -t^{1/2} - t^{-1/2}$, and smoothing gives an unknot. So
$$t^{-1}V(H) = t\bigl(-t^{1/2} - t^{-1/2}\bigr) + \bigl(t^{1/2} - t^{-1/2}\bigr),$$
which gives $V(H) = -t^{1/2} - t^{5/2}$. For the (right-handed, in one convention) trefoil $T$, switching one crossing gives the unknot, and smoothing gives $H$. Then
$$t^{-1}V(T) = t \cdot 1 + \bigl(t^{1/2} - t^{-1/2}\bigr)\bigl(-t^{1/2} - t^{5/2}\bigr) = 1 + t^2 - t^3,$$
so $V(T) = t + t^3 - t^4$. Which mirror image is called "right-handed" depends on the convention used.

**Properties.** $V(1) = 1$ for any knot, and the mirror image has $V(1/t)$. The figure-eight knot equals its mirror image, so its polynomial is unchanged by $t \leftrightarrow 1/t$.

**History notes.** In the 1860s Lord Kelvin proposed that atoms might be knotted vortices, and Peter Guthrie Tait began tabulating knots by crossing number. Counting a knot and its mirror image as one, there are 14 prime knots with at most 7 crossings: 1, 1, 2, 3 and 7 with 3, 4, 5, 6 and 7 crossings. The Alexander polynomial dates from 1928. Kronheimer and Mrowka showed around 2010 that Khovanov homology detects the unknot. Whether the Jones polynomial alone does so is open.
:::

## Quick check

1. How many crossings does the simplest real knot, the trefoil, need in its best diagram? ||| 3. No knot other than the unknot can be drawn with fewer than 3 crossings.
2. Two knots have different Jones polynomials. Are they the same knot? ||| No. A knot has one Jones polynomial, so different polynomials mean different knots.
3. Two knots have the same Jones polynomial. Are they the same knot? ||| Not necessarily. The same polynomial does not prove two knots are equal.
`,
  problems: [
    {
      id: "knot-theory-tricolour",
      kind: "choice",
      level: 1,
      prompt: md`Why does three-colouring show that the trefoil is not the unknot?`,
      options: [
        "The trefoil has more crossings than the unknot, and crossings cannot be removed.",
        "Tricolourability does not change when the diagram changes, and the trefoil has it while the unknot does not.",
        "The unknot can be coloured with three colours, but the trefoil can only use two.",
        "Three-colouring counts the arcs, and the trefoil has an odd number of them.",
      ],
      correct: 1,
      hints: ["What is true of an invariant under the Reidemeister moves?"],
      solution: md`Tricolourability is an invariant, so it is the same for every diagram of one knot. The trefoil is tricolourable with 3 arcs in 3 colours. The unknot has one arc in its plain diagram, so it is not. So they are different knots. A knot's diagram may have extra crossings, so the number of crossings in a drawing proves nothing.`,
    },
    {
      id: "knot-theory-crossing-number",
      kind: "numeric",
      level: 1,
      prompt: md`What is the smallest number of crossings in any diagram of the trefoil knot?`,
      answer: 3,
      hints: ["A diagram with 1 or 2 crossings can always be untangled to the unknot."],
      solution: md`Every diagram with at most 2 crossings is the unknot. The trefoil has a diagram with 3 crossings and cannot be drawn with fewer, so the answer is 3.`,
    },
    {
      id: "knot-theory-jones-eval",
      kind: "numeric",
      level: 2,
      prompt: md`The Jones polynomial of a trefoil is $V(t) = t + t^3 - t^4$. Compute $V(2)$.`,
      answer: -6,
      hints: ["Compute each power of 2: $2^3 = 8$, $2^4 = 16$."],
      solution: md`$V(2) = 2 + 8 - 16 = -6$.`,
    },
    {
      id: "knot-theory-determinant",
      kind: "numeric",
      level: 2,
      prompt: md`The figure-eight knot has Jones polynomial $V(t) = t^2 - t + 1 - t^{-1} + t^{-2}$. Compute $V(-1)$.`,
      answer: 5,
      hints: ["Remember $(-1)^2 = 1$ and $(-1)^{-1} = -1$."],
      solution: md`$V(-1) = 1 - (-1) + 1 - (-1) + 1 = 1 + 1 + 1 + 1 + 1 = 5$. This is the determinant of the figure-eight knot.`,
    },
    {
      id: "knot-theory-mirror",
      kind: "symbolic",
      level: 3,
      prompt: md`A trefoil has Jones polynomial $V(t) = t + t^3 - t^4$. The Jones polynomial of the mirror image is obtained by replacing $t$ with $1/t$. Write the Jones polynomial of the mirror image as an expression in $t$.`,
      answer: "1/t+1/t^3-1/t^4",
      variables: ["t"],
      hints: ["Replace each $t$ by $1/t$ and simplify powers: $(1/t)^3 = t^{-3}$."],
      solution: md`$V(1/t) = t^{-1} + t^{-3} - t^{-4}$. It differs from $V(t)$, so the Jones polynomial can tell the trefoil from its mirror image.`,
    },
    {
      id: "knot-theory-conclusion",
      kind: "choice",
      level: 2,
      prompt: md`Two knot diagrams give the same Jones polynomial. What can you conclude?`,
      options: [
        "The knots are the same.",
        "The knots are different.",
        "The diagrams have the same number of crossings.",
        "Nothing for sure: the knots may be the same or different.",
      ],
      correct: 3,
      hints: ["The Jones polynomial works like a fingerprint."],
      solution: md`Equal knots always have equal polynomials, but different knots can share one. So the same polynomial proves nothing. Only different polynomials prove that the knots are different.`,
    },
    {
      id: "knot-theory-colourings",
      kind: "numeric",
      level: 3,
      prompt: md`In the standard trefoil diagram there are 3 arcs, and at each crossing all three arcs meet. A colouring uses red, green and blue so that at each crossing the three arcs are all the same colour or all different colours. How many such colourings are there in total, counting those that use only one colour?`,
      answer: 9,
      hints: [
        "Since all three arcs meet at every crossing, the rule applies to the three arcs together.",
        "Count the all-same colourings, then the all-different ones.",
      ],
      solution: md`All three arcs the same: 3 ways. All three different: $3! = 6$ ways. Mixed patterns such as two the same and one different are not allowed. Total: $3 + 6 = 9$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Jones skein relation", tex: "t^{-1}V(L_+) - t\\,V(L_-) = \\left(t^{1/2} - t^{-1/2}\\right)V(L_0)" },
      { name: "Unknot", tex: "V(\\text{unknot}) = 1" },
      { name: "Trefoil (one handedness)", tex: "V(t) = t + t^{3} - t^{4}" },
      { name: "Mirror image", tex: "V_{\\text{mirror}}(t) = V(1/t)" },
    ],
    keyIdeas: [
      "A knot is a closed loop in space; two knots are the same if one bends into the other without cutting.",
      "A knot has many diagrams; they are linked by the three Reidemeister moves.",
      "An invariant such as tricolourability or the Jones polynomial is the same for all diagrams of one knot.",
    ],
    pitfalls: [
      "Different invariants prove knots differ; equal invariants never prove knots are equal.",
      "A messy diagram can show the unknot, and a neat diagram can show a real knot.",
    ],
  },
  glossary: [
    { term: "knot", plain: "A closed loop of string in space with no free ends, which you may bend but not cut.", definition: "A smooth closed curve embedded in three-dimensional space, taken up to ambient isotopy.", etymology: "Old English cnotta.", origin: "The mathematical study began in the nineteenth century with Gauss, Kelvin and Tait." },
    { term: "unknot", plain: "A plain loop with no tangle, the simplest knot of all.", definition: "A knot equivalent to a round circle.", etymology: "English un- ('not') + knot." },
    { term: "trefoil knot", plain: "The simplest real knot, shaped like a three-leaf clover.", definition: "The knot with 3 crossings in its simplest diagram, the (2,3) torus knot.", etymology: "Latin trifolium, 'three leaves'." },
    { term: "Reidemeister move", plain: "One of three small changes to a knot drawing that never changes the knot itself.", definition: "A local move on a knot diagram of type R1, R2 or R3; two diagrams show the same knot iff a sequence of such moves joins them.", origin: "Kurt Reidemeister, 1927, and independently Alexander and Briggs, 1926." },
    { term: "Jones polynomial", plain: "A polynomial attached to a knot that is the same for every drawing of that knot.", definition: "The Laurent polynomial $V(t)$ in $t^{1/2}$ defined by $V(\\text{unknot}) = 1$ and the skein relation.", origin: "Vaughan Jones, 1984." },
  ],
});
