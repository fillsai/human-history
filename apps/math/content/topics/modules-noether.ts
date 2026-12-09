import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "modules-noether",
  title: "Abstract Algebra: Noether",
  strand: "algebra",
  era: "rigor",
  year: 1921,
  yearNote: "Noether, Idealtheorie in Ringbereichen, 1921.",
  origin: "Emmy Noether",
  prerequisites: ["rings-and-ideals"],
  difficulty: 5,
  summary: "Modules and structural algebra.",
  minutes: 30,
  objectives: [
    "Explain what a module is and how it differs from a vector space.",
    "Compute with scalars from the whole numbers acting on lists and on clock-style numbers.",
    "Use the ascending chain condition to explain why some chains of ideals must stop.",
  ],
  lesson: md`
> **In simple words.** A module is like a vector space, but the scaling numbers come from a ring (a system with adding and multiplying) instead of a field. Noether noticed that in many rings a growing chain of ideals must eventually stop. That one fact makes many hard proofs short.

## Scaling by whole numbers

In a plane, you can stretch an arrow by any real number: by 2, by $\tfrac12$, by $-\sqrt3$. The numbers used for stretching are called **scalars**. For the plane they form a field (a system where you can add, subtract, multiply and divide by anything except zero).

Now let the scalars be only the whole numbers $\mathbb Z = \{\ldots, -2, -1, 0, 1, 2, \ldots\}$. You can add them and multiply them, but you cannot always divide. A set of objects that you can add together and scale by such numbers is a **module**.

Example: take all lists of two whole numbers, like $(2, -1)$. Add lists entry by entry, and scale by a whole number: $3\cdot(2,-1) = (6,-3)$. This module is written $\mathbb Z^2$. It looks like the plane, except that only whole-number scalings are allowed.

A module over a ring $R$ is a collection $M$ with an adding rule and a scaling rule by members of $R$, obeying the usual laws. For example $r(m + n) = rm + rn$ and $(r+s)m = rm + sm$.

## Where modules differ from vector spaces

Now take the clock-style numbers $0, 1, \ldots, 5$ with adding and multiplying done "mod 6" (wrap around after 5). Scale them by whole numbers. For example $2 \cdot 3 = 6$, which wraps to $0$. So $2$ times the nonzero element $3$ gives $0$.

This never happens in a vector space. There, if $c \ne 0$ and $c\,v = 0$, then $v = 0$, because you may divide by $c$. In a module you cannot always divide, so scaling a nonzero element can give zero.

Second example: in the clock numbers mod 10, which elements $x$ satisfy $5x = 0$? We need $5x$ to be a multiple of 10, so $x$ must be even. The solutions are $0, 2, 4, 6, 8$. Four of them are nonzero.

## Ideals and chains

A submodule is a part of a module that is itself a module. Inside the whole numbers, the submodules are the **ideals**: subsets closed under adding and under scaling by any whole number. The multiples of 12 form the ideal $(12)$. The multiples of 6 form $(6)$.

Because 12 is a multiple of 6, $(12)$ lies inside $(6)$. Then $(6) \subset (3) \subset (1) = \mathbb Z$.

This is an **ascending chain** (each ideal sits inside the next, and the ideals grow). It stops at $\mathbb Z$, the whole ring. Could such a chain grow forever?

In $\mathbb Z$, no. The ideal $(n)$ sits inside $(m)$ exactly when $m$ divides $n$. A nonzero number has only a finite number of divisors, so a chain starting at $(n)$ can only climb a finite number of steps. For $n = 60 = 2\cdot2\cdot3\cdot5$, each strict step removes at least one prime factor, so at most 4 steps happen: $(60)\subset(30)\subset(15)\subset(5)\subset(1)$.

> **Try it.** Start with the multiples of 12 and enlarge step by step. Is $(12) \subset (4) \subset (2) \subset (1)$ a valid chain? Yes: 12 is a multiple of 4, 4 of 2, and 2 of 1. How many steps does this chain have?

## Noether's key idea

A ring is called **Noetherian** when every ascending chain of ideals eventually stops growing. Emmy Noether's paper of 1921 put this "chain stops" condition at the centre of ideal theory. She showed that with it, you can break a big object into finitely many simple pieces.

Why does it help? Without it, a procedure like "split this into smaller parts, then split those" might go on forever. With it, the process must end. The condition replaces long calculations with a clean argument.

Not every ring has this property. Take polynomials (sums of powers of variables) in infinitely many variables $x_1, x_2, x_3, \ldots$ The ideals $(x_1) \subset (x_1, x_2) \subset (x_1, x_2, x_3) \subset \cdots$ keep growing and never stop.

## A little history

Number theorists such as Dedekind had studied ideals in the 1800s. Lasker (1905) had shown how to split ideals in polynomial rings into simple parts. Noether's 1921 paper, titled "Idealtheorie in Ringbereichen," proved a version for any ring with the chain condition, using only abstract structure. Her approach spread through her students and colleagues and shaped the textbook of van der Waerden (1930). The name "Noetherian" came later.

:::detailed
### A closer look

**Definitions.** A left module over a ring $R$ with $1$ is an abelian group $(M,+)$ with a scalar multiplication $R\times M\to M$ satisfying $r(m+n)=rm+rn$, $(r+s)m=rm+sm$, $(rs)m=r(sm)$ and $1m=m$. Over a field this gives a vector space. A $\mathbb Z$-module is exactly an abelian group, since $n\cdot m$ is repeated addition.

**Three equivalent forms of Noetherian.** For a ring $R$ (or module $M$) these are equivalent: (i) every ascending chain of ideals (submodules) stabilises; (ii) every non-empty set of ideals has a maximal element; (iii) every ideal is finitely generated. The proof of (i) from (iii) takes the union of a chain, which is an ideal, so it is generated by finitely many elements, all of which lie in one member of the chain.

**Examples.** Fields, $\mathbb Z$, and every principal ideal domain are Noetherian. Hilbert's basis theorem (1890) shows that if $R$ is Noetherian then so is $R[x]$, hence $k[x_1,\ldots,x_n]$ is Noetherian. The ring $k[x_1,x_2,\ldots]$ of polynomials in infinitely many variables is not.

**Worked check.** In $\mathbb Z/10$ as a $\mathbb Z$-module, $5x = 0$ means $10 \mid 5x$, so $2 \mid x$, giving $x \in \{0,2,4,6,8\}$. The submodule $\{x : 5x=0\}$ is $2\mathbb Z/10\mathbb Z$.

**The 1921 paper.** Noether showed that in a commutative ring with the ascending chain condition on ideals, every ideal is an intersection of finitely many primary ideals. This generalises the factorisation of integers into prime powers. Uniqueness statements of Lasker-Noether type are not proved here.

**Modules and her school.** Dedekind used the word Modul for certain subgroups, and the modern, systematic use of modules over general rings developed in the 1920s and 1930s. Historians credit Noether's lectures and her circle with promoting the module viewpoint, but exact credit for each step is hard to separate, so single-name statements are approximate.

**Not shown.** Structure theory such as the classification of finitely generated modules over a principal ideal domain is not covered here.
:::

## Quick check

1. In the integers, what is $3\cdot(2,-1)$ in the module $\mathbb Z^2$? ||| $(6,-3)$.
2. In the clock numbers mod 6, what is $2 \cdot 3$? ||| $6$ wraps to $0$. A nonzero element scaled by 2 gives zero.
3. Why must any chain $(n)\subset(m_1)\subset(m_2)\subset\cdots$ of ideals of $\mathbb Z$ stop (with $n \ne 0$)? ||| Each later ideal comes from a divisor of $n$, and $n$ has only finitely many divisors.
`,
  problems: [
    {
      id: "modules-noether-mod-scale",
      kind: "numeric",
      level: 1,
      prompt: md`In the clock numbers mod 7 (a module over the whole numbers), compute $3\cdot 5$ and give the answer between 0 and 6.`,
      answer: 1,
      hints: ["Compute $3 \\times 5$ first, then subtract multiples of 7."],
      solution: md`$3\cdot5 = 15 = 2\cdot 7 + 1$, so the answer is $1$.`,
    },
    {
      id: "modules-noether-gcd-ideal",
      kind: "numeric",
      level: 2,
      prompt: md`The ideal of the whole numbers generated by 12 and 18 (all numbers $12a + 18b$) equals the multiples of some number $d > 0$. Find $d$.`,
      answer: 6,
      hints: ["Every number $12a+18b$ is divisible by the greatest common divisor of 12 and 18.", "Can you write 6 as $12a + 18b$?"],
      solution: md`The greatest common divisor of 12 and 18 is 6. Also $6 = 18 - 12$, so 6 is in the ideal. Hence the ideal is the multiples of $6$, and $d = 6$.`,
    },
    {
      id: "modules-noether-chain-steps",
      kind: "numeric",
      level: 2,
      prompt: md`In the whole numbers, how many strict inclusions can the longest chain $(60) \subset \cdots \subset (1)$ have? (A strict inclusion adds at least one new number to the ideal.)`,
      answer: 4,
      hints: ["$(n) \\subset (m)$ strictly means $m$ is a smaller divisor of $n$.", "Each step can remove one prime factor of $60 = 2\\cdot2\\cdot3\\cdot5$."],
      solution: md`Each strict step goes to a proper divisor. The best you can do is remove one prime factor at a time: $60 \to 30 \to 15 \to 5 \to 1$. That is 4 strict inclusions, and 4 is the number of prime factors of 60 counted with repeats.`,
    },
    {
      id: "modules-noether-not-noetherian",
      kind: "choice",
      level: 2,
      prompt: md`Which of these rings has an ascending chain of ideals that never stops growing?`,
      options: [
        "The whole numbers $\\mathbb Z$",
        "The rational numbers $\\mathbb Q$",
        "Polynomials in infinitely many variables $x_1, x_2, \\ldots$ with whole-number coefficients",
        "Polynomials in one variable $x$ with whole-number coefficients",
      ],
      correct: 2,
      hints: ["Try the chain $(x_1) \\subset (x_1,x_2) \\subset (x_1,x_2,x_3) \\subset \\cdots$ in each ring."],
      solution: md`In the third ring, the chain $(x_1) \subset (x_1,x_2) \subset \cdots$ strictly grows forever. The other three rings are Noetherian: $\mathbb Z$ and $\mathbb Q$ by divisors or division, and $\mathbb Z[x]$ by Hilbert's basis theorem.`,
    },
    {
      id: "modules-noether-zero-divisor",
      kind: "numeric",
      level: 3,
      prompt: md`View the clock numbers mod 10 as a module over the whole numbers. How many nonzero elements $x$ satisfy $5x = 0$?`,
      answer: 4,
      hints: ["$5x = 0$ mod 10 means $5x$ is a multiple of 10.", "What does that force about $x$?"],
      solution: md`$10$ divides $5x$ exactly when $x$ is even. In $0,\dots,9$ the even values are $0,2,4,6,8$. Excluding $0$ leaves 4 nonzero solutions.`,
    },
    {
      id: "modules-noether-vs-vector-space",
      kind: "choice",
      level: 1,
      prompt: md`What is the main difference between a module over a ring and a vector space?`,
      options: [
        "Module scalars come from a ring, so you cannot always divide by a nonzero scalar.",
        "A module has no adding rule.",
        "A module cannot contain the zero element.",
        "Module scalars must be fractions.",
      ],
      correct: 0,
      hints: ["Recall that $2 \\cdot 3 = 0$ in the clock numbers mod 6."],
      solution: md`Vector-space scalars form a field, where nonzero scalars can be divided out. Ring scalars cannot always be divided out, and that allows behaviour such as $2\cdot 3 = 0$ mod 6.`,
    },
    {
      id: "modules-noether-scalar-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`In the module $\mathbb Z^2$, the element $a\cdot(2,1) + b\cdot(-1,3)$ has first entry $f(a,b)$. Write $f(a,b)$.`,
      answer: "2*a-b",
      variables: ["a", "b"],
      hints: ["Scale each list first, then add matching entries."],
      solution: md`$a\cdot(2,1) = (2a, a)$ and $b\cdot(-1,3) = (-b, 3b)$. Adding gives $(2a - b,\ a + 3b)$, so the first entry is $2a - b$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Module laws", tex: "r(m+n)=rm+rn,\\quad (r+s)m=rm+sm,\\quad (rs)m=r(sm),\\quad 1m=m" },
      { name: "Ascending chain condition", tex: "I_1\\subseteq I_2\\subseteq I_3\\subseteq\\cdots\\ \\Rightarrow\\ I_n=I_{n+1}=\\cdots\\ \\text{for some }n" },
      { name: "Ideals of the integers", tex: "(n)\\subseteq(m)\\iff m\\mid n" },
    ],
    keyIdeas: [
      "A module is a vector space whose scalars come from a ring rather than a field.",
      "An abelian group is the same thing as a module over the whole numbers.",
      "A ring is Noetherian when every ascending chain of ideals stops; this lets proofs end after finitely many steps.",
    ],
    pitfalls: [
      "In a module, c·m = 0 with c ≠ 0 does not force m = 0 (for example 2·3 = 0 mod 6).",
      "Not every ring is Noetherian; polynomials in infinitely many variables are a counterexample.",
    ],
  },
  glossary: [
    { term: "module", plain: "A collection you can add and scale, where the scaling numbers come from a ring.", definition: "An abelian group with a scalar multiplication by elements of a ring satisfying the distributive and associative laws.", etymology: "Latin modulus, 'a small measure'.", origin: "Dedekind used the German Modul for certain subgroups in the 1800s; the modern general sense developed in the early twentieth century." },
    { term: "Noetherian ring", plain: "A ring in which every growing chain of ideals must eventually stop growing.", definition: "A ring satisfying the ascending chain condition on ideals, equivalently one where every ideal is finitely generated.", origin: "Named for Emmy Noether, whose 1921 paper made this condition central." },
    { term: "ascending chain condition", plain: "The rule that a chain of ideals, each inside the next, cannot grow forever.", definition: "Every sequence $I_1 \\subseteq I_2 \\subseteq \\cdots$ of ideals is eventually constant.", origin: "Used by Noether in her 1921 paper." },
    { term: "scalar", plain: "A number used to stretch or scale something.", definition: "An element of the ring (or field) that acts on a module (or vector space) by scaling.", etymology: "Latin scala, 'ladder, steps'; the word was used by Hamilton in the 1840s for the real part of a quaternion." },
  ],
});
