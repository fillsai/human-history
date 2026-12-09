import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "linear-programming",
  title: "Linear Programming",
  strand: "computation",
  era: "modern",
  year: 1947,
  yearNote: "Dantzig's simplex method, 1947; Kantorovich earlier (1939).",
  origin: "George Dantzig",
  prerequisites: ["matrices-linear-algebra"],
  difficulty: 3,
  summary: "Optimisation under linear constraints.",
  minutes: 30,
  objectives: [
    "Explain what a linear program is and why its best answer sits at a corner.",
    "Compute the best value of a small two-variable problem by checking corners.",
    "Use a shadow price to say what one extra unit of a resource is worth.",
  ],
  lesson: md`
> **In simple words.** Linear programming finds the best result when you have limits on your resources. Every limit and every goal is a straight-line rule. The best answer always sits at a corner of the region the limits allow, so you only need to check corners.

## A baker with limits

A baker makes cakes and pies. A cake needs 1 hour in the oven, uses 3 cups of flour and earns 3 dollars. A pie needs 2 hours, uses 1 cup of flour and earns 4 dollars. The day has 10 oven hours and 15 cups of flour.

Let $x$ be the number of cakes and $y$ the number of pies. The baker wants the most money, which is $3x + 4y$. This is the **objective** (the quantity you want to make as large or small as possible).

The limits are

$$x + 2y \le 10 \ \text{(oven hours)},\qquad 3x + y \le 15 \ \text{(flour)},\qquad x \ge 0,\ y \ge 0.$$

These are the **constraints** (the rules you must obey). Each one is "a straight-line expression is at most a number". That is what **linear** means here: no squares, no products of $x$ and $y$.

## The allowed region

Draw the plane with $x$ along the bottom and $y$ up the side. Each constraint cuts the plane along a straight line and keeps one side. What is left is the **feasible region** (all the choices that obey every rule).

For the baker it is a four-sided shape. Its corners are:

- $(0,0)$: bake nothing.
- $(5,0)$: only cakes. Flour limits this, since $3 \cdot 5 = 15$.
- $(0,5)$: only pies. The oven limits this, since $2 \cdot 5 = 10$.
- $(4,3)$: both limits are used up. Check: $4 + 2\cdot 3 = 10$ and $3\cdot 4 + 3 = 15$.

## Why corners are enough

Money is $3x + 4y$. Pick a target, say 12 dollars. The choices that earn exactly 12 form a straight line. Aim for more money and the line slides sideways, parallel to itself.

Slide the line as far as it can go while it still touches the allowed region. It must leave the region at a corner, or along a whole edge that includes corners. So some corner is always at least as good as any other point.

Compute the profit at each corner:

$$(0,0)\to 0,\quad (5,0)\to 15,\quad (0,5)\to 20,\quad (4,3)\to 12 + 12 = 24.$$

The best plan is 4 cakes and 3 pies, earning 24 dollars.

> **Try it.** You have 10 oven hours. A cake takes 1 hour and earns 3 dollars. A pie takes 2 hours and earns 4 dollars. There is no flour limit. What is the most you can earn? (A cake earns 3 dollars per hour, a pie only 2.)

## The simplex idea

With 2 variables you can draw the picture. With 1000 variables you cannot, but the same fact holds: a best answer sits at a corner. The number of corners can be astronomically large, so checking all of them is hopeless.

In 1947 George Dantzig had a better idea, the **simplex method**. Start at one corner. Look at the edges leaving it. Walk along an edge that improves the objective, to the next corner. Repeat. When no edge improves things, you have found the best corner. In practice this takes far fewer steps than there are corners.

The word "programming" here means planning or scheduling, as in a military "program" of supplies and training. It has nothing to do with writing code.

:::detailed
### The general form

A linear program in standard inequality form is: maximise $c^{\mathsf T}x$ subject to $Ax\le b$ and $x\ge0$, where $A$ is an $m\times n$ matrix, $b\in\mathbb R^m$ and $c\in\mathbb R^n$. The feasible set $\{x: Ax\le b,\ x\ge 0\}$ is an intersection of half-spaces, a convex polyhedron. Three things can happen: the problem is infeasible (no point obeys all constraints), it is unbounded (the objective can be made as large as you like), or it has an optimal value that is attained.

**Fundamental theorem.** If the feasible set has at least one corner (as it does when $x\ge0$ is imposed) and the optimal value is finite, then it is attained at a corner. The proof moves from any optimal point along a direction that keeps the objective constant until a new constraint becomes tight, repeating until the point is a corner.

### Duality and shadow prices

To every program there is a dual. For the baker the dual is: minimise $10u + 15v$ subject to $u + 3v \ge 3$, $2u + v \ge 4$, $u,v \ge 0$. Here $u$ is a price per oven hour and $v$ a price per cup of flour. At the optimum both baker's constraints are tight, so both dual constraints are tight too:

$$u + 3v = 3,\qquad 2u + v = 4 \ \Rightarrow\ v = 0.4,\ u = 1.8.$$

The dual value is $10(1.8) + 15(0.4) = 18 + 6 = 24$, equal to the primal optimum. This equality is **strong duality**. The numbers $u=1.8$ and $v=0.4$ are shadow prices: one extra oven hour is worth about 1.80 dollars to the baker (as long as the best corner keeps the same shape), and one extra cup of flour about 0.40 dollars.

### Complexity

The simplex method is fast on nearly all practical problems, but Klee and Minty showed in 1972 that some inputs force it through exponentially many corners with the usual pivot rules. Khachiyan's ellipsoid method (1979) was the first proof that linear programs can be solved in polynomial time. Karmarkar's interior point method (1984) was both polynomial and practical. If you demand that the unknowns be whole numbers (integer programming), the problem becomes much harder in general.

### History and credit

Dantzig developed the simplex method in 1947 while working on planning problems for the United States Air Force. Leonid Kantorovich had formulated linear programs for production planning and given a solution method in 1939, but his work was little known in the West for years. Kantorovich and Tjalling Koopmans shared the 1975 Nobel Prize in Economics, with the citation referring to the optimal allocation of resources. The name "linear programming" is often credited to Koopmans around 1948, though accounts of who first chose the phrase differ. Von Neumann's work on duality, discussed with Dantzig in 1947, was closely related.
:::

## Quick check

1. In the baker's problem, what profit does the corner $(5,0)$ give? ||| $3\cdot 5 + 4\cdot 0 = 15$ dollars.
2. Why is it enough to test only the corners? ||| The profit lines slide parallel to each other, so the last point touched by the sliding line is a corner (or an edge that includes corners).
3. Does "programming" in linear programming mean writing computer code? ||| No. It comes from an older meaning of planning or scheduling.
`,
  problems: [
    {
      id: "linear-programming-baker-best",
      kind: "numeric",
      level: 1,
      prompt: md`A baker maximises $3x + 4y$ subject to $x + 2y \le 10$, $3x + y \le 15$, $x \ge 0$, $y \ge 0$. The corners of the feasible region are $(0,0)$, $(5,0)$, $(0,5)$ and $(4,3)$. What is the maximum profit?`,
      answer: 24,
      unit: "dollars",
      hints: ["Compute $3x + 4y$ at each corner.", "Take the largest value."],
      solution: md`The values are $0$, $15$, $20$ and $3\cdot4+4\cdot3 = 24$. The largest is 24, at $(4,3)$.`,
    },
    {
      id: "linear-programming-objective-formula",
      kind: "symbolic",
      level: 1,
      prompt: md`Cakes earn 3 dollars each and pies earn 4 dollars each. If the baker makes $x$ cakes and $y$ pies, write the total profit as an expression in $x$ and $y$.`,
      answer: "3*x+4*y",
      variables: ["x", "y"],
      hints: ["Multiply each count by its profit and add."],
      solution: md`The profit is $3x + 4y$.`,
    },
    {
      id: "linear-programming-where-optimum",
      kind: "choice",
      level: 2,
      prompt: md`For a linear program whose feasible region has corners and whose best value is finite, where is a best answer always found?`,
      options: [
        "At the centre of the feasible region",
        "At a point where every variable is equal",
        "At a corner of the feasible region",
        "At a point where the objective is 0",
      ],
      correct: 2,
      hints: ["Think of sliding a straight profit line across the region."],
      solution: md`The objective is linear, so its level lines are parallel straight lines. The last point the sliding line touches is a corner (or an edge with corners at its ends). So some corner is optimal.`,
    },
    {
      id: "linear-programming-corner-check",
      kind: "numeric",
      level: 2,
      prompt: md`Maximise $2x + 5y$ subject to $x + y \le 8$, $x \le 6$, $y \le 5$, $x \ge 0$, $y \ge 0$. The corners are $(0,0)$, $(6,0)$, $(6,2)$, $(3,5)$ and $(0,5)$. Find the maximum.`,
      answer: 31,
      hints: ["Evaluate $2x+5y$ at all five corners.", "The corner $(3,5)$ uses up both $x+y\\le 8$ and $y \\le 5$."],
      solution: md`The values are $0$, $12$, $12+10=22$, $6+25=31$ and $25$. The maximum is 31, at $(3,5)$.`,
    },
    {
      id: "linear-programming-min-cost",
      kind: "numeric",
      level: 3,
      prompt: md`Minimise the cost $2x + 3y$ subject to $x + y \ge 4$, $x + 3y \ge 6$, $x \ge 0$, $y \ge 0$. The region is unbounded, with corners $(0,4)$, $(3,1)$ and $(6,0)$. What is the minimum cost?`,
      answer: 9,
      hints: ["For a minimum with positive costs, check the corners.", "Find $(3,1)$ by solving $x+y=4$ and $x+3y=6$."],
      solution: md`The costs are $2\cdot0+3\cdot4 = 12$, $2\cdot3+3\cdot1 = 9$ and $2\cdot6+3\cdot0 = 12$. The minimum is 9, at $(3,1)$. Because both cost coefficients are positive, cost grows as you move out along the unbounded directions, so no cost lower than 9 exists there.`,
    },
    {
      id: "linear-programming-shadow-price",
      kind: "numeric",
      level: 3,
      prompt: md`In the baker's problem the shadow price of an oven hour is 1.8 dollars. As long as the best corner keeps the same shape, by how many dollars does the best profit rise if the baker gets 2 extra oven hours?`,
      answer: 3.6,
      hints: ["The shadow price is the gain per extra unit of the resource."],
      solution: md`Each extra oven hour adds 1.8 dollars. Two extra hours add $2\times1.8 = 3.6$ dollars. (Check: with 12 hours the best corner is where $x+2y=12$ and $3x+y=15$, which is $(3.6, 4.2)$, and the profit is $10.8 + 16.8 = 27.6 = 24 + 3.6$.)`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Standard form", tex: "\\max\\ c^{\\mathsf T}x\\quad\\text{subject to}\\quad Ax\\le b,\\ x\\ge 0" },
      { name: "Baker's example", tex: "\\max\\ 3x+4y\\ \\text{ s.t. }\\ x+2y\\le10,\\ 3x+y\\le15,\\ x,y\\ge0" },
      { name: "Dual of the standard form", tex: "\\min\\ b^{\\mathsf T}u\\quad\\text{subject to}\\quad A^{\\mathsf T}u\\ge c,\\ u\\ge 0" },
    ],
    keyIdeas: [
      "Linear objective plus linear limits means the allowed region has flat sides and corners.",
      "If a best value exists, it is reached at a corner, so you can compare corners.",
      "The simplex method walks from corner to corner, improving each time.",
    ],
    pitfalls: [
      "A problem can have no allowed points, or no best value because it is unbounded.",
      "Programming means planning here, not writing code.",
    ],
  },
  glossary: [
    { term: "linear programming", plain: "Finding the best result under limits when the goal and every limit are straight-line rules.", definition: "Optimising a linear objective function over a region defined by linear inequalities.", etymology: "'Programming' is used in the older sense of planning or scheduling.", origin: "The simplex method was developed by George Dantzig in 1947; the phrase is often credited to Tjalling Koopmans around 1948." },
    { term: "feasible region", plain: "The set of all choices that obey every limit at the same time.", definition: "The set of points satisfying all the constraints of an optimisation problem.", etymology: "Latin facere, 'to do', through French faisable, 'doable'." },
    { term: "simplex method", plain: "A way to find the best corner by walking from corner to corner and always improving.", definition: "An algorithm for linear programs that moves along edges of the feasible polyhedron to adjacent corners that improve the objective.", origin: "Invented by George Dantzig in 1947." },
    { term: "shadow price", plain: "How much the best result improves if you get one more unit of a limited resource.", definition: "The value of the dual variable for a constraint: the rate at which the optimal value changes as that constraint's right-hand side increases." },
  ],
});
