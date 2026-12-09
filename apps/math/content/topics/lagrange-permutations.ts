import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "lagrange-permutations",
  title: "Lagrange and Permutations of Roots",
  strand: "algebra",
  era: "enlightenment",
  year: 1770,
  yearNote: "Lagrange, Reflexions sur la resolution algebrique des equations, 1770-71.",
  origin: "Joseph-Louis Lagrange",
  prerequisites: ["cubic-equation-solution", "quartic-equation"],
  difficulty: 4,
  summary: "Why quartics yield and quintics do not.",
  minutes: 35,
  objectives: [
    "Explain how shuffling the roots of an equation can be used to study formulas for them.",
    "Compute how many values an expression in the roots takes when the roots are shuffled.",
    "Use Lagrange's counting idea to see why degrees two, three and four fit one pattern and degree five does not.",
  ],
  lesson: md`
> **In simple words.** Lagrange asked why the old tricks for cubic and quartic equations worked at all. He looked at what happens to an expression when you shuffle the roots (the answers of the equation) among themselves. The tricks worked because certain expressions took only a few values. For degree five this pattern did not continue, and that was the first strong hint of a deeper wall.

## The question behind the formulas

By the 1500s there were formulas for equations of degree two, three and four. A **cubic** (an equation whose highest power of $x$ is $x^3$) and a **quartic** (highest power $x^4$) had both been solved with square roots, cube roots and the usual arithmetic. Then two centuries of effort on degree five produced nothing.

Joseph-Louis Lagrange, in a long essay of 1770-71, did something new. He did not look for a fifth-degree formula. Instead he asked why the old methods had worked, and whether they would work again.

His idea was to watch what the **roots** do. The roots of an equation are the numbers that make it true. A quadratic (an equation with highest power $x^2$) has two roots, a cubic has three, and so on.

## Shuffling the roots

Say an equation has roots $r_1, r_2, r_3$. A **permutation** (a way of putting things in a new order) is a reshuffle of these names. With three roots there are $3 \times 2 \times 1 = 6$ reshuffles. With four roots there are $4 \times 3 \times 2 \times 1 = 24$. With five roots there are $120$.

Now take an expression built from the roots, such as $r_1 - r_2$. Swap the names $r_1$ and $r_2$ and it becomes $r_2 - r_1$, a different expression. So an expression may take several different forms as the roots are shuffled.

The key question is how many different forms it takes.

## Counting values: the quadratic

Take the quadratic with roots $r_1$ and $r_2$. The expression $r_1 - r_2$ takes two forms: $r_1 - r_2$ and $r_2 - r_1$. These are plus and minus the same thing.

Their square takes only one form. Check it with real numbers. Let the roots be 1 and 5. Then $r_1 - r_2 = -4$ and $r_2 - r_1 = 4$, but both squares equal 16.

An expression that does not change under any shuffle can be written using only the sum $r_1 + r_2 = 6$ and the product $r_1 r_2 = 5$. Indeed
$$(r_1 - r_2)^2 = (r_1 + r_2)^2 - 4 r_1 r_2 = 36 - 20 = 16.$$
So $r_1 - r_2 = \pm 4$, and then $r_1 = \tfrac{6 + 4}{2} = 5$ and $r_2 = \tfrac{6 - 4}{2} = 1$. This is the familiar quadratic formula in disguise.

## Counting values: the cubic

For three roots the same plan works in two steps. Take
$$D = (r_1 - r_2)(r_2 - r_3)(r_1 - r_3).$$
With roots 1, 2, 3 this is $(-1)(-1)(-2) = -2$. Swap two roots, say $r_1$ and $r_2$, and you get $(2-1)(1-3)(2-3) = 2$. So $D$ takes two values, $+2$ and $-2$, and $D^2 = 4$ takes one value.

Lagrange used a cleverer expression for the cubic. It mixes the roots with the cube roots of 1 and takes six forms when shuffled. But its cube takes only two forms. That is a quadratic problem, and quadratics are solved. So a cubic reduces to a quadratic followed by cube roots.

> **Try it.** Roots 1, 2, 3 give $D = -2$. Pick any other swap of two roots and recompute $D$ by hand. You should always get $+2$.

## The quartic

For four roots there are 24 shuffles. Look at
$$r_1 r_2 + r_3 r_4.$$
Shuffle the roots in all 24 ways and you only ever see three different results:
$$r_1 r_2 + r_3 r_4, \qquad r_1 r_3 + r_2 r_4, \qquad r_1 r_4 + r_2 r_3.$$
With roots 1, 2, 3, 4 these are $2 + 12 = 14$, then $3 + 8 = 11$, then $4 + 6 = 10$.

Those three numbers are the roots of a new cubic, called the **resolvent cubic** (a helper equation, built from the roots). Its coefficients (the numbers in front of the powers) can be found from the original equation without knowing the roots. For example, $14 + 11 + 10 = 35$, and 35 is the sum of all six products of two roots. So the quartic is solved by first solving a cubic.

## What happens at degree five

Now the counting gives bad news. For five roots Lagrange looked for expressions that take few values, hoping to find a helper equation of lower degree. A natural one takes six values when the roots are shuffled, so its helper equation has degree six. That is higher than the original and does not make the problem easier.

A counting rule also closes the easy exits. The number of values an expression takes always divides $5! = 120$. A later theorem (a fact that has been proved) of Cauchy, from around 1815, says that for five roots no expression takes exactly 3 or 4 values. So the small helper equations that rescued degree four have no counterpart.

Lagrange did **not** prove that a fifth-degree formula is impossible. He showed that the old methods have a clear reason for working and that this reason fails at degree five. Later work (Ruffini, then Abel, then Galois) turned his suspicion into a proof.

:::detailed
### A closer look

**Setup.** Let $f(x) = x^n + a_{1}x^{n-1} + \dots + a_n$ have roots $r_1, \dots, r_n$. The coefficients are, up to sign, the elementary symmetric expressions in the roots: $a_1 = -(r_1 + \dots + r_n)$, and so on. An expression in the roots that is unchanged by every permutation is a rational expression in the coefficients (the fundamental theorem on symmetric functions).

**Counting rule.** If an expression $\Phi(r_1,\dots,r_n)$ is unchanged by exactly a set $H$ of permutations, and the roots are generic, then the number of distinct values of $\Phi$ under all $n!$ permutations is $n!/|H|$. This is the orbit-stabilizer count, and Lagrange proved a version of it: the number of values divides $n!$. The shuffles that leave an expression unchanged form what is now called a subgroup, though Lagrange did not use that word.

**The cubic resolvent.** Let $\omega = e^{2\pi i/3}$ be a primitive cube root of unity and set
$$t_1 = r_1 + \omega r_2 + \omega^2 r_3.$$
A cyclic shift of the roots multiplies $t_1$ by a power of $\omega$, so $t_1^3$ is unchanged. A swap of two roots sends $t_1^3$ to $t_2^3$, where $t_2 = r_1 + \omega^2 r_2 + \omega r_3$. So $t_1$ takes six values but $t_1^3$ takes two, and $t_1^3, t_2^3$ are the roots of a quadratic whose coefficients are rational in the original coefficients. Solving it and taking cube roots gives $t_1, t_2$, and then the roots follow from $r_1 + r_2 + r_3$, $t_1$ and $t_2$.

**The quartic resolvent.** The expression $r_1 r_2 + r_3 r_4$ is unchanged by 8 of the 24 permutations, so it takes $24/8 = 3$ values, the roots of a resolvent cubic. Lagrange also gave the quartic a different route, through $(r_1 + r_2 - r_3 - r_4)^2$, which also takes 3 values.

**The quintic.** For $n = 5$, the analogue of the cubic resolvent, built from a fifth root of unity, takes $120$ values and its fifth power takes $24$. The resolvent equation then has degree 24, which is far from a reduction. Lagrange concluded that the method gave little reason for hope at degree five, but he did not claim a proof of impossibility.

**History and caveats.** Lagrange's paper is dated 1770-71 and appeared in the Berlin memoirs. Paolo Ruffini (1799 onward) published an argument that the general quintic is not solvable by radicals, but historians generally agree his proofs had gaps. Niels Henrik Abel gave an accepted proof in 1824, and Galois in the early 1830s gave the full criterion, via the groups of permutations of the roots. Related work by Vandermonde in 1771 is often mentioned alongside Lagrange's, and the priority of some ideas is discussed by historians.

**Not proved here.** This lesson does not prove the symmetric-function theorem, the divisibility of value counts, or the impossibility for $n \ge 5$.
:::

## Quick check

1. How many ways can you reshuffle four roots? ||| $4! = 24$.
2. Roots 1, 2, 3, 4: what is $r_1 r_3 + r_2 r_4$? ||| $1\cdot 3 + 2 \cdot 4 = 11$.
3. Did Lagrange prove that no formula exists for degree five? ||| No. He explained why the old methods worked and why they stalled. Abel gave an accepted proof later, in 1824.
`,
  problems: [
    {
      id: "lagrange-permutations-count-shuffles",
      kind: "numeric",
      level: 1,
      prompt: md`An equation has 4 roots. In how many different orders can the four roots be listed?`,
      answer: 24,
      hints: ["Pick the first root in 4 ways, then the second in 3 ways, and so on."],
      solution: md`$4 \times 3 \times 2 \times 1 = 24$.`,
    },
    {
      id: "lagrange-permutations-quartic-value",
      kind: "numeric",
      level: 1,
      prompt: md`The roots of a quartic are $r_1 = 1$, $r_2 = 2$, $r_3 = 3$, $r_4 = 4$. Compute $r_1 r_3 + r_2 r_4$.`,
      answer: 11,
      hints: ["Multiply $r_1$ by $r_3$ and $r_2$ by $r_4$ first."],
      solution: md`$r_1 r_3 + r_2 r_4 = 1\cdot 3 + 2\cdot 4 = 3 + 8 = 11$.`,
    },
    {
      id: "lagrange-permutations-three-values",
      kind: "choice",
      level: 2,
      prompt: md`Shuffle four roots in all 24 ways. How many different values does $r_1 r_2 + r_3 r_4$ take?`,
      options: ["2", "3", "6", "24"],
      correct: 1,
      hints: ["The only change is which pairs of roots get multiplied together.", "There are three ways to split four roots into two pairs."],
      solution: md`The four roots can be split into two pairs in exactly three ways: $\{1,2\}\{3,4\}$, $\{1,3\}\{2,4\}$ and $\{1,4\}\{2,3\}$. So the expression takes 3 values. Each is fixed by $24/3 = 8$ of the shuffles.`,
    },
    {
      id: "lagrange-permutations-discriminant-quadratic",
      kind: "symbolic",
      level: 2,
      prompt: md`A quadratic has roots $r_1, r_2$ with sum $s = r_1 + r_2$ and product $p = r_1 r_2$. Write $(r_1 - r_2)^2$ using only $s$ and $p$.`,
      answer: "s^2-4*p",
      variables: ["s", "p"],
      hints: ["Expand $(r_1 - r_2)^2$ and compare with $(r_1 + r_2)^2$."],
      solution: md`$(r_1 - r_2)^2 = r_1^2 - 2r_1r_2 + r_2^2 = (r_1 + r_2)^2 - 4r_1r_2 = s^2 - 4p$.`,
    },
    {
      id: "lagrange-permutations-orbit-count",
      kind: "numeric",
      level: 3,
      prompt: md`An expression in five roots is unchanged by exactly 10 of the $120$ reshuffles, and the roots are generic. How many different values does the expression take?`,
      answer: 12,
      hints: ["Reshuffles that leave the expression unchanged come in equal-sized groups.", "Divide the total number of reshuffles by the number that leave it unchanged."],
      solution: md`The count is $120 / 10 = 12$. Each distinct value is produced by exactly 10 reshuffles.`,
    },
    {
      id: "lagrange-permutations-who-proved",
      kind: "choice",
      level: 2,
      prompt: md`Which mathematician is credited with the first accepted proof, in 1824, that the general fifth-degree equation has no solution by radicals?`,
      options: ["Lagrange, 1770", "Abel", "Cardano", "Gauss"],
      correct: 1,
      hints: ["Lagrange himself did not prove impossibility."],
      solution: md`Niels Henrik Abel gave an accepted proof in 1824. Lagrange (1770-71) analysed why earlier methods worked, and Ruffini's earlier attempt is regarded as having gaps. Cardano's work was on the cubic and quartic in the 1500s.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Number of reshuffles", tex: "n! = n(n-1)\\cdots 2\\cdot 1" },
      { name: "Quadratic discriminant from roots", tex: "(r_1 - r_2)^2 = (r_1 + r_2)^2 - 4 r_1 r_2" },
      { name: "Quartic helper expression", tex: "r_1 r_2 + r_3 r_4 \\ \\text{takes 3 values}" },
      { name: "Counting rule", tex: "\\#\\text{values} = \\frac{n!}{\\#\\text{reshuffles that fix the expression}}", note: "For generic roots." },
    ],
    keyIdeas: [
      "Study the roots by watching how expressions in them change when the roots are reshuffled.",
      "The cubic and quartic formulas work because helper expressions take few values.",
      "Lagrange explained the old methods; he did not prove the quintic impossible.",
    ],
    pitfalls: [
      "Lagrange did not prove the quintic is unsolvable; Abel (1824) did, after Ruffini's incomplete attempt.",
      "The number of values divides $n!$ but is not always $n!$.",
    ],
  },
  glossary: [
    { term: "resolvent", plain: "A helper equation whose roots are built from the roots of the original equation.", definition: "An auxiliary equation, such as the resolvent cubic of a quartic, whose coefficients come from those of the original equation.", etymology: "From Latin resolvere, 'to loosen, untie'.", origin: "The idea is Lagrange's, in his 1770-71 essay; the name came into use later." },
    { term: "permutation of roots", plain: "A way of listing the roots of an equation in a new order.", definition: "A rearrangement of the roots $r_1,\\dots,r_n$; there are $n!$ of them.", etymology: "Latin permutare, 'to change thoroughly'." },
    { term: "radical solution", plain: "A solution written using only plus, minus, times, divide and roots.", definition: "A formula for the roots using arithmetic and $k$-th roots of the coefficients.", etymology: "Latin radix, 'root'." },
  ],
});
