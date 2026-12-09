import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "three-classical-problems",
  title: "Squaring the Circle, Doubling the Cube, Trisecting the Angle",
  strand: "geometry",
  era: "greece",
  year: -430,
  yearNote: "Hippocrates of Chios and Hippias worked on them in the later 5th century BCE.",
  origin: "Greek geometers",
  prerequisites: ["geometry-basics","irrational-numbers"],
  difficulty: 3,
  summary: "Three construction puzzles that took 2,000 years to settle.",
  minutes: 30,
  objectives: [
    "Explain the three classical construction problems and the tools the rules allow.",
    "Compute the edge, side or angle each problem asks for, and see why it is not a simple fraction of what is given.",
    "Use the reduction to mean proportionals and the idea of constructible lengths to see why the problems were impossible.",
  ],
  lesson: md`
> **In simple words.** Greek geometers set three puzzles that allow only an unmarked ruler and a compass. Draw a square with the same area as a circle. Draw the edge of a cube with double the volume of a cube. Split any angle into three equal parts. Nobody managed it, and in the 1800s these were proved impossible with just those two tools.

## The rules of the game

The Greeks liked drawing with two tools. One is a **straightedge**, a ruler with no marks on it. It can only draw a straight line through two points. The other is a **compass**, which draws a circle with a chosen center and a chosen radius.

You cannot measure with these tools. You can only join points, draw circles, and mark where lines and circles cross. New points come only from those crossings.

The rules are what make the puzzles hard. The analogy is a chair you must build using only a hammer and one kind of nail. If the chair cannot be built, it is the rules that block you, not a lack of cleverness.

## Problem 1: doubling the cube

Start with a cube whose edge is 1. Its volume is $1 \cdot 1 \cdot 1 = 1$. We want a new cube with volume 2. What edge $x$ does it need?

We need $x^3 = 2$. A number that multiplies by itself three times to make 2 is called a cube root, written $\sqrt[3]{2}$. It is about $1.26$. You can check: $1.26^3 = 2.000376$, which is very close to 2.

Notice that doubling the edge is far too much. A cube with edge 2 has volume $2^3 = 8$, which is eight times bigger, not two times.

A famous story says the people of Delos asked the god Apollo how to end a plague. The god told them to double an altar shaped like a cube. The story comes from late writers, and historians do not trust the details. That is why the puzzle is also called the Delian problem.

## Problem 2: trisecting an angle

To trisect an angle means to cut it into three equal angles. Cutting into two equal parts is easy with a compass and straightedge. Cutting into three is not possible for most angles.

Some angles do work. The right angle of 90 degrees can be trisected, because a 30 degree angle can be built from an equilateral triangle. The puzzle asks for a method that works for every angle.

The test case is 60 degrees. Trisecting it would give a 20 degree angle. It looks harmless, yet it turns out to be impossible by these rules.

## Problem 3: squaring the circle

Take a circle of radius 1. Its area is $\pi \cdot 1^2 = \pi \approx 3.14159$. A square with the same area has side $s$, where $s^2 = \pi$.

So $s = \sqrt{\pi} \approx 1.7725$. The puzzle asks you to draw a segment of that exact length with the two tools.

Today "squaring the circle" also means trying something impossible. That comes from this problem.

## What the Greeks did achieve

Hippocrates of Chios, in the later 5th century BCE, studied shapes bounded by circular arcs. One is a crescent, called a **lune of Hippocrates**. He showed that some lunes have exactly the same area as a triangle. This gave hope that the circle might fall too, but it never did.

Hippocrates also made progress on the cube. He showed that doubling it is the same as finding two lengths $x$ and $y$ that sit between $a$ and $2a$ in a chain of equal ratios:

$$\frac{a}{x} = \frac{x}{y} = \frac{y}{2a}.$$

Each step multiplies by the same factor $r$, and after three steps you reach $2a$ from $a$. So $r^3 = 2$. The edge needed is $x = ar = a\sqrt[3]{2}$.

> **Try it.** Take a cube with edge 3. What edge does a cube of twice the volume need? Compute $3\sqrt[3]{2}$. You should get about 3.78. Check by cubing: $3.78^3$ is close to 54, which is twice 27.

Hippias, also in the later 5th century BCE, invented a curve called the **quadratrix of Hippias**. Later geometers used it to trisect any angle and to square the circle. It is not drawn with a compass and straightedge alone, so the rules are broken. That is the point: with extra tools, the Greeks did solve them.

## Why they are impossible with those tools

The proof came more than 2,000 years later. The idea is to ask which lengths the two tools can make from a starting length 1. Each new length comes from solving a straight line against a circle. That only ever involves adding, subtracting, multiplying, dividing and taking square roots.

The cube root of 2 is not like that. It needs a cube root, a different kind of step. Pierre Wantzel proved in 1837 that it cannot be built, and that a general angle cannot be trisected. Ferdinand von Lindemann proved in 1882 that $\pi$ is transcendental, which means it solves no equation made from whole numbers and powers of $x$. This ends the squaring of the circle.

:::detailed
### The algebra of constructible lengths

Place the starting points at $(0,0)$ and $(1,0)$. A length is constructible when it can be reached by finitely many straightedge and compass steps. The set of constructible numbers is closed under $+$, $-$, $\times$, $\div$ and $\sqrt{\ }$. Every constructible number lies in a tower of fields, each step extending the last by a square root. So the degree of a constructible number over $\mathbb{Q}$ (the least degree of a rational polynomial with that number as a root) is a power of 2.

**Doubling the cube.** The number $\sqrt[3]{2}$ is a root of $x^3 - 2$, which has no rational root and is therefore irreducible over $\mathbb{Q}$. Its degree is 3, not a power of 2. So it is not constructible.

**Trisection.** Use the identity $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$. For $\theta = 20^\circ$, $\cos 60^\circ = \tfrac12$, so $c = \cos 20^\circ$ satisfies $4c^3 - 3c = \tfrac12$. With $y = 2c$ this becomes $y^3 - 3y - 1 = 0$. The only possible rational roots are $\pm1$, and neither works: $1 - 3 - 1 = -3$ and $-1 + 3 - 1 = 1$. So the cubic is irreducible, $\cos 20^\circ$ has degree 3, and a $20^\circ$ angle cannot be built. Since $60^\circ$ can be built, a general angle cannot be trisected.

**Squaring the circle.** If $\sqrt{\pi}$ could be built, then $\pi$ would be algebraic (a root of a polynomial with rational coefficients). Lindemann's 1882 theorem says $\pi$ is not, so the circle cannot be squared. His proof extended work of Hermite, who proved in 1873 that $e$ is transcendental.

### History and caveats

Hippocrates of Chios is credited with the reduction to two mean proportionals and with the quadrature of certain lunes, around the later 5th century BCE. We know these only through later writers such as Simplicius, who quoted Eudemus, so details are uncertain. Dates for Hippias are likewise approximate.

Quadratrix: Hippias's curve is generated by two moving lines, one turning and one sliding. Dinostratus, a later geometer, showed it gives the squaring of the circle, hence the name. We cannot say exactly who first used it for trisection.

Other tools solve the problems. Archimedes is credited with trisecting an angle using a straightedge with two marks on it, a method called *neusis*. Menaechmus used conic sections for the cube (see the next topic). Origami can also solve the cube and trisection problems.

### Gauss and Wantzel

Gauss showed in 1796 that a regular 17-sided polygon can be constructed. In his 1801 book he stated, without a full proof, which regular polygons can be built. Wantzel in 1837 gave the first complete proofs for the cube and for angle trisection, and also supplied the missing half of Gauss's claim.
:::

## Quick check

1. A cube has volume 1. A new cube has volume 2. Is its edge 2, or smaller? ||| It is smaller. An edge of 2 gives volume 8. The needed edge is the cube root of 2, about 1.26.
2. What area does a square need to square a circle of radius 1? ||| The same as the circle: $\pi \approx 3.14$. Its side is $\sqrt{\pi} \approx 1.77$.
3. Are the three problems impossible with every tool? ||| No. They are impossible only with an unmarked straightedge and compass. Curves like the quadratrix, or a marked ruler, solve them.
`,
  problems: [
    {
      id: "three-classical-problems-double-edge",
      kind: "numeric",
      level: 1,
      prompt: md`You double the edge of a cube. How many times bigger does its volume become?`,
      answer: 8,
      hints: ["The volume is edge times edge times edge.", "Doubling the edge multiplies the volume by $2 \\cdot 2 \\cdot 2$."],
      solution: md`If the edge is $e$, the volume is $e^3$. With edge $2e$ the volume is $(2e)^3 = 8e^3$, so it is 8 times bigger.`,
    },
    {
      id: "three-classical-problems-cube-edge",
      kind: "numeric",
      level: 2,
      prompt: md`A cube has edge 3. A new cube must have exactly twice its volume. What edge does it need? Round to two decimal places.`,
      answer: 3.78,
      tolerance: 0.01,
      hints: ["The old volume is $3^3 = 27$.", "The new edge $x$ satisfies $x^3 = 54$.", "The edge is $3\\sqrt[3]{2}$."],
      solution: md`The new volume is $2 \cdot 27 = 54$, so $x = \sqrt[3]{54} = 3\sqrt[3]{2} \approx 3 \cdot 1.25992 = 3.7798$, which rounds to $3.78$.`,
    },
    {
      id: "three-classical-problems-circle-square-side",
      kind: "numeric",
      level: 2,
      prompt: md`A circle has radius 2. A square has the same area. What is the side of the square? Round to two decimal places.`,
      answer: 3.54,
      tolerance: 0.01,
      hints: ["The circle area is $\\pi r^2$.", "Set $s^2$ equal to that area and take the square root."],
      solution: md`The area is $\pi \cdot 2^2 = 4\pi$. Then $s = \sqrt{4\pi} = 2\sqrt{\pi} \approx 2 \cdot 1.77245 = 3.5449$, which rounds to $3.54$.`,
    },
    {
      id: "three-classical-problems-lindemann",
      kind: "choice",
      level: 2,
      prompt: md`Lindemann's 1882 proof that $\pi$ is transcendental settled which classical problem?`,
      options: ["Trisecting an angle", "Squaring the circle", "Doubling the cube", "Bisecting an angle"],
      correct: 1,
      hints: ["Think about which problem involves the number $\\pi$."],
      solution: md`Squaring a circle of radius 1 needs a length $\sqrt{\pi}$. If that were constructible, $\pi$ would be algebraic. Lindemann showed it is not, so the circle cannot be squared. Doubling the cube and trisection were settled earlier by Wantzel (1837), and bisecting is easy.`,
    },
    {
      id: "three-classical-problems-mean-prop",
      kind: "symbolic",
      level: 3,
      prompt: md`Hippocrates reduced doubling the cube to finding $x$ and $y$ with $\dfrac{a}{x} = \dfrac{x}{y} = \dfrac{y}{2a}$. Write $x^3$ in terms of $a$.`,
      answer: "2*a^3",
      variables: ["a"],
      hints: ["Call the common ratio $r$, so $x = ar$ and $y = ar^2$.", "Then $2a = ar^3$, which gives $r^3 = 2$."],
      solution: md`Let $\dfrac{x}{a} = r$. Then $y = xr = ar^2$ and $2a = yr = ar^3$, so $r^3 = 2$. Hence $x^3 = a^3r^3 = 2a^3$.`,
    },
    {
      id: "three-classical-problems-which-tools",
      kind: "choice",
      level: 1,
      prompt: md`Which statement about the three classical problems is correct?`,
      options: [
        "They were proved impossible for any possible tool.",
        "The Greeks solved all three with a straightedge and compass.",
        "They were proved impossible in ancient Greece by Euclid.",
        "They are impossible with an unmarked straightedge and a compass, but solvable with other tools.",
      ],
      correct: 3,
      hints: ["The impossibility depends on the tools allowed."],
      solution: md`The proofs (Wantzel 1837, Lindemann 1882) apply only to an unmarked straightedge and compass. Curves such as the quadratrix, conic sections and a marked ruler solve them, and the proofs came more than 2,000 years after the puzzles began.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Doubled cube edge", tex: "x = a\\sqrt[3]{2} \\approx 1.2599\\,a", note: "Needed edge for twice the volume." },
      { name: "Squared circle side", tex: "s = \\sqrt{\\pi}\\, r \\approx 1.7725\\,r", note: "Side of a square with the area of a circle of radius r." },
      { name: "Triple-angle identity", tex: "\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta" },
      { name: "Hippocrates' reduction", tex: "\\frac{a}{x} = \\frac{x}{y} = \\frac{y}{2a} \\;\\Rightarrow\\; x^3 = 2a^3" },
    ],
    keyIdeas: [
      "The three problems use only an unmarked straightedge and a compass.",
      "They are impossible under those rules, but solvable with other tools or curves.",
      "A constructible length has degree a power of 2 over the rationals; the cube root of 2 has degree 3.",
      "The proofs came in 1837 (Wantzel) and 1882 (Lindemann), not in antiquity.",
    ],
    pitfalls: [
      "Doubling the edge multiplies the volume by 8, not 2.",
      "Impossible does not mean the numbers do not exist; $\\sqrt[3]{2}$ and $\\sqrt{\\pi}$ are real lengths that these tools cannot draw.",
      "Some angles, such as 90 degrees, can be trisected; the puzzle asks for every angle.",
    ],
  },
  glossary: [
    { term: "straightedge", plain: "A ruler with no markings, used only to draw straight lines through two points.", definition: "In Greek geometry, an unmarked ruler. With a compass it is the only tool allowed for constructions.", etymology: "English: a plain edge that is straight." },
    { term: "Delian problem", plain: "The puzzle of doubling the volume of a cube using only a straightedge and compass.", definition: "The problem of constructing the edge of a cube with twice the volume of a given cube.", etymology: "From Delos, the Greek island in a late legend where the problem was set by an oracle.", origin: "The Delos story appears in later writers; the problem itself was studied in the later 5th century BCE." },
    { term: "lune of Hippocrates", plain: "A crescent shape between two circular arcs that has the same area as a triangle.", definition: "A region bounded by two circular arcs whose area Hippocrates of Chios could compute exactly.", etymology: "Latin luna, 'moon'.", origin: "Hippocrates of Chios, later 5th century BCE, as reported by later writers." },
    { term: "quadratrix", plain: "A curve that Hippias made to trisect any angle, and that was later used to square the circle.", definition: "A curve traced by the meeting of a rotating line and a sliding line, used to divide angles and to square the circle.", etymology: "Latin quadrare, 'to make square'.", origin: "Invented by Hippias of Elis in the later 5th century BCE; Dinostratus later used it to square the circle." },
  ],
});
