import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "gradient-descent",
  title: "Gradient Descent",
  strand: "computation",
  era: "enlightenment",
  year: 1847,
  yearNote: "Cauchy, 1847.",
  origin: "Cauchy",
  prerequisites: ["multivariable-calculus"],
  difficulty: 3,
  summary: "Minimising functions by following the slope.",
  minutes: 30,
  objectives: [
    "Explain how gradient descent finds a low point by repeated small downhill steps.",
    "Compute several steps of gradient descent on a simple function by hand.",
    "Use the step size and the starting point to judge when the method works, overshoots or gets stuck.",
  ],
  lesson: md`
> **In simple words.** Gradient descent is a way to find the lowest point of a landscape without seeing all of it. You feel which way the ground slopes down where you stand. You take a small step that way and repeat. Augustin-Louis Cauchy described the method in 1847.

## Walking down in the fog

Imagine standing on a hillside in thick fog. You cannot see the valley, but you can feel the ground under your feet. One way is lower and the other way is higher. So you take a small step downhill and feel again.

After many steps you reach a place where the ground is flat. You have found a low point.

That is the whole idea. The only thing you ever need is the slope right where you stand.

Mathematicians use this to **minimise** a quantity, which means to make it as small as possible. The quantity might be a cost, an error, or a distance. Call it $f$. It depends on one or more inputs, and we want the inputs that make $f$ smallest.

## One input: the rule

Start with the simplest landscape, $f(x) = x^2$. Its graph is a bowl with the lowest point at $x = 0$. Pretend we cannot see that.

The slope of this bowl at the point $x$ is $2x$. This is a rule you meet in calculus. At $x = 3$ the slope is 6, which is positive. Positive slope means the ground rises as $x$ grows, so downhill is to the left.

So we move against the slope. The rule is

$$x_{\text{new}} = x_{\text{old}} - h \cdot (\text{slope at } x_{\text{old}}).$$

The number $h$ is called the **step size**. It says how far to move for each unit of slope. People in machine learning call it the **learning rate**. A steep slope gives a big move and a gentle slope gives a small move.

## A worked example

Take $f(x) = x^2$, start at $x = 3$, and use $h = 0.1$.

- Slope at 3 is $2 \cdot 3 = 6$. New $x = 3 - 0.1 \cdot 6 = 2.4$.
- Slope at 2.4 is $4.8$. New $x = 2.4 - 0.48 = 1.92$.
- Slope at 1.92 is $3.84$. New $x = 1.92 - 0.384 = 1.536$.

Each step multiplies $x$ by $0.8$, because $x - 0.1 \cdot 2x = 0.8x$. So the guesses are $3,\ 2.4,\ 1.92,\ 1.536,\ \dots$ and they creep toward 0.

Notice that the steps get shorter as we get near the bottom. That is because the slope gets smaller there. The method slows down by itself when the ground flattens.

> **Try it.** Minimise $x^2$ starting at $x = 3$. Use $h = 0.1$ and do four steps by hand. You should get $1.2288$ after the fourth step. Then try $h = 0.5$ and see what happens in one step.

## More than one input

Real problems have many inputs. A landscape with two inputs $x$ and $y$ is a surface, like real hills. At each point there is a direction of steepest climb. The **gradient** is the arrow that points that way. Its length tells you how steep the climb is.

The gradient collects the slope in each input direction. For $f(x,y) = x^2 + 3y^2$ the slope in the $x$ direction is $2x$. The slope in the $y$ direction is $6y$. We write the gradient as $(2x,\ 6y)$.

To go downhill, step the opposite way. Start at $(2, 1)$ with $h = 0.1$:

- Gradient at $(2,1)$ is $(4, 6)$.
- New point is $(2 - 0.4,\ 1 - 0.6) = (1.6,\ 0.4)$.
- The value of $f$ drops from $4 + 3 = 7$ to $2.56 + 0.48 = 3.04$.

Repeating this keeps lowering $f$ and the point heads toward $(0, 0)$.

## When it goes wrong

**Steps that are too big.** On $f(x) = x^2$ with $h = 1.1$, the rule gives $x_{\text{new}} = x - 2.2x = -1.2x$. From 3 you jump to $-3.6$, then to $4.32$. Each jump overshoots the bottom and lands higher than before. The guesses grow instead of shrinking.

**Steps that are too small.** Safe but slow. With $h = 0.001$ you would need thousands of steps.

**Getting stuck.** Some landscapes have several valleys. A small valley that is not the deepest one is called a **local minimum**. If you start near it, you walk into it and stop. The slope there is flat, so the method has no reason to move on. It does not know a deeper valley exists elsewhere.

So gradient descent does not promise the lowest point of all. It promises a place where the slope is about flat, if the steps are well chosen.

## Where it came from

Cauchy presented the method in 1847 in a short note to the French Academy of Sciences. He wanted to solve big systems of equations that came up in astronomy, and he did the work by hand. Following the slope needed only local information at each step, which suited hand calculation.

The idea later became central in computing. Today it is the basic engine for training machine-learning models, usually in more refined forms.

:::detailed
### Why minus the gradient is the steepest way down

Let $f$ be differentiable at a point and let $u$ be a unit vector (length 1). The rate of change of $f$ in direction $u$ is the dot product $\nabla f \cdot u = \|\nabla f\|\cos\theta$, where $\theta$ is the angle between $u$ and $\nabla f$. This is largest at $\theta = 0$ and smallest at $\theta = \pi$. So $-\nabla f$ points in the direction of fastest decrease, measured with ordinary length. The update is

$$x_{k+1} = x_k - h\,\nabla f(x_k).$$

At a point where $\nabla f = 0$ the update does nothing. Such a point is called critical. It can be a minimum, a maximum or a saddle point, so a zero gradient alone does not tell you which.

### Exactly how the step size matters

For $f(x) = x^2$ the update is $x_{k+1} = (1 - 2h)x_k$, so $x_k = (1-2h)^k x_0$. This tends to 0 for every start exactly when $|1 - 2h| < 1$, that is $0 < h < 1$. With $h = 0.5$ you land on 0 in one step. With $h = 1$ the guesses flip between $3$ and $-3$ forever. With $h > 1$ they grow.

For $f(x) = \tfrac{L}{2}x^2$ the same calculation gives the bound $0 < h < 2/L$. A steeper bowl (larger $L$) forces a smaller step.

A standard theorem says more. Suppose $f$ is convex (every chord lies above the graph) and its gradient does not change faster than $L$ times the distance moved. If $h \le 1/L$, then $f(x_k) - f(x^*) \le \dfrac{\|x_0 - x^*\|^2}{2hk}$, where $x^*$ is a minimiser. We do not prove it here. The convexity hypothesis matters: without it, nothing like this holds, and the method may stop at a local minimum or a saddle.

### Two inputs and slow zig-zags

In the example $x^2 + 3y^2$ the bowl is steeper in $y$ than in $x$. Each step multiplies $x$ by $1 - 2h$ and $y$ by $1 - 6h$. Stability needs $|1 - 6h| < 1$, so $h < 1/3$, and that limit is set by the steepest direction. The flatter $x$ direction then shrinks slowly. Long narrow valleys cause this slow zig-zag, which is why refinements such as momentum were invented.

### History, with care

Cauchy's note appeared in the *Comptes rendus* of the Academy in 1847, under a title about a general method for solving systems of simultaneous equations. The text is usually cited as the first description of the method. The method was studied again by Hadamard in 1907, and Haskell Curry analysed it for nonlinear problems in 1944. Many modern forms, such as stochastic gradient descent and the gradients computed by backpropagation, came more than a century later. The link to Cauchy's own work is by lineage of the idea, not by the same algorithm.
:::

## Quick check

1. For $f(x) = x^2$, start at $x = 3$ with $h = 0.1$. What is $x$ after one step? ||| The slope is $2 \cdot 3 = 6$. So $x = 3 - 0.1 \cdot 6 = 2.4$.
2. Why can gradient descent end in a place that is not the lowest point of all? ||| It can walk into a local minimum, a small valley. The ground there is flat, so the slope gives no reason to move on.
3. What can go wrong if the step size is too large? ||| The steps can overshoot the bottom and land higher. The guesses may bounce further away each time.
`,
  problems: [
    {
      id: "gradient-descent-one-step",
      kind: "numeric",
      level: 1,
      prompt: md`Minimise $f(x) = x^2$ by gradient descent. Start at $x = 3$ and use step size $h = 0.1$. What is $x$ after one step?`,
      answer: 2.4,
      hints: ["The slope of $x^2$ at $x$ is $2x$.", "New $x$ = old $x$ minus $h$ times the slope."],
      solution: md`The slope at 3 is $2\cdot 3 = 6$. So $x_{\text{new}} = 3 - 0.1\cdot 6 = 2.4$.`,
    },
    {
      id: "gradient-descent-slope-sign",
      kind: "numeric",
      level: 1,
      prompt: md`For $f(x) = x^2$, what is the slope at $x = -2$?`,
      answer: -4,
      hints: ["Use the rule that the slope of $x^2$ is $2x$."],
      solution: md`The slope is $2x = 2\cdot(-2) = -4$. It is negative, so the ground falls as $x$ grows and downhill is to the right.`,
    },
    {
      id: "gradient-descent-two-steps",
      kind: "numeric",
      level: 2,
      prompt: md`Minimise $f(x) = x^2$ with $h = 0.1$ starting from $x = 3$. What is $x$ after two steps?`,
      answer: 1.92,
      hints: ["Each step multiplies $x$ by the same number.", "That number is $1 - 2h = 0.8$."],
      solution: md`Step 1: $3 - 0.1\cdot 6 = 2.4$. Step 2: $2.4 - 0.1\cdot 4.8 = 1.92$. Also $3\cdot 0.8^2 = 1.92$.`,
    },
    {
      id: "gradient-descent-update-rule",
      kind: "symbolic",
      level: 2,
      prompt: md`For $f(x) = x^2$ with step size $h$, write the new value of $x$ after one step in terms of the old value $x$ and $h$.`,
      answer: "x-2*h*x",
      variables: ["x", "h"],
      hints: ["The slope of $x^2$ is $2x$.", "Subtract $h$ times the slope from $x$."],
      solution: md`$x_{\text{new}} = x - h\cdot 2x = x - 2hx$, which is the same as $(1-2h)x$.`,
    },
    {
      id: "gradient-descent-too-big",
      kind: "choice",
      level: 2,
      prompt: md`Run gradient descent on $f(x) = x^2$ starting at $x = 3$ with $h = 1.1$. What happens to the guesses?`,
      options: [
        "They shrink steadily toward 0.",
        "They stay at 3.",
        "They swing from side to side and get larger each time.",
        "They reach 0 in one step.",
      ],
      correct: 2,
      hints: ["Work out the multiplier $1 - 2h$."],
      solution: md`The multiplier is $1 - 2.2 = -1.2$. So $x$ goes $3,\ -3.6,\ 4.32,\ \dots$. The sign flips and the size grows by 1.2 each step.`,
    },
    {
      id: "gradient-descent-two-inputs",
      kind: "numeric",
      level: 3,
      prompt: md`Let $f(x,y) = x^2 + 3y^2$. Start at $(2, 1)$ and take one gradient descent step with $h = 0.1$. What is the value of $f$ at the new point?`,
      answer: 3.04,
      hints: ["The gradient is $(2x,\\ 6y)$.", "Move to $(x - h\\cdot 2x,\\ y - h\\cdot 6y)$, then evaluate $f$."],
      solution: md`The gradient at $(2,1)$ is $(4,6)$. The new point is $(1.6,\ 0.4)$. Then $f = 1.6^2 + 3\cdot 0.4^2 = 2.56 + 0.48 = 3.04$.`,
    },
    {
      id: "gradient-descent-stuck",
      kind: "choice",
      level: 1,
      prompt: md`Why might gradient descent stop at a point that is not the lowest point of the whole landscape?`,
      options: [
        "The step size is always zero.",
        "It may settle in a small valley, a local minimum, where the slope is flat.",
        "It only works in one dimension.",
        "The gradient always points uphill.",
      ],
      correct: 1,
      hints: ["What is the slope at the bottom of any valley, big or small?"],
      solution: md`At the bottom of any valley the slope is flat, so the update stops moving. A small valley can trap the walk even if a deeper valley exists elsewhere.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Update rule", tex: "x_{k+1}=x_k-h\\,\\nabla f(x_k)" },
      { name: "One input", tex: "x_{\\text{new}}=x-h\\,f'(x)" },
      { name: "Bowl x squared", tex: "x_{k+1}=(1-2h)\\,x_k,\\quad \\text{converges iff } 0<h<1" },
      { name: "Gradient in two inputs", tex: "\\nabla f=\\left(\\tfrac{\\partial f}{\\partial x},\\ \\tfrac{\\partial f}{\\partial y}\\right)" },
    ],
    keyIdeas: [
      "Follow the slope downhill using only local information at each step.",
      "The step size $h$ controls how far each move goes: too big overshoots, too small is slow.",
      "The method can stop in a local minimum, so it does not promise the lowest point of all.",
    ],
    pitfalls: [
      "Step against the gradient, not along it: the gradient points uphill.",
      "A zero gradient does not prove a minimum; it could be a maximum or a saddle point.",
    ],
  },
  glossary: [
    { term: "step size", plain: "How far you move for each unit of slope in one step of gradient descent.", definition: "The positive number h that multiplies the gradient in the update x_new = x - h * gradient; in machine learning it is called the learning rate." },
    { term: "local minimum", plain: "A low point that is lower than everything nearby but not necessarily the lowest point overall.", definition: "A point where the function value is no larger than at all points in some neighbourhood.", etymology: "Latin minimum, 'the smallest thing', from minimus, 'smallest'." },
    { term: "gradient descent", plain: "A way to find a low point by taking small steps in the direction that goes downhill.", definition: "An iterative method that repeatedly updates x by subtracting h times the gradient of f at x.", origin: "Described by Augustin-Louis Cauchy in 1847." },
  ],
});
