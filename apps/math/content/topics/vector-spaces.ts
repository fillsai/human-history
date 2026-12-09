import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "vector-spaces",
  title: "Vector Spaces",
  strand: "algebra",
  era: "rigor",
  year: 1888,
  yearNote: "Peano gave the axioms in 1888; Grassmann's Ausdehnungslehre is 1844.",
  origin: "Grassmann, Peano",
  prerequisites: ["matrices-linear-algebra"],
  difficulty: 3,
  summary: "Abstract linear algebra.",
  minutes: 30,
  objectives: [
    "Explain what it means for a collection of objects to form a vector space.",
    "Compute linear combinations and test small sets for independence.",
    "Use a basis to find the dimension of a space.",
  ],
  lesson: md`
> **In simple words.** A vector space is any collection of things that you can add together and stretch by a number, as long as the usual fair rules hold. Arrows, lists of numbers and even polynomials can all qualify. Once you prove something from the rules, it holds for every example at once.

## Two moves: add and stretch

Think of recipes as lists of amounts. A pancake recipe might be $(2, 1, 3)$: 2 cups of flour, 1 egg, 3 cups of milk. You can do two things with lists like this.

- **Add** two lists, entry by entry: $(2,1,3) + (1,0,2) = (3,1,5)$.
- **Stretch** a list by a number (called a **scalar**), entry by entry: $2\cdot(2,1,3) = (4,2,6)$. That is the double batch.

The same two moves work on arrows in the plane, where adding means placing arrows tip to tail. A collection of things with these two moves, obeying the fair rules below, is a **vector space**. Its members are called **vectors**.

## The fair rules

For any vectors $u, v, w$ and any numbers $a, b$, we need these eight rules.

1. $u + v = v + u$ (order does not matter).
2. $(u+v)+w = u+(v+w)$ (grouping does not matter).
3. There is a zero vector $0$ with $v + 0 = v$.
4. Each $v$ has an opposite $-v$ with $v + (-v) = 0$.
5. $a(u+v) = au + av$.
6. $(a+b)v = av + bv$.
7. $(ab)v = a(bv)$.
8. $1\cdot v = v$.

We also need the results to stay inside the collection. Adding two members, or stretching one, must give another member. The numbers we stretch by come from a number system, usually the real numbers.

## Examples, some surprising

- **Lists of two numbers**, $(x, y)$. This is the plane. We call it $\mathbb R^2$.
- **Lists of three numbers.** This is ordinary 3D space, $\mathbb R^3$.
- **Polynomials** (sums of powers of $x$ with number multipliers) of degree at most 2, such as $1 + 3x - 5x^2$. Add them by adding matching parts. Stretch by multiplying each part.
- **Sound waves, or any functions** you can add and scale. The sum of two sound waves is another sound wave.

Here is a worked example with polynomials. Let $f = 1 + x$ and $g = x^2$. Then $3f - 2g = 3 + 3x - 2x^2$. Combining polynomials this way follows exactly the same rules as combining arrows.

A **non-example** helps too. Take all points $(x,y)$ with $x + y = 1$, a line that misses the origin. Adding $(1,0)$ and $(0,1)$ gives $(1,1)$, which is not on the line. So adding leaves the collection, and it is not a vector space. The zero vector $(0,0)$ is missing as well.

## Combining vectors: span, independence, basis

A **linear combination** of vectors $v_1, \ldots, v_k$ is a sum $a_1v_1 + \cdots + a_kv_k$ with numbers $a_i$. The collection of all such sums is their **span**.

Vectors are **linearly independent** if none of them is a combination of the others. For example, $(1,2)$ and $(2,4)$ are not independent, because $(2,4) = 2\cdot(1,2)$. But $(1,0)$ and $(0,1)$ are independent.

A **basis** is a list of independent vectors whose span is the whole space. Every vector then has exactly one set of multipliers, called its coordinates. In $\mathbb R^2$ the list $(1,0), (0,1)$ is a basis, and $(5,7) = 5(1,0) + 7(0,1)$.

Every basis of a space has the same number of vectors. That number is the **dimension**. The plane has dimension 2. Polynomials of degree at most 2 have basis $1, x, x^2$, so dimension 3.

> **Try it.** Are $(1,2)$ and $(3,k)$ independent? Find the one value of $k$ that makes them dependent, then check by writing $(3,k)$ as a multiple of $(1,2)$.

## Why bother with the abstract version?

Because one proof covers every example. Suppose you show from the eight rules that $0\cdot v$ is the zero vector. That fact then holds for arrows, polynomials and sound waves all at once. This is the great gain from the abstract view.

:::detailed
### A closer look

**Precise definition.** A vector space over a field $F$ (for example the real or complex numbers) is a set $V$ with an addition $V\times V\to V$ and a scalar multiplication $F\times V\to V$ satisfying the eight rules. Notice that rules 1 to 4 say $(V,+)$ is an abelian group (a set with a commutative addition, a zero and opposites).

**Facts that follow.** From the rules alone you can prove that the zero vector is unique, that $0\cdot v = 0$ and $(-1)v = -v$. Each of these uses only the eight rules, not any picture.

**Subspaces.** A subset $W\subseteq V$ is a subspace if it contains $0$ and is closed under addition and scalar multiplication. The set $\{(x,y,z): x+y+z=0\}$ is a subspace of $\mathbb R^3$ of dimension 2. A basis is $(1,0,-1)$ and $(0,1,-1)$. Indeed, any such vector is $(x, y, -x-y) = x(1,0,-1) + y(0,1,-1)$, and the two are independent, so two vectors suffice.

**Dimension is well defined.** The key lemma (a helper result) says that if a space is spanned by $n$ vectors then no list of more than $n$ vectors is independent. It follows that all bases have the same size. Infinite-dimensional spaces, such as all polynomials, have no finite basis; $1, x, x^2, \ldots$ is an infinite one. Infinite bases in full generality need extra set-theoretic tools (the axiom of choice).

**Structure-preserving maps.** A linear map $T$ satisfies $T(au+bv) = aT(u)+bT(v)$. Once a basis is chosen, a linear map between finite-dimensional spaces is a matrix. Two vector spaces over $F$ of the same finite dimension are isomorphic (the same in structure).

**History caveats.** Hermann Grassmann's Die lineale Ausdehnungslehre (1844) developed what we now call linear algebra in arbitrary dimension, in a very abstract style that few read at first. Giuseppe Peano's Calcolo geometrico (1888) gave a clear axiomatic definition of what he called linear systems, close to the modern one, and cited Grassmann. William Rowan Hamilton introduced the word "vector" in the 1840s in his work on quaternions. The modern abstract definition became standard in the early twentieth century, helped by function-space work such as that of Banach and Hilbert, and by textbooks of the 1930s.
:::

## Quick check

1. What is $2(1,3) + (−1,4)$? ||| $(2,6) + (-1,4) = (1,10)$.
2. Is the set of points $(x,y)$ with $x \ge 0$ a vector space? ||| No. Stretching $(1,0)$ by $-1$ gives $(-1,0)$, which is outside the set.
3. What is the dimension of the space of polynomials of degree at most 3? ||| 4, since $1, x, x^2, x^3$ is a basis.
`,
  problems: [
    {
      id: "vector-spaces-combo",
      kind: "numeric",
      level: 1,
      prompt: md`Let $u = (2,1,0)$ and $v = (1,-1,4)$. Compute $3u - v$ and give the sum of its three entries.`,
      answer: 5,
      hints: ["Compute $3u = (6,3,0)$ first.", "Subtract $v$ entry by entry."],
      solution: md`$3u - v = (6-1,\ 3-(-1),\ 0-4) = (5,4,-4)$. The sum of entries is $5+4-4 = 5$.`,
    },
    {
      id: "vector-spaces-not-space",
      kind: "choice",
      level: 1,
      prompt: md`Which of these collections is NOT a vector space (with the usual addition and scaling)?`,
      options: [
        "All lists $(x,y)$ of two real numbers",
        "All points $(x,y)$ with $x + y = 1$",
        "All polynomials of degree at most 2",
        "All points $(x,y)$ with $x + y = 0$",
      ],
      correct: 1,
      hints: ["Does it contain the zero vector $(0,0)$?"],
      solution: md`The line $x + y = 1$ does not contain $(0,0)$, and the sum $(1,0)+(0,1) = (1,1)$ leaves the line. The line $x+y=0$ passes through the origin and is closed under both moves, so it is a vector space.`,
    },
    {
      id: "vector-spaces-dependent",
      kind: "numeric",
      level: 2,
      prompt: md`Find $k$ so that $(1,2)$ and $(3,k)$ are linearly dependent.`,
      answer: 6,
      hints: ["Dependent means one is a multiple of the other.", "$(3,k) = 3\\cdot(1,2)$."],
      solution: md`If $(3,k) = c\cdot(1,2)$ then $c = 3$ from the first entry, so $k = 2c = 6$.`,
    },
    {
      id: "vector-spaces-dimension",
      kind: "numeric",
      level: 3,
      prompt: md`The set $W = \{(x,y,z) : x + y + z = 0\}$ is a subspace of $\mathbb R^3$. What is its dimension?`,
      answer: 2,
      hints: ["You can pick $x$ and $y$ freely.", "Then $z = -x-y$ is forced."],
      solution: md`Every vector in $W$ is $(x,y,-x-y) = x(1,0,-1) + y(0,1,-1)$. The two vectors are independent and span $W$, so $\dim W = 2$.`,
    },
    {
      id: "vector-spaces-coordinate",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $v = 3(1,2) + t(0,1)$. Write the second entry of $v$ in terms of $t$.`,
      answer: "6+t",
      variables: ["t"],
      hints: ["Compute each part entry by entry.", "$3(1,2) = (3,6)$."],
      solution: md`$3(1,2) = (3,6)$ and $t(0,1) = (0,t)$. So $v = (3,\ 6+t)$ and the second entry is $6+t$.`,
    },
    {
      id: "vector-spaces-independent",
      kind: "choice",
      level: 2,
      prompt: md`Which pair of vectors in $\mathbb R^2$ is linearly independent?`,
      options: [
        "$(1,2)$ and $(2,4)$",
        "$(0,0)$ and $(1,5)$",
        "$(1,1)$ and $(-3,-3)$",
        "$(1,1)$ and $(1,-1)$",
      ],
      correct: 3,
      hints: ["Check whether one vector is a multiple of the other."],
      solution: md`$(2,4) = 2(1,2)$, $(0,0) = 0\cdot(1,5)$, and $(-3,-3) = -3(1,1)$, so those pairs are dependent. $(1,1)$ and $(1,-1)$ are not multiples of each other, so they are independent.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Linear combination", tex: "a_1 v_1 + a_2 v_2 + \\cdots + a_k v_k" },
      { name: "Linearity of a map", tex: "T(au + bv) = a\\,T(u) + b\\,T(v)" },
      { name: "Coordinates in a basis", tex: "v = c_1 b_1 + \\cdots + c_n b_n" },
    ],
    keyIdeas: [
      "A vector space is any collection closed under adding and scaling that obeys the eight rules; arrows, lists, polynomials and functions all qualify.",
      "A basis is an independent list that spans the space; the number of vectors in it is the dimension.",
      "A proof from the rules holds for every example at once.",
    ],
    pitfalls: [
      "A vector space must contain the zero vector; a line that misses the origin is not one.",
      "Closure matters: sums and multiples must stay inside the collection.",
      "A vector need not be an arrow or a list of numbers.",
    ],
  },
  glossary: [
    { term: "vector space", plain: "A collection of things that can be added and stretched by numbers, following the usual fair rules.", definition: "A set with addition and scalar multiplication satisfying eight axioms over a field.", origin: "Grassmann developed the idea in 1844; Peano gave a clear axiomatic definition in 1888." },
    { term: "linear combination", plain: "A sum of vectors, each first stretched by a number.", definition: "An expression $a_1v_1+\\cdots+a_kv_k$ with numbers $a_i$.", etymology: "Latin linea, 'line, linen thread'." },
    { term: "basis of a vector space", plain: "A shortest list of vectors that can build every vector by stretching and adding.", definition: "A linearly independent list that spans the space.", etymology: "Greek basis, 'step, base'." },
    { term: "linear independence", plain: "A list of vectors where none can be built from the others.", definition: "The only combination $a_1v_1+\\cdots+a_kv_k$ equal to zero has all $a_i=0$." },
  ],
});
