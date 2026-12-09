import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "cubic-equation-solution",
  title: "Solving the Cubic",
  strand: "algebra",
  era: "renaissance",
  year: 1545,
  yearNote: "del Ferro (c. 1515), Tartaglia (1535), Cardano published in Ars Magna, 1545; priority was disputed.",
  origin: "del Ferro, Tartaglia, Cardano",
  prerequisites: ["omar-khayyam-cubics", "al-khwarizmi-algebra"],
  difficulty: 4,
  summary: "The formula for cubics, the first algebra beyond the ancients.",
  minutes: 30,
  objectives: [
    "Explain how del Ferro, Tartaglia and Cardano each fit into the story of the cubic formula.",
    "Compute a root of a depressed cubic $x^3+px=q$ with the cube-root formula.",
    "Use the substitution $x=u-v$ to see why the formula works.",
  ],
  lesson: md`
> **In simple words.** A cubic (an equation where the unknown is multiplied by itself three times) finally got a formula in the 1500s. Italian mathematicians found it, kept it secret, quarrelled over it, and then Cardano printed it. The formula uses square roots and cube roots of the numbers in the equation.

## The problem

You may know the quadratic (an equation with $x^2$) formula, a recipe that solves such equations. A **cubic equation** has an $x^3$ in it, such as $x^3 + 6x = 20$. For over three thousand years nobody had a general recipe for it.

Omar Khayyam had solved cubics in the 1000s by drawing and crossing curves. That gives lengths, but not a formula with numbers you can compute by hand.

In the early 1500s there was one more obstacle. Mathematicians did not yet like negative numbers as answers or as coefficients (the numbers that multiply the unknown). So they wrote "cube plus things equals a number" and "cube equals things plus a number" as separate problems. Each type needed its own rule.

## Who found it?

The story has three main people. Parts of it are told from later, partisan accounts, so some details are uncertain.

- **Scipione del Ferro** was a professor in Bologna. Around 1515 he found a way to solve "cube plus things equals a number". He kept it secret. Before he died in 1526 he told his pupil Antonio Maria Fior.
- **Niccolò Tartaglia** was a teacher in Venice. In 1535 Fior challenged him to a public contest, with problems of del Ferro's type. Tartaglia found the method himself, and won.
- **Gerolamo Cardano** lived in Milan. He pressed Tartaglia to share the rule. Tartaglia did so in 1539, and the traditional account says Cardano swore to keep it secret.

Later Cardano and his young assistant Ludovico Ferrari saw del Ferro's old papers in Bologna. Cardano felt this freed him from his promise. In 1545 he printed the method in his book *Ars Magna*, and he named del Ferro and Tartaglia in it. Tartaglia was furious. The quarrel became famous, and historians still argue about how fair each side was.

## The trick: split the unknown in two

Take the cubic $x^3 + px = q$, with $p$ and $q$ positive numbers. Here is the key idea. Write the unknown as a difference of two new numbers, $x = u - v$. Cube it:

$$(u-v)^3 = u^3 - 3u^2v + 3uv^2 - v^3 = u^3 - v^3 - 3uv(u-v).$$

Move the middle part across and remember $u - v = x$:

$$x^3 + 3uv\,x = u^3 - v^3.$$

Now compare with $x^3 + px = q$. They match if we choose $u$ and $v$ so that

$$3uv = p \quad\text{and}\quad u^3 - v^3 = q.$$

From the first, $uv = \tfrac p3$. Cube it: $u^3 v^3 = \tfrac{p^3}{27}$. So the two numbers $u^3$ and $-v^3$ have sum $q$ and product $-\tfrac{p^3}{27}$. Any two numbers with a known sum and product solve a quadratic, and we know how to solve those. The result is

$$u^3 = \frac q2 + \sqrt{\frac{q^2}{4} + \frac{p^3}{27}}, \qquad v^3 = -\frac q2 + \sqrt{\frac{q^2}{4} + \frac{p^3}{27}}.$$

Take cube roots and subtract:

$$x = \sqrt[3]{\frac q2 + \sqrt{\frac{q^2}{4} + \frac{p^3}{27}}} \;-\; \sqrt[3]{-\frac q2 + \sqrt{\frac{q^2}{4} + \frac{p^3}{27}}}.$$

## A worked example

Solve $x^3 + 6x = 20$. Here $p = 6$ and $q = 20$.

1. Compute the part under the square root: $\tfrac{q^2}{4} + \tfrac{p^3}{27} = 100 + 8 = 108$.
2. So $\sqrt{108} = 6\sqrt3$.
3. Then $u^3 = 10 + 6\sqrt3$ and $v^3 = -10 + 6\sqrt3$.
4. Notice that $(1+\sqrt3)^3 = 1 + 3\sqrt3 + 9 + 3\sqrt3 = 10 + 6\sqrt3$. So $u = 1 + \sqrt3$.
5. Likewise $(\sqrt3 - 1)^3 = 6\sqrt3 - 10$, so $v = \sqrt3 - 1$.
6. Therefore $x = u - v = (1+\sqrt3) - (\sqrt3 - 1) = 2$.

Check: $2^3 + 6\cdot 2 = 8 + 12 = 20$. It works. The formula hides a plain whole number inside roots.

> **Try it.** Use the same recipe on $x^3 + 3x = 4$. You will get $\sqrt[3]{2+\sqrt5} - \sqrt[3]{\sqrt5 - 2}$. Use a calculator on that expression. What whole number do you get?

## Why it mattered

This was the first time in history that algebra produced a general answer the ancient Greeks and the Arabic scholars had not found. It showed that new mathematics was possible, and that Europeans could now lead. It also led straight to two more discoveries. Ferrari used it to solve the quartic (the equation with $x^4$). And the formula sometimes needed square roots of negative numbers, which pushed people toward complex numbers.

:::detailed
### Reducing any cubic to this form

A general cubic is $ax^3 + bx^2 + cx + d = 0$. Divide by $a$, then substitute $x = y - \tfrac{b}{3a}$. This removes the $x^2$ term and gives a **depressed cubic** $y^3 + py + r = 0$. For example, in $x^3 - 6x^2 + 11x - 6 = 0$ put $x = y + 2$. Expanding gives exactly $y^3 - y = 0$, so $y = 0, 1, -1$ and $x = 2, 3, 1$.

Today we allow negative $p$ and $q$, so one formula covers every case. For $y^3 + py + r = 0$ the same derivation gives $y = u + v$ with $uv = -\tfrac p3$ and $u^3 + v^3 = -r$.

### The other two roots

The cube root in the formula has three complex values. Multiplying $u$ by a cube root of unity $\omega = \tfrac{-1+i\sqrt3}{2}$ and $v$ by $\omega^2$, in the right pairing so that $uv$ keeps its value, gives the other two roots. Cardano's era did not have the tools to do this properly.

### The irreducible case

Let $D = \tfrac{q^2}{4} + \tfrac{p^3}{27}$. If $D > 0$ there is one real root, and the formula above works with real numbers. If $D < 0$ there are three real roots, but the formula forces a square root of a negative number. Take $y^3 - y = 0$ from above: $p = -1$, $q = 0$, and $D = -\tfrac1{27}$. The roots are $0, 1, -1$, all real, yet the formula passes through $\sqrt{-1/27}$. This is called the *casus irreducibilis* (the irreducible case). It is proved that, for such a cubic with rational coefficients and no rational root, no formula using only real roots can be found. Bombelli's work on exactly this problem is the next topic, complex numbers.

### History caveats

Dates such as 1515 for del Ferro rest on later testimony and on notebooks that were found afterwards, so they are approximate. The oath that Cardano is said to have broken is known mostly from Tartaglia's own account. Cardano did credit del Ferro and Tartaglia in *Ars Magna*, and he credited Ferrari for the quartic solution. Calling the formula "Cardano's formula" is a convention, not a verdict on priority.

### What is not shown here

We have not proved that the formula gives every root, nor handled the case $D<0$ rigorously. The substitution and the quadratic step are complete, so the worked example and its check are fully rigorous.
:::

## Quick check

1. In $x^3 + 6x = 20$, what are $p$ and $q$? ||| $p = 6$ and $q = 20$, because the equation has the form $x^3 + px = q$.
2. Who first found a method for one type of cubic, according to most historians? ||| Scipione del Ferro, around 1515. Tartaglia found it again in 1535, and Cardano published it in 1545.
3. Check that $x = 1$ solves $x^3 + 3x = 4$. ||| $1^3 + 3\cdot 1 = 1 + 3 = 4$, so it works.
`,
  problems: [
    {
      id: "cubic-equation-solution-verify",
      kind: "numeric",
      level: 1,
      prompt: md`Find the positive whole number $x$ that solves $x^3 + 6x = 20$.`,
      answer: 2,
      hints: ["Try small whole numbers: 1, 2, 3.", "Compute $x^3 + 6x$ for each."],
      solution: md`$1^3 + 6 = 7$, $2^3 + 12 = 20$. So $x = 2$.`,
    },
    {
      id: "cubic-equation-solution-disc",
      kind: "numeric",
      level: 2,
      prompt: md`For $x^3 + 6x = 20$, compute $\dfrac{q^2}{4} + \dfrac{p^3}{27}$.`,
      answer: 108,
      hints: ["Here $p = 6$ and $q = 20$.", "$q^2/4 = 100$ and $p^3/27 = 216/27$."],
      solution: md`$\tfrac{400}{4} + \tfrac{216}{27} = 100 + 8 = 108$.`,
    },
    {
      id: "cubic-equation-solution-history",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the cubic formula is the most accurate?`,
      options: [
        "Cardano discovered it alone and told nobody.",
        "Tartaglia published it in 1545.",
        "Del Ferro found it first, Tartaglia found it again, and Cardano published it in 1545.",
        "Omar Khayyam wrote it as a formula in the 1000s.",
      ],
      correct: 2,
      hints: ["Think about who found it, and who printed it."],
      solution: md`Del Ferro (c. 1515) and Tartaglia (1535) found methods; Cardano printed it in *Ars Magna* in 1545. Khayyam used geometry, not a formula.`,
    },
    {
      id: "cubic-equation-solution-expand",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $x = u - v$. Simplify $x^3 + 3uv\,x$ into an expression in $u$ and $v$ only.`,
      variables: ["u", "v"],
      answer: "u^3-v^3",
      hints: ["Expand $(u-v)^3$.", "$(u-v)^3 = u^3 - 3u^2v + 3uv^2 - v^3$, and $3uv(u-v) = 3u^2v - 3uv^2$."],
      solution: md`$(u-v)^3 + 3uv(u-v) = u^3 - 3u^2v + 3uv^2 - v^3 + 3u^2v - 3uv^2 = u^3 - v^3$.`,
    },
    {
      id: "cubic-equation-solution-shift",
      kind: "numeric",
      level: 2,
      prompt: md`To remove the $x^2$ term of $x^3 - 9x^2 + 24x - 20 = 0$ you substitute $x = y + s$. Find $s$.`,
      answer: 3,
      hints: ["The shift is $-b/3$ where $b$ is the number in front of $x^2$."],
      solution: md`Here $b = -9$, so $s = -b/3 = 3$.`,
    },
    {
      id: "cubic-equation-solution-golden",
      kind: "numeric",
      level: 3,
      prompt: md`Cardano's formula gives the root of $x^3 + 3x = 4$ as $\sqrt[3]{2+\sqrt5} - \sqrt[3]{\sqrt5 - 2}$. Evaluate this expression with a calculator, rounded to 2 decimals.`,
      answer: 1,
      tolerance: 0.01,
      hints: ["$\\sqrt5 \\approx 2.2360680$.", "$2 + \\sqrt5 \\approx 4.236$, and its cube root is about $1.618$."],
      solution: md`$\sqrt[3]{4.23607} \approx 1.61803$ and $\sqrt[3]{0.23607} \approx 0.61803$. The difference is $1.00000$. Indeed $\left(\tfrac{1+\sqrt5}{2}\right)^3 = 2+\sqrt5$, and $x = 1$ solves $1 + 3 = 4$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Depressed cubic (del Ferro type)", tex: "x^3 + px = q" },
      { name: "Cube-root formula", tex: "x = \\sqrt[3]{\\tfrac q2 + \\sqrt{\\tfrac{q^2}{4} + \\tfrac{p^3}{27}}} - \\sqrt[3]{-\\tfrac q2 + \\sqrt{\\tfrac{q^2}{4} + \\tfrac{p^3}{27}}}" },
      { name: "Key identity", tex: "(u-v)^3 + 3uv\\,(u-v) = u^3 - v^3" },
      { name: "Removing the x² term", tex: "x = y - \\tfrac{b}{3a}", note: "for $ax^3 + bx^2 + cx + d = 0$" },
    ],
    keyIdeas: [
      "Write the unknown as $u - v$ and match $3uv = p$ and $u^3 - v^3 = q$.",
      "The two cubes $u^3$ and $-v^3$ come from a quadratic, so square roots and cube roots solve the cubic.",
      "Del Ferro (c. 1515), Tartaglia (1535) and Cardano (printed 1545) all play a part; priority was disputed.",
    ],
    pitfalls: [
      "Calling it simply Cardano's invention hides the roles of del Ferro and Tartaglia.",
      "When $D<0$ there are three real roots, but the formula still passes through square roots of negatives.",
    ],
  },
  glossary: [
    { term: "Ars Magna", plain: "The Latin name of Cardano's 1545 book on algebra, where the cubic and quartic solutions were first printed.", definition: "Cardano's *Artis Magnae, sive de regulis algebraicis*, printed in Nuremberg in 1545; it contains the solutions of the cubic and quartic.", etymology: "Latin ars magna, 'great art'.", origin: "Cardano, 1545." },
    { term: "depressed cubic", plain: "A cubic equation with the squared term removed, so only the cube, the plain unknown and a number remain.", definition: "A cubic of the form $y^3 + py + r = 0$, reached from any cubic by a shift $x = y - b/(3a)$." },
    { term: "casus irreducibilis", plain: "The case where a cubic has three real roots, yet the formula needs square roots of negative numbers.", definition: "A cubic with rational coefficients, three real roots and no rational root, for which real radicals alone cannot express the roots.", etymology: "Latin, 'the irreducible case'.", origin: "The problem appeared in Cardano's *Ars Magna* (1545); the Latin name is a later label." },
  ],
});
