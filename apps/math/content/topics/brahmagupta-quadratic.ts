import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "brahmagupta-quadratic",
  title: "Brahmagupta and the Quadratic Formula",
  strand: "algebra",
  era: "transmission",
  year: 628,
  yearNote: "Brahmasphutasiddhanta, 628 CE.",
  origin: "Brahmagupta",
  prerequisites: ["zero-negatives","babylonian-quadratics"],
  difficulty: 3,
  summary: "Rules for zero and negatives and a general solution to quadratics.",
  minutes: 26,
  objectives: [
    "Explain Brahmagupta's rule for solving an equation with a squared unknown.",
    "Compute solutions of equations of the form ax² + bx = c with his rule.",
    "Use the completing-the-square idea to show why his rule works and how it gives the modern formula.",
  ],
  lesson: md`
> **In simple words.** Brahmagupta was an Indian mathematician and astronomer. He wrote clear rules for working with zero, debts and fortunes. He also gave one recipe that solves every equation where the unknown is squared. It is the ancestor of the formula taught in school today.

## Who he was

Brahmagupta lived in the 7th century CE in northwestern India. His main book, the *Brahmasphutasiddhanta* ("The Correctly Established Doctrine of Brahma"), is dated to 628 CE. It is mostly astronomy, but two chapters are about mathematics. All of it is written in Sanskrit verse.

In it, he states rules for numbers that are less than nothing. He calls positive numbers **fortunes** and negative numbers **debts**. Some of his rules are:

- A debt minus zero is a debt. A fortune minus zero is a fortune.
- Zero minus a debt is a fortune. Zero minus a fortune is a debt.
- The product of two debts is a fortune. The product of a debt and a fortune is a debt.

These match the sign rules we use now. His rule for dividing by zero was not correct, and later writers disagreed with him. We leave that aside here.

## The problem of a squared unknown

A **quadratic** (an equation where the unknown is squared) looks like $x^2 + 6x = 27$. Babylonian scribes solved special cases by a method that you can think of as "completing a square." The method was shown with numbers, one problem at a time.

Brahmagupta gave a general rule. It was stated in words for the form

$$ax^2 + bx = c,$$

where $a$, $b$ and $c$ are positive numbers. The numbers $a$ and $b$ are the **coefficients** (the numbers multiplying $x^2$ and $x$). He kept all terms positive, since there was no need for a separate case for each combination of signs.

The rule says: multiply the number $c$ by four times $a$. Add the square of $b$. Take the square root. Subtract $b$. Divide by twice $a$. In symbols:

$$x = \frac{\sqrt{4ac + b^2} - b}{2a}.$$

## A worked example

Solve $x^2 + 6x = 27$. Here $a = 1$, $b = 6$ and $c = 27$.

1. Multiply: $4ac = 4 \times 1 \times 27 = 108$.
2. Add $b^2 = 36$: $108 + 36 = 144$.
3. Take the square root: $\sqrt{144} = 12$.
4. Subtract $b$: $12 - 6 = 6$.
5. Divide by $2a = 2$: $6 \div 2 = 3$.

So $x = 3$. Check: $3^2 + 6 \times 3 = 9 + 18 = 27$. It works.

Now one with $a$ not equal to 1. Solve $2x^2 + 3x = 5$. We get $4ac = 40$, then $40 + 9 = 49$, then $\sqrt{49} = 7$. Then $(7 - 3) \div 4 = 1$. Check: $2 + 3 = 5$.

## Why the recipe works

The trick is to turn the left side into a perfect square, which means something times itself. Start with $ax^2 + bx = c$ and multiply both sides by $4a$:

$$4a^2x^2 + 4abx = 4ac.$$

The left side looks almost like $(2ax + b)^2$, which expands to $4a^2x^2 + 4abx + b^2$. It is missing the term $b^2$. So add $b^2$ to both sides:

$$(2ax + b)^2 = 4ac + b^2.$$

Now take square roots and solve. That is Brahmagupta's recipe, step by step.

> **Try it.** Solve $x^2 + 2x = 8$ with the rule. Find $4ac + b^2$ first, then take its square root. (Answer: $32 + 4 = 36$, so $x = (6 - 2)/2 = 2$.)

## One answer or two?

A squared equation can have two answers. The equation $x^2 + 6x = 27$ also has $x = -9$, since $81 - 54 = 27$. In the formula, taking the negative square root, $-12$, gives $(-12 - 6)/2 = -9$.

Brahmagupta's quoted rule takes the positive square root, so it gives the positive answer. Texts of this period usually accepted only positive answers for practical problems. Indian mathematicians did have rules for negative numbers, and a later writer, Bhaskara II (12th century), noted that some problems give two values. So the negative answer sits within the same mathematics, but it was not always the one wanted.

:::detailed
### The modern formula and history caveats

**Link to the formula you know.** Write the standard equation $Ax^2 + Bx + C = 0$. Move $C$ to the other side, so $Ax^2 + Bx = -C$. Applying the derivation above with $a = A$, $b = B$ and $c = -C$ gives
$$(2Ax + B)^2 = B^2 - 4AC,\qquad x = \frac{-B \pm \sqrt{B^2 - 4AC}}{2A}.$$
Brahmagupta's version is the same formula with the term $c = -C$ moved across and only the plus sign kept. Brahmagupta does not use letters. The rule is a verbal procedure, and the symbolic form is a modern restatement.

**What is new.** Babylonian texts solved particular quadratics with the same completing-the-square steps. The Greek approach (Euclid, Book II) was geometric. What Brahmagupta contributes is a single stated rule for the general case, together with an arithmetic of positive, negative and zero quantities. Some earlier or contemporary Indian texts may contain related rules, and attributions of priority are debated.

**Roots that are not rational.** The rule still works when $4ac + b^2$ is not a perfect square. For $x^2 + 2x = 1$ it gives $x = \sqrt 2 - 1 \approx 0.414$. Indian mathematicians worked with such square roots through approximations. The precise status of irrational numbers as numbers was not settled by them, and we do not claim a theory of real numbers here.

**Zero and division.** Brahmagupta gave $0/0 = 0$ and left $a/0$ unclear for $a \neq 0$. Modern mathematics leaves both undefined. If $0 \cdot q = a$ for $a \neq 0$ has no solution, and if $a = 0$ any $q$ works, no consistent value can be assigned.

**Connection to later work.** In the same book, Brahmagupta studies equations of the type $Nx^2 + 1 = y^2$. These are now called Pell equations. They are the subject of a later topic.
:::

## Quick check

1. Use the rule to solve $x^2 + 4x = 12$. ||| $4ac + b^2 = 48 + 16 = 64$, $\sqrt{64} = 8$, and $(8 - 4)/2 = 2$.
2. In Brahmagupta's language, what is zero minus a debt of 5? ||| A fortune of 5, because $0 - (-5) = 5$.
3. Why does multiplying by $4a$ and adding $b^2$ help? ||| It turns the left side into the perfect square $(2ax + b)^2$, so a square root finishes the job.
`,
  problems: [
    {
      id: "brahmagupta-quadratic-rule-1",
      kind: "numeric",
      level: 1,
      prompt: md`Use Brahmagupta's rule to find the positive solution of $x^2 + 6x = 27$.`,
      answer: 3,
      hints: ["Here $a = 1$, $b = 6$, $c = 27$.", "Compute $\\sqrt{4ac + b^2}$ first."],
      solution: md`$4ac + b^2 = 108 + 36 = 144$, $\sqrt{144} = 12$, and $(12 - 6)/2 = 3$.`,
    },
    {
      id: "brahmagupta-quadratic-rule-2",
      kind: "numeric",
      level: 2,
      prompt: md`Find the positive solution of $2x^2 + x = 15$.`,
      answer: 2.5,
      hints: ["Use $a = 2$, $b = 1$, $c = 15$.", "Then $4ac = 120$."],
      solution: md`$4ac + b^2 = 120 + 1 = 121$, $\sqrt{121} = 11$, and $(11 - 1)/(2 \cdot 2) = 10/4 = 2.5$. Check: $2(6.25) + 2.5 = 15$.`,
    },
    {
      id: "brahmagupta-quadratic-rule-3",
      kind: "numeric",
      level: 3,
      prompt: md`Find the positive solution of $5x^2 + 4x = 12$.`,
      answer: 1.2,
      hints: ["Here $4ac = 4 \\cdot 5 \\cdot 12$."],
      solution: md`$4ac + b^2 = 240 + 16 = 256$, $\sqrt{256} = 16$, and $(16 - 4)/10 = 1.2$. Check: $5(1.44) + 4.8 = 7.2 + 4.8 = 12$.`,
    },
    {
      id: "brahmagupta-quadratic-sign",
      kind: "numeric",
      level: 1,
      prompt: md`Using Brahmagupta's rules, compute zero minus a debt of 7, that is $0 - (-7)$.`,
      answer: 7,
      hints: ["Subtracting a debt makes you richer."],
      solution: md`Zero minus a debt is a fortune, so $0 - (-7) = 7$.`,
    },
    {
      id: "brahmagupta-quadratic-why",
      kind: "choice",
      level: 2,
      prompt: md`In solving $ax^2 + bx = c$, why do we multiply by $4a$ and add $b^2$?`,
      options: [
        "To make the numbers bigger so they are easier to square-root",
        md`To turn the left side into the perfect square $(2ax+b)^2$`,
        "To remove the unknown from the equation",
        "To make $a$ equal to 1",
      ],
      correct: 1,
      hints: ["Expand $(2ax + b)^2$ and compare."],
      solution: md`$(2ax+b)^2 = 4a^2x^2 + 4abx + b^2$. Multiplying by $4a$ gives the first two terms, and adding $b^2$ supplies the third.`,
    },
    {
      id: "brahmagupta-quadratic-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`Write Brahmagupta's positive solution of $ax^2 + bx = c$ in terms of $a$, $b$, $c$.`,
      answer: "(sqrt(4*a*c+b^2)-b)/(2*a)",
      variables: ["a", "b", "c"],
      hints: ["Multiply $c$ by $4a$, add $b^2$, take the square root, subtract $b$, divide by $2a$."],
      solution: md`$x = \dfrac{\sqrt{4ac + b^2} - b}{2a}$.`,
    },
    {
      id: "brahmagupta-quadratic-roots",
      kind: "choice",
      level: 3,
      prompt: md`The equation $x^2 + 6x = 27$ has the positive solution $x = 3$. Which other number also solves it?`,
      options: ["$-3$", "$9$", "$-9$", "$6$"],
      correct: 2,
      hints: ["Try the negative square root in the recipe: $\\sqrt{144} = \\pm 12$."],
      solution: md`With $-12$ in place of $12$, $x = (-12 - 6)/2 = -9$. Check: $81 - 54 = 27$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Brahmagupta's rule for ax² + bx = c", tex: "x = \\dfrac{\\sqrt{4ac + b^2} - b}{2a}" },
      { name: "Key identity", tex: "(2ax + b)^2 = 4a^2x^2 + 4abx + b^2" },
      { name: "Modern form of the quadratic formula", tex: "x = \\dfrac{-B \\pm \\sqrt{B^2 - 4AC}}{2A}" },
    ],
    keyIdeas: [
      "Multiplying by 4a and adding b² turns the left side into a perfect square.",
      "Brahmagupta stated one rule for the general case in words, with fortunes and debts as positive and negative numbers.",
      "The modern formula is the same rule with the signs written out and both roots kept.",
    ],
    pitfalls: [
      "His quoted rule gives only the positive answer. The negative root comes from the negative square root.",
      "The rule needs the form ax² + bx = c with c on the right. Move c across and change its sign for other forms.",
    ],
  },
  glossary: [
    { term: "Brahmasphutasiddhanta", plain: "Brahmagupta's Sanskrit book of 628 CE on astronomy and mathematics.", definition: "A Sanskrit verse treatise by Brahmagupta, completed in 628 CE, containing rules for zero and negatives, quadratics and other topics.", etymology: "Sanskrit: Brahma plus sphuta, 'correct', plus siddhanta, 'doctrine'.", origin: "Brahmagupta, 628 CE." },
    { term: "fortune and debt", plain: "Brahmagupta's names for positive and negative numbers: what you have and what you owe.", definition: "Sanskrit terms (dhana and rna) for positive and negative quantities in Brahmagupta's rules.", etymology: "Sanskrit dhana, 'wealth'; rna, 'debt'.", origin: "Used by Brahmagupta in 628 CE." },
    { term: "perfect square", plain: "A number or expression that you get by multiplying something by itself.", definition: "An expression of the form y times y, such as 144 = 12 × 12 or (2ax + b)².", etymology: "Latin perfectus, 'complete'." },
  ],
});
