import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "differential-equations-intro",
  title: "Differential Equations",
  strand: "analysis",
  era: "calculus",
  year: 1690,
  yearNote: "Differential equations appear from the 1670s; 1690 marks the Bernoullis' first systematic solutions.",
  origin: "Leibniz, the Bernoullis",
  prerequisites: ["fundamental-theorem-calculus", "differentiation-rules"],
  difficulty: 4,
  summary: "Laws of change expressed as equations.",
  minutes: 30,
  objectives: [
    "Explain what a differential equation is and why its solution is a whole curve, not a number.",
    "Compute the solution of $y' = ky$ and of a simple separable equation from a starting value.",
    "Use an initial condition to pick one curve out of the family of solutions.",
  ],
  lesson: md`
> **In simple words.** A rule that links a changing thing to how fast it is changing is called a differential equation. It does not hand you the answer. It gives a law of change, and solving it means finding the curve that obeys the law. The starting value then picks one curve from many.

## A law instead of an answer

Suppose a savings pot grows by 10 percent of its size each year. You are not told the size at each time. You are told a rule: the bigger the pot, the faster it grows.

Write $y(t)$ for the amount at time $t$. The speed of change of $y$ is written $y'$. It is also called the **derivative** (the rate at which $y$ changes). The rule says

$$y' = 0.1\,y.$$

That is a **differential equation**: an equation that contains a quantity together with its rate of change. The unknown is not a number. The unknown is the whole function $y(t)$.

It is like knowing a car's speed at every moment and then working out where it ends up.

## Solving the growth law

Which curves obey $y' = ky$ for a fixed number $k$? We need a curve whose speed is always proportional to its height. The curve $y = e^{kt}$ does this. Here $e \approx 2.718$ is the special number whose curve $e^{t}$ has speed equal to its height.

Check it. If $y = e^{kt}$, then $y' = k\,e^{kt} = k\,y$. So it obeys the law.

Many more curves obey the same law. Any constant multiple $y = C e^{kt}$ works too, because the constant just rides along:

$$y = C e^{kt}, \qquad y' = kC e^{kt} = k\,y.$$

So the solution is a whole family of curves, one for each choice of $C$. This is the point most people miss: a solution is a curve, and many curves fit.

## Picking one curve: the starting value

To choose one curve we need one more fact, usually the starting value. This is called an **initial condition**. For the savings pot, say you start with 100 at time 0.

Then $y(0) = C e^{0} = C$, so $C = 100$. The pot follows

$$y(t) = 100\,e^{0.1\,t}.$$

After 10 years, $y(10) = 100\,e^{1} \approx 271.83$. Notice this is more than the 259.37 you would get by adding 10 percent once a year, because here the growth is continuous.

> **Try it.** Something decays at a speed equal to half its size, so $y' = -0.5\,y$, and it starts at 80. Then $y(t) = 80\,e^{-0.5t}$. Work out its size at $t = 2$. You should get $80\,e^{-1} \approx 29.43$.

## Where these equations come from

Nature rarely gives formulas. It gives rules of change. A hot cup cools faster when it is much hotter than the room. A rumour spreads faster when more people know it. A swinging weight is pulled back harder the further it is from the middle.

Each of these is a rule linking a quantity to its own rate of change. That is exactly what a differential equation says.

## Some history

Isaac Newton and Gottfried Leibniz both met such equations in the 1670s, soon after they built the **calculus** (the mathematics of change and area). Newton wrote about how to solve them in unpublished work, and Leibniz developed the notation we still use.

Around 1690, Jakob Bernoulli solved the "isochrone" problem, which asks for the curve down which a weight falls with equal height drops in equal times. His brother Johann joined in, and together with Leibniz they found how to solve a whole class of equations. Jakob's paper of 1690 is often cited as the first use of the word "integral" in print.

Historians credit Leibniz and the Bernoullis with the first systematic methods, but the story has many contributors, so the date 1690 is a marker, not a birthday.

## Going backwards from a rate

Some equations let us sort things out step by step. Here is the simplest case, the rule $y' = 2x$. It says the speed of $y$ depends only on $x$. Going backwards from speed to height gives $y = x^2 + C$.

For example, with $y(0) = 3$ we get $C = 3$, so $y = x^2 + 3$. Going backwards from a rate of change to the original is exactly what the **integral** (the running total, the reverse of taking a rate) does. This is why the fundamental theorem (the link between rates of change and totals) of calculus is the key tool here.

:::detailed
### A closer look

**Statement.** An ordinary differential equation of first order has the form $y' = f(x, y)$. An initial value problem adds $y(x_0) = y_0$. Under mild conditions on $f$, for example $f$ and $\partial f/\partial y$ continuous near $(x_0, y_0)$, the Picard–Lindelöf theorem says there is exactly one solution on some small interval around $x_0$. This theorem came in the 19th century, much later than the first solved examples. Without such a condition uniqueness can fail: $y' = \sqrt{|y|}$ with $y(0) = 0$ has both $y = 0$ and $y = x^2/4$ for $x \ge 0$.

**Separation of variables.** If $y' = g(x)\,h(y)$ with $h(y) \ne 0$, then $\dfrac{dy}{h(y)} = g(x)\,dx$. Integrate both sides. For $y' = ky$ we get $\ln|y| = kx + c$, so $y = \pm e^{c} e^{kx}$. The constant $C = \pm e^{c}$ may be any nonzero number, and $y = 0$ is also a solution, so every real $C$ is allowed.

**Why $e^{kt}$ is the only family.** Suppose $y' = ky$ and set $u = y\,e^{-kt}$. Then $u' = y'e^{-kt} - ky\,e^{-kt} = 0$, so $u$ is constant. Hence $y = C e^{kt}$, and no other solutions exist.

**Cooling.** Newton's law of cooling is $T' = -k(T - T_{\text{room}})$. Put $u = T - T_{\text{room}}$ and it becomes $u' = -ku$, so $T = T_{\text{room}} + (T_0 - T_{\text{room}})e^{-kt}$. Newton's own statement of the law is usually dated to the early 1700s; the modern equation form is a later restatement.

**History caveats.** The word "differential equation" (Latin *aequatio differentialis*) is credited to Leibniz in the 1670s. Which result first counts as "solving" one is a matter of definition, and Jakob Bernoulli's 1690 isochrone paper is a common but not unique starting point. In 1695 Jakob also posed the equation now named after him, $y' + p(x)y = q(x)y^n$, and Leibniz and Johann Bernoulli quickly solved it.
:::

## Quick check

1. Does $y = 5e^{2t}$ solve $y' = 2y$? ||| Yes. $y' = 10e^{2t} = 2\cdot 5e^{2t} = 2y$.
2. A solution of $y' = 3y$ has $y(0) = 4$. What is $C$ in $y = Ce^{3t}$? ||| $y(0) = C e^{0} = C$, so $C = 4$.
3. Is the solution of a differential equation a single number? ||| No. It is a whole curve (a function). A starting value picks one curve from the family.
`,
  problems: [
    {
      id: "differential-equations-intro-growth-value",
      kind: "numeric",
      level: 1,
      prompt: md`A quantity obeys $y' = 3y$ with $y(0) = 2$. Find $y(1)$. Round to 2 decimal places.`,
      answer: 40.17,
      tolerance: 0.01,
      hints: ["The general solution of $y' = ky$ is $y = Ce^{kt}$.", "Use $y(0) = 2$ to find $C$."],
      solution: md`$y = Ce^{3t}$ and $y(0) = C = 2$, so $y = 2e^{3t}$. Then $y(1) = 2e^{3} \approx 2(20.0855) \approx 40.17$.`,
    },
    {
      id: "differential-equations-intro-solution-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which function solves $y' = 2y$?`,
      options: [md`$y = 2e^{t}$`, md`$y = e^{2t}$`, md`$y = t^2$`, md`$y = 2t$`],
      correct: 1,
      hints: ["Differentiate each choice and compare with $2y$."],
      solution: md`For $y = e^{2t}$, $y' = 2e^{2t} = 2y$. For $y = 2e^{t}$, $y' = 2e^{t} = y$, not $2y$. For $t^2$, $y' = 2t \ne 2t^2$. For $2t$, $y' = 2 \ne 4t$.`,
    },
    {
      id: "differential-equations-intro-decay-value",
      kind: "numeric",
      level: 2,
      prompt: md`A quantity obeys $y' = -0.5\,y$ with $y(0) = 80$. Find $y(2)$. Round to 2 decimal places.`,
      answer: 29.43,
      tolerance: 0.01,
      hints: ["The solution is $y = 80e^{-0.5t}$.", "At $t = 2$ the exponent is $-1$."],
      solution: md`$y(2) = 80e^{-1} \approx 80(0.36788) \approx 29.43$.`,
    },
    {
      id: "differential-equations-intro-particular",
      kind: "symbolic",
      level: 2,
      prompt: md`Solve $y' = 2y$ with $y(0) = 5$. Give $y$ as an expression in $x$ (write the exponential as exp(...)).`,
      answer: "5*exp(2*x)",
      variables: ["x"],
      hints: ["General solution: $y = Ce^{2x}$.", "At $x = 0$, $y = C$."],
      solution: md`$y = Ce^{2x}$ and $y(0) = C = 5$. So $y = 5e^{2x}$.`,
    },
    {
      id: "differential-equations-intro-integrate-rate",
      kind: "symbolic",
      level: 2,
      prompt: md`Solve $y' = x^2$ with $y(0) = 1$. Give $y$ as an expression in $x$.`,
      answer: "x^3/3+1",
      variables: ["x"],
      hints: ["Find a function whose derivative is $x^2$.", "Add a constant $C$ and use $y(0) = 1$."],
      solution: md`Going backwards, $y = \dfrac{x^3}{3} + C$. Then $y(0) = C = 1$, so $y = \dfrac{x^3}{3} + 1$.`,
    },
    {
      id: "differential-equations-intro-cooling",
      kind: "numeric",
      level: 3,
      prompt: md`A cup of tea at $90^\circ$ sits in a $20^\circ$ room and obeys $T' = -0.2\,(T - 20)$ with time in minutes. Find $T(5)$ to 2 decimal places.`,
      answer: 45.75,
      tolerance: 0.01,
      hints: ["Let $u = T - 20$. Then $u' = -0.2u$.", "$u(0) = 70$, so $u = 70e^{-0.2t}$."],
      solution: md`$u = T - 20$ gives $u' = -0.2u$ and $u(0) = 70$, so $u = 70e^{-0.2t}$. Then $T(5) = 20 + 70e^{-1} \approx 20 + 25.75 = 45.75$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Exponential growth or decay", tex: "y' = ky \\;\\Longrightarrow\\; y = Ce^{kt}", note: "Growth for $k>0$, decay for $k<0$." },
      { name: "Initial condition", tex: "y(0) = y_0 \\;\\Longrightarrow\\; C = y_0" },
      { name: "Newton's cooling", tex: "T' = -k(T - T_{\\text{room}}) \\;\\Rightarrow\\; T = T_{\\text{room}} + (T_0 - T_{\\text{room}})e^{-kt}" },
      { name: "Separable form", tex: "y' = g(x)h(y) \\;\\Rightarrow\\; \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx" },
    ],
    keyIdeas: [
      "A differential equation gives a law of change; the unknown is a whole function.",
      "Solutions come in families with an arbitrary constant; an initial condition selects one.",
      "Growth and decay laws $y' = ky$ are solved by $Ce^{kt}$.",
    ],
    pitfalls: [
      "A solution is a curve, not a single number.",
      "Forgetting the constant $C$ loses most of the solutions.",
      "$y = Ce^{kt}$ needs $y(0) = C$, not $y(0) = 1$, unless $C = 1$.",
    ],
  },
  glossary: [
    { term: "differential equation", plain: "An equation that links a changing quantity to how fast it is changing.", definition: "An equation involving an unknown function and one or more of its derivatives.", etymology: "Latin differentia, 'difference', with aequatio, 'equation'.", origin: "Leibniz's differentials date from the 1670s." },
    { term: "initial condition", plain: "The starting value that picks one solution out of many.", definition: "A prescribed value of the unknown function at one point, such as $y(0) = y_0$, used to fix the arbitrary constant." },
    { term: "separation of variables", plain: "A trick that moves all the y parts to one side and all the x parts to the other before adding up.", definition: "A method for $y' = g(x)h(y)$: write $dy/h(y) = g(x)\\,dx$ and integrate both sides.", origin: "Used by Jakob and Johann Bernoulli in the 1690s; the name came later." },
  ],
});
