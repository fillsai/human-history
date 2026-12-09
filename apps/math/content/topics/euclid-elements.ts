import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "euclid-elements",
  title: "Euclid's Elements and the Euclidean Algorithm",
  strand: "geometry",
  era: "greece",
  year: -300,
  yearNote: "Euclid of Alexandria, c. 300 BCE.",
  origin: "Euclid of Alexandria",
  prerequisites: ["geometry-basics", "pythagorean-theorem"],
  difficulty: 2,
  summary: "Mathematics organised as axioms and theorems, and the world's oldest still-used algorithm for finding greatest common divisors.",
  minutes: 28,
  objectives: [
    "State Euclid's five postulates and distinguish them from common notions.",
    "Describe how a deductive system builds theorems from axioms.",
    "Compute gcd and lcm with the Euclidean algorithm.",
  ],
  lesson: md`
> **In simple words.** Euclid showed how to build a whole subject from a few simple starting rules. Every other fact is then proved step by step. He also gave a quick way to find the biggest number that divides two other numbers. People still use that method today.

## One book that organised a subject

Around 300 BCE, Euclid of Alexandria collected the mathematics of his day into thirteen books called the **Elements**. He did not discover everything in it. His big idea was the order. Start with a few statements everyone accepts, then use logic to prove everything else.

For about two thousand years the *Elements* was the model of careful thinking. Newton and the philosopher Spinoza both copied its style in their own famous books.

## Starting rules

Euclid begins with definitions such as "A point is that which has no part." Then he lists five **postulates**, which are basic assumptions about geometry. Modern writers often call such starting rules axioms (statements accepted without proof). He also lists **common notions**, which are rules about quantities in general.

The five postulates say, in plain words:

1. You can draw a straight line between any two points.
2. You can extend a straight line as far as you like.
3. You can draw a circle with any centre and any radius.
4. All right angles are equal.
5. Suppose a line crosses two other lines. If the inside angles on one side add to less than two right angles, the two lines meet on that side when extended.

Two common notions are: *things equal to the same thing are equal to each other*, and *the whole is greater than the part*.

The fifth postulate is long and not obvious. For about 2000 years people tried to prove it from the other four. In the 1820s, Lobachevsky, Bolyai and Gauss showed it cannot be proved. You can deny it and still get a consistent kind of geometry.

## A first proof: the equilateral triangle

Euclid's first proposition builds a triangle with three equal sides. Start with a segment $AB$.

Draw a circle with centre $A$ that passes through $B$. Draw another circle with centre $B$ that passes through $A$. The circles cross at a point $C$.

Now $AC = AB$ because both are radii of the first circle. Also $BC = BA$ because both are radii of the second. So all three sides are equal. You used only the circle postulate and a common notion.

## The Euclidean algorithm

Book VII gives a method for the **greatest common divisor**, written $\gcd(a,b)$. This is the biggest whole number that divides both $a$ and $b$ with nothing left over.

The key idea: divide $a$ by $b$ and look at the remainder $r$. Then $\gcd(a,b) = \gcd(b,r)$. You can replace the big pair with a smaller pair and the answer stays the same. Repeat until the remainder is 0.

Here is $\gcd(252, 105)$:

| Division | Quotient | Remainder |
|---|---|---|
| $252 = 2\cdot 105 + 42$ | 2 | 42 |
| $105 = 2 \cdot 42 + 21$ | 2 | 21 |
| $42 = 2 \cdot 21 + 0$ | 2 | 0 |

The last remainder that is not zero is the answer. So $\gcd(252,105) = 21$. This method is arguably the oldest algorithm (a step-by-step recipe) still in everyday use.

## The least common multiple

The **least common multiple** is the smallest number that both numbers divide into. You can get it from the gcd:

$$\gcd(a,b)\cdot \operatorname{lcm}(a,b) = ab.$$

For 12 and 18, the gcd is 6. So the lcm is $\tfrac{12 \cdot 18}{6} = 36$.

> **Try it.** Run the algorithm on 89 and 55. These are neighbours in the Fibonacci list (1, 1, 2, 3, 5, 8, ...). They take the most steps possible for numbers of that size.

:::detailed
### A closer look

**Why the key step is true.** Write $a = bq + r$. Any number that divides both $a$ and $b$ also divides $r = a - bq$. And any number that divides both $b$ and $r$ also divides $a = bq + r$. So the two pairs have exactly the same common divisors, and therefore the same greatest one.

**How fast it is.** In 1844 Gabriel Lamé showed that the number of steps is at most about five times the number of digits of the smaller number. That is why the method stays quick even for huge numbers.

**A gap in the first proof.** A strict reader notices that Euclid never proves the two circles really meet. Hilbert's careful list of axioms in 1899 fixed gaps of this kind.

**The parallel postulate.** A modern form, due to Playfair, says: through a point not on a line there is exactly one line parallel to it. It is equivalent to Euclid's fifth postulate, though not word for word the same. Denying it gives the non-Euclidean geometries that later helped describe curved space.
:::

## Quick check

1. What is $\gcd(48, 18)$? ||| $48 = 2\cdot 18 + 12$, then $18 = 1 \cdot 12 + 6$, then $12 = 2 \cdot 6 + 0$. The last non-zero remainder is 6.
2. What is the least common multiple of 8 and 12? ||| The gcd is 4, so the lcm is $\tfrac{8 \cdot 12}{4} = 24$.
3. In Euclid's first proof, $AB = 5$. How long is $AC$? ||| 5. The point $C$ is on the circle centred at $A$ through $B$, so $AC$ is a radius equal to $AB$.
`,
  problems: [
    {
      id: "euc-gcd1",
      kind: "numeric",
      level: 2,
      prompt: md`Use the Euclidean algorithm to find $\gcd(252, 105)$.`,
      answer: 21,
      hints: ["$252 = 2\\cdot105 + 42$.", "Continue with 105 and 42."],
      solution: md`$252 = 2\cdot 105 + 42$, $105 = 2\cdot 42 + 21$, $42 = 2\cdot 21$. The last non-zero remainder is 21.`,
    },
    {
      id: "euc-gcd2",
      kind: "numeric",
      level: 2,
      prompt: md`Find $\gcd(348, 156)$.`,
      answer: 12,
      hints: ["$348 = 2 \\cdot 156 + 36$."],
      solution: md`$348 = 2\cdot156 + 36$, $156 = 4\cdot 36 + 12$, $36 = 3\cdot 12$. So $\gcd = 12$.`,
    },
    {
      id: "euc-lcm",
      kind: "numeric",
      level: 1,
      prompt: md`Find $\operatorname{lcm}(12, 18)$.`,
      answer: 36,
      hints: ["Use $\\gcd(12,18)=6$."],
      solution: md`$\operatorname{lcm} = \dfrac{12 \cdot 18}{6} = 36$.`,
    },
    {
      id: "euc-notpostulate",
      kind: "choice",
      level: 1,
      prompt: md`Which of these is a common notion rather than one of Euclid's five postulates?`,
      options: [
        "A straight line segment can be drawn between any two points.",
        "A circle can be drawn with any centre and radius.",
        "The whole is greater than the part.",
        "All right angles are equal to one another.",
      ],
      correct: 2,
      hints: ["Common notions are about quantities in general, not geometric constructions."],
      solution: md`"The whole is greater than the part" is Common Notion 5. The other three are postulates 1, 3 and 4.`,
    },
    {
      id: "euc-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $g = \gcd(a,b)$. Write $\operatorname{lcm}(a,b)$ in terms of $a$, $b$ and $g$.`,
      answer: "a*b/g",
      variables: ["a", "b", "g"],
      hints: ["$\\gcd \\cdot \\operatorname{lcm} = ab$."],
      solution: md`From $g \cdot \operatorname{lcm}(a,b) = ab$ we get $\operatorname{lcm}(a,b) = \dfrac{ab}{g}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Euclid's key step", tex: "a=bq+r \\Rightarrow \\gcd(a,b)=\\gcd(b,r)" },
      { name: "gcd × lcm", tex: "\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b)=ab" },
      { name: "Parallel postulate (Playfair form)", tex: "\\text{Through a point off a line there is exactly one parallel.}" },
    ],
    keyIdeas: [
      "Deductive system: axioms → propositions → theorems.",
      "The Euclidean algorithm: replace (a,b) by (b, a mod b) until the remainder is 0.",
      "The fifth postulate is independent of the other four (non-Euclidean geometry).",
    ],
    pitfalls: ["The last NON-ZERO remainder is the gcd, not the 0.", "Playfair's axiom is equivalent to, not identical to, Euclid's fifth."],
  },
  glossary: [
    { term: "axiom", plain: "A basic statement that we accept as true without proving it.", definition: "A statement accepted without proof as a starting point.", etymology: "Greek axioma, 'that which is thought worthy'." },
    { term: "postulate", plain: "A basic assumption that a subject starts from.", definition: "A basic assumption of a particular theory.", etymology: "Latin postulare, 'to demand'." },
    { term: "algorithm", plain: "A set of steps that you follow to get an answer.", definition: "A finite, definite procedure.", etymology: "From Latinised al-Khwarizmi (c. 820 CE); Euclid's procedure predates the word.", origin: "The word entered English in the 19th century." },
    { term: "element", plain: "A basic building block that bigger things are made from.", definition: "A basic building block.", etymology: "Latin elementum; the Greek title is Stoicheia, 'elements' in the sense of letters." },
  ],
});
