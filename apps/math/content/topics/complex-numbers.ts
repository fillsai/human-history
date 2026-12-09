import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "complex-numbers",
  title: "Complex Numbers",
  strand: "algebra",
  era: "renaissance",
  year: 1572,
  yearNote: "Bombelli's L'Algebra, 1572 (Cardano had met square roots of negatives in 1545).",
  origin: "Bombelli",
  prerequisites: ["cubic-equation-solution", "zero-negatives"],
  difficulty: 3,
  summary: "Square roots of negatives become usable numbers.",
  minutes: 25,
  objectives: [
    "Explain why square roots of negative numbers appeared in the cubic formula.",
    "Compute sums, products and conjugates of numbers $a + bi$.",
    "Use Bombelli's idea to show that $\\sqrt[3]{2+11i} + \\sqrt[3]{2-11i} = 4$.",
  ],
  lesson: md`
> **In simple words.** A complex number mixes an ordinary number with a new number $i$, where $i \times i = -1$. Bombelli showed how to calculate with square roots of negative numbers. They looked impossible, but treating them by the usual rules gave real answers at the end.

## A square root that does not exist

Pick any ordinary number and multiply it by itself. A positive number gives a positive result. A negative number also gives a positive result, because $(-3)\times(-3) = 9$. So no ordinary number multiplies by itself to give $-1$.

Mathematicians of the 1500s said the same. They simply called such a root "impossible" and moved on. Then the cubic (an equation with $x^3$) formula forced the question.

## The cubic that looked impossible

Cardano's formula (from the topic on solving the cubic) works for equations of the form $x^3 = px + q$. The answer is

$$x = \sqrt[3]{\tfrac q2 + \sqrt{\tfrac{q^2}{4} - \tfrac{p^3}{27}}} + \sqrt[3]{\tfrac q2 - \sqrt{\tfrac{q^2}{4} - \tfrac{p^3}{27}}}.$$

Now try $x^3 = 15x + 4$, which has $p = 15$ and $q = 4$. The part under the square root is $\tfrac{16}{4} - \tfrac{3375}{27} = 4 - 125 = -121$. So the formula says

$$x = \sqrt[3]{2 + \sqrt{-121}} + \sqrt[3]{2 - \sqrt{-121}}.$$

This looks like nonsense. But $x = 4$ plainly works, because $4^3 = 64$ and $15 \cdot 4 + 4 = 64$. So a real answer was hiding behind a square root of a negative number.

## Bombelli's idea

Rafael Bombelli, an engineer and mathematician from Bologna, published *L'Algebra* in 1572. He did not ask whether $\sqrt{-121}$ exists. He asked what happens if you calculate with it by the normal rules.

We write $i$ for the square root of $-1$, so $i \times i = -1$. Then $\sqrt{-121} = 11i$. (Bombelli did not use the letter $i$. He had his own words and signs for these quantities, and rules for multiplying them.)

Bombelli guessed that the cube root of $2 + 11i$ has the form $2 + i$. Check it:

$$(2+i)^2 = 4 + 4i + i^2 = 3 + 4i,$$
$$(2+i)^3 = (3+4i)(2+i) = 6 + 3i + 8i + 4i^2 = 2 + 11i.$$

It works. In the same way $(2-i)^3 = 2 - 11i$. So the two cube roots in the formula are $2+i$ and $2-i$, and

$$x = (2+i) + (2-i) = 4.$$

The $i$ parts cancel and the true answer, 4, remains. Calculating with the "impossible" numbers had produced a correct, ordinary solution.

## The rules of arithmetic

A **complex number** has the form $a + bi$, with ordinary numbers $a$ and $b$. We call $a$ the real part and $b$ the imaginary part. To add, add the parts. To multiply, expand and use $i^2 = -1$:

$$(a+bi)(c+di) = (ac - bd) + (ad + bc)i.$$

For example, $(3+2i)(1-i) = 3 - 3i + 2i - 2i^2 = 3 - i + 2 = 5 - i$.

The **conjugate** of $a + bi$ is $a - bi$. Multiply a number by its conjugate and the $i$ vanishes:

$$(a+bi)(a-bi) = a^2 + b^2.$$

So $(2+11i)(2-11i) = 4 + 121 = 125$. The same trick lets you divide: multiply the top and bottom of a fraction by the conjugate of the bottom.

> **Try it.** Compute $(1+i)^2$. Expand it like any square and remember $i^2 = -1$. You should get a number with no real part at all.

## What about the other roots?

Since $x = 4$ is a root of $x^3 - 15x - 4 = 0$, we can divide it out: $x^3 - 15x - 4 = (x-4)(x^2 + 4x + 1)$. The quadratic (an equation with $x^2$) gives $x = -2 \pm \sqrt3$. All three roots are real, yet the formula could only reach them through $i$. This is exactly why complex numbers could no longer be ignored.

## Why "imaginary"?

The word "imaginary" was meant as a put-down. Descartes used it in 1637 for such roots. The name stuck, though these numbers are as consistent as any others. Over the next centuries, Euler, Gauss and others showed how useful they are. Today they are used in electrical engineering, signal processing and quantum physics.

:::detailed
### Precise definition

The complex numbers are all expressions $a + bi$ with $a, b$ real, added and multiplied with the rule $i^2 = -1$. Addition is $(a+bi) + (c+di) = (a+c) + (b+d)i$. Every nonzero $a + bi$ has an inverse: $\tfrac{1}{a+bi} = \tfrac{a - bi}{a^2 + b^2}$. So the complex numbers form a field (a system where you can add, subtract, multiply and divide by nonzero numbers). Hamilton in 1837 gave the definition by pairs of real numbers $(a, b)$, which removes any mystery about $\sqrt{-1}$.

### Why the cube roots matched up

In Cardano's formula the two cube roots $u$ and $v$ must satisfy $uv = \tfrac p3$. For $x^3 = 15x + 4$ this means $uv = 5$. With $u = 2 + i$ and $v = 2 - i$ we get $uv = 4 + 1 = 5$. ✓. Bombelli had to choose the right cube root of each part, and a cube root of a complex number has three values. The pairing condition $uv = 5$ picks the correct combination.

### What Bombelli did and did not do

Bombelli gave rules for adding and multiplying these quantities (written with words for "plus of minus" and "minus of minus"), and he applied them to the $x^3 = 15x + 4$ example. He did not claim to have proved the quantities exist. By his own account the idea at first seemed to him wild, but the results convinced him. Cardano had already noticed square roots of negatives in 1545, in a problem about splitting 10 into two parts with product 40. He is quoted as calling such work subtle but useless. Historians treat Bombelli as the first to use them systematically.

### Notation history

Descartes coined "imaginary" (1637). Euler introduced the letter $i$ for $\sqrt{-1}$ in 1777 (printed later). Gauss popularised the geometric picture, the complex plane, and the term "complex number" in the early 1830s. Caspar Wessel (1797) and Jean-Robert Argand (1806) had published similar pictures earlier.

### What is not shown here

We checked one example fully. We have not proved that every cubic with three real roots leads to complex numbers in the formula. That is the *casus irreducibilis* from the cubic topic, which is a known theorem.
:::

## Quick check

1. What is $i^2$? ||| $i^2 = -1$. This is the defining rule of $i$.
2. Compute $(2+i)(2-i)$. ||| $4 - i^2 = 4 + 1 = 5$.
3. Why did Cardano's formula need $\sqrt{-121}$ for $x^3 = 15x + 4$ even though $x = 4$ is a root? ||| The number under the square root was $4 - 125 = -121$. Calculating with $i$ makes the $i$ parts cancel at the end, leaving 4.
`,
  problems: [
    {
      id: "complex-numbers-i4",
      kind: "choice",
      level: 1,
      prompt: md`What is $i^4$?`,
      options: ["$-1$", "$i$", "$1$", "$-i$"],
      correct: 2,
      hints: ["$i^2 = -1$, so $i^4 = (i^2)^2$."],
      solution: md`$i^4 = (i^2)^2 = (-1)^2 = 1$.`,
    },
    {
      id: "complex-numbers-square",
      kind: "numeric",
      level: 1,
      prompt: md`Write $(2+i)^2$ as $a + bi$. Find $a$.`,
      answer: 3,
      hints: ["Expand $(2+i)(2+i)$.", "$i^2 = -1$."],
      solution: md`$(2+i)^2 = 4 + 4i + i^2 = 3 + 4i$. So $a = 3$.`,
    },
    {
      id: "complex-numbers-product",
      kind: "numeric",
      level: 2,
      prompt: md`Write $(3+2i)(1-i)$ as $a + bi$. Find $b$, the imaginary part.`,
      answer: -1,
      hints: ["Expand four terms.", "Use $-2i^2 = +2$."],
      solution: md`$(3+2i)(1-i) = 3 - 3i + 2i - 2i^2 = 5 - i$. So $b = -1$.`,
    },
    {
      id: "complex-numbers-conjugate",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $(2+11i)(2-11i)$.`,
      answer: 125,
      hints: ["A number times its conjugate is $a^2 + b^2$."],
      solution: md`$(2+11i)(2-11i) = 2^2 + 11^2 = 4 + 121 = 125$.`,
    },
    {
      id: "complex-numbers-real-part",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $x$ be a real number. Find the real part of $(x + i)^2$ as an expression in $x$.`,
      variables: ["x"],
      answer: "x^2-1",
      hints: ["Expand $(x+i)^2 = x^2 + 2xi + i^2$."],
      solution: md`$(x+i)^2 = x^2 + 2xi - 1 = (x^2 - 1) + 2x\,i$. The real part is $x^2 - 1$.`,
    },
    {
      id: "complex-numbers-other-roots",
      kind: "numeric",
      level: 3,
      prompt: md`The cubic $x^3 - 15x - 4 = 0$ has the root $x = 4$. Find the sum of its other two roots.`,
      answer: -4,
      hints: ["There is no $x^2$ term, so the three roots add to 0.", "Or divide by $(x-4)$ and read the quadratic."],
      solution: md`$x^3 - 15x - 4 = (x-4)(x^2 + 4x + 1)$. The quadratic's roots add to $-4$. (They are $-2 \pm \sqrt3$.)`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Imaginary unit", tex: "i^2 = -1" },
      { name: "Product", tex: "(a+bi)(c+di) = (ac - bd) + (ad + bc)i" },
      { name: "Conjugate product", tex: "(a+bi)(a-bi) = a^2 + b^2" },
      { name: "Bombelli's cube", tex: "(2+i)^3 = 2 + 11i" },
    ],
    keyIdeas: [
      "Cardano's formula can pass through $\\sqrt{-121}$ even when all roots are real.",
      "Bombelli calculated with these quantities by the usual rules, and the $i$ parts cancelled.",
      "A complex number is $a + bi$; multiply by expanding and using $i^2 = -1$.",
    ],
    pitfalls: [
      "$\\sqrt{-1}$ is not a real number, but it is not meaningless either: it has clear rules.",
      "Do not forget $i^2 = -1$ when expanding products; $i^2$ is not $+1$.",
    ],
  },
  glossary: [
    { term: "imaginary unit", plain: "The new number $i$ whose square is $-1$.", definition: "The number $i$ with $i^2 = -1$, from which every $bi$ with real $b$ is built.", origin: "The letter $i$ is credited to Euler in 1777 (printed 1794)." },
    { term: "complex conjugate", plain: "The partner of $a + bi$ that you get by flipping the sign of the $i$ part.", definition: "For $z = a + bi$ the conjugate is $\\bar z = a - bi$, and $z\\bar z = a^2 + b^2$.", etymology: "Latin conjugare, 'to yoke together'." },
    { term: "imaginary number", plain: "A number such as $3i$ whose square is negative; the name began as an insult.", definition: "A number of the form $bi$ with $b$ real and nonzero.", etymology: "Latin imaginarius, from imago, 'image'.", origin: "Descartes used 'imaginaire' in 1637 for roots of this kind." },
    { term: "L'Algebra", plain: "Bombelli's 1572 book where calculation with square roots of negatives first appears in a worked system.", definition: "Rafael Bombelli's algebra textbook, printed in Bologna in 1572.", origin: "Bombelli, 1572." },
  ],
});
