import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "tensor-calculus",
  title: "Tensor Calculus",
  strand: "geometry",
  era: "rigor",
  year: 1900,
  yearNote: "Ricci and Levi-Civita, 1900.",
  origin: "Ricci, Levi-Civita",
  prerequisites: ["riemannian-geometry","vector-spaces"],
  difficulty: 5,
  summary: "The language of general relativity.",
  minutes: 35,
  objectives: [
    "Explain why a tensor is a quantity that stays the same when you relabel points of space.",
    "Compute how components change under a change of coordinates and check that a contraction stays fixed.",
    "Use a metric to find the squared length of a small displacement in polar coordinates.",
  ],
  lesson: md`
> **In simple words.** A tensor is a quantity whose meaning stays the same, whichever way you label the points of space. Its numbers change when you change the labelling, but they change by exact rules. Ricci and Levi-Civita built a system of these rules in 1900. It lets you write a law of nature once, in a form that works everywhere.

## Labels are not the thing

Imagine a temperature. You can write it in Celsius or in Fahrenheit. The numbers are different, but the hotness is the same. A good law of physics should not care which scale you used.

Space has the same issue. To describe a point you pick **coordinates**, which are numbers that say where the point is. You could use a grid of squares, or distance and angle from a centre (polar coordinates), or a stretched grid. Different people can label the same point in different ways.

Nature does not depend on the labelling. So the best laws are written with quantities that keep their meaning when you relabel. These quantities are called **tensors**. Their numbers (the components) change from one labelling to another, but by fixed rules, so everyone can translate and agree.

## Two kinds of arrows

Start with a simple relabelling: change from metres to centimetres.

**A displacement.** You walk $2$ metres east. In metres the east component is $2$. In centimetres it is $200$. The number got *bigger* by a factor of $100$ when the unit got smaller. Quantities like this are called **contravariant** (their components change opposite to the grid spacing).

**A slope.** A heater makes the temperature rise by $3$ degrees per metre going east. In degrees per centimetre that is $0.03$. The number got *smaller* by a factor of $100$. Quantities like this are called **covariant** (their components change along with the grid spacing).

Now combine them. Walk $2$ metres east in a place where the temperature rises $3$ degrees per metre. The temperature change is $3 \times 2 = 6$ degrees. In centimetres it is $0.03 \times 200 = 6$ degrees. The same answer, because one factor of $100$ cancels the other.

This is the key trick. Pair a covariant quantity with a contravariant one and sum over matching positions. The result is a plain number that every labelling agrees on.

## Indices and the summation habit

In more than one direction we write components with small numbers called indices. A displacement has components $v^1, v^2, \dots$ with the index up. A slope has components $w_1, w_2, \dots$ with the index down. The pairing above is

$$w_i v^i = w_1 v^1 + w_2 v^2 + \cdots.$$

The habit, due to Einstein, is to leave out the sum sign whenever an index appears once up and once down. This is called the summation convention.

**Worked example.** Let $w = (4, -1)$ and $v = (2, 6)$. Then $w_i v^i = 4\cdot 2 + (-1)\cdot 6 = 8 - 6 = 2$. If we relabel by doubling the first coordinate's unit, $v$ becomes $(1, 6)$ and $w$ becomes $(8, -1)$. Check: $8\cdot 1 + (-1)\cdot 6 = 2$. The same.

## Measuring length: the metric

How do we measure the length of a small step? In ordinary flat coordinates, with step sizes $dx$ and $dy$, the squared length is $dx^2 + dy^2$. In other coordinates the recipe changes. The recipe is packaged in a table of numbers called the **metric** (a rule for measuring lengths and angles), written $g_{ij}$:

$$ds^2 = g_{ij}\, dx^i\, dx^j.$$

In polar coordinates $(r, \theta)$, where $\theta$ is measured in radians, the recipe is

$$ds^2 = dr^2 + r^2\, d\theta^2.$$

**Worked example.** At $r = 2$, take a small step with $dr = 0.1$ and $d\theta = 0.05$. Then

$$ds^2 = 0.1^2 + 2^2 \cdot 0.05^2 = 0.01 + 0.01 = 0.02,$$

so $ds = \sqrt{0.02} \approx 0.141$. We can check this in flat grid coordinates. Starting from $(2, 0)$, the radial step moves $0.1$ along $x$, and the angular step moves about $2 \times 0.05 = 0.1$ along $y$. The length is $\sqrt{0.1^2 + 0.1^2} = \sqrt{0.02}$. It matches.

The length of the step is a tensor-style quantity: the number $ds^2$ is the same in every labelling, even though $dr$, $d\theta$ and the factor $r^2$ are labelling-dependent.

## Why this mattered

Around 1900 two Italians, Gregorio Ricci-Curbastro and his student Tullio Levi-Civita, published a method for writing geometry in this way. They called it the *absolute differential calculus*. Here differential means built on tiny changes, and absolute means free of any chosen coordinates. It built on Bernhard Riemann's idea of curved spaces and on work by Elwin Christoffel.

On a curved surface there is no single natural grid. A tool that works in every labelling was exactly what Albert Einstein needed. Around 1912 to 1915 he learned this method, with help from his friend Marcel Grossmann. He used it to state general relativity, the idea that gravity is the curvature of space and time.

> **Try it.** Change the polar example above to $r = 4$ with the same steps $dr = 0.1$ and $d\theta = 0.05$. Compute $ds^2$ before you check it against the flat grid: radial part $0.01$, angular part $(4 \times 0.05)^2$.

:::detailed
### A closer look

**Definition by transformation.** Let $x^i$ and $\tilde x^{j}$ be two coordinate systems on the same region. A *contravariant vector* has components that transform as $\tilde v^{j} = \dfrac{\partial \tilde x^{j}}{\partial x^i}\, v^i$. A *covector* transforms as $\tilde w_j = \dfrac{\partial x^i}{\partial \tilde x^{j}}\, w_i$. A tensor of type $(p, q)$ has $p$ upper and $q$ lower indices, each transforming this way. The contraction $w_i v^i$ is unchanged because $\dfrac{\partial x^i}{\partial \tilde x^{j}}\dfrac{\partial \tilde x^{j}}{\partial x^k} = \delta^i_k$ (the identity, which is $1$ when $i=k$ and $0$ otherwise).

**Metric and raising indices.** A (pseudo-)Riemannian metric is a symmetric tensor $g_{ij}$ that is invertible at each point, with inverse $g^{ij}$. It converts between upper and lower indices: $v_i = g_{ij} v^j$. For polar coordinates $g_{rr} = 1$, $g_{\theta\theta} = r^2$, others zero.

**Differentiating tensors.** The ordinary partial derivative of a vector field is not a tensor, because the transformation coefficients change from point to point. The fix is the *covariant derivative*, $\nabla_k v^i = \partial_k v^i + \Gamma^i_{kj} v^j$, where the Christoffel symbols (Christoffel, 1869) are $\Gamma^i_{kj} = \tfrac12 g^{il}(\partial_k g_{lj} + \partial_j g_{lk} - \partial_l g_{kj})$. In polar coordinates the nonzero ones are $\Gamma^r_{\theta\theta} = -r$ and $\Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = 1/r$. They are not tensor components, since they vanish in Cartesian coordinates but not in polar ones.

**Curvature.** The Riemann tensor $R^i{}_{jkl}$ measures the failure of covariant derivatives to commute. Contracting gives the Ricci tensor $R_{jl} = R^i{}_{jil}$ and the scalar curvature $R = g^{jl}R_{jl}$. The full Riemann tensor (not the scalar alone) vanishes identically exactly when the metric is locally flat. Einstein's field equations are $R_{\mu\nu} - \tfrac12 R\, g_{\mu\nu} + \Lambda g_{\mu\nu} = \dfrac{8\pi G}{c^4} T_{\mu\nu}$.

**What is not proved here.** This lesson does not prove that the covariant derivative is a tensor, or the Bianchi identities. It also does not treat tensors on a general manifold via charts and overlaps, which is the modern setting.

**History caveats.** Ricci's work began in the 1880s and 1890s, and the 1900 joint paper (published in the *Mathematische Annalen*, "Méthodes de calcul différentiel absolu et leurs applications") is the standard reference. The word "tensor" in its modern sense is usually credited to Woldemar Voigt (1898, for crystal physics); Hamilton used the word earlier in a different sense. The name "tensor calculus" became common after Einstein's 1916 work. I do not give exact dates for Einstein's learning of the method beyond the broad range stated above.
:::

## Quick check

1. A slope is $5$ degrees per metre. What is it in degrees per centimetre? ||| $0.05$ degrees per centimetre, because the covariant number shrinks by $100$.
2. Let $w = (3, 2)$ and $v = (1, 4)$. Compute $w_i v^i$. ||| $3\cdot 1 + 2 \cdot 4 = 11$.
3. Why is a tensor not just a table of numbers? ||| The table only shows how it looks in one labelling. The tensor is the thing that stays the same, with its numbers changing by fixed rules.
`,
  problems: [
    {
      id: "tensor-calculus-slope-units",
      kind: "numeric",
      level: 1,
      prompt: md`A temperature rises $5$ degrees per metre. Express the slope in degrees per centimetre.`,
      answer: 0.05,
      hints: ["There are $100$ centimetres in a metre.", "A covariant number shrinks when the unit gets smaller."],
      solution: md`In one centimetre the temperature rises $\tfrac{5}{100} = 0.05$ degrees. So the slope is $0.05$ degrees per centimetre.`,
    },
    {
      id: "tensor-calculus-contraction",
      kind: "numeric",
      level: 1,
      prompt: md`Let $w = (4, -1)$ be a covector and $v = (2, 6)$ a vector. Compute $w_i v^i$.`,
      answer: 2,
      hints: ["Multiply matching entries and add."],
      solution: md`$w_i v^i = 4\cdot 2 + (-1)\cdot 6 = 8 - 6 = 2$.`,
    },
    {
      id: "tensor-calculus-polar-ds2",
      kind: "numeric",
      level: 2,
      prompt: md`In polar coordinates $ds^2 = dr^2 + r^2\,d\theta^2$. At $r = 3$ take $dr = 0.2$ and $d\theta = 0.1$. Find $ds^2$.`,
      answer: 0.13,
      hints: ["Square each step.", "Remember to multiply the angular part by $r^2 = 9$."],
      solution: md`$ds^2 = 0.2^2 + 3^2 \cdot 0.1^2 = 0.04 + 9\cdot 0.01 = 0.04 + 0.09 = 0.13$.`,
    },
    {
      id: "tensor-calculus-sphere-metric",
      kind: "symbolic",
      level: 3,
      prompt: md`On a unit sphere, at colatitude $t$ (the angle from the north pole), a small step has squared length $ds^2 = d\theta^2 + \sin^2 t \, d\varphi^2$. Here $d\theta$ is the step in colatitude and $d\varphi$ the step in longitude. Write $ds^2$ for a colatitude step $a$ and a longitude step $b$.`,
      answer: "a^2+sin(t)^2*b^2",
      variables: ["a", "b", "t"],
      hints: ["Replace $d\\theta$ by $a$ and $d\\varphi$ by $b$.", "Write $\\sin^2 t$ as $\\sin(t)^2$."],
      solution: md`Substituting gives $ds^2 = a^2 + \sin^2 t \cdot b^2$.`,
    },
    {
      id: "tensor-calculus-what-is-tensor",
      kind: "choice",
      level: 2,
      prompt: md`Which statement best describes a tensor?`,
      options: [
        "Any table of numbers with several rows and columns.",
        "A vector pointing in a curved direction.",
        "A quantity whose components change by fixed rules under a change of coordinates, so that the quantity itself is unchanged.",
        "A number that is the same in every coordinate system, with no components.",
      ],
      correct: 2,
      hints: ["The explainer's slogan: the table is how it looks in one labelling, the tensor is the thing that stays."],
      solution: md`A tensor is defined by how its components change under relabelling. A bare table of numbers has no such rule. A single number the same everywhere is a special case (a scalar), but not the whole idea.`,
    },
    {
      id: "tensor-calculus-scaling-direction",
      kind: "choice",
      level: 3,
      prompt: md`A coordinate grid is changed so that every unit of length becomes $10$ times smaller. How do the components of a displacement and of a slope (gradient) change?`,
      options: [
        "Displacement components are multiplied by $10$, and slope components are divided by $10$.",
        "Both are multiplied by $10$.",
        "Displacement components are divided by $10$, and slope components are multiplied by $10$.",
        "Neither changes.",
      ],
      correct: 0,
      hints: ["A smaller unit means more units for the same walk.", "The slope per unit shrinks when the unit shrinks."],
      solution: md`The same walk takes $10$ times as many small units, so displacement components are multiplied by $10$. The change per unit is $10$ times smaller, so slope components are divided by $10$. Their product stays fixed.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Contraction (summation convention)", tex: "w_i v^i = \\sum_i w_i v^i" },
      { name: "Squared length from a metric", tex: "ds^2 = g_{ij}\\,dx^i\\,dx^j" },
      { name: "Polar coordinates metric", tex: "ds^2 = dr^2 + r^2\\,d\\theta^2" },
      { name: "Covariant derivative of a vector", tex: "\\nabla_k v^i = \\partial_k v^i + \\Gamma^i_{kj} v^j" },
    ],
    keyIdeas: [
      "A tensor keeps its meaning when coordinates are relabelled, while its components change by fixed rules.",
      "Upper-index and lower-index components change in opposite ways, so pairing them gives a number every labelling agrees on.",
      "The metric g tells you how to measure lengths in any coordinates.",
      "Ricci and Levi-Civita (1900) built the system, and Einstein used it for general relativity.",
    ],
    pitfalls: [
      "A tensor is not just an array of numbers. The array depends on the coordinates and the tensor does not.",
      "Do not forget the factor r squared in the angular part of the polar metric.",
      "Partial derivatives of vector components are not tensors in curved or curvilinear coordinates. You need the covariant derivative.",
    ],
  },
  glossary: [
    { term: "tensor", plain: "A quantity whose numbers change by exact rules when you relabel space, while the quantity itself stays the same.", definition: "A multilinear object whose components transform by products of Jacobian matrices, one factor for each index.", etymology: "From Latin tendere, 'to stretch'; Latin tensor means 'that which stretches'.", origin: "Usually credited in its modern sense to Woldemar Voigt (1898); it became standard after Einstein's work of the 1910s." },
    { term: "metric tensor", plain: "The rule that tells you how long a small step is in any coordinates.", definition: "A symmetric, invertible tensor $g_{ij}$ with $ds^2 = g_{ij}\\,dx^i dx^j$.", origin: "Riemann's lecture of 1854 introduced the idea; Ricci and Levi-Civita gave it tensor form." },
    { term: "summation convention", plain: "A habit of adding over any index that appears once up and once down.", definition: "When an index is repeated, once as a subscript and once as a superscript, a sum over all its values is understood.", origin: "Introduced by Albert Einstein around 1916." },
    { term: "covariant derivative", plain: "A way of taking a rate of change that still gives a tensor in curved coordinates.", definition: "The derivative $\\nabla_k v^i = \\partial_k v^i + \\Gamma^i_{kj}v^j$, which corrects the partial derivative using Christoffel symbols.", origin: "Developed from Christoffel's 1869 work by Ricci and Levi-Civita." },
  ],
});
