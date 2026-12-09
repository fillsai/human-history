import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "lie-groups",
  title: "Lie Groups and Algebras",
  strand: "algebra",
  era: "rigor",
  year: 1873,
  yearNote: "Sophus Lie, c. 1873.",
  origin: "Sophus Lie",
  prerequisites: ["group-theory", "multivariable-calculus", "matrices-linear-algebra"],
  difficulty: 5,
  summary: "Continuous symmetry.",
  minutes: 35,
  objectives: [
    "Explain what a Lie group is and why rotations of the plane form one.",
    "Compute the exponential of a rotation generator and the bracket of two small matrices.",
    "Use the Lie algebra to count the dimension of a group of rotations.",
  ],
  lesson: md`
> **In simple words.** A Lie group is a family of smooth moves, such as turning a wheel by any angle. Because the moves change smoothly, you can study them through tiny nudges near doing nothing. Those tiny nudges form a Lie algebra, which is easier to handle.

## Switches and dials

A light switch has two settings. A dimmer dial has endless settings that blend smoothly into each other. Symmetry comes in both kinds.

A square has only a few symmetries: you can turn it by $0^\circ, 90^\circ, 180^\circ$ or $270^\circ$. The list is finite. A circle can be turned by any angle and still look the same. Its symmetries form one smooth family.

A **group** is a collection of moves where doing one move after another is again a move, every move can be undone, and doing nothing is a move. A **Lie group** is a group whose moves can be tuned smoothly, like a dial. The name honours Sophus Lie.

## The group of turns of the plane

The rotation by an angle $\theta$ is described by a **matrix** (a grid of numbers that acts on points):

$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.$$

Turn by $30^\circ$ and then by $40^\circ$. The result is a turn by $70^\circ$, so $R(40^\circ)R(30^\circ) = R(70^\circ)$. The undo move of $R(\theta)$ is $R(-\theta)$. The move that does nothing is $R(0)$. So these turns form a group, called $SO(2)$.

This group has one dial, the angle $\theta$, so we say it has **dimension** 1. Turning by $30^\circ$ then $40^\circ$ gives the same result as $40^\circ$ then $30^\circ$. Order does not matter here.

## The Lie algebra: tiny nudges

Now zoom in near doing nothing. A tiny turn by a small angle $\varepsilon$ is almost the identity. Write it as the identity plus a nudge:

$$R(\varepsilon) \approx \begin{pmatrix} 1 & -\varepsilon \\ \varepsilon & 1 \end{pmatrix} = I + \varepsilon J, \qquad J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.$$

The matrix $J$ is the nudge direction. All the tiny nudges are the multiples $\theta J$. This line of matrices is the **Lie algebra** of $SO(2)$. It is a flat space, so it is easy to study.

You can recover the full turns from the nudges with the exponential. Since $J \cdot J = -I$, the series for $e^{\theta J}$ splits into the series for cosine (a wave-shaped function of angle) and the series for sine:

$$e^{\theta J} = I + \theta J + \tfrac{\theta^2}{2}J^2 + \tfrac{\theta^3}{6}J^3 + \cdots = \cos\theta \, I + \sin\theta \, J = R(\theta).$$

So the big dial-turns come from the tiny nudges.

> **Try it.** Compute $J^2$ by hand. You should get $-I$. Then compute $J^3 = -J$ and $J^4 = I$, and see how the powers of $J$ cycle like the powers of $i$.

## When order matters

In three dimensions, turns do not commute. Let $R_x$ be a quarter turn about the $x$-axis and $R_z$ a quarter turn about the $z$-axis. Start with the point $(1, 0, 0)$.

- Turn about $z$ first: $(1,0,0) \to (0,1,0)$. Then about $x$: $(0,1,0) \to (0,0,1)$.
- Turn about $x$ first: $(1,0,0)$ stays put. Then about $z$: $(1,0,0) \to (0,1,0)$.

The two orders give $(0,0,1)$ and $(0,1,0)$. So the group of 3D turns, $SO(3)$, is not commutative.

The Lie algebra remembers this through the **bracket** $[X, Y] = XY - YX$. For the three nudge matrices $L_x, L_y, L_z$ of the turns about the three axes, one computes $[L_x, L_y] = L_z$. If the turns commuted, the bracket would always be zero.

The group $SO(3)$ has three independent dials, so it has dimension 3. In general, turns of $n$-dimensional space have dimension $\tfrac{n(n-1)}{2}$.

## More than rotations

Rotations are the best-known example, but not the only one. Stretching the plane by a factor $a > 0$ in one direction is a smooth family. Sliding every point by a shift is another. Together, the invertible $2\times2$ matrices form a Lie group with four dials, the four entries of the matrix.

Lie began in the early 1870s with a goal like Galois's. Galois used groups of swaps to study when equations can be solved. Lie hoped to use smooth symmetry groups to solve equations that describe change, called differential equations.

:::detailed
### Definitions, exponentials and history

**Definition.** A Lie group is a smooth manifold (a space that looks like flat space near each point) that is also a group, such that multiplication and inversion are smooth maps. Examples: $\mathbb R$ under addition, the circle group $SO(2)$, $GL_n(\mathbb R)$ (invertible $n \times n$ real matrices), and $SO(n) = \{A : A^T A = I,\ \det A = 1\}$.

**Lie algebra.** The Lie algebra $\mathfrak g$ of a matrix group $G$ is the set of matrices $X$ with $e^{tX} \in G$ for all real $t$. It is a vector space closed under the bracket $[X, Y] = XY - YX$, and the bracket satisfies $[X,Y] = -[Y,X]$ and the Jacobi identity $[X,[Y,Z]] + [Y,[Z,X]] + [Z,[X,Y]] = 0$. For $SO(n)$ it is the set of skew-symmetric matrices ($X^T = -X$), whose dimension is $\tfrac{n(n-1)}{2}$.

**The matrix exponential.** For a square matrix $X$, $e^X = \sum_{k \ge 0} X^k / k!$. This series always converges. In general $e^{X+Y} \ne e^X e^Y$ unless $X$ and $Y$ commute. The failure is measured by the bracket, which is how the group's non-commutativity shows up in the algebra.

**Explicit generators of $\mathfrak{so}(3)$.** With
$L_x = \begin{pmatrix} 0&0&0\\0&0&-1\\0&1&0 \end{pmatrix}$,
$L_y = \begin{pmatrix} 0&0&1\\0&0&0\\-1&0&0 \end{pmatrix}$,
$L_z = \begin{pmatrix} 0&-1&0\\1&0&0\\0&0&0 \end{pmatrix}$
one finds $[L_x, L_y] = L_z$, $[L_y, L_z] = L_x$ and $[L_z, L_x] = L_y$. A direct multiplication confirms the first: $L_xL_y$ has a single entry 1 in row 2, column 1, and $L_yL_x$ has a single entry 1 in row 1, column 2.

**What the algebra tells you.** Near the identity, the group is determined up to local equivalence by its algebra. Globally the story is subtler: $SU(2)$ and $SO(3)$ have the same Lie algebra but are different groups, as $SU(2)$ is a double cover of $SO(3)$. This is not proved here.

**History caveats.** Lie developed his theory of continuous transformation groups in the 1870s, motivated by differential equations, with Friedrich Engel as a close collaborator. Wilhelm Killing independently found Lie algebras in the 1880s and began their classification, completed by Élie Cartan in his 1894 thesis. The names "Lie group" and "Lie algebra" in their current form are generally credited to later authors, with Weyl's work in the 1920s and 1930s often cited; the early term was "infinitesimal transformation". Dates of the earliest ideas are sometimes given as 1873 and sometimes a little earlier or later.
:::

## Quick check

1. Why does $SO(2)$ have dimension 1? ||| A turn of the plane is fixed by a single number, the angle $\theta$, so there is one dial.
2. Is $SO(3)$ commutative? ||| No. Quarter turns about the $x$-axis and the $z$-axis give different results in different orders.
3. What is the dimension of the group of turns of 4-dimensional space? ||| $\tfrac{4 \cdot 3}{2} = 6$.
`,
  problems: [
    {
      id: "lie-groups-add-angles",
      kind: "numeric",
      level: 1,
      prompt: md`Rotating by $30^\circ$ and then by $40^\circ$ equals a single rotation $R(\theta)$. Find $\theta$ in degrees.`,
      answer: 70,
      unit: "degrees",
      hints: ["Rotations of the plane add their angles."],
      solution: md`In $SO(2)$, $R(\alpha)R(\beta) = R(\alpha + \beta)$, so $\theta = 30 + 40 = 70^\circ$.`,
    },
    {
      id: "lie-groups-dimension-so4",
      kind: "numeric",
      level: 2,
      prompt: md`The group $SO(n)$ of turns of $n$-dimensional space has dimension $\tfrac{n(n-1)}{2}$. Find the dimension of $SO(4)$.`,
      answer: 6,
      hints: ["Put $n = 4$ in the formula."],
      solution: md`$\tfrac{4 \cdot 3}{2} = 6$. This agrees with $SO(2)$ (dimension 1) and $SO(3)$ (dimension 3).`,
    },
    {
      id: "lie-groups-bracket",
      kind: "numeric",
      level: 3,
      prompt: md`Let $X = \begin{pmatrix} 0&1\\0&0 \end{pmatrix}$ and $Y = \begin{pmatrix} 0&0\\1&0 \end{pmatrix}$. Compute $[X,Y] = XY - YX$. What is its top-left entry?`,
      answer: 1,
      hints: ["Compute $XY$ and $YX$ separately.", "$XY = \\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$."],
      solution: md`$XY = \begin{pmatrix}1&0\\0&0\end{pmatrix}$ and $YX = \begin{pmatrix}0&0\\0&1\end{pmatrix}$. So $[X,Y] = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, with top-left entry 1.`,
    },
    {
      id: "lie-groups-exp-entry",
      kind: "symbolic",
      level: 2,
      prompt: md`For $J = \begin{pmatrix} 0&-1\\1&0 \end{pmatrix}$ the matrix exponential is $e^{tJ} = \cos t\,I + \sin t\,J$. Write its top-left entry as a function of $t$.`,
      answer: "cos(t)",
      variables: ["t"],
      hints: ["The top-left entry of $I$ is 1 and that of $J$ is 0."],
      solution: md`The top-left entry of $\cos t\,I + \sin t\,J$ is $\cos t \cdot 1 + \sin t \cdot 0 = \cos t$. In the app's syntax this is cos(t).`,
    },
    {
      id: "lie-groups-commutes",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about turns is correct?`,
      options: [
        "Turns of the plane commute, but turns of 3D space do not.",
        "Turns of the plane and of 3D space both always commute.",
        "Turns of 3D space commute, but turns of the plane do not.",
        "Neither group has an identity move.",
      ],
      correct: 0,
      hints: ["Test two quarter turns about different axes."],
      solution: md`Plane turns just add angles, so order is irrelevant. In 3D, a quarter turn about $z$ then $x$ sends $(1,0,0)$ to $(0,0,1)$, while $x$ then $z$ sends it to $(0,1,0)$. Both groups have an identity move, doing nothing.`,
    },
    {
      id: "lie-groups-power-of-j",
      kind: "choice",
      level: 3,
      prompt: md`With $J = \begin{pmatrix} 0&-1\\1&0 \end{pmatrix}$, what is $J^2$?`,
      options: ["$I$", "$J$", "$-I$", "The zero matrix"],
      correct: 2,
      hints: ["Multiply row by column carefully."],
      solution: md`$J^2 = \begin{pmatrix} 0\cdot0+(-1)\cdot1 & 0\cdot(-1)+(-1)\cdot0 \\ 1\cdot0+0\cdot1 & 1\cdot(-1)+0\cdot0 \end{pmatrix} = \begin{pmatrix} -1&0\\0&-1 \end{pmatrix} = -I$. This is why the exponential series gives cosine and sine.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Plane rotation", tex: "R(\\theta)=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix}" },
      { name: "Matrix exponential", tex: "e^{X}=\\sum_{k\\ge0}\\dfrac{X^k}{k!}" },
      { name: "Exponential of the rotation generator", tex: "e^{\\theta J}=\\cos\\theta\\,I+\\sin\\theta\\,J,\\quad J=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}" },
      { name: "Lie bracket", tex: "[X,Y]=XY-YX" },
      { name: "Dimension of SO(n)", tex: "\\dim SO(n)=\\dfrac{n(n-1)}{2}" },
    ],
    keyIdeas: [
      "A Lie group is a group whose elements vary smoothly, like the angles of a rotation.",
      "The Lie algebra is the set of tiny nudges near the identity, with the bracket measuring non-commutativity.",
      "The exponential turns nudges into group elements.",
      "Rotations are the main example, but Lie groups also include stretches, slides and matrix groups.",
    ],
    pitfalls: [
      "Lie groups are not only rotations; they include any smoothly varying family of symmetries.",
      "The bracket is zero when the group is commutative, but a zero bracket does not mean the group is trivial.",
      "e^{X+Y} equals e^X e^Y only when X and Y commute.",
    ],
  },
  glossary: [
    { term: "Lie group", plain: "A group of moves that can be changed smoothly, like turning a dial to any angle.", definition: "A group that is also a smooth manifold, with multiplication and inversion smooth.", etymology: "Named after the Norwegian mathematician Sophus Lie.", origin: "Lie studied continuous transformation groups from the early 1870s; the name Lie group is a later usage, so its exact coiner is not stated here." },
    { term: "Lie algebra", plain: "The space of tiny nudges near doing nothing, together with a rule that records whether moves commute.", definition: "A vector space with a bracket $[X,Y]$ that is antisymmetric and satisfies the Jacobi identity; the tangent space of a Lie group at the identity.", etymology: "Named after Sophus Lie; algebra is from Arabic al-jabr.", origin: "Early authors said infinitesimal group; the phrase Lie algebra is usually dated to the 1930s." },
    { term: "Lie bracket", plain: "A recipe that takes two nudges and tells how much the order of doing them matters.", definition: "For matrices, $[X,Y] = XY - YX$."},
    { term: "Special orthogonal group", plain: "The group of all turns of space that keep lengths and angles, with no mirror flips.", definition: "$SO(n)$, the real $n \\times n$ matrices $A$ with $A^TA = I$ and $\\det A = 1$.", etymology: "Orthogonal comes from Greek orthos, 'straight, right' + gonia, 'angle'." },
  ],
});
