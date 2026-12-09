import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "elliptic-curves",
  title: "Elliptic Curves",
  strand: "discrete",
  era: "rigor",
  year: 1922,
  yearNote: "The theory goes back to Abel, Jacobi and Weierstrass (1820s-1860s); Mordell proved the finite-basis theorem in 1922.",
  origin: "Mordell, Poincaré",
  prerequisites: ["modular-arithmetic","fields-and-extensions"],
  difficulty: 5,
  summary: "Curves with a group law.",
  minutes: 35,
  objectives: [
    "Explain how a line through two points on a curve defines an addition of points.",
    "Compute the sum and the double of rational points on y^2 = x^3 + 1.",
    "Use point counts modulo a prime to describe a curve, and state what Mordell's theorem says.",
  ],
  lesson: md`
> **In simple words.** An elliptic curve is a curve such as $y^2 = x^3 + 1$. Despite the name, it is not an ellipse (a stretched circle). A straight line through two points of the curve meets it in a third point, and that gives a rule for adding points. The points then behave like numbers that can be added.

## Not an ellipse

An **elliptic curve** is the set of points $(x,y)$ that satisfy an equation of the form

$$y^2 = x^3 + ax + b,$$

where $a$ and $b$ are fixed numbers. One extra condition is needed: the curve must have no sharp corner and no spot where it crosses itself. This is true exactly when $4a^3 + 27b^2 \neq 0$.

The name is confusing. These curves are not ellipses. The name comes from work in the 1700s and 1800s on integrals (ways of adding up tiny pieces). Those integrals were used to find the length of an arc of an ellipse. They turned out to be tied to these curves, and the name stuck.

Our running example is the curve $y^2 = x^3 + 1$. Try a few whole numbers. If $x = 0$ then $y^2 = 1$, so $(0,1)$ and $(0,-1)$ are on the curve. If $x = 2$ then $y^2 = 9$, so $(2,3)$ and $(2,-3)$ are on it. If $x = -1$ then $y = 0$, so $(-1,0)$ is on it.

## A way to add points

Here is the key picture. Take two points $P$ and $Q$ on the curve. Draw the straight line through them. A line meets this kind of curve in three points, counting carefully, so the line hits the curve in one more point. Call it $R$.

Now reflect $R$ across the $x$-axis, which means changing the sign of its $y$-coordinate. The reflected point is defined to be $P + Q$.

If $P$ and $Q$ are the same point, use the tangent line (the line that just touches the curve there). If the line is vertical, the third point is a special extra point called the **point at infinity**, written $O$. Think of $O$ as sitting far up and far down the $y$-axis at once. It acts like zero: $P + O = P$ for every $P$. The inverse of $P = (x,y)$ is $-P = (x,-y)$, because the vertical line through them goes to $O$.

This rule has a surprise. The addition is **associative**, which means $(P+Q)+R = P+(Q+R)$, even though the line construction does not look like it should be. That is why the points form a group (a set with an addition that has a zero, opposites and this associative rule).

## Formulas, with real numbers

Pictures are slow. Algebra is quicker. Let $P = (x_1, y_1)$ and $Q = (x_2, y_2)$ be points on $y^2 = x^3 + ax + b$ with $x_1 \neq x_2$. The slope of the line through them is

$$m = \frac{y_2 - y_1}{x_2 - x_1}.$$

Then $P + Q = (x_3, y_3)$ where

$$x_3 = m^2 - x_1 - x_2, \qquad y_3 = m(x_1 - x_3) - y_1.$$

To double a point, use the tangent slope $m = \dfrac{3x_1^2 + a}{2y_1}$ and the same two formulas, with $x_2 = x_1$.

**Worked example on $y^2 = x^3 + 1$ (so $a = 0$).** Add $P = (2,3)$ and $Q = (0,1)$.

1. The slope is $m = \dfrac{1 - 3}{0 - 2} = 1$.
2. Then $x_3 = 1^2 - 2 - 0 = -1$.
3. And $y_3 = 1\cdot(2 - (-1)) - 3 = 0$.

So $(2,3) + (0,1) = (-1,0)$. Check that it lies on the curve: $0^2 = (-1)^3 + 1 = 0$. Yes.

Now double $Q = (0,1)$. The tangent slope is $m = \dfrac{3\cdot 0^2}{2\cdot 1} = 0$, a flat line $y = 1$. It meets the curve where $x^3 + 1 = 1$, that is at $x = 0$ three times. So the third point is $(0,1)$ again. Reflecting gives $2Q = (0,-1) = -Q$. Then $3Q = O$: adding $Q$ three times returns to zero. We say $Q$ has **order** 3.

> **Try it.** Double $(2,3)$ on $y^2 = x^3+1$. The slope is $\dfrac{3\cdot 4}{6} = 2$, so $x_3 = 4 - 4 = 0$ and $y_3 = 2(2 - 0) - 3 = 1$. You get $(0,1)$. So $2\cdot(2,3) = (0,1)$ and the point $(2,3)$ has order 6.

## Counting points with clock arithmetic

Modular arithmetic (arithmetic that wraps around, like a clock) lets us study the same curve in a tiny world. Work modulo 5 and count the pairs $(x,y)$ that solve $y^2 = x^3 + 1$. The squares mod 5 are $0, 1, 4$.

| $x$ | $x^3 + 1 \bmod 5$ | solutions $y$ |
|---|---|---|
| 0 | 1 | 2 ($y = 1, 4$) |
| 1 | 2 | 0 |
| 2 | 4 | 2 ($y = 2, 3$) |
| 3 | 3 | 0 |
| 4 | 0 | 1 ($y = 0$) |

That is 5 points, plus the point at infinity, for **6 points** in all. The count is never far from $p + 1$ for a prime $p$. Hasse proved in the 1930s that the error is at most $2\sqrt p$. These counts carry deep information about the curve.

## Which points have fraction coordinates?

Mathematicians care most about **rational points**, those with $x$ and $y$ both fractions. The sum of two rational points is rational, because the formulas above only add, multiply and divide. So the rational points form a group too.

Is that group huge or simple? In 1922 Mordell proved that it is always built from finitely many points: a finite list of points generates every rational point by repeated addition. That is a theorem (a fact that has been proved). It does not tell you how to find the list. Finding it is still hard in general.

:::detailed
### Precise statements and history

**Weierstrass form.** Over the rational numbers, every curve of genus 1 with a rational point can be moved to the form $y^2 = x^3 + ax + b$ by a change of variables. The condition $4a^3 + 27b^2 \neq 0$ says the cubic has three distinct roots over the complex numbers, which makes the curve smooth. The picture of adding points over the real numbers matches the algebra over any field of characteristic other than 2 or 3.

**Mordell's theorem.** For an elliptic curve $E$ over $\mathbb{Q}$, the group $E(\mathbb{Q})$ of rational points is finitely generated. Hence $E(\mathbb{Q}) \cong \mathbb{Z}^r \times T$, where $T$ is a finite group (the torsion part) and $r \ge 0$ is the **rank**. Mordell proved this in 1922; Weil extended it to number fields and to higher-dimensional analogues in his 1928 thesis, so the result is often called the Mordell-Weil theorem. We do not prove it here. The proof combines a "descent" argument with a height function that measures the size of a point.

**Our example.** For $y^2 = x^3 + 1$ over $\mathbb{Q}$, the rational points are exactly $O$, $(-1,0)$, $(0,\pm 1)$, $(2,\pm 3)$. The point $(2,3)$ has order 6, so the group is cyclic of order 6 and the rank is 0. This is a known example, but its proof uses Nagell-Lutz type tools that we skip.

**Mazur's theorem (1977).** The torsion subgroup of $E(\mathbb{Q})$ is one of exactly 15 groups, and the largest cyclic one has order 12. The rank is far less understood. Whether ranks can be arbitrarily large is open.

**Counting mod p.** Write $N_p$ for the number of points mod $p$, including $O$. Hasse's bound is $|N_p - (p+1)| \le 2\sqrt p$. For $y^2 = x^3+1$ and $p = 7$ one finds $N_7 = 12$, and $|12 - 8| = 4 \le 2\sqrt 7 \approx 5.29$. The numbers $a_p = p + 1 - N_p$ are the raw material of the Birch and Swinnerton-Dyer conjecture, which links them to the rank. That conjecture is a Clay Millennium Problem and is unproved.

**Why they matter later.** Elliptic curves over finite fields give the cryptography used in many modern systems. In number theory, Frey (1980s) linked a hypothetical solution of Fermat's equation to a strange elliptic curve. Wiles, with Taylor, proved enough of the modularity of elliptic curves in 1994-95 to rule that curve out. The Langlands program places these ideas inside a much larger web.

**Historical caveat.** The elliptic integrals were studied by Fagnano, Euler, Legendre, Abel and Jacobi. Abel and Jacobi's key insight (1820s) was to invert such an integral to get a periodic function of a complex variable. The geometric group law on the cubic has older roots (chord and tangent constructions were used long before, for example by Newton) and its modern algebraic form took shape only in the late 1800s. Credit for the group law is therefore spread across many people, and sources differ on the details.
:::

## Quick check

1. On $y^2 = x^3 + 1$, what is $-(2,3)$? ||| $(2,-3)$. Reflect across the $x$-axis by changing the sign of $y$.
2. Why must the point at infinity be included when we count points mod a prime? ||| It is the zero of the addition. Without it, a vertical line through $P$ and $-P$ would have no third point.
3. What does Mordell's theorem say about rational points? ||| They are generated by a finite list of points: every rational point comes from adding and subtracting that list.
`,
  problems: [
    {
      id: "elliptic-curves-add",
      kind: "numeric",
      level: 2,
      prompt: md`On $y^2 = x^3 + 1$, add $P = (2,3)$ and $Q = (0,1)$. What is the $x$-coordinate of $P + Q$?`,
      answer: -1,
      hints: ["Find the slope $m = (y_2 - y_1)/(x_2 - x_1)$ first.", "Use $x_3 = m^2 - x_1 - x_2$."],
      solution: md`The slope is $m = \dfrac{1-3}{0-2} = 1$. Then $x_3 = 1 - 2 - 0 = -1$. The sum is $(-1,0)$, which lies on the curve because $0 = (-1)^3 + 1$.`,
    },
    {
      id: "elliptic-curves-order",
      kind: "numeric",
      level: 2,
      prompt: md`On $y^2 = x^3 + 1$, the point $Q = (0,1)$ satisfies $nQ = O$ for the smallest positive whole number $n$. Find $n$.`,
      answer: 3,
      hints: ["Compute the tangent slope at $(0,1)$.", "The tangent is the line $y = 1$. Where does it meet the curve?"],
      solution: md`The tangent slope is $\dfrac{3\cdot 0^2}{2\cdot 1} = 0$, so the tangent is $y = 1$. It meets the curve at $x^3 = 0$, a triple root, so the third point is $(0,1)$. Reflecting gives $2Q = (0,-1) = -Q$. Therefore $3Q = O$. And $Q \neq O$, $2Q \neq O$, so $n = 3$.`,
    },
    {
      id: "elliptic-curves-count",
      kind: "numeric",
      level: 3,
      prompt: md`Count the points of $y^2 = x^3 + 1$ modulo 5, including the point at infinity. How many are there?`,
      answer: 6,
      hints: ["The squares mod 5 are $0, 1, 4$.", "For each $x$ from 0 to 4, count how many $y$ satisfy $y^2 \\equiv x^3 + 1$."],
      solution: md`$x=0$: $y^2 = 1$, two solutions. $x=1$: $y^2 = 2$, none. $x=2$: $y^2 = 9 \equiv 4$, two. $x=3$: $y^2 = 28 \equiv 3$, none. $x=4$: $y^2 = 65 \equiv 0$, one. That is $2+0+2+0+1 = 5$ points, plus $O$, so 6.`,
    },
    {
      id: "elliptic-curves-slope",
      kind: "symbolic",
      level: 2,
      prompt: md`For a point $(x,y)$ on $y^2 = x^3 + 1$, the tangent line has slope $m$. Write $m$ in terms of $x$ and $y$.`,
      answer: "3x^2/(2y)",
      variables: ["x", "y"],
      hints: ["Differentiate $y^2 = x^3 + 1$ implicitly: $2y\\,y' = 3x^2$."],
      solution: md`Implicit differentiation gives $2y\,\dfrac{dy}{dx} = 3x^2$, so $m = \dfrac{3x^2}{2y}$.`,
    },
    {
      id: "elliptic-curves-name",
      kind: "choice",
      level: 1,
      prompt: md`Why are elliptic curves called "elliptic"?`,
      options: [
        "They are shaped like ellipses.",
        "They arise from integrals used to find the arc length of an ellipse.",
        "Euler proved they are circles stretched in one direction.",
        "They always have exactly two points at infinity.",
      ],
      correct: 1,
      hints: ["Think about where the name came from, not what the curve looks like."],
      solution: md`The curve $y^2 = x^3 + ax + b$ is not an ellipse. The name comes from elliptic integrals, which first appeared when computing arc lengths of ellipses and are tied to these curves.`,
    },
    {
      id: "elliptic-curves-mordell",
      kind: "choice",
      level: 2,
      prompt: md`Which statement matches Mordell's theorem for an elliptic curve over the rational numbers?`,
      options: [
        "There are only finitely many rational points.",
        "Every rational point is a fraction with denominator 1.",
        "The rational points are generated by finitely many of them under the group law.",
        "The rational points always form a group of order 6.",
      ],
      correct: 2,
      hints: ["The curve can have infinitely many rational points. The theorem says how they are built."],
      solution: md`Mordell's theorem says the group of rational points is finitely generated. It may be infinite, so the first option is wrong. Orders other than 6 occur, so the last option is wrong too.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Elliptic curve (Weierstrass form)", tex: "y^2 = x^3 + ax + b,\\quad 4a^3 + 27b^2 \\ne 0" },
      { name: "Sum of distinct points", tex: "m=\\frac{y_2-y_1}{x_2-x_1},\\quad x_3=m^2-x_1-x_2,\\quad y_3=m(x_1-x_3)-y_1" },
      { name: "Doubling a point", tex: "m=\\frac{3x_1^2+a}{2y_1}" },
      { name: "Hasse bound", tex: "\\left|N_p-(p+1)\\right|\\le 2\\sqrt p", note: "N_p counts points mod p, including infinity." },
    ],
    keyIdeas: [
      "A line meets the curve in three points; reflecting the third gives the sum of the first two.",
      "The point at infinity is the zero of the addition, and -(x,y) = (x,-y).",
      "Rational points form a group, and Mordell proved it is finitely generated.",
    ],
    pitfalls: [
      "An elliptic curve is not an ellipse.",
      "The third intersection must be reflected across the x-axis; the third point itself is not the sum.",
      "The curve must have no sharp corner or self-crossing, which means 4a^3 + 27b^2 is not 0.",
    ],
  },
  glossary: [
    { term: "elliptic curve", plain: "A smooth curve given by y squared equals a cubic in x, whose points can be added.", definition: "A smooth projective curve of genus 1 with a chosen point; over the rationals it can be written as y^2 = x^3 + ax + b.", etymology: "From Greek elleipsis, 'falling short', the source of 'ellipse'.", origin: "Named because of elliptic integrals, which arose from ellipse arc length; Abel and Jacobi studied them in the 1820s." },
    { term: "rational point", plain: "A point on a curve whose two coordinates are both fractions.", definition: "A point (x, y) on the curve with x and y in the rational numbers.", etymology: "Latin ratio, 'reckoning, ratio'." },
    { term: "Mordell's theorem", plain: "The rational points on an elliptic curve can all be built from a finite list by adding points.", definition: "For an elliptic curve over the rationals, the group of rational points is finitely generated.", origin: "Proved by Louis Mordell in 1922; Weil generalised it in 1928, so it is also called the Mordell-Weil theorem." },
    { term: "Hasse bound", plain: "The number of points on a curve mod p is always close to p plus 1.", definition: "The number N_p of points mod p, including infinity, satisfies |N_p - (p+1)| <= 2 sqrt(p).", origin: "Proved by Helmut Hasse in the 1930s." },
  ],
});
