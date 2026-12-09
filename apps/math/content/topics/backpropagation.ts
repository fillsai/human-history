import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "backpropagation",
  title: "Backpropagation and Neural Networks",
  strand: "computation",
  era: "modern",
  year: 1986,
  yearNote: "Rumelhart, Hinton and Williams, 1986; Linnainmaa (1970) and Werbos (1974) are earlier.",
  origin: "Rumelhart, Hinton, Williams",
  prerequisites: ["multivariable-calculus", "matrices-linear-algebra", "gradient-descent"],
  difficulty: 3,
  summary: "Learning by the chain rule.",
  minutes: 35,
  objectives: [
    "Explain how a neural network turns its error into small changes to its weights.",
    "Compute the gradient of a tiny network by applying the chain rule backwards.",
    "Use a gradient-descent step to update a weight and check that the error drops.",
  ],
  lesson: md`
> **In simple words.** A neural network is a chain of simple steps with adjustable numbers inside. Backpropagation finds out how much each number contributed to the error. It does this by walking backwards through the chain with the chain rule. Then each number is nudged to shrink the error.

## A machine with knobs

A **neural network** is a program built from layers. Each layer takes numbers in, mixes them using adjustable numbers called **weights**, and passes the result on. Think of a machine with many knobs. The weights are the knobs.

You show the machine an input, such as the pixels of a photo. It makes a guess. You compare the guess with the right answer and measure how far off it was. That measurement is called the **loss**. A big loss means a bad guess, and zero means a perfect one.

Learning means turning the knobs so the loss gets smaller. A real network can have millions of knobs. You cannot try them by hand. You need a quick way to learn which way to turn each one.

## The tool: the chain rule

You met gradient descent already. You take the slope of the loss with respect to each weight, then step a little downhill. The slope is called a **derivative** (how fast one quantity changes when another one changes). With many weights, all the slopes together form the **gradient**.

The hard part is finding those slopes. The loss depends on a weight through a chain of steps. The weight changes a middle value. That middle value changes the guess. The guess changes the loss.

The **chain rule** says how to handle a chain. Multiply the slopes of the links. Say a small change in $u$ moves $v$ by 3 times as much. Say a small change in $v$ moves $w$ by 2 times as much. Then a small change in $u$ moves $w$ by $3 \cdot 2 = 6$ times as much.

## A tiny network, worked by hand

Take the smallest network we can: one input, two weights, and no extras.

- Input $x = 2$. The right answer is $y = 4$.
- Step 1: the middle value is $h = w_1 x$.
- Step 2: the guess is $\hat y = w_2 h$.
- The loss is $L = \tfrac12(\hat y - y)^2$.

Start with $w_1 = 0.5$ and $w_2 = 3$.

**Forward pass.** Go left to right and compute the numbers.

$$h = 0.5 \cdot 2 = 1, \qquad \hat y = 3 \cdot 1 = 3, \qquad L = \tfrac12 (3-4)^2 = 0.5.$$

**Backward pass.** Now go right to left. Each step uses the slope of one link, times the slope already found for the links after it.

1. How does the loss react to the guess? $\dfrac{\partial L}{\partial \hat y} = \hat y - y = -1$.
2. How does the loss react to $w_2$? Since $\hat y = w_2 h$, we get $\dfrac{\partial L}{\partial w_2} = (-1)\cdot h = -1$.
3. How does the loss react to $h$? $\dfrac{\partial L}{\partial h} = (-1)\cdot w_2 = -3$.
4. How does the loss react to $w_1$? Since $h = w_1 x$, we get $\dfrac{\partial L}{\partial w_1} = (-3)\cdot x = -6$.

Both slopes are negative. That means making either weight bigger lowers the loss.

**Update.** Choose a small step size $\eta = 0.01$. Move each weight against its slope:

$$w_2 \leftarrow 3 - 0.01\cdot(-1) = 3.01, \qquad w_1 \leftarrow 0.5 - 0.01\cdot(-6) = 0.56.$$

Run the forward pass again. Now $h = 0.56 \cdot 2 = 1.12$ and $\hat y = 3.01 \cdot 1.12 = 3.3712$. The loss is $\tfrac12(3.3712-4)^2 \approx 0.198$. It fell from 0.5 to about 0.198. The guess moved toward the answer.

> **Try it.** Repeat the update with the new weights $0.56$ and $3.01$. Compute the two slopes again and take another step. The loss should keep falling, and the guess should creep towards 4.

## Why go backwards?

Look at the backward pass. The number $-3$ from step 3 was reused to get the slope for $w_1$. In a large network, the slope for an early weight needs the slopes of everything after it. Going backwards means each of those pieces is computed once and shared.

Without this sharing, you would repeat the same work for every weight. With it, one forward pass and one backward pass give every slope together. The backward pass costs about as much as the forward pass. That is why networks with millions of weights can be trained at all.

## Where the idea came from

The name **backpropagation** means passing the error backwards through the network. The method is the chain rule organised cleverly. Several people found it, and credit is shared.

- Seppo Linnainmaa described the general backward method for chains of calculations in 1970.
- Paul Werbos proposed using it to train neural networks in the 1970s. His thesis is dated 1974.
- David Rumelhart, Geoffrey Hinton and Ronald Williams published a clear account in 1986. It showed that networks could learn useful internal features, and it made the method widely known.

:::detailed
### The general rule

Let a network have layers $1, \dots, K$. Layer $k$ takes a vector $a^{(k-1)}$ and computes $z^{(k)} = W^{(k)} a^{(k-1)} + b^{(k)}$ and then $a^{(k)} = \sigma(z^{(k)})$. Here $W^{(k)}$ is a matrix of weights, $b^{(k)}$ is a vector of offsets called biases, and $\sigma$ is a nonlinear **activation function** applied to each entry.

Define the error signal $\delta^{(k)} = \partial L / \partial z^{(k)}$. The chain rule gives

$$\delta^{(K)} = \nabla_{a^{(K)}} L \odot \sigma'(z^{(K)}), \qquad \delta^{(k)} = \left( (W^{(k+1)})^{\top} \delta^{(k+1)} \right) \odot \sigma'(z^{(k)}),$$

where $\odot$ means entry-by-entry multiplication. Then the gradients with respect to the parameters are

$$\frac{\partial L}{\partial W^{(k)}} = \delta^{(k)} \left(a^{(k-1)}\right)^{\top}, \qquad \frac{\partial L}{\partial b^{(k)}} = \delta^{(k)}.$$

So one backward sweep, using transposed weight matrices, yields every gradient.

### Why nonlinearity matters

In our tiny example there was no activation function. The guess was $\hat y = w_2 w_1 x$, which is just one weight $w_2 w_1$ times $x$. A chain of purely linear layers collapses into a single linear map, so extra layers add nothing. Functions such as the logistic function $\sigma(z) = 1/(1+e^{-z})$, which has $\sigma'(z) = \sigma(z)(1-\sigma(z))$, or the rectifier $\max(0,z)$ break this collapse. They let deep networks represent far richer rules.

### Reverse-mode automatic differentiation

Backpropagation is a special case of reverse-mode automatic differentiation. Any program made of simple operations can be seen as a graph. A forward pass stores the intermediate values. A backward pass then multiplies local slopes from the output back to the inputs. For a single output (the loss) and $n$ inputs (the weights), the cost is a small constant times the cost of the forward pass. Trying each weight separately by finite differences would cost about $n$ forward passes.

### What is not guaranteed

The method gives the exact gradient of the loss at the current weights. It does not promise a global best answer. The loss surface of a deep network can have many flat regions and local minima, and step sizes that are too large can make the loss grow instead of shrink. Long chains of multiplied slopes can also become extremely small or extremely large, a problem known as vanishing or exploding gradients. Practical systems use tricks, such as better activation functions and careful starting weights, to manage this.

### History and credit

Linnainmaa's 1970 work was on error analysis of long computations, not on neural networks. Werbos wrote about applying the method to networks in his 1974 Harvard thesis, and later papers. Rumelhart, Hinton and Williams published "Learning representations by back-propagating errors" in Nature in 1986. Others, including David Parker and Yann LeCun, also found related versions in the 1980s. Historians differ on how to weigh each contribution, so the 1986 date marks when the method became widely known.
:::

## Quick check

1. In the tiny network with $x=2$, $w_1=0.5$, $w_2=3$ and $y=4$, what is the guess $\hat y$? ||| $h = 0.5\cdot 2 = 1$ and $\hat y = 3 \cdot 1 = 3$.
2. Why does the backward pass start at the loss? ||| The loss is the end of the chain. Its slope with respect to the guess is the first factor, and every earlier slope is built by multiplying more factors onto it.
3. A weight has slope $-6$ and the step size is $0.01$. How does the weight change? ||| It moves against the slope: new weight = old weight $- 0.01\cdot(-6)$ = old weight $+ 0.06$.
`,
  problems: [
    {
      id: "backpropagation-slope-w1",
      kind: "numeric",
      level: 1,
      prompt: md`A tiny network has $h = w_1 x$, $\hat y = w_2 h$ and loss $L = \tfrac12(\hat y - y)^2$. Take $x = 3$, $w_1 = 1$, $w_2 = 2$ and $y = 5$. Find $\dfrac{\partial L}{\partial w_1}$.`,
      answer: 6,
      hints: [
        "Do the forward pass first: find $h$, then $\\hat y$.",
        "Then multiply the slopes backwards: $(\\hat y - y)\\cdot w_2 \\cdot x$.",
      ],
      solution: md`Forward: $h = 1\cdot 3 = 3$, $\hat y = 2 \cdot 3 = 6$. Backward: $\partial L/\partial \hat y = 6 - 5 = 1$, $\partial L/\partial h = 1\cdot 2 = 2$, and $\partial L/\partial w_1 = 2 \cdot 3 = 6$.`,
    },
    {
      id: "backpropagation-slope-w2",
      kind: "numeric",
      level: 1,
      prompt: md`Same network and numbers as before ($x=3$, $w_1=1$, $w_2=2$, $y=5$). Find $\dfrac{\partial L}{\partial w_2}$.`,
      answer: 3,
      hints: ["$\\partial L/\\partial w_2 = (\\hat y - y)\\cdot h$."],
      solution: md`$\hat y - y = 6 - 5 = 1$ and $h = 3$, so $\partial L/\partial w_2 = 1 \cdot 3 = 3$.`,
    },
    {
      id: "backpropagation-sigmoid-slope",
      kind: "numeric",
      level: 3,
      prompt: md`A one-weight network has guess $\hat y = \sigma(wx)$ where $\sigma(z) = 1/(1+e^{-z})$, and loss $L = \tfrac12(\hat y - y)^2$. Use $x = 2$, $w = 0$ and $y = 1$. Recall $\sigma(0) = \tfrac12$ and $\sigma'(z) = \sigma(z)(1-\sigma(z))$. Find $\dfrac{\partial L}{\partial w}$.`,
      answer: -0.25,
      hints: [
        "Chain: $L$ depends on $\\hat y$, which depends on $z = wx$, which depends on $w$.",
        "Multiply $(\\hat y - y)$, then $\\sigma'(z)$, then $x$.",
      ],
      solution: md`At $w=0$: $z = 0$, $\hat y = \tfrac12$, $\sigma'(0) = \tfrac12\cdot\tfrac12 = \tfrac14$. So $\partial L/\partial w = (\hat y - y)\,\sigma'(z)\, x = (-\tfrac12)(\tfrac14)(2) = -\tfrac14 = -0.25$.`,
    },
    {
      id: "backpropagation-param-count",
      kind: "numeric",
      level: 2,
      prompt: md`A network has 3 inputs, one hidden layer of 4 units and 2 outputs. Each unit has one bias. Between layers every unit is joined to every unit of the next layer by one weight. How many adjustable numbers (weights plus biases) does it have in total?`,
      answer: 26,
      hints: [
        "Count the weights of each layer as (inputs) times (units), then add one bias per unit.",
      ],
      solution: md`Hidden layer: $3\cdot 4 = 12$ weights and 4 biases, so 16. Output layer: $4\cdot 2 = 8$ weights and 2 biases, so 10. Total $16 + 10 = 26$.`,
    },
    {
      id: "backpropagation-direction",
      kind: "choice",
      level: 1,
      prompt: md`A weight $w$ has slope $\partial L/\partial w = -4$. To lower the loss with a small step, what should you do to $w$?`,
      options: ["Decrease $w$", "Increase $w$", "Leave $w$ alone", "Set $w$ to zero"],
      correct: 1,
      hints: ["A negative slope means the loss falls as $w$ grows."],
      solution: md`The update is $w \leftarrow w - \eta\,(\partial L/\partial w) = w + 4\eta$. So $w$ goes up, and the loss goes down for a small enough step.`,
    },
    {
      id: "backpropagation-why-backwards",
      kind: "choice",
      level: 2,
      prompt: md`Why is the gradient computed from the output back to the input?`,
      options: [
        "Slopes found near the output are reused for every earlier weight",
        "Weights near the input are always the most important",
        "The loss can only be measured at the input",
        "It makes the network use fewer layers",
      ],
      correct: 0,
      hints: ["Look at which number was reused in the worked example."],
      solution: md`Each earlier weight's slope is a product that includes the slopes of all later links. Going backwards computes each shared piece once, so one backward pass gives all the slopes.`,
    },
    {
      id: "backpropagation-linear-collapse",
      kind: "choice",
      level: 3,
      prompt: md`A network stacks two layers with no activation function: $\hat y = w_2(w_1 x)$. What is the strongest correct statement?`,
      options: [
        "It can represent any curve",
        "It equals one layer with weight $w_1 w_2$",
        "It is not differentiable",
        "It always has zero loss",
      ],
      correct: 1,
      hints: ["Simplify $w_2(w_1 x)$."],
      solution: md`$w_2(w_1 x) = (w_1 w_2)\,x$, which is a single weight times $x$. Without a nonlinear activation, extra layers add no power.`,
    },
    {
      id: "backpropagation-symbolic-slope",
      kind: "symbolic",
      level: 2,
      prompt: md`For one weight, with guess $\hat y = wx$ and loss $L = \tfrac12(wx - y)^2$, write $\dfrac{\partial L}{\partial w}$ in terms of $w$, $x$ and $y$.`,
      answer: "x*(w*x-y)",
      variables: ["w", "x", "y"],
      hints: ["Chain rule: the outer slope is $(wx - y)$, the inner slope is $x$."],
      solution: md`The outer function is $\tfrac12 u^2$ with slope $u = wx - y$. The inner function $wx$ has slope $x$ with respect to $w$. So $\partial L/\partial w = x(wx - y)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Chain rule", tex: "\\frac{dL}{dw} = \\frac{dL}{d\\hat y}\\cdot\\frac{d\\hat y}{dh}\\cdot\\frac{dh}{dw}" },
      { name: "Squared-error loss", tex: "L = \\tfrac12(\\hat y - y)^2,\\quad \\frac{\\partial L}{\\partial \\hat y} = \\hat y - y" },
      { name: "Weight update", tex: "w \\leftarrow w - \\eta\\,\\frac{\\partial L}{\\partial w}" },
      { name: "Backward error signal", tex: "\\delta^{(k)} = \\left((W^{(k+1)})^{\\top}\\delta^{(k+1)}\\right)\\odot\\sigma'(z^{(k)})" },
    ],
    keyIdeas: [
      "A forward pass computes the guess and loss; a backward pass computes every slope.",
      "Each slope is a product of local slopes along the chain, and backward order lets pieces be reused.",
      "Backpropagation only finds the gradient. Gradient descent uses it to change the weights.",
    ],
    pitfalls: [
      "The network does not understand its errors. It follows an arithmetic rule.",
      "A zero gradient or a tiny one does not mean the best weights were found.",
      "A step size that is too big can make the loss rise.",
    ],
  },
  glossary: [
    { term: "backpropagation", plain: "A method that finds how much each weight in a network added to the error by working backwards.", definition: "An algorithm that computes the gradient of a loss with respect to all weights of a layered network by applying the chain rule from output to input.", etymology: "From 'back' + 'propagate', Latin propagare, 'to spread or extend'.", origin: "Popularised by Rumelhart, Hinton and Williams in 1986; earlier forms by Linnainmaa (1970) and Werbos (1974)." },
    { term: "loss function", plain: "A number that tells how wrong the network's guess was.", definition: "A function of the network's output and the target that is large for bad guesses and small for good ones." },
    { term: "neural network", plain: "A program made of layers of simple steps with adjustable numbers inside.", definition: "A function built by composing layers, each a weighted sum followed by a nonlinear activation, with parameters fitted to data.", origin: "The name comes from loose inspiration by brain cells; early model by McCulloch and Pitts in 1943." },
    { term: "activation function", plain: "A simple bend applied to each number in a layer so that stacked layers can do more than one straight-line rule.", definition: "A fixed nonlinear function, such as the logistic function or the rectifier, applied entry by entry inside a layer." },
  ],
});
