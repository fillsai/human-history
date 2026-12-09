import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fields-and-extensions",
  title: "Fields and Field Extensions",
  strand: "algebra",
  era: "rigor",
  year: 1893,
  yearNote: "Weber, 1893; Dedekind used fields from 1871.",
  origin: "Heinrich Weber, Dedekind",
  prerequisites: ["rings-and-ideals", "galois-theory"],
  difficulty: 4,
  summary: "Algebra's number systems.",
  minutes: 30,
  objectives: [
    "Explain what makes a number system a field and test small examples such as the whole numbers and the clock with 5 hours.",
    "Compute with numbers of the form $a + b\\sqrt2$, including products and inverses.",
    "Use the degree of an extension and the tower law to count how big a bigger field is.",
  ],
  lesson: md`
> **In simple words.** A field is a number system where you can add, subtract, multiply and divide by anything except zero, and never leave the system. Fractions form a field, and so do the real numbers. A field extension builds a bigger field by adding one new number, such as $\sqrt2$.

## The four tools

Think of a field as a toolbox with four tools: add, subtract, multiply and divide. A number system is a **field** when all four tools work on any two of its numbers, with one exception: you may not divide by zero. The answer must always stay inside the system.

The fractions (the rational numbers) form a field. Add $\tfrac12 + \tfrac13 = \tfrac56$, divide $\tfrac12 \div \tfrac13 = \tfrac32$, and you are still among the fractions. The real numbers form a field too, and so do the complex numbers.

The whole numbers $\ldots,-2,-1,0,1,2,\ldots$ do not. You can add, subtract and multiply, but $1 \div 2$ lands outside. The fourth tool is missing.

## Small fields: clocks

A field does not have to be infinite. Take a clock with 5 hours, numbered $0,1,2,3,4$, where $5$ counts as $0$ again. Add and multiply, then keep only the remainder after dividing by 5.

Division means "undo multiplication". To divide by $3$ you need a number that, multiplied by $3$, gives $1$. Here $3 \times 2 = 6$, and $6$ is $1$ on this clock. So $\tfrac13 = 2$. Every nonzero number on the 5-hour clock has such a partner, so it is a field.

Now try a clock with 6 hours. The number $2$ has no partner: $2\times 0,\,2\times 1,\ldots,\,2\times 5$ give only $0, 2, 4$ and never $1$. Worse, $2 \times 3 = 6 = 0$, so two nonzero numbers multiply to zero. The 6-hour clock is not a field. A clock with a prime number of hours always is.

> **Try it.** On the 7-hour clock, find the partner of $3$, the number that multiplies with $3$ to give $1$ after wrapping around. Then check that $3 \times$ your answer leaves remainder $1$ when divided by 7.

## Adding a new number: the field with $\sqrt2$

Start with the fractions. The number $\sqrt2$ is not among them, because it is irrational (it cannot be written as a fraction). Let us add it and see what else we are forced to add.

If $\sqrt2$ is in, so is $b\sqrt2$ for any fraction $b$, and so is $a + b\sqrt2$. We write this new field as $\mathbb{Q}(\sqrt2)$. Is the set of all numbers $a + b\sqrt2$ (with $a$ and $b$ fractions) already closed under the four tools? Check with a product:

$$(1+\sqrt2)(3+2\sqrt2) = 3 + 2\sqrt2 + 3\sqrt2 + 2\cdot 2 = 7 + 5\sqrt2.$$

The answer has the same shape, because $\sqrt2\cdot\sqrt2 = 2$ is an ordinary fraction. Sums and differences are easy. What about division? Take $\tfrac{1}{1+\sqrt2}$. Multiply top and bottom by $1-\sqrt2$:

$$\frac{1}{1+\sqrt2} = \frac{1-\sqrt2}{(1+\sqrt2)(1-\sqrt2)} = \frac{1-\sqrt2}{1-2} = -1+\sqrt2.$$

Check: $(1+\sqrt2)(-1+\sqrt2) = -1 + 2 = 1$. In general, $\tfrac{1}{a+b\sqrt2} = \tfrac{a - b\sqrt2}{a^2 - 2b^2}$. The bottom $a^2-2b^2$ is never zero unless $a=b=0$, again because $\sqrt2$ is irrational. So the numbers $a+b\sqrt2$ form a field. It is a bigger field that contains the fractions: a **field extension**.

## How big is an extension?

Every number in $\mathbb{Q}(\sqrt2)$ is built from two "ingredients", $1$ and $\sqrt2$, with fraction weights $a$ and $b$. We say the extension has **degree** 2, because it needs 2 ingredients.

Adding $\sqrt[3]{2}$ (the number whose cube is 2) gives numbers $a + b\sqrt[3]{2} + c\sqrt[3]{4}$ with three ingredients, so its degree is 3. Adding both $\sqrt2$ and $\sqrt3$ gives numbers built from $1,\sqrt2,\sqrt3,\sqrt6$, which is degree 4.

Degrees multiply along a chain. If you first add $\sqrt2$ (degree 2) and then add $\sqrt3$ to that bigger field (another factor of 2), the total is $2 \times 2 = 4$. This is the **tower law**.

## Why it mattered

Galois's work on equations was really about how fields sit inside bigger fields. The allowed swaps of roots are the symmetries of such an extension. Dedekind used fields (he called them *Körper*) from 1871, and Weber gave a clean abstract definition in 1893.

:::detailed
### A closer look

**Definition.** A field is a set $F$ with addition and multiplication such that $(F,+)$ is an abelian group with identity $0$, $(F\setminus\{0\},\cdot)$ is an abelian group with identity $1\ne 0$, and multiplication distributes over addition. Equivalently, a field is a commutative ring with $1\neq0$ in which every nonzero element has a multiplicative inverse. Rings and ideals give another view: a commutative ring with $1$ is a field exactly when $\{0\}$ is a maximal ideal.

**Finite fields.** The integers modulo $n$ form a field exactly when $n$ is prime, written $\mathbb{F}_p$. If $n=ab$ with $1<a,b<n$ then $a\cdot b=0$ with $a,b\neq0$, which is impossible in a field. For prime $p$, every nonzero $a$ is coprime to $p$, so Bézout gives $ax+py=1$ and $x$ is the inverse of $a$. For each prime power $p^k$ there is, up to isomorphism, exactly one field with $p^k$ elements; there are no others (a result developed by Galois, and proved in full generality later, notably by E. H. Moore in 1893).

**Characteristic.** The characteristic of a field is the smallest $n>0$ with $1+\cdots+1=0$ ($n$ terms), or $0$ if none exists. It is $0$ or a prime. The fractions have characteristic $0$ and $\mathbb{F}_p$ has characteristic $p$.

**Extensions and degree.** If $K\subseteq L$ are fields, $L$ is a vector space over $K$, and $[L:K]$ is its dimension. For an element $\alpha$ that is a root of some nonzero polynomial over $K$ (algebraic over $K$), the smallest such monic polynomial is the minimal polynomial $m$, and $K(\alpha)\cong K[x]/(m)$ has degree $\deg m$. For $\mathbb{Q}(\sqrt2)$ the minimal polynomial is $x^2-2$, irreducible over $\mathbb{Q}$ since $\sqrt2\notin\mathbb{Q}$. Because $x^2-2$ is irreducible, $(x^2-2)$ is a maximal ideal of $\mathbb{Q}[x]$, which is why the quotient is a field.

**Tower law.** For fields $F\subseteq K\subseteq L$ with finite degrees, $[L:F]=[L:K]\,[K:F]$. If $\{u_i\}$ is a basis of $K$ over $F$ and $\{v_j\}$ a basis of $L$ over $K$, then $\{u_iv_j\}$ is a basis of $L$ over $F$.

**Worked degrees.** $[\mathbb{Q}(\sqrt2,\sqrt3):\mathbb{Q}]=4$: $\sqrt3\notin\mathbb{Q}(\sqrt2)$ (else $\sqrt3=a+b\sqrt2$ would force $3=a^2+2b^2+2ab\sqrt2$, which leads to a contradiction), so the second step has degree 2. In fact $\mathbb{Q}(\sqrt2,\sqrt3)=\mathbb{Q}(\sqrt2+\sqrt3)$. For $\mathbb{Q}(\sqrt[3]2,\sqrt2)$ the degree is divisible by 2 and by 3, hence by 6, and it is at most $3\cdot2=6$, so it equals 6.

**Link to Galois theory.** The Galois group of a splitting field $L$ over $K$ consists of the field automorphisms of $L$ fixing $K$, and when $L/K$ is Galois its order equals $[L:K]$. The tower law also explains why ruler-and-compass constructions have degree a power of 2, so doubling the cube (which needs $\sqrt[3]2$, of degree 3) is impossible.

**History, with caveats.** Galois and Abel worked with what we would now call fields of numbers, but without the abstract notion. Dedekind introduced the word *Körper* ("body") in the 1870s for sets of numbers closed under the four operations; the date 1871 is usually quoted for his supplement to Dirichlet's lectures. Kronecker had a different approach with "domains of rationality". Weber's 1893 paper gave the first fully abstract definition, covering finite fields as well as number fields. The English word "field" is usually credited to E. H. Moore (1893), but historians differ on small details of priority. Steinitz (1910) later built the general structure theory of fields.
:::

## Quick check

1. Is the set of whole numbers a field? Why or why not? ||| No. You cannot divide $1$ by $2$ and stay among the whole numbers.
2. What is the product $(1+\sqrt2)(3+2\sqrt2)$? ||| $7+5\sqrt2$.
3. If an extension $K$ of the fractions has degree 2 and a bigger field $L$ has degree 3 over $K$, what is the degree of $L$ over the fractions? ||| $2\times 3 = 6$, by the tower law.
`,
  problems: [
    {
      id: "fields-and-extensions-inverse-clock5",
      kind: "numeric",
      level: 1,
      prompt: md`On the clock with 5 hours (numbers $0,1,2,3,4$, wrapping around), find the number $x$ with $3\times x = 1$ after wrapping.`,
      answer: 2,
      hints: ["Try $x=0,1,2,3,4$ and look at the remainder of $3x$ after dividing by 5.", "You need $3x$ to leave remainder 1."],
      solution: md`$3\times 2 = 6$, and $6 = 5 + 1$ leaves remainder $1$. The other options give $0,3,9\to4,12\to2$. So $x=2$ is the only partner, and $\tfrac13 = 2$ on this clock.`,
    },
    {
      id: "fields-and-extensions-product-sqrt2",
      kind: "numeric",
      level: 2,
      prompt: md`Write $(1+\sqrt2)(3+2\sqrt2) = a + b\sqrt2$ with whole numbers $a$ and $b$. Find $a+b$.`,
      answer: 12,
      hints: ["Multiply out all four terms.", "Use $\\sqrt2\\cdot\\sqrt2 = 2$."],
      solution: md`$(1+\sqrt2)(3+2\sqrt2) = 3 + 2\sqrt2 + 3\sqrt2 + 2\cdot2 = 7 + 5\sqrt2$. So $a=7$, $b=5$ and $a+b=12$.`,
    },
    {
      id: "fields-and-extensions-which-field",
      kind: "choice",
      level: 1,
      prompt: md`Which of these number systems is a field?`,
      options: [
        "The whole numbers $\\ldots,-1,0,1,2,\\ldots$",
        "The clock with 6 hours (numbers $0$ to $5$, wrapping around)",
        "The clock with 7 hours (numbers $0$ to $6$, wrapping around)",
        "The even whole numbers",
      ],
      correct: 2,
      hints: ["A field needs a partner (inverse) for every nonzero number.", "A clock with a prime number of hours works."],
      solution: md`On the 7-hour clock every nonzero number has a partner, so it is a field. The whole numbers lack $\tfrac12$. On the 6-hour clock, $2\times3=0$, so $2$ and $3$ have no partners. The even numbers do not even contain $1$.`,
    },
    {
      id: "fields-and-extensions-conjugate-product",
      kind: "symbolic",
      level: 3,
      prompt: md`For fractions $a$ and $b$, the product $(a+b\sqrt2)(a-b\sqrt2)$ is a plain fraction with no $\sqrt2$. Enter it in terms of $a$ and $b$.`,
      answer: "a^2-2*b^2",
      variables: ["a", "b"],
      hints: ["Use the pattern $(u+v)(u-v)=u^2-v^2$.", "What is $(b\\sqrt2)^2$?"],
      solution: md`$(a+b\sqrt2)(a-b\sqrt2) = a^2 - (b\sqrt2)^2 = a^2 - 2b^2$. This is why $\tfrac{1}{a+b\sqrt2} = \tfrac{a-b\sqrt2}{a^2-2b^2}$.`,
    },
    {
      id: "fields-and-extensions-tower-degree",
      kind: "numeric",
      level: 3,
      prompt: md`The field $\mathbb{Q}(\sqrt2)$ has degree 2 over $\mathbb{Q}$ and $\mathbb{Q}(\sqrt[3]{2})$ has degree 3. The field $L=\mathbb{Q}(\sqrt2,\sqrt[3]{2})$ contains both. What is the degree $[L:\mathbb{Q}]$?`,
      answer: 6,
      hints: ["By the tower law, the degree of $L$ over $\\mathbb{Q}$ is divisible by 2 and by 3.", "Also $L$ is obtained from $\\mathbb{Q}(\\sqrt[3]2)$ by adding $\\sqrt2$, a root of $x^2-2$, which gives at most 2 more."],
      solution: md`By the tower law, $[L:\mathbb{Q}]$ is a multiple of $2$ (through $\mathbb{Q}(\sqrt2)$) and a multiple of $3$ (through $\mathbb{Q}(\sqrt[3]2)$), so a multiple of $6$. Adding $\sqrt2$ to $\mathbb{Q}(\sqrt[3]2)$ multiplies the degree by at most $2$, so $[L:\mathbb{Q}]\le 3\cdot2=6$. Hence it is $6$.`,
    },
    {
      id: "fields-and-extensions-no-new-number",
      kind: "choice",
      level: 2,
      prompt: md`Adding which of these numbers to the fractions $\mathbb{Q}$ gives a field extension of degree 1 (that is, no new numbers at all)?`,
      options: ["$\\sqrt2$", "$\\sqrt[3]{2}$", "$\\sqrt3$", "$\\sqrt9$"],
      correct: 3,
      hints: ["Which of these is already a fraction?"],
      solution: md`$\sqrt9 = 3$ is already a whole number, so adding it changes nothing and the degree is 1. The numbers $\sqrt2$ and $\sqrt3$ give degree 2, and $\sqrt[3]2$ gives degree 3.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Partner (inverse)", tex: "a\\cdot a^{-1}=1\\quad\\text{for every } a\\neq 0" },
      { name: "Field with a square root", tex: "\\mathbb{Q}(\\sqrt2)=\\{a+b\\sqrt2 : a,b\\in\\mathbb{Q}\\}" },
      { name: "Inverse in $\\mathbb{Q}(\\sqrt2)$", tex: "\\frac{1}{a+b\\sqrt2}=\\frac{a-b\\sqrt2}{a^2-2b^2}" },
      { name: "Tower law", tex: "[L:F]=[L:K]\\,[K:F]" },
    ],
    keyIdeas: [
      "A field has all four operations, with division by every nonzero element.",
      "Whole numbers are not a field, but the integers modulo a prime are.",
      "Adjoining a root of an irreducible equation of degree n gives an extension of degree n.",
      "Degrees multiply along a chain of fields (the tower law).",
    ],
    pitfalls: [
      "Whole numbers do not form a field; $1/2$ is missing.",
      "Integers modulo a composite number such as 6 are not fields, because some nonzero numbers multiply to 0.",
    ],
  },
  glossary: [
    { term: "field (algebra)", plain: "A number system where you can add, subtract, multiply and divide by anything except zero.", definition: "A commutative ring with $1\\neq0$ in which every nonzero element has a multiplicative inverse.", etymology: "German Körper, 'body'; the English 'field' is usually credited to E. H. Moore.", origin: "Dedekind used Körper in the 1870s (his 1871 supplement is usually cited); Weber gave the abstract definition in 1893." },
    { term: "field extension", plain: "A bigger field that contains a smaller one, often made by adding one new number.", definition: "A pair of fields $K\\subseteq L$, with $L$ regarded as a field over $K$.", etymology: "Latin extendere, 'to stretch out'." },
    { term: "degree of an extension", plain: "The number of ingredients needed to build every number in the bigger field using weights from the smaller one.", definition: "The dimension $[L:K]$ of $L$ as a vector space over $K$.", etymology: "Old French degré, from Latin gradus, 'step'." },
    { term: "tower law", plain: "When you stack one extension on another, the degrees multiply.", definition: "For fields $F\\subseteq K\\subseteq L$, $[L:F]=[L:K][K:F]$.", etymology: "Called a tower because the fields are stacked one above another." },
    { term: "finite field", plain: "A field with only a limited number of elements, such as a clock with a prime number of hours.", definition: "A field with finitely many elements; its size is always a power of a prime.", etymology: "Latin finitus, 'limited'.", origin: "Galois studied them in 1830; E. H. Moore classified them in 1893." },
  ],
});
