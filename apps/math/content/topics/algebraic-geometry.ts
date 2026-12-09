import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "algebraic-geometry",
  title: "Algebraic Geometry",
  strand: "geometry",
  era: "modern",
  year: 1957,
  yearNote: "Grothendieck's schemes, 1957-1960 (Weil's foundations 1946; Serre's FAC 1955).",
  origin: "Alexander Grothendieck",
  prerequisites: ["category-theory","rings-and-ideals","fields-and-extensions"],
  difficulty: 5,
  summary: "Geometry from polynomial equations.",
  minutes: 35,
  objectives: [
    "Explain how a polynomial equation defines a shape, and how shapes meet in counted points.",
    "Compute intersection points of a line and a circle, and count points of a curve over a small finite field.",
    "Use the dictionary between shapes and ideals, and state accurately what Hilbert's Nullstellensatz and a scheme are.",
  ],
  lesson: md`
> **In simple words.** Algebraic geometry studies shapes that are the solutions of polynomial equations. A polynomial is a sum of powers of unknowns, like $x^2+y^2-25$. A circle is one such shape. From 1957 Alexander Grothendieck rebuilt the subject around a much more general idea called a scheme.

## An equation is a recipe for a shape

Take the equation $x^2 + y^2 = 25$. Every point $(x,y)$ that makes it true lies on a circle of radius 5. For example $(3,4)$ works, since $9+16=25$. So do $(5,0)$ and $(0,-5)$. The equation is the recipe, and the circle is the dish.

A **polynomial** is a sum of terms made from unknowns multiplied together. The shape cut out by one or more polynomial equations is called an **algebraic variety**. Lines, circles, and the curve $y^2 = x^3 - x$ are all examples. The **degree** of a polynomial is the largest total number of unknowns multiplied in one term. The circle has degree 2, and a line has degree 1.

## Where two shapes meet

Do algebra instead of drawing. Where does the line $y = x+1$ meet the circle $x^2+y^2=25$? Put $y = x+1$ into the circle:

$$x^2 + (x+1)^2 = 25 \;\Longrightarrow\; 2x^2 + 2x - 24 = 0 \;\Longrightarrow\; x^2 + x - 12 = 0.$$

This factors as $(x-3)(x+4) = 0$. So $x=3$ or $x=-4$, giving the points $(3,4)$ and $(-4,-3)$. A line meets a circle in 2 points.

Now try the horizontal line $y=5$. We get $x^2 + 25 = 25$, so $x^2 = 0$. The root $x=0$ appears twice, and the line touches the circle at $(0,5)$. We say the meeting point **counts twice**. For $y = 6$ we get $x^2 = -11$, which has no real solutions. But it has two complex ones, $x = \pm i\sqrt{11}$. Over the complex numbers the count is again 2.

This pattern is **Bézout's theorem** (a fact that has been proved). Two curves of degrees $m$ and $n$, with no common piece, meet in exactly $mn$ points. The count works over the complex numbers, includes points "at infinity", and counts multiplicities. Two circles ($2\times2$) meet in 4 points. Two of them are at infinity and complex, which is why you usually see at most 2 on a drawing.

## Number systems matter

The same equation can be read over different number systems. Over the real numbers, $x^2+y^2=-1$ has no solutions. Over the complex numbers it has many. Over a small finite field the answer can be counted by hand.

**Worked example.** Count the solutions of $x^2 + y^2 = 1$ with $x,y$ in the numbers $0,1,2,3,4$ using arithmetic mod 5. The squares mod 5 are $0^2=0$, $1^2=1$, $2^2=4$, $3^2=4$, $4^2=1$. We need $x^2 + y^2 \equiv 1$. The pair of squares $(0,1)$ gives $x=0$ and $y=1$ or $4$: 2 points. The pair $(1,0)$ gives $y=0$ and $x=1$ or $4$: 2 points. Other pairs would need a square equal to 2, which does not exist. In total there are 4 points: $(0,1), (0,4), (1,0), (4,0)$.

Counting points over finite fields (number systems with finitely many elements, where you can add and multiply) links geometry to whole-number questions. This link motivated Weil's conjectures of 1949, and later Grothendieck's methods.

> **Try it.** Find where the line $y = 2x$ meets the circle $x^2 + y^2 = 25$. Substitute to get $5x^2 = 25$, so $x = \pm\sqrt5$.

## Ideals and the dictionary

Many equations can cut out the same shape. The right object to study is the set of **all** polynomials that vanish on the shape. This set is closed under adding and under multiplying by any polynomial. A set with these properties is called an ideal. This gives a dictionary:

- A shape $V$ gives an ideal $I(V)$ of all polynomials that are zero on $V$.
- An ideal $J$ gives a shape $V(J)$, the common zeros of its polynomials.

Hilbert's Nullstellensatz (German for "zero-locus theorem") says this dictionary is nearly perfect over the complex numbers. The ideal of $V(J)$ is the "radical" of $J$, the set of polynomials with some power in $J$. So $x^2$ and $x$ cut out the same point $0$, but they are different ideals.

## Schemes in one paragraph

Grothendieck replaced "points where polynomials vanish" by "prime ideals of a ring" (a ring is a number system like the whole numbers, where you can add, subtract and multiply). To each ring $R$ he attached a space, $\operatorname{Spec} R$, whose points are its prime ideals. Even the whole numbers become a space. The points of $\operatorname{Spec}\mathbb Z$ are one point for each prime number $p$, plus one extra point for the ideal $(0)$. So the whole numbers behave like a curve, and number theory can borrow geometric ideas. That is the point of the scheme idea, and why Grothendieck's rebuilding mattered.

:::detailed
### Precise statements and history

**Affine varieties.** Let $k$ be a field and $k[x_1,\dots,x_n]$ the polynomial ring. For a subset $S$ of the ring, $V(S)=\{a\in k^n : f(a)=0\ \forall f\in S\}$. For a subset $X\subseteq k^n$, $I(X)=\{f : f|_X=0\}$. Then $V(I(X))$ is the Zariski closure of $X$, and $I(V(J))\supseteq J$. The ring $k[x]/I(X)$ is the coordinate ring of $X$.

**Nullstellensatz (Hilbert, 1893).** If $k$ is algebraically closed and $J$ is an ideal of $k[x_1,\dots,x_n]$, then $I(V(J))=\sqrt J=\{f : f^m\in J \text{ for some } m\}$. Without algebraic closure it fails: over $\mathbb R$, $V(x^2+1)=\varnothing$ but $I(V(x^2+1))$ is the whole ring, not $\sqrt{(x^2+1)}=(x^2+1)$. Hence the choice of the base field matters.

**Bézout's theorem.** If $C,D\subset\mathbb P^2$ are projective plane curves over an algebraically closed field of degrees $m$ and $n$ with no common component, they meet in exactly $mn$ points counted with intersection multiplicity. The worked example above is the case $m=1,n=2$.

**Spec and schemes.** For a commutative ring $R$, $\operatorname{Spec}R$ is the set of prime ideals, with the Zariski topology whose closed sets are $V(J)=\{\mathfrak p\supseteq J\}$. Together with a sheaf of rings it forms an affine scheme, and a scheme is a space locally of this form. For $R=\mathbb Z$, the closed points are $(p)$, and $(0)$ is a generic point whose closure is the whole space. Morphisms of schemes reverse ring homomorphisms, so the category of affine schemes is the opposite of the category of commutative rings. This uses the category language in the prerequisites.

**Point counts.** Over the field $\mathbb F_p$ with $p$ odd, the conic $x^2+y^2=1$ has $p-1$ points if $p\equiv1\pmod4$ and $p+1$ points if $p\equiv3\pmod4$. For $p=5$ that is 4, matching the hand count, and for $p=3$ it is 4 as well. I state this without proof.

**History and caveats.** Weil's *Foundations of Algebraic Geometry* appeared in 1946, and Serre's *Faisceaux algébriques cohérents* in 1955. Grothendieck developed schemes in the late 1950s, with the foundational text EGA beginning in 1960 (written with Dieudonné). Weil proposed his conjectures about point counts over finite fields in 1949. Their proof was completed by Deligne in 1974, after work of Dwork and of Grothendieck and his collaborators. Others, notably Chevalley, had earlier ideas of generalized points, so the invention of the scheme is best described as a transformation of existing ideas, not a sudden single step.
:::

## Quick check

1. How many points does a line meet a circle in, counted with multiplicity over the complex numbers? ||| 2, since the degrees are 1 and 2 and $1\times2=2$ (Bézout).
2. Do the polynomials $x$ and $x^2$ have the same zero set in one variable? ||| Yes, both vanish only at $x=0$, but the ideals $(x)$ and $(x^2)$ are different.
3. What are the points of $\operatorname{Spec}\mathbb Z$? ||| One point for each prime number $p$ (the ideal $(p)$), plus one extra point for the ideal $(0)$.
`,
  problems: [
    {
      id: "algebraic-geometry-line-circle",
      kind: "numeric",
      level: 1,
      prompt: md`The line $y=x+1$ meets the circle $x^2+y^2=25$ at two points. Find the positive $x$-coordinate.`,
      answer: 3,
      hints: ["Substitute $y=x+1$ into the circle equation.", "You should get $x^2+x-12=0$."],
      solution: md`$x^2+(x+1)^2=25$ gives $2x^2+2x-24=0$, so $x^2+x-12=(x-3)(x+4)=0$. The positive root is $x=3$, with the point $(3,4)$.`,
    },
    {
      id: "algebraic-geometry-bezout",
      kind: "numeric",
      level: 2,
      prompt: md`A curve of degree 3 and a curve of degree 4 in the projective plane have no common component. By Bézout's theorem, how many points do they meet in, counted with multiplicity over the complex numbers?`,
      answer: 12,
      hints: ["Multiply the degrees."],
      solution: md`$3\times4=12$ points, counting multiplicity and points at infinity.`,
    },
    {
      id: "algebraic-geometry-finite-field",
      kind: "numeric",
      level: 3,
      prompt: md`Count the pairs $(x,y)$ with $x,y\in\{0,1,2,3,4\}$ and $x^2+y^2\equiv1\pmod 5$.`,
      answer: 4,
      hints: ["The squares mod 5 are 0, 1, 4, 4, 1 for $x=0,1,2,3,4$.", "Which pairs of squares add to 1 mod 5?"],
      solution: md`Squares mod 5 take values 0 (once), 1 (twice) and 4 (twice). Pairs of squares adding to $1$: $(0,1)$ and $(1,0)$ only, since $1-4\equiv2$ is not a square. $(0,1)$ gives $x=0$, $y\in\{1,4\}$. $(1,0)$ gives $y=0$, $x\in\{1,4\}$. Total $2+2=4$.`,
    },
    {
      id: "algebraic-geometry-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`The line $y=2x$ meets the circle $x^2+y^2=r^2$ ($r>0$). Write the positive $x$-coordinate of an intersection point as a formula in $r$.`,
      answer: "r/sqrt(5)",
      variables: ["r"],
      hints: ["Substitute $y=2x$.", "You get $5x^2=r^2$."],
      solution: md`$x^2+4x^2=r^2$, so $5x^2=r^2$ and $x=r/\sqrt5$ (positive root).`,
    },
    {
      id: "algebraic-geometry-symbolic-bezout",
      kind: "symbolic",
      level: 1,
      prompt: md`Two plane curves with no common component have degrees $d$ and $e$. Write the number of intersection points (with multiplicity, over the complex numbers, projective plane) as a formula.`,
      answer: "d*e",
      variables: ["d", "e"],
      hints: ["This is Bézout's theorem."],
      solution: md`The number is the product $d\cdot e$. For a line and a circle, $1\cdot2=2$.`,
    },
    {
      id: "algebraic-geometry-spec",
      kind: "choice",
      level: 2,
      prompt: md`Which describes the points of $\operatorname{Spec}\mathbb Z$?`,
      options: [
        "Only the prime numbers",
        "The prime ideals $(p)$ for each prime $p$, together with the ideal $(0)$",
        "All integers",
        "All real numbers",
      ],
      correct: 1,
      hints: ["The points of Spec are prime ideals. Is $(0)$ a prime ideal of $\\mathbb Z$?"],
      solution: md`Prime ideals of $\mathbb Z$ are $(p)$ for primes $p$, and $(0)$, since $\mathbb Z$ has no zero divisors. The ideal $(0)$ is the generic point.`,
    },
    {
      id: "algebraic-geometry-nullstellensatz",
      kind: "choice",
      level: 3,
      prompt: md`Over $\mathbb C$, the ideals $(x)$ and $(x^2)$ in $\mathbb C[x]$ have the same zero set $\{0\}$. What does the Nullstellensatz say about this?`,
      options: [
        "They must be the same ideal",
        "They have the same radical, so the zero set only determines the ideal up to radical",
        "The zero set of $(x^2)$ is empty",
        "The Nullstellensatz does not apply over $\\mathbb C$",
      ],
      correct: 1,
      hints: ["The radical of $(x^2)$ is the set of polynomials with some power in $(x^2)$."],
      solution: md`Both have radical $(x)$, because $x^2\in(x^2)$ so $x$ is in the radical. The Nullstellensatz says $I(V(J))=\sqrt J$, so the zero set determines the radical only. The ideals still differ, and schemes keep that extra information.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Circle", tex: "x^2+y^2=r^2" },
      { name: "Bézout's theorem", tex: "\\#(C\\cap D)=mn" },
      { name: "Nullstellensatz (k algebraically closed)", tex: "I(V(J))=\\sqrt J" },
      { name: "Points of Spec of the integers", tex: "\\operatorname{Spec}\\mathbb Z=\\{(0)\\}\\cup\\{(p):p\\text{ prime}\\}" },
    ],
    keyIdeas: [
      "A polynomial equation cuts out a shape; shapes defined this way are algebraic varieties.",
      "Shapes correspond to ideals (all polynomials vanishing on the shape), and the Nullstellensatz makes this precise over algebraically closed fields.",
      "Schemes use prime ideals as points, so even the integers become a geometric space.",
    ],
    pitfalls: [
      "Real pictures can hide intersections: a line missing a circle in the plane still meets it at two complex points.",
      "The same equation behaves differently over different fields, so the field must be stated.",
      "Different ideals can have the same zero set (like $(x)$ and $(x^2)$); only the radical is determined by the shape.",
    ],
  },
  glossary: [
    { term: "algebraic variety", plain: "A shape made of all the points that satisfy some polynomial equations.", definition: "The common zero set of a family of polynomials (with extra conditions in some conventions, such as irreducibility).", etymology: "Latin varietas, 'diversity'." },
    { term: "Nullstellensatz", plain: "A result linking shapes made from equations to the sets of polynomials that vanish on them.", definition: "Over an algebraically closed field, $I(V(J))=\\sqrt J$ for every ideal $J$.", etymology: "German Null, 'zero' + Stelle, 'place' + Satz, 'theorem'.", origin: "Proved by David Hilbert in 1893." },
    { term: "Bézout's theorem", plain: "Two curves of degrees m and n with no shared piece meet in exactly m times n points, when counted properly.", definition: "The intersection number of projective plane curves of degrees $m$ and $n$ without common components is $mn$, over an algebraically closed field.", origin: "Named for Étienne Bézout (18th century); the precise modern statement came later." },
    { term: "Zariski topology", plain: "A way of calling a set closed when it is the zero set of some polynomials.", definition: "The topology on a variety or $\\operatorname{Spec}R$ whose closed sets are the common zero sets $V(J)$.", origin: "Introduced by Oscar Zariski in the 1940s." },
  ],
});
