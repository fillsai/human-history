import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "finite-simple-groups",
  title: "Classification of Finite Simple Groups",
  strand: "algebra",
  era: "modern",
  year: 1983,
  yearNote: "Announced complete in 1983; the proof was revised through 2004.",
  origin: "Many authors",
  prerequisites: ["group-theory", "lie-groups"],
  difficulty: 5,
  summary: "The periodic table of symmetry.",
  minutes: 35,
  objectives: [
    "Explain what a simple group is and why such groups are called building blocks.",
    "Compute orders of small cyclic and alternating groups and recognise simple examples.",
    "Use the classification statement to say which families of finite simple groups exist.",
  ],
  lesson: md`
> **In simple words.** Finite simple groups are the basic building blocks of symmetry, in the way primes are the building blocks of whole numbers. Every finite group of symmetries can be broken down into them. The full list is known: several infinite families plus 26 odd exceptions. Proving this took many mathematicians several decades.

## Symmetries form a group

A **symmetry** of a shape is a way to move it so that it looks unchanged. A square has 4 rotations: by 0, 90, 180 and 270 degrees. Doing one rotation and then another gives a third rotation from the same list. A collection of symmetries like this is called a **group**.

The number of symmetries is the **order** of the group. The square's rotations form a group of order 4. An equilateral triangle has 3 rotations and 3 flips, so its group has order 6.

A group is **finite** when its order is a whole number. Rotations by every angle of a circle form an infinite group, so that is not in this story.

## Breaking a group into pieces

Look at the 6 rotations of a regular hexagon, in steps of 60 degrees. Three of them (0, 120 and 240 degrees) form a smaller group inside. If you ignore which of those three you used, you only need to remember whether you turned an even or odd number of 60-degree steps. That is a group of order 2.

So the group of order 6 breaks into a piece of order 3 and a piece of order 2.

This is like breaking $6 = 2 \times 3$. The idea goes further. You keep breaking each piece until you get pieces that cannot be broken any more. Those pieces are called **simple groups**.

A group is **simple** if it has no smaller group inside it that can be "ignored" in this way, except the trivial one-element group and the whole group itself. Mathematicians call such an ignorable inside group a *normal subgroup*.

Simple does not mean easy. It means the pattern is atomic, like a prime number.

## The easy simple groups: prime order

A group of order 7 is simple. A smaller group inside it must have an order that divides 7 evenly (this is Lagrange's rule). The only whole numbers that divide 7 are 1 and 7, so there is nothing in between to break off.

In the same way, any group whose order is a prime number is simple. These are the rotations of a shape with $p$ equal steps, where $p$ is prime. A group of order 6 is not simple, because we just broke it up.

Here is the surprising thing. Breaking a group into simple pieces always gives the same list of pieces, no matter how you do it. Two different groups can share the same list. For example, the 6 rotations of a hexagon and the 6 symmetries of a triangle both break into one piece of order 2 and one of order 3. They are still different groups.

## The first interesting example: 60 rotations

The smallest simple group that is not made of rotations in steps is the **alternating group** on 5 things, written $A_5$. A **permutation** is a way of shuffling things into a new order. Some shuffles of 5 things are "even" and some are "odd". The even ones form $A_5$.

The count is easy. There are $5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$ shuffles of 5 things, and exactly half of them are even. So $A_5$ has order 60.

The same group is also the set of 60 rotations that turn a regular icosahedron into itself. It is the smallest simple group that is not made of equal rotation steps. Every simple group with fewer than 60 elements has prime order.

For any $n$ at least 2, the alternating group $A_n$ has order $n!/2$. For example $A_6$ has $720/2 = 360$ elements. The groups $A_n$ with $n \ge 5$ are all simple.

> **Try it.** Find the order of $A_7$. Compute $7! = 5040$. Then take half: $5040 / 2 = 2520$.

## The full list

The classification theorem (a result that has been proved) says that every finite simple group is in one of these classes:

1. A group of prime order (rotations in $p$ equal steps).
2. An alternating group $A_n$ with $n \ge 5$.
3. A group of Lie type. These come from the geometric symmetry groups studied in the Lie groups topic, rebuilt over finite number systems. They come in several infinite families.
4. One of **26 sporadic groups**, which fit no family.

Only the sporadic groups are a finite list. The largest is called the **Monster**. Its order is about $8 \times 10^{53}$, which is eight followed by 53 more digits.

So the atoms of finite symmetry form a list you can write down. That is why it is called the periodic table of symmetry.

## How it was found

The first sporadic groups were found by Émile Mathieu, in 1861 and 1873. For about a century after that no others were known. In 1963 Walter Feit and John Thompson proved that every finite group of odd order breaks into prime-order pieces. The paper is about 250 pages long. A consequence is that every simple group that is not of prime order has even order.

In 1965 Zvonimir Janko found a new sporadic group. Others followed quickly, and the Monster was predicted in the 1970s (by Bernd Fischer and Robert Griess) and built by Griess around 1980.

Daniel Gorenstein led a plan in the 1970s to finish the whole classification. In 1983 he announced that the work was complete. Later, experts found a gap in one part, the so-called quasithin case. Michael Aschbacher and Stephen Smith filled it, and their work appeared in 2004. The whole proof is spread over hundreds of papers, with a total length often put at many thousands of pages. A second, shorter proof has been appearing in stages, in volumes by Gorenstein, Lyons and Solomon.

:::detailed
### Precise statements and examples

**Definitions.** A group $G$ is *simple* if $G \ne 1$ and its only normal subgroups are $1$ and $G$. A normal subgroup $N \trianglelefteq G$ is one with $gNg^{-1} = N$ for all $g$; then the cosets form a quotient group $G/N$ of order $|G|/|N|$.

**Composition series and Jordan–Hölder.** Any finite group $G$ has a chain $1 = G_0 \triangleleft G_1 \triangleleft \cdots \triangleleft G_k = G$ with each $G_{i}/G_{i-1}$ simple. The Jordan–Hölder theorem says that the list of quotients $G_i/G_{i-1}$ is the same for any such chain, up to order and isomorphism. This is the analogue of unique prime factorisation. It does not determine $G$: both $\mathbb{Z}/6$ and $S_3$ have factors $\mathbb{Z}/2$ and $\mathbb{Z}/3$.

**Abelian simple groups.** A group in which any two symmetries commute is called abelian. An abelian group is simple exactly when it is cyclic of prime order. The hard part of the classification is the non-abelian case.

**Why $A_5$ is simple.** The 60 elements fall into conjugacy classes of sizes 1, 15, 20, 12 and 12. A normal subgroup is a union of classes that contains the identity class and has order dividing 60. The only sums of class sizes (including the 1) that divide 60 are 1 and 60, so the only normal subgroups are trivial. Check: $1+15 = 16$, $1+20 = 21$, $1 + 12 = 13$, $1+15+20 = 36$, $1 + 12 + 12 = 25$, and so on, none dividing 60 except 1 and 60.

**Theorem (Classification of finite simple groups).** Every finite simple group is isomorphic to exactly one of:

- a cyclic group $\mathbb{Z}/p$, $p$ prime;
- an alternating group $A_n$, $n \ge 5$;
- a finite group of Lie type (the Chevalley, Steinberg, Suzuki and Ree groups, in a number of infinite families, typically counted as 16 families); the Tits group $^2F_4(2)'$ is usually counted here, not among the sporadics;
- one of the 26 sporadic groups: the five Mathieu groups, the Janko groups, the Conway groups, the Fischer groups, the Monster and others.

There are a few coincidences in small cases (for example $A_8$ is isomorphic to the Lie-type group $\mathrm{PSL}_4(2)$) that the statement accounts for by listing one copy.

**The Monster.** Its order is
$$|M| = 808017424794512875886459904961710757005754368000000000 \approx 8.08 \times 10^{53}.$$
Its smallest faithful representation has dimension 196883. In 1978 John McKay noticed that $196884 = 1 + 196883$ is the first interesting coefficient in the expansion of the modular function $j$. Conway and Norton formalised "monstrous moonshine" in 1979, and Richard Borcherds proved it in 1992, work for which he received a Fields Medal in 1998.

**Feit–Thompson.** Burnside conjectured in 1911 that every finite group of odd order is solvable (built from prime-order pieces). Feit and Thompson proved this in 1963. It opened the way for the classification programme.

**What is hedged.** The count of 16 Lie-type families depends on how twisted families are grouped, and the page counts of the proof are rough.
:::

## Quick check

1. Is the group of 6 rotations of a hexagon simple? ||| No. It has a smaller group of order 3 inside it that can be ignored, leaving a group of order 2.
2. What is the order of $A_5$? ||| $5!/2 = 120/2 = 60$.
3. How many sporadic groups are there? ||| 26.
`,
  problems: [
    {
      id: "finite-simple-groups-prime",
      kind: "choice",
      level: 1,
      prompt: md`Which of these cyclic groups (rotations in equal steps) is simple?`,
      options: [
        "The group of order 6",
        "The group of order 8",
        "The group of order 7",
        "The group of order 9",
      ],
      correct: 2,
      hints: ["A simple cyclic group has prime order."],
      solution: md`Orders 6, 8 and 9 are not prime, so each has a smaller group inside that can be ignored (for example order 3, 4 or 3). Order 7 is prime, so the group is simple.`,
    },
    {
      id: "finite-simple-groups-sporadic",
      kind: "numeric",
      level: 1,
      prompt: md`How many sporadic simple groups are there?`,
      answer: 26,
      hints: ["They are the exceptions that fit no infinite family."],
      solution: md`The classification lists exactly 26 sporadic groups.`,
    },
    {
      id: "finite-simple-groups-alternating",
      kind: "numeric",
      level: 2,
      prompt: md`The alternating group $A_n$ has order $n!/2$. Find the order of $A_6$.`,
      answer: 360,
      hints: ["Compute $6! = 720$."],
      solution: md`$6! = 720$, and half of that is $360$. So $|A_6| = 360$.`,
    },
    {
      id: "finite-simple-groups-quotient",
      kind: "symbolic",
      level: 2,
      prompt: md`A group has order $g$ and contains an ignorable (normal) subgroup of order $n$. Write the order of the leftover group in terms of $g$ and $n$.`,
      answer: "g/n",
      variables: ["g", "n"],
      hints: ["Think of splitting 12 into a part of size 3 and the leftover part."],
      solution: md`The leftover group has order $g/n$. For example, order 12 with a subgroup of order 3 leaves a group of order 4.`,
    },
    {
      id: "finite-simple-groups-factors",
      kind: "numeric",
      level: 3,
      prompt: md`Rotations of a shape in 30 equal steps form a cyclic group of order 30. Break it into simple pieces, always cutting off a piece of prime order. How many simple pieces do you get?`,
      answer: 3,
      hints: ["Each simple piece has prime order, and the orders multiply to 30.", "Factor 30 into primes."],
      solution: md`The pieces have orders equal to the prime factors of 30, since $30 = 2 \cdot 3 \cdot 5$. That is 3 pieces, with orders 2, 3 and 5.`,
    },
    {
      id: "finite-simple-groups-odd-order",
      kind: "choice",
      level: 3,
      prompt: md`The Feit–Thompson theorem says every finite group of odd order breaks into prime-order pieces. What does this say about a finite simple group that is not of prime order?`,
      options: [
        "Its order is even.",
        "Its order is odd.",
        "Its order is a power of 2.",
        "It must be an alternating group.",
      ],
      correct: 0,
      hints: ["If its order were odd, what would the theorem say about its pieces?"],
      solution: md`If the order were odd, the group would break into prime-order pieces. A simple group cannot break into smaller pieces, so it would itself have prime order. So a simple group that does not have prime order must have even order.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Order of an alternating group", tex: "|A_n| = \\frac{n!}{2}" },
      { name: "Order of a quotient", tex: "|G/N| = \\frac{|G|}{|N|}" },
      { name: "Lagrange's rule", tex: "|H|\\ \\text{divides}\\ |G|\\ \\text{for any subgroup}\\ H\\le G" },
    ],
    keyIdeas: [
      "A simple group cannot be broken into smaller groups, like a prime number cannot be factored.",
      "Every finite group is built from simple groups, and the list of pieces is unique.",
      "The simple groups are prime-order groups, alternating groups, groups of Lie type, and 26 sporadic groups.",
    ],
    pitfalls: [
      "Simple does not mean easy or small: the Monster has about $8\\times10^{53}$ elements.",
      "Groups with the same list of simple pieces need not be the same group.",
    ],
  },
  glossary: [
    { term: "simple group", plain: "A group of symmetries that cannot be broken into smaller groups.", definition: "A nontrivial group whose only normal subgroups are the trivial group and itself.", origin: "Évariste Galois recognised the idea in the 1830s; the modern term is from the nineteenth century." },
    { term: "sporadic group", plain: "One of 26 simple groups that do not belong to any infinite family.", definition: "A finite simple group outside the cyclic, alternating and Lie-type families.", etymology: "Greek sporadikos, 'scattered', from speirein, 'to sow'.", origin: "The Mathieu groups were found in the 1860s and 1870s; the others between 1965 and 1980." },
    { term: "alternating group", plain: "The group of even shuffles of n things, which has n!/2 members.", definition: "The subgroup of the symmetric group $S_n$ consisting of even permutations.", etymology: "Latin alternare, 'to do by turns'." },
    { term: "Monster group", plain: "The largest sporadic simple group, with about 8 times 10 to the 53rd power elements.", definition: "The sporadic simple group of order $2^{46}\\cdot 3^{20}\\cdot 5^9\\cdot 7^6\\cdot 11^2\\cdot 13^3\\cdot 17\\cdot 19\\cdot 23\\cdot 29\\cdot 31\\cdot 41\\cdot 47\\cdot 59\\cdot 71$.", origin: "Predicted by Fischer and Griess in the 1970s; constructed by Griess around 1980." },
  ],
});
