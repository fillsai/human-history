import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "transfinite-numbers",
  title: "Ordinals and Cardinals",
  strand: "logic",
  era: "rigor",
  year: 1895,
  yearNote: "Cantor's ordinals 1883; the Beitrage, 1895 and 1897.",
  origin: "Georg Cantor",
  prerequisites: ["cantor-set-theory"],
  difficulty: 5,
  summary: "Counting beyond the finite.",
  minutes: 35,
  objectives: [
    "Explain the difference between a cardinal (how many) and an ordinal (which place in a line).",
    "Compute simple ordinal sums and products such as $1+\\omega$, $\\omega+1$, $2\\cdot\\omega$ and $\\omega\\cdot2$, and count subsets with $2^n$.",
    "Use pairing arguments, including Cantor's diagonal idea, to show when two infinite collections have the same size or different sizes.",
  ],
  lesson: md`
> **In simple words.** Cantor gave two kinds of numbers for infinite collections. Cardinals tell you how big a collection is. Ordinals (numbers that say where something sits in a line) tell you its order. After 1, 2, 3 and so on comes a first infinite place, written $\omega$.

## How many? Pairing things up

How do you know two collections have the same size without counting them? Pair them off. If every cup has exactly one saucer and no saucer is left over, there are as many cups as saucers.

Cantor used this idea for infinite collections too. Two collections have the same **cardinal number** (their size) when you can pair their members one-to-one with nothing left over. Such a pairing is called a bijection.

The counting numbers $1,2,3,\ldots$ and the even numbers $2,4,6,\ldots$ look different in size, since the evens are only half of the counting numbers. But pair $n$ with $2n$. Every counting number gets one even partner and every even number is used. So they have the same size. This size is called $\aleph_0$ ("aleph-zero"), after the Hebrew letter aleph.

## The hotel that is always full

Picture a hotel with infinitely many rooms, numbered $1,2,3,\ldots$. Every room is taken. A new guest arrives. Can you fit them in?

Yes. Ask the guest in room $n$ to move to room $n+1$. Everyone still has a room, and room 1 is free. The same trick makes room for 3 new guests: move room $n$ to room $n+3$.

An infinite bus of new guests arrives. Move the guest in room $n$ to room $2n$. All the odd rooms are now empty, and bus passenger number $k$ takes room $2k-1$. So "infinity plus infinity" is still $\aleph_0$.

> **Try it.** The hotel is full and 10 guests arrive. Which move sends each old guest to a new room, and which rooms are free afterwards?

## Some infinities are bigger

Are all infinite collections the same size? Cantor showed no. The real numbers between 0 and 1 are too many to list. Suppose someone writes a list of them as decimals. Build a new decimal that differs from the first number in its first digit, from the second number in its second digit, and so on. This new number is not on the list. This is the **diagonal argument**.

A second way to get bigger sizes: a collection with $n$ members has $2^n$ subsets (sub-collections). For $n=3$ the subsets of $\{x,y,z\}$ are $\varnothing$, $\{x\}$, $\{y\}$, $\{z\}$, $\{x,y\}$, $\{x,z\}$, $\{y,z\}$ and $\{x,y,z\}$, that is $2^3=8$. Cantor proved that for infinite collections too, the subsets are strictly more numerous than the members.

So there is an endless ladder of bigger and bigger infinite sizes.

## Which place in line? Ordinals

Now think of a queue instead of a size. Ordinals record the **place** in a line. The places $1,2,3,\ldots$ come first. Cantor then added a new place right after all of them, written $\omega$ (the Greek letter omega). Then comes $\omega+1$, then $\omega+2$, and so on.

After all of those comes $\omega+\omega$, written $\omega\cdot2$. Then $\omega\cdot3$, and eventually $\omega\cdot\omega=\omega^2$. The list of places never stops.

Order matters here. Take the sum $1+\omega$. Put one new person at the front of an infinite queue. Everyone can be renumbered $1,2,3,\ldots$ again, so the line looks like $\omega$. Therefore $1+\omega=\omega$.

But $\omega+1$ means putting the new person at the **back**. Now someone stands after infinitely many people. No renumbering removes that last place, so $\omega+1$ is a different ordinal from $\omega$. Both queues have size $\aleph_0$, but they are not the same line.

For products, $\alpha\cdot\beta$ means $\beta$ copies of $\alpha$ placed one after another. Then $\omega\cdot2=\omega+\omega$, which is longer than $\omega$. But $2\cdot\omega$ means $\omega$ copies of 2 places, which is just $\omega$. So $2\cdot\omega=\omega$ while $\omega\cdot2\ne\omega$.

:::detailed
### A closer look

**Well-orderings.** An ordinal is the order type of a well-ordered set: a linearly ordered set in which every nonempty subset has a least element. Two well-ordered sets have the same order type when there is an order-preserving bijection between them. Every well-ordered set is isomorphic to exactly one ordinal, and any two ordinals are comparable: one is an initial segment of the other. The modern construction, in which each ordinal is the set of smaller ordinals, is due to von Neumann (1923). Cantor's own definition used order types.

**Successors and limits.** An ordinal is a successor ($\alpha+1$) or a limit (not zero and not a successor, such as $\omega$ or $\omega\cdot2$). Addition and multiplication are defined by recursion, so $\alpha+(\beta+1)=(\alpha+\beta)+1$ and $\alpha+\lambda=\sup_{\beta<\lambda}(\alpha+\beta)$ at limits. Addition and multiplication are associative but not commutative. Left distributivity $\alpha(\beta+\gamma)=\alpha\beta+\alpha\gamma$ holds, but right distributivity fails: $(1+1)\cdot\omega=\omega$ whereas $1\cdot\omega+1\cdot\omega=\omega\cdot2$.

**Cantor normal form.** Every ordinal $\alpha>0$ can be written uniquely as $\omega^{\beta_1}c_1+\cdots+\omega^{\beta_k}c_k$ with $\beta_1>\cdots>\beta_k$ and positive whole numbers $c_i$. The least ordinal $\varepsilon_0$ with $\omega^{\varepsilon_0}=\varepsilon_0$ is the limit of $\omega,\ \omega^\omega,\ \omega^{\omega^\omega},\ldots$. It is still countable.

**Cardinals.** A cardinal is, in modern treatments, an initial ordinal: one that is not in bijection with any smaller ordinal. Then $\aleph_0=\omega$ is the first infinite cardinal, and $\aleph_1$ is the first ordinal that is not countable. Cantor's theorem says that for any set $A$, the power set has strictly larger cardinality than $A$: there is no bijection (and no surjection) from $A$ onto its power set. Hence $2^{\aleph_0}>\aleph_0$. The real numbers have cardinality $2^{\aleph_0}$.

**The continuum hypothesis.** Cantor conjectured that $2^{\aleph_0}=\aleph_1$, that is, no size lies strictly between the counting numbers and the real numbers. Gödel (1940) showed it cannot be disproved from the usual axioms of set theory, and Cohen (1963) showed it cannot be proved from them, assuming those axioms are consistent. So it is independent of them.

**Choice and comparability.** That every two cardinals are comparable, and that every set can be well-ordered, depend on the axiom of choice (Zermelo, 1904 for the well-ordering theorem).

**Paradoxes.** In 1897 Burali-Forti noticed that the collection of all ordinals would itself be a well-ordered set, and so its order type would be an ordinal larger than all ordinals. This is a contradiction if the collection is treated as a set. Cantor himself seems to have understood this issue around 1895–1899, though historians discuss exactly when. It led to the distinction between sets and proper classes.

**History, with caveats.** Cantor introduced the transfinite ordinals in his 1883 work on the foundations of a general theory of manifolds (*Grundlagen*) and presented his mature theory of cardinals and ordinals in two papers called *Beiträge zur Begründung der transfiniten Mengenlehre* (1895 and 1897). He used the aleph notation in these papers. Kronecker and others strongly opposed these ideas, and Cantor suffered long periods of illness; historians disagree about how far the opposition caused them.
:::

## Quick check

1. The guest in each room $n$ of the full hotel moves to room $n+1$. Which room becomes free? ||| Room 1.
2. Which is true: $1+\omega=\omega$ or $\omega+1=\omega$? ||| $1+\omega=\omega$. Adding a place at the front can be renumbered away, but a place at the back cannot.
3. How many subsets does a collection of 4 members have? ||| $2^4=16$.
`,
  problems: [
    {
      id: "transfinite-numbers-hotel-shift",
      kind: "numeric",
      level: 1,
      prompt: md`The hotel with rooms $1,2,3,\ldots$ is full. The guest in each room $n$ moves to room $n+3$ so that 3 new guests can be fitted in. How many rooms are free after the move?`,
      answer: 3,
      hints: ["Which rooms are no longer anyone's new room?", "Nobody moves into rooms $1$, $2$ or $3$."],
      solution: md`Old guests now fill rooms $4,5,6,\ldots$, so rooms $1$, $2$ and $3$ are empty. That is 3 free rooms, enough for the 3 new guests.`,
    },
    {
      id: "transfinite-numbers-ordinal-sum",
      kind: "choice",
      level: 2,
      prompt: md`Using the usual rules of ordinal arithmetic, which equation is true?`,
      options: ["$\\omega+1=\\omega$", "$1+\\omega=\\omega$", "$\\omega+1=1+\\omega$", "$\\omega\\cdot2=\\omega$"],
      correct: 1,
      hints: ["Adding a place at the front of an infinite line can be renumbered away.", "Adding a place at the back cannot."],
      solution: md`A new first place can be absorbed by renumbering, so $1+\omega=\omega$. But $\omega+1$ has a last place, so it is bigger than $\omega$, and so $\omega+1\ne1+\omega$. Also $\omega\cdot2=\omega+\omega$ is bigger than $\omega$.`,
    },
    {
      id: "transfinite-numbers-subsets-count",
      kind: "numeric",
      level: 2,
      prompt: md`How many subsets (including the empty subset and the whole collection) does a collection with 10 members have?`,
      answer: 1024,
      hints: ["Each member is either in a subset or out of it.", "That is 2 choices for each of the 10 members."],
      solution: md`Each of the 10 members is either in or out, giving $2^{10}=1024$ subsets.`,
    },
    {
      id: "transfinite-numbers-bus-room",
      kind: "symbolic",
      level: 2,
      prompt: md`In the full hotel, each old guest in room $n$ moves to room $2n$, leaving the odd rooms free. Bus passenger number $k$ ($k=1,2,3,\ldots$) takes the $k$-th odd room. Enter the room number in terms of $k$.`,
      answer: "2*k-1",
      variables: ["k"],
      hints: ["The odd rooms are $1,3,5,\\ldots$.", "The first odd room is 1 and each next one is 2 more."],
      solution: md`The odd rooms are $1,3,5,\ldots$, so the $k$-th odd room is $2k-1$. For $k=1$ that is room 1, for $k=2$ room 3, and so on.`,
    },
    {
      id: "transfinite-numbers-why-not-equal",
      kind: "choice",
      level: 3,
      prompt: md`Why is $\omega+1$ a different ordinal from $\omega$, even though both collections have the same size $\aleph_0$?`,
      options: [
        "Because $\\omega+1$ has more members than any collection of size $\\aleph_0$.",
        "Because ordinals measure size, and $\\omega+1$ is bigger in size.",
        "Because $\\omega+1$ has a last place after infinitely many places, while $\\omega$ has no last place.",
        "Because the two collections cannot be paired one-to-one.",
      ],
      correct: 2,
      hints: ["Ordinals record order, not just size.", "Does either queue have a last member?"],
      solution: md`The two collections can be paired one-to-one, so they have the same cardinal $\aleph_0$. But an order-preserving pairing is impossible: $\omega+1$ has a last place and $\omega$ does not. So they are different ordinals.`,
    },
    {
      id: "transfinite-numbers-diagonal",
      kind: "choice",
      level: 3,
      prompt: md`What does Cantor's diagonal argument show?`,
      options: [
        "No list of decimal numbers between 0 and 1 can contain all of them.",
        "The counting numbers and the even numbers have different sizes.",
        "The set of fractions is bigger than the set of counting numbers.",
        "Every infinite collection can be written as a list.",
      ],
      correct: 0,
      hints: ["Given any list, the argument builds a number that differs from each listed number in some digit."],
      solution: md`Given any list of decimals, change the $n$-th digit of the $n$-th number to get a new number that differs from every number on the list. So no list is complete. The counting numbers and even numbers have the same size (pair $n$ with $2n$), and the fractions can be listed, so they are not bigger.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Subsets of an $n$-member collection", tex: "2^n" },
      { name: "Cantor's theorem", tex: "|A|<|\\mathcal{P}(A)|" },
      { name: "Absorbing on the left", tex: "1+\\omega=\\omega\\quad\\text{but}\\quad \\omega+1>\\omega" },
      { name: "Products of ordinals", tex: "2\\cdot\\omega=\\omega\\quad\\text{but}\\quad \\omega\\cdot2=\\omega+\\omega" },
    ],
    keyIdeas: [
      "Two collections have the same cardinal when their members can be paired one-to-one.",
      "Ordinals record order; cardinals record size. They agree for finite collections and differ for infinite ones.",
      "Ordinal addition and multiplication are not commutative.",
      "Cantor's theorem gives an endless ladder of bigger infinite sizes.",
    ],
    pitfalls: [
      "Infinity is not one idea: there are many infinite sizes and many infinite positions.",
      "Do not treat ordinal sums like cardinal sums: $\\omega+1\\ne1+\\omega$ even though both have size $\\aleph_0$.",
    ],
  },
  glossary: [
    { term: "cardinal number", plain: "A number that tells how many members a collection has, found by pairing members one-to-one.", definition: "The equivalence class (or a chosen representative) of sets under bijection.", etymology: "Latin cardinalis, 'principal, chief', from cardo, 'hinge'.", origin: "Cantor used the term 'cardinal number' (Kardinalzahl) in his papers of the 1880s and 1890s." },
    { term: "ordinal number", plain: "A number that tells the place of something in an ordered line, such as first, second, or the place after all the finite ones.", definition: "The order type of a well-ordered set.", etymology: "Latin ordinalis, from ordo, 'order, row'.", origin: "Cantor introduced transfinite ordinals in 1883." },
    { term: "aleph-zero", plain: "The size of the counting numbers, the smallest kind of infinity.", definition: "The cardinality $\\aleph_0$ of any countably infinite set.", etymology: "Aleph is the first letter of the Hebrew alphabet.", origin: "Cantor used aleph notation in the Beiträge of 1895 and 1897." },
  ],
});
