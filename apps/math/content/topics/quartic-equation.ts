import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "quartic-equation",
  title: "Solving the Quartic",
  strand: "algebra",
  era: "renaissance",
  year: 1545,
  yearNote: "Ferrari solved it c. 1540; published in Cardano's Ars Magna, 1545.",
  origin: "Ferrari",
  prerequisites: ["cubic-equation-solution"],
  difficulty: 4,
  summary: "Reduce the quartic to a cubic.",
  minutes: 30,
  objectives: [
    "Explain how Ferrari reduced a quartic to a cubic.",
    "Compute the resolvent cubic and the two quadratics for a worked quartic.",
    "Use completing the square on $x^4$ terms to turn a quartic into two simpler equations.",
  ],
  lesson: md`
> **In simple words.** A quartic is an equation whose highest power is $x^4$. Ferrari found that you can turn it into a cubic (an equation with $x^3$), which the new cubic formula can solve. Then the quartic splits into two quadratics (equations with $x^2$). Cardano printed the method in 1545.

## The next step up

Once the cubic had a formula, the natural question was: what about $x^4$? An equation with $x^4$ as its highest power is called a **quartic**. A typical one looks like $x^4 - 25x^2 + 60x - 36 = 0$.

Lodovico Ferrari (1522 to 1565) was a young assistant of Cardano in Milan, and later a teacher in Bologna. He solved the quartic around 1540. Cardano printed his method in *Ars Magna* in 1545. Ferrari's solution needed the cubic formula, so it could only come after the cubic.

## The big idea: make a perfect square

You know how to solve an equation like $(x - 3)^2 = 25$. Take square roots on both sides and you get $x - 3 = \pm 5$. A quartic is hard because it does not look like a square of something. Ferrari's idea is to force it to become one.

We start with a quartic with no $x^3$ term. (Any quartic can be shifted to this form, see the detailed notes.) It looks like

$$x^4 + px^2 + qx + r = 0.$$

**Step 1.** Move the $x$ and number terms to the right and add $\tfrac{p^2}{4}$ to complete the square on the left:

$$\left(x^2 + \tfrac p2\right)^2 = -qx - r + \tfrac{p^2}{4}.$$

**Step 2.** Add an extra unknown number $t$ inside the bracket. This adds $2t\left(x^2 + \tfrac p2\right) + t^2$ to both sides:

$$\left(x^2 + \tfrac p2 + t\right)^2 = 2t\,x^2 - q\,x + \left(t^2 + pt + \tfrac{p^2}{4} - r\right).$$

**Step 3.** The left side is a perfect square for every $t$. Choose $t$ so that the right side is a perfect square too. A quadratic $Ax^2 + Bx + C$ is a perfect square exactly when $B^2 = 4AC$. Here that says

$$q^2 = 4\cdot 2t\cdot\left(t^2 + pt + \tfrac{p^2}{4} - r\right).$$

Multiply out and you get a cubic in $t$:

$$8t^3 + 8pt^2 + (2p^2 - 8r)\,t - q^2 = 0.$$

This is called the **resolvent cubic**. Solve it with the cubic formula, pick any root $t$ (with $t \neq 0$), and both sides are squares.

**Step 4.** Now take square roots of both sides. There are two signs, so you get two quadratic equations. Solve each. Together they give all four roots.

## A worked example

Solve $x^4 - 25x^2 + 60x - 36 = 0$. Here $p = -25$, $q = 60$, $r = -36$.

1. The resolvent cubic is $8t^3 - 200t^2 + 1538t - 3600 = 0$.
2. Try $t = 8$: $8\cdot 512 - 200\cdot 64 + 1538\cdot 8 - 3600 = 4096 - 12800 + 12304 - 3600 = 0$. So $t = 8$ works. (A real solver would use the cubic formula. Here a small whole number happens to work.)
3. With $t = 8$: the left side is $\left(x^2 - \tfrac{25}{2} + 8\right)^2 = \left(x^2 - \tfrac92\right)^2$.
4. The right side is $16x^2 - 60x + \tfrac{225}{4}$. That equals $\left(4x - \tfrac{15}{2}\right)^2$. Check: $2\cdot 4\cdot \tfrac{15}{2} = 60$ and $\left(\tfrac{15}{2}\right)^2 = \tfrac{225}{4}$.
5. So $x^2 - \tfrac92 = \pm\left(4x - \tfrac{15}{2}\right)$.

With the plus sign: $x^2 - 4x + 3 = 0$, so $(x-1)(x-3) = 0$ and $x = 1$ or $3$.

With the minus sign: $x^2 + 4x - 12 = 0$, so $(x-2)(x+6) = 0$ and $x = 2$ or $-6$.

The four roots are $1, 2, 3, -6$. Check one: $x = 2$ gives $16 - 100 + 120 - 36 = 0$.

> **Try it.** Find the positive number $x$ with $x^4 = 81$. Think of it as $(x^2)^2 = 81$, so $x^2 = 9$ first, then $x = 3$. This is the same "square root twice" idea in its simplest form.

## What came next

Ferrari's quartic was the end of a road. People hoped to find a formula with roots for the equation with $x^5$ as well. They did not succeed, and the reason is deep. Around 1800, Ruffini gave an argument with a gap, and in 1824 Abel gave a full proof. They showed that the general fifth-degree equation has no formula using only the four operations and roots. Galois later explained exactly which equations can be solved this way.

:::detailed
### Removing the cubic term

For a general quartic $ax^4 + bx^3 + cx^2 + dx + e = 0$, divide by $a$ and substitute $x = y - \tfrac{b}{4a}$. The $y^3$ term vanishes and we reach $y^4 + py^2 + qy + r = 0$. The four roots of a quartic with no $x^3$ term add to zero. In the worked example, $1 + 2 + 3 + (-6) = 0$.

### Why the resolvent cubic works

If $t$ makes the right side $2tx^2 - qx + (\dots)$ a perfect square, that square equals $2t\left(x - \tfrac{q}{4t}\right)^2$. Taking square roots gives $x^2 + \tfrac p2 + t = \pm\sqrt{2t}\left(x - \tfrac{q}{4t}\right)$. Each sign gives a quadratic factor of the quartic. The condition $t \neq 0$ matters because we divide by $t$. If $q \neq 0$, then $t = 0$ is not a root of the resolvent (the constant term is $-q^2 \neq 0$). If $q = 0$ the quartic is a quadratic in $x^2$ and needs no cubic.

In the example, $\sqrt{2t} = 4$ and the two quadratic factors are $x^2 - 4x + 3$ and $x^2 + 4x - 12$. Their product is $x^4 - 25x^2 + 60x - 36$. You can verify this by multiplying out.

### The other two roots of the resolvent

The resolvent in the example has other roots as well: $t = \tfrac92$ and $t = \tfrac{25}{2}$. Each one corresponds to a different way of pairing the four roots into two quadratic factors: $(1,2)$ with $(3,-6)$, or $(2,3)$ with $(1,-6)$. Any one of the three pairings finishes the solution.

### History and caveats

Ferrari's date of about 1540 comes from accounts of the period. His method appears in Cardano's *Ars Magna* (1545), where Cardano credits Ferrari. Ferrari also took part in the public contest with Tartaglia in 1548, which is usually described as going in his favour, though the sources are partisan. Later methods, such as those of Descartes (1637) and Euler (1700s), reach the same resolvent cubic in different ways.

### What is not shown here

We have not written one closed formula for all four roots, which is long and rarely used. The method itself is complete, and the worked example is fully checked.
:::

## Quick check

1. What is the resolvent cubic for? ||| It finds the number $t$ that makes the right side a perfect square, so the quartic splits into two quadratics.
2. Do the four roots of $x^4 - 25x^2 + 60x - 36 = 0$ have a sum? What is it? ||| Yes. They are $1, 2, 3, -6$, which add up to 0 because there is no $x^3$ term.
3. Solve $x^2 + 4x - 12 = 0$. ||| $(x - 2)(x + 6) = 0$, so $x = 2$ or $x = -6$.
`,
  problems: [
    {
      id: "quartic-equation-fourth-root",
      kind: "numeric",
      level: 1,
      prompt: md`Find the positive number $x$ with $x^4 = 81$.`,
      answer: 3,
      hints: ["Write $x^4 = (x^2)^2$.", "First find $x^2$."],
      solution: md`$(x^2)^2 = 81$ gives $x^2 = 9$, so $x = 3$.`,
    },
    {
      id: "quartic-equation-expand",
      kind: "symbolic",
      level: 1,
      prompt: md`Expand $\left(x^2 + t\right)^2 - x^4$ and write the answer in terms of $x$ and $t$.`,
      variables: ["x", "t"],
      answer: "2*t*x^2+t^2",
      hints: ["Use $(a+b)^2 = a^2 + 2ab + b^2$."],
      solution: md`$(x^2+t)^2 = x^4 + 2tx^2 + t^2$. Subtract $x^4$ to get $2tx^2 + t^2$.`,
    },
    {
      id: "quartic-equation-role",
      kind: "choice",
      level: 2,
      prompt: md`What equation did Ferrari's method reduce the quartic to, in order to finish?`,
      options: ["A linear equation", "A cubic equation", "A quintic (degree 5) equation", "A single quadratic with no extra unknown"],
      correct: 1,
      hints: ["Think about the name resolvent cubic."],
      solution: md`The resolvent is a cubic in the extra number $t$. Once it is solved, the quartic splits into two quadratics.`,
    },
    {
      id: "quartic-equation-sum",
      kind: "numeric",
      level: 2,
      prompt: md`The quartic $x^4 - 25x^2 + 60x - 36 = 0$ has no $x^3$ term. What is the sum of its four roots?`,
      answer: 0,
      hints: ["For $x^4 + bx^3 + \\dots$ the roots add to $-b$.", "Or add the four roots $1, 2, 3, -6$."],
      solution: md`The roots are $1, 2, 3, -6$ and $1 + 2 + 3 - 6 = 0$.`,
    },
    {
      id: "quartic-equation-resolvent",
      kind: "numeric",
      level: 3,
      prompt: md`For $x^4 + px^2 + qx + r = 0$ with $p = -25$, $q = 60$, $r = -36$, the resolvent cubic is $8t^3 + 8pt^2 + (2p^2 - 8r)t - q^2$. Find the coefficient of $t$.`,
      answer: 1538,
      hints: ["Compute $2p^2$ first.", "$8r = -288$."],
      solution: md`$2p^2 = 2\cdot 625 = 1250$ and $-8r = 288$. So the coefficient is $1250 + 288 = 1538$.`,
    },
    {
      id: "quartic-equation-branch",
      kind: "numeric",
      level: 3,
      prompt: md`In the worked example, $x^2 - \tfrac92 = -\left(4x - \tfrac{15}{2}\right)$ for the minus sign. Solve it and give the smaller root.`,
      answer: -6,
      hints: ["Move everything to the left: $x^2 + 4x - 12 = 0$."],
      solution: md`$x^2 - \tfrac92 + 4x - \tfrac{15}{2} = x^2 + 4x - 12 = (x-2)(x+6)$. The roots are $2$ and $-6$. The smaller is $-6$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Depressed quartic", tex: "x^4 + px^2 + qx + r = 0" },
      { name: "Resolvent cubic", tex: "8t^3 + 8pt^2 + (2p^2 - 8r)\\,t - q^2 = 0" },
      { name: "Square after adding t", tex: "\\left(x^2 + \\tfrac p2 + t\\right)^2 = 2t\\,x^2 - q\\,x + \\left(t^2 + pt + \\tfrac{p^2}{4} - r\\right)" },
      { name: "Perfect square test", tex: "Ax^2 + Bx + C \\text{ is a square} \\iff B^2 = 4AC" },
    ],
    keyIdeas: [
      "Ferrari made both sides of the equation perfect squares, then took square roots.",
      "The number $t$ that makes this possible solves a cubic, so the quartic needs the cubic formula.",
      "Two signs give two quadratics, and together they give all four roots.",
    ],
    pitfalls: [
      "Do not skip the shift that removes the $x^3$ term first.",
      "No formula with roots exists for the general fifth-degree equation; the pattern stops after the quartic.",
    ],
  },
  glossary: [
    { term: "quartic", plain: "An equation whose highest power of the unknown is 4.", definition: "A polynomial equation of degree 4, such as $x^4 + px^2 + qx + r = 0$.", etymology: "Latin quartus, 'fourth'." },
    { term: "resolvent cubic", plain: "The helper cubic equation whose solution lets you split a quartic into two quadratics.", definition: "For $x^4 + px^2 + qx + r = 0$, the cubic $8t^3 + 8pt^2 + (2p^2 - 8r)t - q^2 = 0$.", etymology: "Latin resolvere, 'to loosen or untie'." },
    { term: "Abel-Ruffini theorem", plain: "The result that no formula with roots solves every fifth-degree equation.", definition: "The general polynomial equation of degree five or higher cannot be solved using only addition, subtraction, multiplication, division and roots.", origin: "Ruffini gave an incomplete proof in 1799; Abel gave a complete one in 1824." },
  ],
});
