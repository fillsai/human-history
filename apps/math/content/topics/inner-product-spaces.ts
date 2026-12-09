import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "inner-product-spaces",
  title: "Inner Product Spaces",
  strand: "algebra",
  era: "rigor",
  year: 1904,
  yearNote: "Hilbert 1904-10 and Schmidt 1907 developed the geometry; the abstract definition is von Neumann's (1929).",
  origin: "Hilbert, Schmidt",
  prerequisites: ["vector-spaces", "eigenvalues-diagonalization"],
  difficulty: 4,
  summary: "Lengths and angles in any dimension.",
  minutes: 30,
  objectives: [
    "Explain how the dot product defines length, angle and right angles for lists of any size.",
    "Compute dot products, lengths and projections of concrete vectors.",
    "Use the same idea on functions by replacing the sum with an integral.",
  ],
  lesson: md`
> **In simple words.** The dot product multiplies two lists of numbers place by place and adds the results. From it you can get lengths and angles for lists of any size. If the answer is zero, the two lists are at right angles. Hilbert and Schmidt used the same idea for whole functions.

## The dot product

A vector (a list of numbers, such as an arrow in the plane) like $(3,4)$ has two entries. To take the **dot product** of two vectors, multiply entry by entry and add:

$$(a_1,a_2)\cdot(b_1,b_2)=a_1b_1+a_2b_2.$$

For example, $(1,2,3)\cdot(4,-5,6)=4-10+18=12$. The recipe works for lists of any length. A list with 100 entries has a dot product too, even though nobody can draw it.

## Length from the dot product

Dot a vector with itself and you get a sum of squares. For $(3,4)$ this is $3^2+4^2=25$. The Pythagorean rule says the arrow from the origin to $(3,4)$ has length $\sqrt{25}=5$. So the length of any vector $v$ is

$$\|v\|=\sqrt{v\cdot v}.$$

This is how we define length in 3, 10 or 1000 dimensions. It is the same rule extended, not a new idea.

## Right angles

Take $u=(3,4)$ and $w=(4,-3)$. Then $u\cdot w=12-12=0$. These two arrows really are at right angles. The picture is a quarter turn: $(3,4)$ turned by 90 degrees gives $(-4,3)$, and $(4,-3)$ is the opposite of that arrow.

We say two vectors are **orthogonal** (at right angles) when their dot product is zero. For lists of any size, this is the definition of a right angle. People are often surprised that right angles make sense in 5 dimensions. They do, because the rule needs no drawing.

## Angles in general

For any two nonzero vectors, the angle $\theta$ between them satisfies

$$u\cdot v=\|u\|\,\|v\|\cos\theta.$$

Try $u=(1,0)$ and $v=(1,1)$. Then $u\cdot v=1$, $\|u\|=1$ and $\|v\|=\sqrt2$. So $\cos\theta=\tfrac1{\sqrt2}$ and $\theta=45^\circ$. That matches the picture: $(1,1)$ points diagonally.

This formula only makes sense if $\cos\theta$ stays between $-1$ and $1$. That is guaranteed by the **Cauchy–Schwarz inequality**: $|u\cdot v|\le\|u\|\,\|v\|$. The dot product of two vectors can never be bigger than the product of their lengths.

## The shadow check

The dot product tells you how much of one arrow falls along another, like a shadow. The shadow of $u$ on the line through $v$ is the vector

$$\operatorname{proj}_v u=\frac{u\cdot v}{v\cdot v}\,v.$$

Worked example. Let $u=(2,3)$ and $v=(1,1)$. Then $u\cdot v=5$ and $v\cdot v=2$. The shadow is $\tfrac52(1,1)=(2.5,2.5)$. What is left over is $u-(2.5,2.5)=(-0.5,0.5)$. Its dot product with $v$ is $-0.5+0.5=0$, so the leftover part is orthogonal to $v$. Every vector splits cleanly into a part along $v$ and a part at a right angle to it.

> **Try it.** Take the pairs $(3,4)$ and $(4,-3)$. Multiply place by place and add. Then try $(1,2)$ and $(2,-1)$. Both sums are zero, so both pairs are at right angles.

## Functions as vectors

Hilbert and Schmidt, working on equations about functions, noticed that a function is like a list with infinitely many entries, one for each input. To dot two functions $f$ and $g$ on $[0,1]$, multiply them at each input and add up with an integral (the area under a graph):

$$\langle f,g\rangle=\int_0^1 f(x)\,g(x)\,dx.$$

Take $f(x)=1$ and $g(x)=x-\tfrac12$. Then $\langle f,g\rangle=\int_0^1\left(x-\tfrac12\right)dx=\tfrac12-\tfrac12=0$. So the constant function and the "tilted" function $x-\tfrac12$ are orthogonal. Lengths of functions work the same way: $\|f\|=\sqrt{\int_0^1 f^2}$.

:::detailed
### Precise definition and history

**Axioms.** A real inner product space is a real vector space $V$ with a map $\langle\cdot,\cdot\rangle:V\times V\to\mathbb R$ that is (1) symmetric, $\langle u,v\rangle=\langle v,u\rangle$; (2) linear in the first argument; and (3) positive definite: $\langle v,v\rangle\ge0$, with equality only for $v=0$. For complex spaces, symmetry becomes conjugate symmetry, $\langle u,v\rangle=\overline{\langle v,u\rangle}$. Then $\|v\|=\sqrt{\langle v,v\rangle}$ is a norm, and $d(u,v)=\|u-v\|$ is a metric.

**Cauchy–Schwarz.** For all $u,v$: $|\langle u,v\rangle|\le\|u\|\|v\|$, with equality iff one is a multiple of the other. Proof sketch: for $v\ne0$, $0\le\|u-tv\|^2$ for every real $t$; take $t=\langle u,v\rangle/\langle v,v\rangle$ and rearrange. This gives the triangle inequality $\|u+v\|\le\|u\|+\|v\|$ too.

**Gram–Schmidt.** Given independent vectors $v_1,v_2,\ldots$, build orthogonal ones by subtracting shadows. For $v_1=(1,1)$, $v_2=(1,0)$: $u_1=(1,1)$, $u_2=(1,0)-\tfrac12(1,1)=(\tfrac12,-\tfrac12)$, and $u_1\cdot u_2=0$. The process is named for Jørgen Gram (1883) and Erhard Schmidt (1907), although the idea is older.

**Why eigenvalues are a prerequisite.** For a symmetric matrix $A$, $\langle Au,v\rangle=\langle u,Av\rangle$, and eigenvectors for different eigenvalues are orthogonal. This spectral theorem is the finite-dimensional version of what Hilbert studied for integral equations.

**History caveat.** Hilbert published his work on integral equations in a series of papers from 1904 to 1910, using sequences with $\sum a_n^2<\infty$. Schmidt (1907) gave the geometric language of lengths and orthogonality for such sequences. The abstract axioms for a Hilbert space came later, usually credited to von Neumann (1929). Other mathematicians, notably Fréchet and Riesz, contributed around 1907, and the exact credit is complicated.

**Not covered here.** In infinite dimensions one also needs completeness (limits of Cauchy sequences stay inside), which makes the space a Hilbert space. The lesson does not prove that.
:::

## Quick check

1. Compute $(2,-1,4)\cdot(3,6,0)$. ||| $6-6+0=0$. The two vectors are orthogonal.
2. What is the length of $(2,3,6)$? ||| $\sqrt{4+9+36}=\sqrt{49}=7$.
3. Can $u\cdot v$ be larger than $\|u\|\,\|v\|$? ||| No. The Cauchy–Schwarz inequality says $|u\cdot v|\le\|u\|\,\|v\|$.
`,
  problems: [
    {
      id: "inner-product-spaces-dot",
      kind: "numeric",
      level: 1,
      prompt: md`Compute $(1,2,3)\cdot(4,-5,6)$.`,
      answer: 12,
      hints: ["Multiply place by place first.", "$1\\cdot4$, $2\\cdot(-5)$, $3\\cdot6$."],
      solution: md`$1\cdot4+2\cdot(-5)+3\cdot6=4-10+18=12$.`,
    },
    {
      id: "inner-product-spaces-length",
      kind: "numeric",
      level: 1,
      prompt: md`Find the length of the vector $(2,3,6)$.`,
      answer: 7,
      hints: ["Add the squares, then take the square root."],
      solution: md`$\|v\|=\sqrt{2^2+3^2+6^2}=\sqrt{4+9+36}=\sqrt{49}=7$.`,
    },
    {
      id: "inner-product-spaces-orthogonal",
      kind: "choice",
      level: 1,
      prompt: md`Which pair of vectors is orthogonal?`,
      options: ["$(1,2)$ and $(2,1)$", "$(1,2)$ and $(2,-1)$", "$(1,2)$ and $(1,2)$", "$(1,2)$ and $(-2,-1)$"],
      correct: 1,
      hints: ["Compute each dot product. Orthogonal means the dot product is 0."],
      solution: md`The dot products are $4$, $0$, $5$ and $-4$. Only $(1,2)\cdot(2,-1)=2-2=0$.`,
    },
    {
      id: "inner-product-spaces-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the dot product $(a,2)\cdot(3,b)$ in terms of $a$ and $b$.`,
      answer: "3*a+2*b",
      variables: ["a", "b"],
      hints: ["Multiply first entries, then second entries, and add."],
      solution: md`$(a,2)\cdot(3,b)=3a+2b$.`,
    },
    {
      id: "inner-product-spaces-projection",
      kind: "numeric",
      level: 2,
      prompt: md`The shadow of $u=(2,3)$ along $v=(1,1)$ is $c\,v$. Find $c=\dfrac{u\cdot v}{v\cdot v}$.`,
      answer: 2.5,
      hints: ["Compute $u\\cdot v$ and $v\\cdot v$ separately."],
      solution: md`$u\cdot v=2+3=5$ and $v\cdot v=1+1=2$, so $c=\tfrac52=2.5$.`,
    },
    {
      id: "inner-product-spaces-cs",
      kind: "choice",
      level: 3,
      prompt: md`For nonzero vectors $u,v$, which statement is always true?`,
      options: [
        "$u\\cdot v\\ge\\|u\\|\\,\\|v\\|$",
        "$|u\\cdot v|\\le\\|u\\|\\,\\|v\\|$",
        "$u\\cdot v>0$",
        "$\\|u+v\\|=\\|u\\|+\\|v\\|$",
      ],
      correct: 1,
      hints: ["Think of $u\\cdot v=\\|u\\|\\|v\\|\\cos\\theta$."],
      solution: md`Since $|\cos\theta|\le1$, we get $|u\cdot v|\le\|u\|\|v\|$ (Cauchy–Schwarz). The other statements fail for $u=(1,0)$, $v=(0,1)$ (dot product 0 and $\|u+v\|=\sqrt2\ne2$).`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Dot product", tex: "u\\cdot v=\\sum_{i} u_i v_i" },
      { name: "Length", tex: "\\|v\\|=\\sqrt{v\\cdot v}" },
      { name: "Angle", tex: "u\\cdot v=\\|u\\|\\,\\|v\\|\\cos\\theta" },
      { name: "Projection (shadow)", tex: "\\operatorname{proj}_v u=\\frac{u\\cdot v}{v\\cdot v}\\,v" },
    ],
    keyIdeas: [
      "The dot product gives length, angle and right angles for lists of any size.",
      "Orthogonal means dot product zero.",
      "Replacing the sum by an integral gives an inner product on functions.",
    ],
    pitfalls: [
      "A dot product is a number, not a vector.",
      "Zero dot product means orthogonal, not that either vector is zero.",
    ],
  },
  glossary: [
    { term: "inner product", plain: "A rule that takes two vectors and gives one number, measuring how much they point the same way.", definition: "A symmetric, linear, positive definite pairing of two vectors; the dot product is the standard example.", origin: "The abstract definition is usually credited to John von Neumann (1929); the geometry came from Hilbert and Schmidt, 1904-1907." },
    { term: "orthogonal vectors", plain: "Two vectors at a right angle to each other, which means their dot product is zero.", definition: "Vectors $u,v$ with $\\langle u,v\\rangle=0$.", etymology: "Greek orthos, 'straight, right' + gonia, 'angle'." },
    { term: "Cauchy–Schwarz inequality", plain: "A dot product can never be larger in size than the two lengths multiplied.", definition: "$|\\langle u,v\\rangle|\\le\\|u\\|\\,\\|v\\|$ for all vectors $u,v$ in an inner product space.", origin: "Named for Augustin-Louis Cauchy (1821, for sums) and Hermann Schwarz (1888, for integrals); Viktor Bunyakovsky proved the integral form earlier, in 1859." },
    { term: "projection", plain: "The shadow of one arrow along the direction of another.", definition: "The component of $u$ along $v$: $\\tfrac{\\langle u,v\\rangle}{\\langle v,v\\rangle}v$.", etymology: "Latin pro-, 'forward' + jacere, 'to throw'." },
  ],
});
