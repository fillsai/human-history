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
## One book that organised a subject

Around 300 BCE, Euclid of Alexandria gathered and ordered the mathematics of his time into thirteen books called the **Elements**. Its power was not in discovering everything but in presenting it as a chain: start from a few accepted statements and derive everything else by logic. For two thousand years the *Elements* was the model of rigorous thought; Newton's *Principia* and Spinoza's *Ethics* imitate its form.

## Definitions, postulates, common notions

Euclid starts with definitions ("A point is that which has no part"), then five **postulates** specific to geometry, then **common notions** about quantities.

1. A straight line segment can be drawn joining any two points.
2. A line segment can be extended continuously in a straight line.
3. A circle can be drawn with any centre and radius.
4. All right angles are equal to one another.
5. (**Parallel postulate**) If a line crossing two lines makes interior angles on one side summing to less than two right angles, the two lines, extended, meet on that side.

Common notions include: *things equal to the same thing are equal to each other*; *the whole is greater than the part*.

The fifth postulate is longer and less obvious than the others. For 2000 years mathematicians tried to prove it from the rest, until Lobachevsky, Bolyai and Gauss showed in the 1820s that denying it gives consistent non-Euclidean geometries.

## Proposition I.1: an equilateral triangle

Given a segment $AB$, draw a circle centred at $A$ through $B$ and another centred at $B$ through $A$ (Postulate 3). Call an intersection point $C$. Since $AC = AB$ and $BC = BA$ (radii of those circles), all three sides are equal. The proof uses only the first three postulates and a common notion. (A purist notes Euclid never justifies that the two circles actually meet; Hilbert's axioms of 1899 fill such gaps.)

## The Euclidean algorithm

Book VII gives a method to find the **greatest common divisor** $\gcd(a,b)$, the largest integer dividing both. The key fact: if $a = bq + r$, then $\gcd(a,b) = \gcd(b,r)$, because any divisor of both $a$ and $b$ also divides $r = a - bq$, and vice versa. Repeat until the remainder is 0.

For $\gcd(252, 105)$:

| Division | Quotient | Remainder |
|---|---|---|
| $252 = 2\cdot 105 + 42$ | 2 | 42 |
| $105 = 2 \cdot 42 + 21$ | 2 | 21 |
| $42 = 2 \cdot 21 + 0$ | 2 | 0 |

The last non-zero remainder is $\gcd(252,105) = 21$. The algorithm is fast: the number of steps is at most about five times the number of digits of the smaller number (Lamé, 1844). It is arguably the oldest algorithm still in everyday use.

The **least common multiple** follows from

$$\gcd(a,b)\cdot \operatorname{lcm}(a,b) = ab.$$

For $12$ and $18$: $\gcd = 6$ so $\operatorname{lcm} = \tfrac{12\cdot 18}{6} = 36$.

> **Try it.** Run the algorithm on two consecutive Fibonacci numbers such as $89$ and $55$; it takes the maximum number of steps for their size.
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
    { term: "axiom", definition: "A statement accepted without proof as a starting point.", etymology: "Greek axioma, 'that which is thought worthy'." },
    { term: "postulate", definition: "A basic assumption of a particular theory.", etymology: "Latin postulare, 'to demand'." },
    { term: "algorithm", definition: "A finite, definite procedure.", etymology: "From Latinised al-Khwarizmi (c. 820 CE); Euclid's procedure predates the word.", origin: "The word entered English in the 19th century." },
    { term: "element", definition: "A basic building block.", etymology: "Latin elementum; the Greek title is Stoicheia, 'elements' in the sense of letters." },
  ],
});
