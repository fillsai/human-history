import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "algebraic-number-theory",
  title: "Algebraic Number Theory",
  strand: "discrete",
  era: "rigor",
  year: 1871,
  yearNote: "Kummer's ideal numbers, 1847; Dedekind's ideals, 1871.",
  origin: "Kummer, Dedekind",
  prerequisites: ["rings-and-ideals","quadratic-reciprocity"],
  difficulty: 5,
  summary: "Unique factorisation restored by ideals.",
  minutes: 35,
  objectives: [
    "Explain why unique factorisation into primes can fail in numbers of the form a + b times the square root of -5.",
    "Compute norms and use them to show that a number cannot be split further.",
    "Describe how collections of numbers (ideals) restore unique factorisation.",
  ],
  lesson: md`
> **In simple words.** Whole numbers split into primes in exactly one way. In bigger number systems, such as numbers of the form $a + b\sqrt{-5}$, that can fail: the number 6 splits in two different ways. Kummer and Dedekind fixed this by working with whole collections of numbers instead of single numbers.

## Unique factorisation: a fact we take for granted

In the whole numbers, every number above 1 is a product of primes, and the list of primes is unique apart from order. For example, $60 = 2\cdot 2\cdot 3\cdot 5$ in only one way. Euclid proved the key step behind it, and Gauss stated it clearly in 1801.

It is so familiar that it is easy to think it must hold everywhere. In the 1840s mathematicians trying to attack Fermat's equation $x^n + y^n = z^n$ used larger systems of numbers and quietly assumed it did. Sometimes it does not.

## A system where it fails

Let $\mathbb{Z}[\sqrt{-5}]$ be all numbers $a + b\sqrt{-5}$ with whole numbers $a$ and $b$. Here $\sqrt{-5}$ is a number whose square is $-5$ (we meet such imaginary-looking numbers in the complex numbers). You can add, subtract and multiply these numbers and stay inside the system.

Now look at the number 6:

$$6 = 2\cdot 3 \qquad\text{and}\qquad 6 = (1+\sqrt{-5})(1-\sqrt{-5}).$$

Check the second one: $(1+\sqrt{-5})(1-\sqrt{-5}) = 1 - (\sqrt{-5})^2 = 1 + 5 = 6$. So 6 has two different splittings. Are these just different forms of the same thing? Not here. We need a tool to be sure.

## The norm: a tool to check

For $\alpha = a + b\sqrt{-5}$ define its **norm**

$$N(\alpha) = a^2 + 5b^2.$$

The norm is always a whole number, never negative, and it is **multiplicative**: $N(\alpha\beta) = N(\alpha)N(\beta)$. This follows from a short calculation, so you can trust it.

A number $\alpha$ is a **unit** if it has an inverse in the system. Units have norm 1. In this system the only solutions to $a^2 + 5b^2 = 1$ are $a = \pm 1$, $b = 0$, so the only units are $1$ and $-1$.

A number is **irreducible** if it is not a unit and cannot be written as a product of two non-units. Let us test 2. Suppose $2 = \alpha\beta$. Then $N(\alpha)N(\beta) = 4$. If neither is a unit, both norms must equal 2. But $a^2 + 5b^2 = 2$ has no solution: with $b = 0$ we need $a^2 = 2$, and with $b \ne 0$ the sum is at least 5. So 2 is irreducible.

The same argument works for 3. We get norm 3, and $a^2 + 5b^2 = 3$ has no solution. For $1 \pm \sqrt{-5}$, the norm is $1 + 5 = 6$. A split into two non-units would need norms 2 and 3, which is impossible. So these are irreducible too.

None of $2$ and $3$ equals $\pm(1\pm\sqrt{-5})$, since their norms differ (4 and 9 versus 6). So $6 = 2\cdot 3 = (1+\sqrt{-5})(1-\sqrt{-5})$ gives **two genuinely different factorisations into irreducibles**. Unique factorisation fails.

> **Try it.** Find a second example. We have $9 = 3\cdot 3$. Also $(2+\sqrt{-5})(2-\sqrt{-5}) = 4 + 5 = 9$. The norm of $2 \pm \sqrt{-5}$ is $9$, and there is no number of norm 3, so these cannot split. Again two different factorisations.

## The repair: split collections instead

Ernst Kummer found around 1847 that unique factorisation could fail, and he invented "ideal numbers" to repair it. Richard Dedekind gave a cleaner version in 1871. His idea was to look at **ideals**. An ideal is a collection of numbers $I$ with two rules. Sums of members stay in $I$. A member times any number of the system stays in $I$.

The simplest ideal is $(\alpha)$, all multiples of one number $\alpha$. But there are more ideals. Take

$$\mathfrak{p}_2 = (2,\ 1+\sqrt{-5}),$$

all numbers $2x + (1+\sqrt{-5})y$ with $x$ and $y$ in the system. It is not just the multiples of one number. In fact no single number generates it, since that number would need norm 2, and none has norm 2.

Ideals can be multiplied, and Dedekind showed that every nonzero ideal splits into **prime ideals** in exactly one way. In our system:

$$(2) = \mathfrak{p}_2^{\,2},\qquad (3) = \mathfrak{p}_3\,\mathfrak{p}_3',\qquad (1+\sqrt{-5}) = \mathfrak{p}_2\mathfrak{p}_3,\qquad (1-\sqrt{-5}) = \mathfrak{p}_2\mathfrak{p}_3'.$$

Here $\mathfrak{p}_3 = (3, 1+\sqrt{-5})$ and $\mathfrak{p}_3' = (3, 1-\sqrt{-5})$. Now both ways of splitting 6 reduce to the same list:

$$(6) = (2)(3) = \mathfrak{p}_2^{\,2}\,\mathfrak{p}_3\,\mathfrak{p}_3', \qquad (6) = (1+\sqrt{-5})(1-\sqrt{-5}) = \mathfrak{p}_2\mathfrak{p}_3\,\mathfrak{p}_2\mathfrak{p}_3'.$$

The pieces were hidden inside the numbers. This is like looking at the pattern of bricks, not the single bricks. 2 is no longer a prime of the new kind. It is the square of a prime ideal.

:::detailed
### More rigorous picture

**Setting.** Let $K$ be a finite extension of $\mathbb{Q}$ (a number field). Its **ring of integers** $\mathcal{O}_K$ is the set of elements of $K$ that are roots of a monic polynomial with integer coefficients (monic means the leading coefficient is 1). For $K = \mathbb{Q}(\sqrt{-5})$, $\mathcal{O}_K = \mathbb{Z}[\sqrt{-5}]$. For $K = \mathbb{Q}(\sqrt{-1})$ it is $\mathbb{Z}[i]$, the Gaussian integers, where factorisation is unique: $5 = (2+i)(2-i)$ and that is the only way.

**Dedekind's theorem.** In $\mathcal{O}_K$, every nonzero ideal is a product of prime ideals, uniquely up to order. Rings with this property are called Dedekind domains. The proof uses that $\mathcal{O}_K$ is Noetherian, integrally closed, and every nonzero prime ideal is maximal. We do not prove it here.

**Checking the displayed factorisations.** First, $\mathfrak{p}_2^{\,2}$ is generated by $4$, $2(1+\sqrt{-5})$ and $(1+\sqrt{-5})^2 = -4 + 2\sqrt{-5}$. The difference $2(1+\sqrt{-5}) - (-4+2\sqrt{-5}) = 6$ lies in the ideal, so $6 - 4 = 2$ does too. Every generator is a multiple of 2, so $\mathfrak{p}_2^{\,2} = (2)$.
Next, $\mathfrak{p}_3\mathfrak{p}_3'$ contains $9$ and $6$, so it contains $3$. Every generator is a multiple of 3, so it equals $(3)$. Last, $\mathfrak{p}_2\mathfrak{p}_3$ contains $3(1+\sqrt{-5}) - 2(1+\sqrt{-5}) = 1+\sqrt{-5}$, and every generator is a multiple of $1+\sqrt{-5}$, so it equals $(1+\sqrt{-5})$.

**Class number.** The ideal $\mathfrak{p}_2$ is not principal (not generated by one element). The **ideal class group** measures how far $\mathcal{O}_K$ is from having principal ideals only. For $\mathbb{Q}(\sqrt{-5})$ it has order 2, so the **class number** is 2. A ring of integers has unique factorisation of elements exactly when its class number is 1. Gauss conjectured (in the language of quadratic forms) that there are only nine imaginary quadratic fields with class number 1; this was proved in the 1950s-60s by Heegner, Baker and Stark.

**Norm of an ideal.** $N(I) = |\mathcal{O}_K / I|$. Here $N(\mathfrak{p}_2) = 2$, $N(\mathfrak{p}_3) = N(\mathfrak{p}_3') = 3$, and $N(2) = 4 = N(\mathfrak{p}_2)^2$, matching $a^2+5b^2 = 4$ for $2 + 0\sqrt{-5}$.

**Link to quadratic reciprocity.** How a rational prime $p$ splits in $\mathbb{Q}(\sqrt d)$ depends on whether $d$ is a square mod $p$. For $\mathbb{Q}(\sqrt{-5})$, 3 splits because $-5 \equiv 1$ is a square mod 3, while 2 ramifies (is a square of a prime ideal). Quadratic reciprocity is the first case of the general law that describes this splitting.

**History, with caveats.** Kummer worked on cyclotomic fields in the 1840s. A well-known story says that in 1847 Lamé announced a proof of Fermat's equation that tacitly assumed unique factorisation, and Liouville and Kummer pointed out the gap. Historians note that Kummer had already seen the failure and that the story is a simplification. Kummer's ideal numbers let him prove Fermat's equation for the so-called regular primes around 1850; the smallest irregular prime is 37. Dedekind's ideals appeared in his supplement to Dirichlet's lectures on number theory (1871), and Kronecker had a competing approach.
:::

## Quick check

1. Compute the norm of $1 + \sqrt{-5}$. ||| $N = 1^2 + 5\cdot 1^2 = 6$.
2. Why is 2 irreducible in $\mathbb{Z}[\sqrt{-5}]$? ||| A split into non-units needs two factors of norm 2, but $a^2 + 5b^2 = 2$ has no solution.
3. What do ideals fix? ||| They restore unique factorisation: every ideal splits into prime ideals in exactly one way, even where numbers do not.
`,
  problems: [
    {
      id: "algebraic-number-theory-norm",
      kind: "numeric",
      level: 1,
      prompt: md`In $\mathbb{Z}[\sqrt{-5}]$, find the norm $N(3 + 2\sqrt{-5}) = a^2 + 5b^2$.`,
      answer: 29,
      hints: ["Here $a = 3$ and $b = 2$."],
      solution: md`$N = 3^2 + 5\cdot 2^2 = 9 + 20 = 29$.`,
    },
    {
      id: "algebraic-number-theory-21",
      kind: "numeric",
      level: 2,
      prompt: md`We have $21 = 3\cdot 7 = (1 + 2\sqrt{-5})(1 - 2\sqrt{-5})$ in $\mathbb{Z}[\sqrt{-5}]$. Find the norm of $1 + 2\sqrt{-5}$.`,
      answer: 21,
      hints: ["Use $a = 1$, $b = 2$."],
      solution: md`$N = 1^2 + 5\cdot 2^2 = 1 + 20 = 21$. Multiplying norms: $N(1+2\sqrt{-5})N(1-2\sqrt{-5}) = 21\cdot 21 = 441 = N(21)$, as expected.`,
    },
    {
      id: "algebraic-number-theory-count",
      kind: "numeric",
      level: 3,
      prompt: md`How many pairs of integers $(a,b)$ satisfy $a^2 + 5b^2 = 6$?`,
      answer: 4,
      hints: ["Since $5b^2 \\le 6$, only $b = 0, \\pm 1$ are possible.", "Check each $b$ and see whether $6 - 5b^2$ is a perfect square."],
      solution: md`If $b = 0$ then $a^2 = 6$, impossible. If $b = \pm 1$ then $a^2 = 1$, so $a = \pm 1$. That gives $(1,1)$, $(1,-1)$, $(-1,1)$ and $(-1,-1)$: 4 pairs. They are $\pm 1 \pm \sqrt{-5}$, the four numbers of norm 6.`,
    },
    {
      id: "algebraic-number-theory-normformula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the norm $N(a + b\sqrt{-5})$ in terms of $a$ and $b$.`,
      answer: "a^2+5b^2",
      variables: ["a", "b"],
      hints: ["Multiply $a + b\\sqrt{-5}$ by $a - b\\sqrt{-5}$."],
      solution: md`$(a+b\sqrt{-5})(a-b\sqrt{-5}) = a^2 - b^2(-5) = a^2 + 5b^2$.`,
    },
    {
      id: "algebraic-number-theory-fail",
      kind: "choice",
      level: 2,
      prompt: md`Which statement shows that unique factorisation fails in $\mathbb{Z}[\sqrt{-5}]$?`,
      options: [
        "$6 = 2\\cdot 3 = (1+\\sqrt{-5})(1-\\sqrt{-5})$, with all four factors irreducible and not matching each other.",
        "The number 6 is not an integer.",
        "$\\sqrt{-5}$ is not a real number.",
        "Every number has norm 1.",
      ],
      correct: 0,
      hints: ["Unique factorisation fails when one number has two genuinely different splittings into irreducibles."],
      solution: md`The norm argument shows that $2$, $3$, $1+\sqrt{-5}$ and $1-\sqrt{-5}$ are irreducible with different norms (4, 9, 6, 6), so the two splittings of 6 are really different. The other options are false or irrelevant.`,
    },
    {
      id: "algebraic-number-theory-ideal",
      kind: "choice",
      level: 2,
      prompt: md`In Dedekind's repair, what is split into primes in exactly one way?`,
      options: [
        "Every number of the system",
        "Every ideal (nonzero collection of numbers closed under sums and multiples)",
        "Only the number 6",
        "Only whole numbers",
      ],
      correct: 1,
      hints: ["Think about what was replaced: single numbers or collections?"],
      solution: md`Dedekind proved that every nonzero ideal in a ring of integers is a product of prime ideals in exactly one way. Single numbers need not factor uniquely.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Norm in Z[√-5]", tex: "N(a+b\\sqrt{-5}) = a^2 + 5b^2" },
      { name: "Norm is multiplicative", tex: "N(\\alpha\\beta) = N(\\alpha)N(\\beta)" },
      { name: "Two splittings of 6", tex: "6 = 2\\cdot 3 = (1+\\sqrt{-5})(1-\\sqrt{-5})" },
      { name: "Prime ideal factorisation", tex: "(2)=\\mathfrak p_2^{2},\\ (3)=\\mathfrak p_3\\mathfrak p_3',\\ (1\\pm\\sqrt{-5})=\\mathfrak p_2\\mathfrak p_3^{(\\prime)}" },
    ],
    keyIdeas: [
      "Unique factorisation into primes can fail in larger number systems.",
      "The norm a^2 + 5b^2 is multiplicative and shows when a number cannot be split.",
      "Ideals (collections of numbers) factor uniquely into prime ideals, restoring the lost property.",
    ],
    pitfalls: [
      "Irreducible numbers need not be prime in the sense that they divide a product only if they divide a factor.",
      "The ideal (2, 1+√-5) is not generated by any single number.",
      "Unique factorisation is not guaranteed in every system of numbers, even though it holds in the whole numbers.",
    ],
  },
  glossary: [
    { term: "ideal number", plain: "A hidden factor invented to make numbers split in only one way again.", definition: "Kummer's device for restoring unique factorisation in cyclotomic number systems; replaced by Dedekind's ideals.", origin: "Introduced by Ernst Kummer in the 1840s (ideale Zahlen); the cleaner ideals date from Dedekind in 1871." },
    { term: "norm of a number", plain: "A whole number, such as a squared plus five b squared, that measures the size of a number in a system and multiplies correctly.", definition: "For a + b sqrt(-5), the product (a + b sqrt(-5))(a - b sqrt(-5)) = a^2 + 5b^2.", etymology: "Latin norma, 'carpenter's square, rule'." },
    { term: "prime ideal", plain: "A collection of numbers that acts like a prime in the new, repaired way of splitting.", definition: "A proper ideal P such that if a product ab lies in P, then a or b lies in P.", origin: "A concept from Dedekind's 1871 theory of ideals." },
    { term: "class number", plain: "A number telling how far a number system is from splitting uniquely into primes.", definition: "The order of the ideal class group; it equals 1 exactly when every ideal is generated by a single element.", origin: "Developed from Gauss's work on quadratic forms (1801) and Dedekind's ideal classes." },
  ],
});
