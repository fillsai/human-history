import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "complex-analysis-cauchy",
  title: "Complex Analysis",
  strand: "analysis",
  era: "enlightenment",
  year: 1825,
  yearNote: "Cauchy's memoir on definite integrals between imaginary limits, 1825.",
  origin: "Cauchy",
  prerequisites: ["cauchy-limits","euler-formula"],
  difficulty: 5,
  summary: "Analytic functions, contour integrals and residues.",
  minutes: 35,
  objectives: [
    "Explain what a smooth function of a complex variable is and why it is so rigid.",
    "Compute a contour integral around a circle by writing the path as a function of an angle.",
    "Use residues to evaluate an integral over a loop and a real integral.",
  ],
  lesson: md`
> **In simple words.** Complex analysis does calculus with complex numbers, which live on a flat plane instead of a line. A function that is smooth in the complex sense turns out to be very rigid. Its values inside a loop are fixed by its values on the loop. This lets you add up along paths and read answers off a few special points.

## Calculus on a plane

A complex number is $z = x + iy$, where $i^2 = -1$. It is a point $(x, y)$ on a plane. You can add, multiply and divide such numbers, so you can ask about functions like $f(z) = z^2$.

Real calculus has one way to move: left or right along a line. On the plane you can approach a point from any direction. The slope of a function, called its **derivative** (the rate of change), must come out the same from every direction. That is a strong demand.

A function that has such a derivative near a point is called **analytic** there. The word **holomorphic** is also used. Examples: $z^2$, $z^3 + 1$, $e^z$. Non-examples: $\bar z$ (the mirror image $x - iy$) and $|z|$.

Test with $z^2 = (x^2 - y^2) + i(2xy)$. Write it as $u + iv$ with $u = x^2 - y^2$ and $v = 2xy$. Then $\tfrac{\partial u}{\partial x} = 2x = \tfrac{\partial v}{\partial y}$ and $\tfrac{\partial u}{\partial y} = -2y = -\tfrac{\partial v}{\partial x}$. These two matching rules are the **Cauchy–Riemann equations**. They hold for analytic functions.

For $\bar z = x - iy$ we get $u = x$ and $v = -y$. Then $\tfrac{\partial u}{\partial x} = 1$ but $\tfrac{\partial v}{\partial y} = -1$. They do not match, so $\bar z$ is not analytic.

## Adding up along a path

In real calculus an **integral** (a total built from many tiny pieces) adds up along a line. In the complex plane you can add up along any curve. This is called a **contour integral**, written $\oint f(z)\,dz$ when the curve is a closed loop.

How do you compute one? Describe the loop with an angle $\theta$. The unit circle is $z = e^{i\theta}$ for $\theta$ from $0$ to $2\pi$. Then $dz = i e^{i\theta}\,d\theta$.

Example 1: $f(z) = z^2$. Then $z^2\,dz = e^{2i\theta}\cdot ie^{i\theta}\,d\theta = i e^{3i\theta}\,d\theta$. Its total over a full turn is $i\cdot\tfrac{e^{3i\theta}}{3i}$ evaluated from $0$ to $2\pi$, which is $\tfrac13(1 - 1) = 0$.

Example 2: $f(z) = \tfrac1z$. Then $\tfrac1z\,dz = e^{-i\theta}\cdot ie^{i\theta}\,d\theta = i\,d\theta$. Its total is $i \cdot 2\pi$. So $\oint \tfrac{dz}{z} = 2\pi i$.

The first loop gives zero. The second does not. The difference is that $\tfrac1z$ blows up at the centre $z = 0$, which is inside the loop. This is the heart of Cauchy's discovery.

## Cauchy's big results

**Cauchy's theorem** (a result that has been proved). If $f$ is analytic everywhere inside and on a closed loop, then $\oint f(z)\,dz = 0$. This is what happened with $z^2$.

**Cauchy's formula.** If $f$ is analytic inside and on a loop that goes once around the point $a$ anticlockwise, then

$$f(a) = \frac1{2\pi i}\oint \frac{f(z)}{z - a}\,dz.$$

So the values on the loop fix the value at the centre. Like a drum skin: if you know how the rim moves, the whole surface is already decided.

**Residues.** Near a point $a$ where $f$ blows up like $\tfrac{c}{z-a}$, the number $c$ is the **residue** of $f$ at $a$. Then

$$\oint f(z)\,dz = 2\pi i \,(\text{sum of the residues inside the loop}).$$

Check with $f = \tfrac1z$: residue $1$ at $0$, so the integral is $2\pi i$. This matches Example 2.

## Hard real integrals made easy

Cauchy used complex paths to evaluate real integrals that are hard to get otherwise. Here is a classic one:

$$\int_{-\infty}^{\infty}\frac{dx}{1+x^2} = \pi.$$

The function $\tfrac1{1+z^2}$ has trouble spots where $z = \pm i$. Close the real line with a big upper half circle. Inside is only $z = i$. The residue there is $\tfrac1{2i}$. So the loop integral is $2\pi i\cdot\tfrac1{2i} = \pi$. The big arc adds almost nothing, so the real line gives $\pi$.

> **Try it.** Show that $z^3$ gives $0$ around the unit circle. Use $z^3\,dz = ie^{4i\theta}\,d\theta$, whose total over a full turn is $0$.

:::detailed
### Statements, proof ideas and history

**Complex differentiability.** $f$ is complex differentiable at $a$ if $\lim_{h\to0}\tfrac{f(a+h)-f(a)}{h}$ exists, where $h$ is a complex number approaching 0 from any direction. For $f = u + iv$ with continuous partial derivatives, this holds iff $u_x = v_y$ and $u_y = -v_x$ (the Cauchy–Riemann equations).

**Cauchy's integral theorem.** If $f$ is analytic on a simply connected domain $D$ (one with no holes) and $\gamma$ is a closed path in $D$, then $\oint_\gamma f\,dz = 0$. Proof sketch: $\oint f\,dz = \oint (u\,dx - v\,dy) + i\oint (v\,dx + u\,dy)$. By Green's theorem, each equals an area integral of $\pm(u_y + v_x)$ or $(u_x - v_y)$, and both vanish by the Cauchy–Riemann equations. Cauchy's earliest proofs used this idea for nice paths; Goursat in 1900 removed the need for continuous derivatives.

**Cauchy's integral formula.** For $f$ analytic on and inside a simple closed anticlockwise loop $\gamma$ and $a$ inside, $f(a) = \tfrac1{2\pi i}\oint_\gamma \tfrac{f(z)}{z-a}\,dz$. Differentiating under the integral shows $f$ has derivatives of every order, so analytic functions are infinitely smooth and equal their Taylor series locally. This is a major reason for the rigidity.

**Residue theorem.** If $f$ is analytic inside and on $\gamma$ except at isolated poles $a_1, \ldots, a_m$ inside, then $\oint_\gamma f\,dz = 2\pi i\sum_k \mathrm{Res}(f, a_k)$. For a simple pole at $a$, $\mathrm{Res}(f,a) = \lim_{z\to a}(z-a)f(z)$.

**Worked real integral in detail.** Let $f(z) = \tfrac1{z^2+1}$ and integrate over the real segment from $-R$ to $R$ plus the upper half circle $C_R$ of radius $R > 1$. Inside is only $z = i$, with $\mathrm{Res} = \lim_{z\to i}\tfrac{z-i}{(z-i)(z+i)} = \tfrac1{2i}$. So the closed integral is $2\pi i\cdot\tfrac1{2i} = \pi$. On $C_R$, $|f(z)| \le \tfrac1{R^2-1}$ and the arc has length $\pi R$, so its integral is at most $\tfrac{\pi R}{R^2-1}\to0$. Letting $R\to\infty$ gives $\int_{-\infty}^\infty\tfrac{dx}{1+x^2} = \pi$. A similar computation gives $\int_{-\infty}^{\infty}\tfrac{dx}{x^2+4} = \tfrac\pi2$.

**History, with caveats.** Cauchy's 1825 memoir treated integrals between "imaginary limits" and showed that, under suitable conditions, the value depends only on the endpoints. The term "residue" (résidu) was introduced by Cauchy in the later 1820s. The integral formula is usually attributed to Cauchy in the 1830s. Euler and d'Alembert had met the Cauchy–Riemann equations earlier, and Riemann made them central in his 1851 thesis. Gauss had known aspects of the integral theorem privately. Historians differ on exact dates.

**Not covered here.** We did not prove Green's theorem, treat branch cuts (as for $\sqrt z$ and $\ln z$), essential singularities, or the Riemann mapping theorem.
:::

## Quick check

1. Is $f(z)=\bar z$ analytic? ||| No. Writing $\bar z = x - iy$ gives $u=x$, $v=-y$, so $u_x = 1$ but $v_y = -1$. The Cauchy–Riemann equations fail.
2. What is $\oint \dfrac{dz}{z}$ around the unit circle, going once anticlockwise? ||| $2\pi i$. The residue of $\tfrac1z$ at $0$ is 1.
3. What is $\oint z^2\,dz$ around the unit circle? ||| $0$, because $z^2$ is analytic inside and on the loop (Cauchy's theorem).
`,
  problems: [
    {
      id: "complex-analysis-cauchy-circle-1z",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $\dfrac{1}{2\pi i}\oint_{|z|=1}\dfrac{dz}{z}$, with the circle traversed once anticlockwise.`,
      answer: 1,
      hints: ["Use $z=e^{i\\theta}$, $dz=ie^{i\\theta}d\\theta$.", "The integrand becomes $i\\,d\\theta$."],
      solution: md`$\dfrac{dz}{z}=i\,d\theta$, so $\oint\dfrac{dz}{z}=\int_0^{2\pi}i\,d\theta=2\pi i$. Dividing by $2\pi i$ gives $1$.`,
    },
    {
      id: "complex-analysis-cauchy-analytic",
      kind: "choice",
      level: 1,
      prompt: md`Which of these functions of $z=x+iy$ is analytic everywhere?`,
      options: ["$\\bar z$", "$z^2$", "$|z|$", "$\\operatorname{Re}(z)$"],
      correct: 1,
      hints: ["Test the Cauchy–Riemann equations $u_x=v_y$, $u_y=-v_x$."],
      solution: md`For $z^2$: $u=x^2-y^2$, $v=2xy$, so $u_x=2x=v_y$ and $u_y=-2y=-v_x$. The other three fail. For example $\bar z$ has $u_x=1\ne-1=v_y$.`,
    },
    {
      id: "complex-analysis-cauchy-v-part",
      kind: "symbolic",
      level: 2,
      prompt: md`Write $z^2=(x+iy)^2$ as $u+iv$. Give the imaginary part $v$ in terms of $x$ and $y$.`,
      answer: "2*x*y",
      variables: ["x", "y"],
      hints: ["Expand $(x+iy)^2=x^2+2ixy+(iy)^2$.", "$i^2=-1$."],
      solution: md`$(x+iy)^2=x^2-y^2+2ixy$. So $u=x^2-y^2$ and $v=2xy$.`,
    },
    {
      id: "complex-analysis-cauchy-real-integral",
      kind: "numeric",
      level: 2,
      prompt: md`Use residues to evaluate $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2+4}$ (to 3 decimals).`,
      answer: 1.571,
      tolerance: 0.001,
      hints: ["The pole in the upper half-plane is $z=2i$.", "$\\mathrm{Res}=\\dfrac{1}{2z}$ at $z=2i$, i.e. $\\dfrac1{4i}$."],
      solution: md`For $f=\dfrac1{z^2+4}=\dfrac1{(z-2i)(z+2i)}$ the residue at $2i$ is $\dfrac1{4i}$. The integral is $2\pi i\cdot\dfrac1{4i}=\dfrac\pi2\approx1.571$. Direct check: $\tfrac12\arctan(x/2)$ runs from $-\tfrac\pi4$ to $\tfrac\pi4$, a total of $\tfrac\pi2$.`,
    },
    {
      id: "complex-analysis-cauchy-two-poles",
      kind: "numeric",
      level: 3,
      prompt: md`Compute $\dfrac1{2\pi i}\oint_{|z|=2}\dfrac{dz}{z^2-1}$, with the circle traversed once anticlockwise.`,
      answer: 0,
      hints: ["Poles at $z=\\pm1$ are both inside the circle.", "Partial fractions: $\\dfrac1{z^2-1}=\\dfrac12\\left(\\dfrac1{z-1}-\\dfrac1{z+1}\\right)$."],
      solution: md`The residue at $z=1$ is $\tfrac12$ and at $z=-1$ is $-\tfrac12$. Both poles are inside $|z|=2$. The sum of the residues is $0$, so the integral is $0$.`,
    },
    {
      id: "complex-analysis-cauchy-theorem",
      kind: "choice",
      level: 3,
      prompt: md`$f$ is analytic on and inside the loop $|z|=1$ except at $z=0$, where $f(z)=\dfrac{3}{z}+(\text{analytic})$. What is $\oint_{|z|=1}f(z)\,dz$?`,
      options: ["$0$", "$3$", "$2\\pi i$", "$6\\pi i$"],
      correct: 3,
      hints: ["Find the residue of $f$ at 0.", "Use $\\oint f=2\\pi i\\sum\\text{residues}$."],
      solution: md`The analytic part integrates to $0$ by Cauchy's theorem. The term $\tfrac3z$ has residue $3$ at $0$. So the integral is $2\pi i\cdot3=6\pi i$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Cauchy–Riemann equations", tex: "u_x=v_y,\\quad u_y=-v_x" },
      { name: "Cauchy's integral theorem", tex: "\\oint_\\gamma f(z)\\,dz=0 \\quad (f \\text{ analytic inside and on } \\gamma)" },
      { name: "Cauchy's integral formula", tex: "f(a)=\\frac1{2\\pi i}\\oint_\\gamma\\frac{f(z)}{z-a}\\,dz" },
      { name: "Residue theorem", tex: "\\oint_\\gamma f(z)\\,dz=2\\pi i\\sum_k\\mathrm{Res}(f,a_k)" },
      { name: "Circle parametrisation", tex: "z=e^{i\\theta},\\ dz=ie^{i\\theta}\\,d\\theta" },
    ],
    keyIdeas: [
      "Complex differentiable means the same derivative from every direction, which is very restrictive.",
      "Analytic functions give zero around any loop that contains no trouble spots.",
      "Only the trouble spots (poles) inside a loop matter, through their residues.",
      "Complex loops can compute real integrals that are hard to do directly.",
    ],
    pitfalls: [
      "Complex does not mean complicated; it only means numbers with two parts.",
      "A loop integral of an analytic function is zero only if the function is analytic everywhere inside the loop.",
      "Direction matters: going clockwise flips the sign of the answer.",
    ],
  },
  glossary: [
    { term: "analytic function", plain: "A function of a complex number that has a derivative from every direction near each point.", definition: "A function f(z) that is complex differentiable in an open region; such a function equals its Taylor series locally and is also called holomorphic.", etymology: "Greek analytikos, 'able to be unravelled', from analyein, 'to loosen up'." },
    { term: "contour integral", plain: "A total built by adding up tiny pieces of a function along a curve in the complex plane.", definition: "The integral of f(z) dz along a path z(t), computed as the integral of f(z(t)) z'(t) dt.", etymology: "French contour, from Italian contorno, 'outline'." },
    { term: "residue of a function", plain: "The number that measures how strongly a function blows up at an isolated trouble spot.", definition: "For f with a pole at a, the coefficient c of 1/(z - a) in the Laurent expansion of f at a; the loop integral around a is 2 pi i times c.", etymology: "Latin residuum, 'what is left behind'.", origin: "Cauchy introduced the idea and the word (French résidu) in the 1820s." },
    { term: "Cauchy–Riemann equations", plain: "Two matching rules for the real and imaginary parts that a complex function must obey to be smooth.", definition: "For f = u + iv, the equations u_x = v_y and u_y = -v_x; with continuous partial derivatives they are equivalent to complex differentiability.", origin: "Related equations appear earlier in work of d'Alembert and Euler; Riemann made them central in 1851." },
  ],
});
