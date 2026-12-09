import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "group-theory",
  title: "Group Theory",
  strand: "algebra",
  era: "rigor",
  year: 1854,
  yearNote: "Cayley gave the abstract definition in 1854; Galois (1832), Jordan (1870) and others developed it.",
  origin: "Cayley, Galois, Jordan",
  prerequisites: ["galois-theory", "modular-arithmetic"],
  difficulty: 4,
  summary: "Symmetry as an algebraic structure.",
  minutes: 30,
  objectives: [
    "Explain the four group rules and check them for a small example.",
    "Compute with clock-style groups and with the symmetry moves of a square or a triangle.",
    "Use the order of a group and of its parts, including Lagrange's rule, to answer counting questions.",
  ],
  lesson: md`
> **In simple words.** A group is a collection of moves that you can do one after another. Every move can be undone, and doing nothing counts as a move. Turning a square by quarter turns gives such a collection. Group theory studies what all such collections have in common, whatever they are made of.

## Moves that can be combined

Take a square piece of card lying on a table. Turn it by a quarter turn (90 degrees) and it fits back into its own outline. Call this move $r$. Let us look at all the moves of this kind:

- do nothing (call it $e$),
- turn by $90^\circ$ (this is $r$),
- turn by $180^\circ$ (this is $r$ twice),
- turn by $270^\circ$ (this is $r$ three times).

If you do two of these moves in a row, you get another move on the list. A quarter turn followed by a half turn is a three-quarter turn. Doing four quarter turns in a row brings you back to start, which is the same as doing nothing.

Every move can be undone. The undo of a quarter turn is a three-quarter turn. These four moves behave so well that mathematicians gave them a name.

## The four rules

A **group** is a collection of things, together with a way of combining two of them, that obeys four rules:

1. **Closed.** Combining two things from the collection gives another thing in the collection.
2. **Associative.** When you combine three things in a row, it does not matter how you bracket them: $(a\cdot b)\cdot c = a\cdot(b\cdot c)$.
3. **Identity.** There is a "do nothing" thing $e$ with $e\cdot a = a\cdot e = a$ for every $a$.
4. **Inverses.** For every $a$ there is a thing $a^{-1}$ with $a\cdot a^{-1} = a^{-1}\cdot a = e$.

Nothing in these rules says the things must be turns, or shapes, or even numbers.

## Clock arithmetic is a group

Use the numbers $0, 1, 2, \dots, 11$ on a clock face, and combine by adding and then wrapping around at 12. Then $9 + 7 = 16$, which wraps around to $4$. The identity is 0. The undo of $5$ is $7$, because $5 + 7 = 12$, which wraps to 0. All four rules hold, so this is a group.

Now try the numbers $1, 2, 3, 4, 5, 6$ and combine by multiplying and wrapping around at 7. Then $3 \cdot 5 = 15$, which wraps to $1$. So 5 is the undo of 3. This is a group too. Notice that there is nothing to rotate here, yet the same four rules hold.

## The count of a group, and a surprise

The number of things in a group is called its **order**. The turns of a square have order 4. The clock group has order 12.

If you also allow flipping the square over, there are four more moves, so the square has eight symmetries in all. Now a surprise: the order of moves can matter.

Label the corners of a triangle 1, 2, 3 from top, bottom right, bottom left. Let $r$ be the turn that moves each label one place clockwise around the triangle. Let $f$ be the flip that swaps the bottom two labels.

- Do $f$ then $r$: the labels read $(1,2,3)$, then $(1,3,2)$, then $(2,1,3)$.
- Do $r$ then $f$: the labels read $(1,2,3)$, then $(3,1,2)$, then $(3,2,1)$.

The results differ, so this group is not **commutative** (the order of combining matters). Clock groups are commutative. Triangle moves are not. This triangle group has six moves.

## Why bother?

Galois used the symmetries of an equation's solutions in 1832. He showed why some equations cannot be solved by a formula. Arthur Cayley's paper of 1854 described a group by its multiplication rule alone, with no equation in sight. That let people study the idea of symmetry by itself.

> **Try it.** List the symmetry moves of a rectangle that is not a square. Which moves are there, what is the order of the group, and does the order of moves matter?

:::detailed
### Formal definition and first consequences

A group is a set $G$ with a binary operation $\cdot : G\times G\to G$ satisfying associativity, an identity element $e$, and for each $a$ an inverse $a^{-1}$. From these rules alone:

- The identity is unique: if $e, e'$ are both identities, $e = e\cdot e' = e'$.
- Inverses are unique, and $(a\cdot b)^{-1} = b^{-1}\cdot a^{-1}$, since $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aa^{-1} = e$.
- You can cancel: if $ab = ac$ then multiplying on the left by $a^{-1}$ gives $b = c$.

A group is **abelian** (named for Niels Henrik Abel; the operation is commutative) when $ab = ba$ for all $a,b$.

### Subgroups and Lagrange's theorem

A **subgroup** $H\le G$ is a subset that is itself a group under the same operation. **Lagrange's theorem**: if $G$ is finite, $|H|$ divides $|G|$. Sketch: the left cosets $gH$ all have exactly $|H|$ elements, and they partition $G$, so $|G| = [G:H]\cdot|H|$. Consequences: an element of a group of order $n$ has an order dividing $n$, and a group of prime order $p$ is cyclic (generated by one element).

The theorem is named for Lagrange, whose work in the 1770s on permuting the roots of equations pointed in this direction. The statement about groups in the modern sense was formulated later.

### Examples

- $\mathbb{Z}/n\mathbb{Z}$ under addition is cyclic of order $n$. The element $a$ has order $n/\gcd(a,n)$. For example, 2 in $\mathbb{Z}/10$ has order 5.
- $(\mathbb{Z}/p\mathbb{Z})^\times$ for prime $p$ is a group of order $p-1$ under multiplication. For $p = 7$ the element 3 has order 6.
- $D_4$, the symmetries of a square, has order 8 (four rotations and four reflections) and is not abelian. The symmetries of an equilateral triangle form $S_3$, the group of all six **permutations** (rearrangements) of three objects.
- **Cayley's theorem**: every group embeds in a group of permutations of its own elements. In that sense permutation groups are the "general" case.

### History, with caveats

Lagrange (1770s), Ruffini and Abel (early 1800s) studied permutations of roots. Galois, in work written by 1832 and published by Liouville in 1846, used the word *groupe* for a set of permutations closed under combination. Cayley's 1854 paper *On the theory of groups, as depending on the symbolic equation $\theta^n = 1$* treated a group abstractly through its multiplication table, though for finite groups only. Jordan's *Traité des substitutions* (1870) gave the first systematic treatment of permutation groups. The now-standard axioms for infinite groups took shape over the following decades, and historians differ on exactly how to assign credit.
:::

## Quick check

1. On a 12-hour clock group, what is $9 + 7$? ||| $16$ wraps around to $4$.
2. The turns of a square (by $0^\circ, 90^\circ, 180^\circ, 270^\circ$) form a group. What undoes a $90^\circ$ turn? ||| A $270^\circ$ turn, because $90 + 270 = 360$, a full turn that is the same as doing nothing.
3. In the numbers $1$ to $6$ with multiplication wrapped at 7, what is the undo of 3? ||| $5$, because $3 \cdot 5 = 15 = 2\cdot 7 + 1$.
`,
  problems: [
    {
      id: "group-theory-clock",
      kind: "numeric",
      level: 1,
      prompt: md`In the clock group of the numbers $0$ to $11$ (add, then wrap around at 12), what is $9 + 7$?`,
      answer: 4,
      hints: ["Add as usual: you get 16.", "Subtract 12."],
      solution: md`$9 + 7 = 16$, and $16 - 12 = 4$.`,
    },
    {
      id: "group-theory-inverse-mod7",
      kind: "numeric",
      level: 2,
      prompt: md`In the group of the numbers $1,\dots,6$ with multiplication wrapped around at 7, what is the inverse of 3?`,
      answer: 5,
      hints: ["You need $3 \\cdot x$ to wrap to 1.", "Try the values 1 to 6."],
      solution: md`$3\cdot 1=3$, $3\cdot 2=6$, $3\cdot 3=9\to 2$, $3\cdot 4=12\to 5$, $3\cdot 5=15\to 1$. So the inverse of 3 is 5.`,
    },
    {
      id: "group-theory-square-order",
      kind: "numeric",
      level: 2,
      prompt: md`How many symmetry moves does a square have in all, counting turns, flips and the do-nothing move?`,
      answer: 8,
      hints: ["There are 4 turns.", "Each turn can be combined with a flip."],
      solution: md`There are four turns ($0^\circ$, $90^\circ$, $180^\circ$, $270^\circ$) and four flips (two across the sides' midlines and two along the diagonals). That makes $4 + 4 = 8$.`,
    },
    {
      id: "group-theory-order-of-element",
      kind: "numeric",
      level: 3,
      prompt: md`In the group of the numbers $0,\dots,9$ with addition wrapped around at 10, how many times must you add 2 to itself to first get back to 0?`,
      answer: 5,
      hints: ["Keep adding 2: 2, 4, 6, ...", "Stop at the first total that wraps to 0."],
      solution: md`$2, 4, 6, 8, 10\to 0$. It takes 5 additions, so 2 has order 5. This matches $10/\gcd(2,10) = 5$.`,
    },
    {
      id: "group-theory-lagrange",
      kind: "symbolic",
      level: 3,
      prompt: md`A group $G$ has order 12 and contains a subgroup with $h$ elements. By Lagrange's rule, how many copies (cosets) of the subgroup fit into $G$? Write the answer in terms of $h$.`,
      answer: "12/h",
      variables: ["h"],
      hints: ["The copies do not overlap and fill $G$ exactly.", "Divide the total by the size of one copy."],
      solution: md`The copies all have $h$ elements and together they fill the 12 elements of $G$ without overlap. So their number is $12/h$. (This is why $h$ must divide 12.)`,
    },
    {
      id: "group-theory-clock-inverse",
      kind: "symbolic",
      level: 2,
      prompt: md`In the clock group of $n$ hours, with $0 < a < n$, write the inverse of $a$ in terms of $n$ and $a$.`,
      answer: "n-a",
      variables: ["n", "a"],
      hints: ["The inverse $b$ satisfies $a + b$ wrapping to 0.", "So $a + b$ should equal $n$."],
      solution: md`We need $a + b \equiv 0$ wrapped at $n$. Taking $b = n - a$ gives $a + b = n$, which wraps to 0. Also $0 < n - a < n$, so it is a valid clock value.`,
    },
    {
      id: "group-theory-which-group",
      kind: "choice",
      level: 2,
      prompt: md`Which of these is a group?`,
      options: [
        "The whole numbers $0, 1, 2, \\dots$ under addition",
        "The integers under multiplication",
        "The non-zero fractions under multiplication",
        "The whole numbers $1, 2, 3, \\dots$ under subtraction",
      ],
      correct: 2,
      hints: ["Check each of the four rules.", "Which options have no inverse for some element, or are not closed?"],
      solution: md`The non-zero fractions are closed under multiplication, have identity 1, and each $\tfrac pq$ has inverse $\tfrac qp$. The others fail: 1 has no additive inverse in $0,1,2,\dots$; 2 has no multiplicative inverse in the integers; and subtraction is not closed (1 − 2 is not positive) and is not associative.`,
    },
    {
      id: "group-theory-abelian",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about groups is true?`,
      options: [
        "In every group, $ab = ba$ for all $a$ and $b$.",
        "Every group is made of turns and flips of a shape.",
        "A group can have the same do-nothing element in two different forms.",
        "A group can have $ab \\ne ba$ for some $a$ and $b$.",
      ],
      correct: 3,
      hints: ["Think about the flips and turns of a triangle."],
      solution: md`The six moves of a triangle give $f$ then $r$ a different result from $r$ then $f$. So groups need not be commutative. Groups can be made of numbers or clock values too, and the identity of a group is always unique.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Group rules", tex: "(ab)c = a(bc),\\quad ea = ae = a,\\quad aa^{-1} = a^{-1}a = e" },
      { name: "Inverse of a product", tex: "(ab)^{-1} = b^{-1}a^{-1}" },
      { name: "Lagrange's theorem", tex: "|G| = [G:H]\\cdot|H|" },
      { name: "Order of a in Z/n", tex: "\\operatorname{ord}(a) = \\frac{n}{\\gcd(a,n)}" },
    ],
    keyIdeas: [
      "A group is any collection with a combining rule that is closed, associative, has a do-nothing element, and has undo for every element.",
      "The elements need not be shapes or turns: clock numbers and fractions also form groups.",
      "The order of a subgroup always divides the order of the whole finite group.",
    ],
    pitfalls: [
      "Order of combining can matter: ab need not equal ba.",
      "Reverse the order when undoing a product: $(ab)^{-1} = b^{-1}a^{-1}$, not $a^{-1}b^{-1}$.",
    ],
  },
  glossary: [
    { term: "abstract group", plain: "A collection of things with a combining rule that is closed, associative, has a do-nothing element and has an undo for each element.", definition: "A set with an associative binary operation, an identity element, and inverses for every element.", origin: "Cayley's paper of 1854 described groups abstractly; Galois had used the word groupe for permutation groups in 1830-32." },
    { term: "subgroup", plain: "A smaller collection inside a group that is itself a group under the same rule.", definition: "A subset of a group that contains the identity and is closed under the operation and under taking inverses.", etymology: "Latin sub, 'under', plus group." },
    { term: "abelian group", plain: "A group in which the order of combining never matters.", definition: "A group whose operation is commutative: ab = ba for all a and b.", origin: "Named in honour of Niels Henrik Abel (1802-1829); the term came into use after his death." },
    { term: "order of a group", plain: "The number of things in a group.", definition: "The cardinality of the group; for an element, the smallest positive n with a^n equal to the identity.", etymology: "From Latin ordo, 'row, rank, arrangement'." },
    { term: "Lagrange's theorem", plain: "The size of a part of a finite group always divides the size of the whole group.", definition: "If H is a subgroup of a finite group G, then |H| divides |G|.", origin: "Named for Joseph-Louis Lagrange, whose 1770s work on permuting roots anticipated it; the statement for abstract groups is later." },
  ],
});
