import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "algorithm-concept",
  title: "Algorithms",
  strand: "computation",
  era: "transmission",
  year: 820,
  yearNote: "The word 'algorithm' comes from al-Khwarizmi's name (c. 820 CE); step-by-step procedures are far older (Euclid's algorithm, c. 300 BCE).",
  origin: "Al-Khwarizmi",
  prerequisites: ["hindu-arabic-numerals"],
  difficulty: 2,
  summary: "Step-by-step procedures: the word and idea named for al-Khwarizmi.",
  minutes: 22,
  objectives: [
    "Explain what makes a list of steps an algorithm, and where the word comes from.",
    "Compute a greatest common divisor with Euclid's algorithm.",
    "Use the column method for addition as an example of an algorithm and check that it ends.",
  ],
  lesson: md`
> **In simple words.** An algorithm is a list of clear steps that always leads to an answer. The word comes from the name of al-Khwarizmi, whose book taught people to calculate step by step with the new digits. Such procedures are much older, and they were used by hand long before computers.

## Steps anyone can follow

A cooking recipe is a loose kind of algorithm. A better example is the written method for adding two numbers by columns. You start at the right, add the digits, write down one digit, and carry the rest to the next column.

A real algorithm has these features:

- Each step is exact. It says precisely what to do, with no guessing.
- It works for any input of the right kind, not just one case.
- It always stops after a finite number of steps.
- It gives the correct answer when it stops.

Once a calculation is a fixed routine, anyone can do it correctly without knowing why it works. That made accounting, surveying and astronomy more reliable.

## Where the word comes from

Muhammad ibn Musa al-Khwarizmi worked in Baghdad around 820 CE. He wrote a book that explained the Indian way of writing numbers and calculating with ten digits. The Arabic original is lost.

A Latin version, made in Europe a few centuries later, is thought to have begun with the words "Dixit Algorizmi" ("Algorizmi said"). "Algorizmi" is the Latinised form of his name. People began to call the new digit methods *algorismus*, and the word later became **algorithm**. The spelling was also pulled toward the Greek word *arithmos*, "number". Historians are unsure about some details of this story.

Procedures are far older than the word. Babylonian scribes had routines for square roots. Euclid, about 300 BCE, wrote one for finding the greatest common divisor.

## Euclid's algorithm: a worked example

The **greatest common divisor** (GCD) of two numbers is the largest number that divides both. Let us find the GCD of 252 and 105.

The rule: divide the larger by the smaller. Keep the remainder. Then repeat with the smaller number and the remainder. Stop when the remainder is 0. The last non-zero remainder is the answer.

1. $252 = 2 \times 105 + 42$, remainder 42.
2. $105 = 2 \times 42 + 21$, remainder 21.
3. $42 = 2 \times 21 + 0$, remainder 0. Stop.

The GCD is 21. Check: $252 = 12 \times 21$ and $105 = 5 \times 21$, and 12 and 5 have no common factor.

Why does it stop? Each remainder is smaller than the one before, and remainders are whole numbers that cannot go below 0. So the list of steps must end.

Why is it right? Any number that divides both $a$ and $b$ also divides the remainder $r$ in $a = qb + r$. The reverse also holds. So the pair $(a, b)$ has the same common divisors as the smaller pair $(b, r)$.

> **Try it.** Find the GCD of 84 and 36 with Euclid's steps. $84 = 2 \times 36 + 12$, then $36 = 3 \times 12 + 0$. The answer is 12.

## Not only for computers

People think algorithms belong to computers. Hand algorithms came first. Computers simply follow them very fast. In the twentieth century, mathematicians such as Alan Turing made the idea of "a step-by-step procedure" precise. That led to the theory of computation.

:::detailed
### What "algorithm" means precisely

The informal definition (finite, exact, terminating, correct) was enough for 2,000 years. In the 1930s, Church, Turing and others gave formal models, such as Turing machines, of what is computable. The claim that these models capture the informal idea is the Church–Turing thesis. It is a thesis, not a proven theorem, because "informal procedure" is not itself a formal object.

### How fast is Euclid's algorithm?

Lamé showed in 1844 that the number of division steps is at most about five times the number of decimal digits of the smaller number. The worst case occurs for consecutive Fibonacci numbers. For example, GCD(89, 55) takes 9 divisions: $89 = 1 \cdot 55 + 34$, $55 = 1 \cdot 34 + 21$, $34 = 1\cdot 21 + 13$, and so on down to 1, then a final step with remainder 0.

### Caveats about the history

Which parts of al-Khwarizmi's arithmetic text are original is hard to judge, since only Latin versions survive. The route from "Algorizmi" to "algorithm" took centuries, and the word's modern meaning (any effective procedure) dates from the nineteenth and twentieth centuries.
:::

## Quick check

1. Name two properties that every algorithm must have. ||| For example: every step is exact, and it always stops after finitely many steps. It must also give a correct answer.
2. What is the GCD of 48 and 18? ||| $48 = 2\cdot 18 + 12$, $18 = 1\cdot 12 + 6$, $12 = 2 \cdot 6 + 0$. The GCD is 6.
3. Whose name gave us the word "algorithm"? ||| Al-Khwarizmi, through the Latin form "Algorizmi".
`,
  problems: [
    {
      id: "algorithm-concept-gcd-small",
      kind: "numeric",
      level: 1,
      prompt: md`Use Euclid's algorithm to find the GCD of 84 and 36.`,
      answer: 12,
      hints: ["Divide 84 by 36 and keep the remainder.", "Repeat with 36 and that remainder until the remainder is 0."],
      solution: md`$84 = 2\cdot 36 + 12$, then $36 = 3 \cdot 12 + 0$. The last non-zero remainder is 12.`,
    },
    {
      id: "algorithm-concept-gcd-big",
      kind: "numeric",
      level: 2,
      prompt: md`Use Euclid's algorithm to find the GCD of 1071 and 462.`,
      answer: 21,
      hints: ["$1071 = 2 \\cdot 462 + 147$.", "Next divide 462 by 147."],
      solution: md`$1071 = 2\cdot 462 + 147$; $462 = 3 \cdot 147 + 21$; $147 = 7 \cdot 21 + 0$. The GCD is 21.`,
    },
    {
      id: "algorithm-concept-steps",
      kind: "numeric",
      level: 3,
      prompt: md`How many divisions (including the last one, with remainder 0) does Euclid's algorithm need for 1071 and 462?`,
      answer: 3,
      hints: ["Count each line of the form $a = qb + r$."],
      solution: md`The three lines are $1071 = 2\cdot 462 + 147$, $462 = 3\cdot 147 + 21$ and $147 = 7 \cdot 21 + 0$. That is 3 divisions.`,
    },
    {
      id: "algorithm-concept-remainder",
      kind: "symbolic",
      level: 2,
      prompt: md`One step of Euclid's algorithm writes $a = qb + r$. Give the remainder $r$ in terms of $a$, $b$ and $q$.`,
      answer: "a-q*b",
      variables: ["a", "b", "q"],
      hints: ["Subtract $qb$ from both sides."],
      solution: md`$r = a - qb$. For example, $252 - 2\cdot 105 = 42$.`,
    },
    {
      id: "algorithm-concept-property",
      kind: "choice",
      level: 1,
      prompt: md`Which is NOT required of an algorithm?`,
      options: [
        "It must be run on an electronic computer.",
        "Each step must be exact.",
        "It must stop after finitely many steps.",
        "It must work for every allowed input.",
      ],
      correct: 0,
      hints: ["People ran algorithms by hand for thousands of years."],
      solution: md`Algorithms existed long before computers. Euclid's algorithm is about 2,300 years old. The other three properties are required.`,
    },
    {
      id: "algorithm-concept-origin",
      kind: "choice",
      level: 1,
      prompt: md`The word "algorithm" comes from:`,
      options: [
        "A Greek word meaning 'number'.",
        "The Latinised name of al-Khwarizmi.",
        "The title of Euclid's book.",
        "An Indian word for zero.",
      ],
      correct: 1,
      hints: ["Think of 'Algorizmi'."],
      solution: md`It comes from the Latinised form of al-Khwarizmi's name. The Greek word *arithmos* only influenced the spelling.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Division step", tex: "a = qb + r, \\quad 0 \\le r < b" },
      { name: "Euclid's key fact", tex: "\\gcd(a,b) = \\gcd(b, r)" },
      { name: "End of Euclid's algorithm", tex: "\\gcd(a, 0) = a" },
    ],
    keyIdeas: [
      "An algorithm is an exact, finite, always-correct list of steps.",
      "The word comes from al-Khwarizmi's name; the idea is much older.",
      "Euclid's algorithm finds a GCD using only division with remainder.",
      "Algorithms were run by hand for thousands of years before computers.",
    ],
    pitfalls: [
      "A recipe that says 'add salt to taste' is not exact enough to be an algorithm.",
      "The GCD is the last non-zero remainder, not the last remainder (which is 0).",
      "Algorithms are not only for computers.",
    ],
  },
  glossary: [
    { term: "Algorizmi", plain: "The Latin form of al-Khwarizmi's name, which gave us the word algorithm.", definition: "Latinised form of al-Khwarizmi's name; medieval texts on Indian-digit arithmetic began with it, and the word algorithm descends from it.", origin: "Medieval Latin translations of his arithmetic text." },
    { term: "effective procedure", plain: "A list of exact steps that always ends with the correct answer.", definition: "A finite, unambiguous sequence of steps that solves every instance of a problem and terminates.", origin: "The idea is ancient; the precise modern notion was formalised in the 1930s (Church, Turing)." },
    { term: "Euclid's algorithm", plain: "A way to find the greatest common divisor by repeated division with remainder.", definition: "Repeatedly replace the pair (a, b) by (b, a mod b) until the second number is 0; the first is the GCD.", origin: "Described in Euclid's Elements, Book VII, c. 300 BCE." },
    { term: "greatest common divisor", plain: "The biggest whole number that divides two given numbers exactly.", definition: "For integers a and b, not both 0, the largest positive integer dividing both.", etymology: "Divisor: Latin dividere, 'to divide'." },
    { term: "algorismus", plain: "The medieval Latin name for calculating with the Indian digits.", definition: "The medieval Latin term for decimal place-value arithmetic, derived from al-Khwarizmi's name; the root of the word algorithm.", etymology: "Latinised from Algorizmi, the form of al-Khwarizmi's name." },
  ],
});
