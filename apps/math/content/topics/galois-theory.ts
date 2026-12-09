import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "galois-theory",
  title: "Galois Theory",
  strand: "algebra",
  era: "enlightenment",
  year: 1832,
  yearNote: "Galois' work was written in 1830-32 and published by Liouville in 1846.",
  origin: "Évariste Galois",
  prerequisites: ["abel-ruffini"],
  difficulty: 5,
  summary: "Symmetry of roots decides solvability.",
  minutes: 35,
  objectives: [
    "Explain how the allowed swaps of roots form a symmetry pattern attached to an equation.",
    "Compute the swaps allowed for simple equations such as $x^2-2=0$ and $(x^2-2)(x^2-3)=0$.",
    "State the Galois criterion for solving equations with roots and explain why degree five can fail.",
  ],
  lesson: md`
> **In simple words.** Every equation has roots, the numbers that solve it. Galois looked at the ways you can swap the roots and still keep every true fact about them true. The pattern of allowed swaps tells you whether the equation can be solved with roots and the usual operations.

## Swapping roots

Take $x^2 - 2 = 0$. It has two roots, $\sqrt2$ and $-\sqrt2$. They look like twins. Anything you can say about one using only whole numbers and fractions is also true for the other.

For example, $\sqrt2 \cdot \sqrt2 = 2$ is true, and so is $(-\sqrt2)\cdot(-\sqrt2) = 2$. The sum of the roots is $0$, and the product is $-2$. If you swap the two roots, the sum is still $0$ and the product is still $-2$.

The swap "$\sqrt2 \leftrightarrow -\sqrt2$" is therefore allowed. Doing nothing is allowed too. So this equation has exactly two allowed moves.

The key rule is this. A swap of roots is allowed when it keeps every relation true that uses only the roots, plus whole numbers and fractions (the rational numbers). A relation here means an equation such as $r_1 + r_2 = 0$.

## A first real example

Now take $(x^2 - 2)(x^2 - 3) = 0$. It has four roots: $\sqrt2$, $-\sqrt2$, $\sqrt3$ and $-\sqrt3$. There are 24 ways to shuffle four things. Which shuffles are allowed?

The roots $\pm\sqrt2$ satisfy $x^2 = 2$. Any allowed swap must send a root with square 2 to another root with square 2. So $\sqrt2$ can only go to $\pm\sqrt2$. In the same way, $\sqrt3$ can only go to $\pm\sqrt3$.

That leaves two independent choices, each with 2 options. So there are $2 \times 2 = 4$ allowed swaps, far fewer than 24. You can keep both roots in place, flip the sign of $\sqrt2$ only, flip $\sqrt3$ only, or flip both.

Now check a deeper fact. The product $\sqrt2 \cdot \sqrt3 = \sqrt6$. Flipping only $\sqrt2$ sends $\sqrt6$ to $-\sqrt6$. That is fine, because the roots $\pm\sqrt6$ are not among the four roots of our equation.

> **Try it.** Write $a = \sqrt2 + \sqrt3$. Its square is $5 + 2\sqrt6$. List the four numbers you get from $a$ by flipping the signs of $\sqrt2$ and $\sqrt3$. These are the four roots of the equation $x^4 - 10x^2 + 1 = 0$, and the same four allowed swaps act on them.

## The big idea: symmetry tells you solvability

The set of allowed swaps for an equation is called its **Galois group**. A group (a set of moves that can be combined and undone) is the right tool for symmetry, as turning and flipping a square.

Here is Galois's insight. You solve an equation with **radicals** (roots such as $\sqrt{\ }$, $\sqrt[3]{\ }$ and so on, together with $+,-,\times,\div$) by adding one root at a time. Each step lowers the problem to a simpler one. The group mirrors this. Solving by radicals is possible exactly when the group can be broken down in matching small steps. Such a group is called **solvable**.

For equations of degree 2, 3 and 4 the groups are always solvable, which is why formulas exist for them. The school formula for $ax^2+bx+c=0$ has longer cousins for degrees 3 and 4. For degree 5, the group of all $5! = 120$ shuffles of five roots is **not** solvable. Some quintic (degree five) equations have all 120 shuffles allowed, and for those there is no formula in radicals.

For example, the equation $x^5 - 6x + 3 = 0$ has this property. It has no solution by radicals, even though it clearly has real roots.

## What Galois achieved

Abel (and Ruffini before him) had shown that no single formula works for every quintic. Galois answered the finer question: for a *given* equation, can it be solved by radicals or not? The answer is yes exactly when its group is solvable.

Évariste Galois wrote his work between 1830 and 1832. He died in a duel in May 1832, aged 20. Joseph Liouville published his papers in 1846 and helped the world to understand them.

:::detailed
### A closer look

**Setting.** Let $f$ be a polynomial of degree $n$ with rational coefficients. Its roots lie in a smallest field $L$ containing the rationals and all the roots, called the splitting field. The **Galois group** $G = \operatorname{Gal}(L/\mathbb{Q})$ is the set of field automorphisms of $L$ (bijections that respect $+$ and $\times$) which fix every rational number. Each such map permutes the roots of $f$. If $f$ is irreducible over $\mathbb{Q}$, then $G$ acts transitively on the roots, and $|G|$ equals the degree $[L:\mathbb{Q}]$.

**Why the examples work.** For $x^2-2$, $L = \mathbb{Q}(\sqrt2)$ has degree 2 over $\mathbb{Q}$, so $|G| = 2$. For $(x^2-2)(x^2-3)$, $L = \mathbb{Q}(\sqrt2,\sqrt3)$ has degree 4 and $G \cong \mathbb{Z}_2 \times \mathbb{Z}_2$, the Klein four-group. For $x^3 - 2$, $L = \mathbb{Q}(\sqrt[3]2, \omega)$ with $\omega$ a primitive cube root of 1, and $G \cong S_3$ of order 6.

**Fundamental theorem.** There is a one-to-one, inclusion-reversing correspondence between subgroups $H \le G$ and intermediate fields $\mathbb{Q} \subseteq M \subseteq L$, given by $H \mapsto L^H$ (the elements fixed by $H$). Normal subgroups correspond to intermediate fields that are themselves Galois over $\mathbb{Q}$.

**Solvability criterion.** Over a field of characteristic 0, a polynomial is solvable by radicals if and only if its Galois group is a solvable group. A finite group is solvable if it has a chain of subgroups $1 = G_0 \trianglelefteq G_1 \trianglelefteq \cdots \trianglelefteq G_m = G$ in which each quotient $G_{i+1}/G_i$ is abelian (the order of multiplication does not matter). The groups $S_2, S_3, S_4$ are solvable. The group $S_5$ is not, because its subgroup $A_5$ (of order 60) is simple and not abelian. So if $G = S_5$ or $A_5$ there is no solution by radicals.

**The quintic $x^5 - 6x + 3$.** It is irreducible over $\mathbb{Q}$ by Eisenstein's criterion at the prime 3 (3 divides $-6$ and $3$, and 9 does not divide 3). Its derivative $5x^4 - 6$ has two real roots at about $\pm 1.047$. The function values there are about $8.0$ and $-2.0$, so $f$ has exactly three real roots and two complex roots. Because the group is transitive on 5 roots, 5 divides its order, so it contains a 5-cycle (Cauchy's theorem). It also contains a transposition (complex conjugation swaps the two non-real roots). A 5-cycle and a transposition generate $S_5$, so the group is all of $S_5$. Hence it is not solvable by radicals.

**Caveats.** "Not solvable by radicals" does not mean the roots do not exist or cannot be approximated. They can be computed to any accuracy, for example with Newton's method. Also, Galois's own manuscripts were hard to read. Much of the modern form of the theory, with fields and automorphisms in place of permutations of roots, was developed later, notably by Dedekind and Artin. Historians also stress that Abel and Ruffini's earlier results used different methods.

**Applications.** The same ideas show that doubling the cube and trisecting an angle with ruler and compass are impossible, because constructible numbers need field degrees that are powers of 2.
:::

## Quick check

1. How many swaps of the roots of $x^2 - 2 = 0$ are allowed? ||| Two: leave the roots alone, or swap $\sqrt2$ with $-\sqrt2$.
2. How many ways are there to shuffle five roots in total? ||| $5! = 120$.
3. When can an equation be solved with radicals, according to Galois? ||| Exactly when its Galois group is solvable, meaning it breaks down in small simple steps.
`,
  problems: [
    {
      id: "galois-theory-order-quadratic",
      kind: "numeric",
      level: 1,
      prompt: md`How many allowed swaps (the order of the Galois group) does $x^2 - 2 = 0$ have over the rational numbers?`,
      answer: 2,
      hints: ["The roots are $\\sqrt2$ and $-\\sqrt2$.", "Count doing nothing and the swap."],
      solution: md`The identity and the swap $\sqrt2 \leftrightarrow -\sqrt2$ are both allowed. There are 2 in total.`,
    },
    {
      id: "galois-theory-two-quadratics",
      kind: "numeric",
      level: 2,
      prompt: md`For $(x^2-2)(x^2-3)=0$ over the rationals, how many of the $24$ shuffles of the four roots are allowed?`,
      answer: 4,
      hints: ["$\\sqrt2$ can only go to $\\pm\\sqrt2$, and $\\sqrt3$ only to $\\pm\\sqrt3$.", "The two choices are independent."],
      solution: md`The sign of $\sqrt2$ and the sign of $\sqrt3$ can each be kept or flipped independently, giving $2\times2 = 4$ allowed swaps.`,
    },
    {
      id: "galois-theory-minimal-polynomial",
      kind: "symbolic",
      level: 3,
      prompt: md`The number $\sqrt2+\sqrt3$ is a root of a monic polynomial of degree 4 with whole-number coefficients, of the form $x^4 + a x^2 + b$. Enter that polynomial in $x$.`,
      answer: "x^4-10*x^2+1",
      variables: ["x"],
      hints: ["Square $x = \\sqrt2+\\sqrt3$ to get $x^2 = 5 + 2\\sqrt6$.", "Then isolate $2\\sqrt6$ and square again."],
      solution: md`$x^2 = 5 + 2\sqrt6$, so $x^2 - 5 = 2\sqrt6$. Squaring gives $(x^2-5)^2 = 24$, so $x^4 - 10x^2 + 25 - 24 = 0$, that is $x^4 - 10x^2 + 1$.`,
    },
    {
      id: "galois-theory-cubic-group",
      kind: "numeric",
      level: 3,
      prompt: md`The splitting field of $x^3 - 2$ over the rationals is $\mathbb{Q}(\sqrt[3]{2}, \omega)$, where $\omega$ is a primitive cube root of unity. It has degree $3 \times 2 = 6$ over $\mathbb{Q}$. What is the order of the Galois group of $x^3-2$?`,
      answer: 6,
      hints: ["For a Galois extension, the order of the group equals the degree of the field extension."],
      solution: md`For a splitting field of a polynomial over the rationals, the order of the Galois group equals the degree of the extension, which is $6$. The group is $S_3$.`,
    },
    {
      id: "galois-theory-quintic-real-roots",
      kind: "numeric",
      level: 3,
      prompt: md`How many real roots does $x^5 - 6x + 3$ have?`,
      answer: 3,
      hints: ["Find where the derivative $5x^4 - 6$ is zero, at about $x = \\pm 1.047$.", "Check the signs of $f$ at the ends and at those points."],
      solution: md`$f(-\infty) < 0$, $f(-1.047) \approx 8.0 > 0$, $f(1.047) \approx -2.0 < 0$ and $f(+\infty) > 0$. The sign changes three times, so there are three real roots and two complex ones.`,
    },
    {
      id: "galois-theory-criterion",
      kind: "choice",
      level: 2,
      prompt: md`According to Galois theory, an equation with rational coefficients can be solved with radicals exactly when:`,
      options: [
        "its degree is at most 4",
        "its Galois group is solvable",
        "all its roots are real",
        "its Galois group has more than 100 elements",
      ],
      correct: 1,
      hints: ["The answer is about the symmetry group of the roots."],
      solution: md`Galois's criterion says solvable by radicals is equivalent to having a solvable Galois group. Degree at most 4 is sufficient (all those groups are solvable) but not necessary, since some equations of higher degree, such as $x^5 - 2$, are solvable by radicals. Reality of roots and group size are irrelevant.`,
    },
    {
      id: "galois-theory-s5",
      kind: "choice",
      level: 3,
      prompt: md`Why does a quintic with Galois group $S_5$ have no solution by radicals?`,
      options: [
        "$S_5$ has too many elements.",
        "A quintic has too many roots.",
        "$S_5$ contains the simple non-abelian group $A_5$, so it is not solvable.",
        "Abel proved all quintics are unsolvable.",
      ],
      correct: 2,
      hints: ["Recall what a solvable group must break down into."],
      solution: md`A solvable group breaks into abelian pieces. $S_5$ contains $A_5$ of order 60, which is simple and not abelian, so it does not break down. Hence $S_5$ is not solvable. Also, Abel proved there is no general formula, not that every quintic is unsolvable: $x^5 - 1$ for example is easy.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Shuffles of n roots", tex: "|S_n| = n!" },
      { name: "Order equals degree", tex: "|\\operatorname{Gal}(L/\\mathbb{Q})| = [L:\\mathbb{Q}]" },
      { name: "Solvable chain", tex: "1 = G_0 \\trianglelefteq G_1 \\trianglelefteq \\cdots \\trianglelefteq G_m = G,\\ G_{i+1}/G_i \\text{ abelian}" },
    ],
    keyIdeas: [
      "An allowed swap of roots must keep every rational relation among the roots true.",
      "The Galois group collects the allowed swaps; it is often far smaller than all n! shuffles.",
      "An equation is solvable by radicals exactly when its Galois group is solvable; S5 is not solvable, so some quintics are not.",
    ],
    pitfalls: [
      "Not every quintic is unsolvable by radicals; only those with a non-solvable group, such as S5.",
      "Unsolvable by radicals does not mean the roots do not exist; they can still be found numerically.",
    ],
  },
  glossary: [
    { term: "Galois group", plain: "The collection of all ways to swap the roots of an equation while keeping every true relation among them true.", definition: "The group of automorphisms of the splitting field of a polynomial that fix the rational numbers.", etymology: "Named for Évariste Galois.", origin: "Galois worked with groups of permutations of roots in 1830-32; the field-theoretic definition is later work, notably by Dedekind and Artin." },
    { term: "solvable group", plain: "A group of moves that can be broken down in small steps, each of which is simple to understand.", definition: "A group with a chain of normal subgroups whose successive quotients are abelian.", etymology: "Called 'solvable' because such groups correspond to equations solvable by radicals." },
    { term: "radical", plain: "A root sign such as a square root or cube root used in a formula.", definition: "An expression $\\sqrt[n]{a}$; an equation is solvable by radicals if its roots can be built from the coefficients using $+,-,\\times,\\div$ and radicals.", etymology: "Latin radix, 'root'." },
    { term: "splitting field", plain: "The smallest set of numbers that holds all the roots of an equation and is closed under adding, multiplying and dividing.", definition: "The smallest field containing the base field and all roots of a given polynomial.", etymology: "Called 'splitting' because the polynomial splits into linear factors there." },
  ],
});
