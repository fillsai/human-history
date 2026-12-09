import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "least-squares",
  title: "Least Squares",
  strand: "probability",
  era: "enlightenment",
  year: 1805,
  yearNote: "Legendre published in 1805; Gauss claimed use from 1795 and published in 1809.",
  origin: "Legendre and Gauss",
  prerequisites: ["multivariable-calculus", "expected-value"],
  difficulty: 3,
  summary: "Fitting models by minimising squared errors.",
  minutes: 30,
  objectives: [
    "Explain why we square the misses and add them to judge a fit.",
    "Compute the least squares line for a small table of data.",
    "Use the condition that the total squared error is smallest to derive the fitting equations.",
  ],
  lesson: md`
> **In simple words.** Real measurements are noisy, so they never sit exactly on a neat rule. Least squares picks the rule that misses by the smallest amount overall. Measure each miss, square it, add the squares, and choose the rule that makes that total as small as possible.

## The problem: noisy points

Suppose you measure four points: $(1, 1)$, $(2, 2)$, $(3, 2)$, $(4, 4)$. You believe they should lie on a straight line, but they clearly do not. Which line is the "best"?

A line has the form $y = a + bx$. Here $a$ is where it crosses the vertical axis, and $b$ is its slope. We want to choose $a$ and $b$.

For each point, the **miss** (or error) is the vertical gap between the point and the line:

$$\text{miss}_i = y_i - (a + b x_i).$$

A miss can be positive (the point is above the line) or negative (below). If we just add the misses, positives and negatives cancel, and a terrible line can look perfect.

## Why square the misses?

Squaring makes every miss positive. It also makes big misses count much more than small ones: a miss of 3 counts 9, but a miss of 1 counts only 1.

So we define the total error as the sum of squares

$$S(a, b) = \sum_{i=1}^{n} \big(y_i - a - b x_i\big)^2,$$

and the **least squares line** is the choice of $a$ and $b$ that makes $S$ as small as it can be.

Squaring is a choice, not a law of nature. We could add the absolute values of the misses instead. Squares are popular because they lead to simple equations and a single clear answer.

## Solving the four-point example

Here is a way to find $a$ and $b$ without any guessing. Write $n$ for the number of points. The best line satisfies

$$b = \frac{n\sum xy - \sum x \sum y}{n \sum x^2 - \left(\sum x\right)^2}, \qquad a = \frac{\sum y - b \sum x}{n}.$$

For our points, $n = 4$, $\sum x = 10$, $\sum y = 9$, $\sum xy = 1 + 4 + 6 + 16 = 27$, and $\sum x^2 = 1 + 4 + 9 + 16 = 30$. So

$$b = \frac{4 \cdot 27 - 10 \cdot 9}{4 \cdot 30 - 10^2} = \frac{18}{20} = 0.9, \qquad a = \frac{9 - 0.9 \cdot 10}{4} = 0.$$

The best line is $y = 0.9x$. Its misses are $0.1,\ 0.2,\ -0.7,\ 0.4$. They add to 0, and their squares add to $0.01 + 0.04 + 0.49 + 0.16 = 0.70$.

Compare with the tempting line $y = x$. Its misses are $0, 0, -1, 0$, with total squared error $1$. That is bigger than $0.70$, so the line $y = 0.9x$ really is a better fit.

> **Try it.** Plot the four points on graph paper. Draw $y = x$ and $y = 0.9x$. Which line has the points sitting closer to it, on average? Then try $y = 0.9x + 0.2$ and compute its squared error. It should be bigger than $0.70$.

## The simplest case: the average

What if the "rule" is just a constant $c$, the same prediction for every point? Then the total error is $\sum (y_i - c)^2$, and the smallest value occurs when $c$ is the **mean** (the usual average) of the $y$ values.

For the numbers $2, 4, 9$, the mean is $5$. The misses are $-3, -1, 4$, and the squared total is $9 + 1 + 16 = 26$. Try $c = 4$ instead: misses $-2, 0, 5$, total $4 + 0 + 25 = 29$. Larger, as promised. So the ordinary average is itself a least squares answer.

## A bit of history

In the early 1800s, astronomers had many noisy sightings of a planet or comet and needed its best orbit. Legendre published the method in 1805, in an appendix on finding the orbits of comets. Gauss said he had used it since 1795 and published his own account in 1809, together with a link to the bell-shaped error curve. The two men argued over credit. Historians accept that Legendre published first and that Gauss's claim of earlier private use is plausible but hard to check.

:::detailed
### Deriving the fitting equations

Fix the data and regard $S(a,b)=\sum (y_i - a - b x_i)^2$ as a function of two variables. At a minimum both partial derivatives are zero:

$$\frac{\partial S}{\partial a} = -2\sum (y_i - a - b x_i) = 0,\qquad \frac{\partial S}{\partial b} = -2\sum x_i (y_i - a - b x_i) = 0.$$

Rearranged, these are the **normal equations**:

$$n a + b \sum x_i = \sum y_i,\qquad a \sum x_i + b \sum x_i^2 = \sum x_i y_i.$$

The first says the residuals sum to zero. Solving the two linear equations gives the formulas used above, provided $n\sum x_i^2 - (\sum x_i)^2 \neq 0$, which holds exactly when the $x_i$ are not all equal.

$S$ is a sum of squares of linear expressions, so it is a convex quadratic in $(a,b)$. A convex function whose gradient vanishes is at its global minimum, so the critical point found really is the minimiser, and it is unique when the $x_i$ are not all equal.

### Matrix form and geometry

Stack the data as $y \in \mathbb{R}^n$ and build the matrix $X$ with a column of ones and a column of the $x_i$. Then $S = \|y - X\beta\|^2$ with $\beta = (a,b)^T$, and the normal equations read

$$X^T X \beta = X^T y.$$

Geometrically, $X\beta$ is the orthogonal projection of $y$ onto the column space of $X$. The residual vector $y - X\beta$ is perpendicular to every column of $X$, which is why the normal equations are called "normal" (from the Latin for a carpenter's square, meaning perpendicular). The same formula works for any number of predictors.

### Why squares: the statistical case

If the errors have mean 0, equal variance, and are uncorrelated, the Gauss-Markov theorem says least squares gives the best linear unbiased estimator: among all unbiased estimators that are linear in $y$, it has the smallest variance. If the errors are also normally distributed, the least squares fit is the maximum likelihood estimate, which is the link Gauss drew in 1809. Neither statement requires the model to be correct; least squares always finds the closest line in the squared sense. We did not prove Gauss-Markov here.

### Caveats

Because large misses are squared, a single wild outlier can drag the line a lot. Least squares also measures vertical misses only. If $x$ is noisy as well, other methods (such as total least squares) may be more suitable. On credit: Robert Adrain published the method in the United States in 1808, independently of the Europeans, which adds to the tangle.
:::

## Quick check

1. For the numbers $1, 5, 9$, which constant $c$ minimises the total squared miss? ||| The mean, $(1+5+9)/3 = 5$.
2. A line has misses $2, -1, -1$. What is its total squared error? ||| $4 + 1 + 1 = 6$.
3. Why do we square the misses instead of adding them directly? ||| Positive and negative misses cancel when added; squares are all positive, and large misses count more.
`,
  problems: [
    {
      id: "least-squares-mean",
      kind: "numeric",
      level: 1,
      prompt: md`Find the constant $c$ that minimises $(2-c)^2 + (4-c)^2 + (9-c)^2$.`,
      answer: 5,
      hints: ["The best constant for squared error is a familiar average.", "Add the three numbers and divide by 3."],
      solution: md`The minimiser is the mean $(2+4+9)/3 = 5$. Check: the total is $9+1+16 = 26$, while $c=4$ gives $29$.`,
    },
    {
      id: "least-squares-total-error",
      kind: "numeric",
      level: 2,
      prompt: md`The points $(1,1),(2,2),(3,2),(4,4)$ are fitted by the line $y = 0.9x$. Find the total squared error $\sum (y_i - 0.9x_i)^2$. Round to 2 decimals.`,
      answer: 0.7,
      tolerance: 0.01,
      hints: ["Compute each miss $y_i - 0.9x_i$ separately.", "The misses are $0.1, 0.2, -0.7, 0.4$."],
      solution: md`Misses: $1-0.9=0.1$, $2-1.8=0.2$, $2-2.7=-0.7$, $4-3.6=0.4$. Squares: $0.01+0.04+0.49+0.16 = 0.70$.`,
    },
    {
      id: "least-squares-slope",
      kind: "numeric",
      level: 2,
      prompt: md`Find the slope $b$ of the least squares line $y = a + bx$ through the points $(0,1),(1,3),(2,4)$.`,
      answer: 1.5,
      hints: ["Use $n=3$ and compute $\\sum x$, $\\sum y$, $\\sum xy$, $\\sum x^2$.", "$\\sum x = 3$, $\\sum y = 8$, $\\sum xy = 11$, $\\sum x^2 = 5$."],
      solution: md`$b = \dfrac{3\cdot 11 - 3\cdot 8}{3\cdot 5 - 3^2} = \dfrac{33-24}{15-9} = \dfrac{9}{6} = 1.5$.`,
    },
    {
      id: "least-squares-prediction",
      kind: "numeric",
      level: 3,
      prompt: md`For the points $(0,1),(1,3),(2,4)$, use the least squares line to predict $y$ at $x = 3$. Round to 2 decimals.`,
      answer: 5.67,
      tolerance: 0.01,
      hints: ["First find $b$, then $a = (\\sum y - b\\sum x)/n$.", "$b = 1.5$ and $a = (8 - 1.5\\cdot 3)/3 = 7/6$."],
      solution: md`$b = 1.5$ and $a = (8 - 4.5)/3 = 7/6 \approx 1.1667$. At $x=3$, $y = 7/6 + 4.5 = 17/3 \approx 5.67$.`,
    },
    {
      id: "least-squares-two-values",
      kind: "symbolic",
      level: 2,
      prompt: md`Two measurements are $p$ and $q$. Which constant $c$ minimises $(p-c)^2 + (q-c)^2$? Write it in terms of $p$ and $q$.`,
      answer: "(p+q)/2",
      variables: ["p", "q"],
      hints: ["Set the derivative with respect to $c$ equal to zero.", "$-2(p-c) - 2(q-c) = 0$."],
      solution: md`$\dfrac{d}{dc}\big[(p-c)^2+(q-c)^2\big] = -2(p-c)-2(q-c) = 0$ gives $2c = p+q$, so $c = \dfrac{p+q}{2}$, the midpoint.`,
    },
    {
      id: "least-squares-why-square",
      kind: "choice",
      level: 1,
      prompt: md`Why do we add up the *squares* of the misses instead of the misses themselves?`,
      options: [
        "Squares make all misses positive, so they cannot cancel, and big misses count more.",
        "Squares guarantee that every point lies exactly on the line.",
        "Squares make the line pass through the origin.",
        "Squares are the only measure that can ever be used.",
      ],
      correct: 0,
      hints: ["Think about a point above the line and one below it, with misses $+2$ and $-2$."],
      solution: md`Adding raw misses lets $+2$ and $-2$ cancel to 0. Squares are never negative and punish large misses more. Squares are a choice (absolute values are another), not the only possibility, and they do not force points onto the line.`,
    },
    {
      id: "least-squares-residual-sum",
      kind: "choice",
      level: 3,
      prompt: md`For the least squares line $y = a + bx$ that includes an intercept $a$, the misses $y_i - a - bx_i$ always...`,
      options: [
        "are all equal to each other.",
        "are all zero.",
        "add up to exactly zero.",
        "are all positive.",
      ],
      correct: 2,
      hints: ["Look at the equation $\\partial S/\\partial a = 0$.", "It says $\\sum (y_i - a - b x_i) = 0$."],
      solution: md`Setting $\partial S/\partial a = -2\sum(y_i - a - bx_i)$ to zero shows the misses sum to zero. They need not be zero individually (in our example they are $0.1, 0.2, -0.7, 0.4$).`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Total squared error", tex: "S(a,b)=\\sum_{i=1}^{n}(y_i-a-bx_i)^2" },
      { name: "Slope", tex: "b=\\frac{n\\sum xy-\\sum x\\sum y}{n\\sum x^2-(\\sum x)^2}" },
      { name: "Intercept", tex: "a=\\frac{\\sum y-b\\sum x}{n}" },
      { name: "Normal equations", tex: "X^{T}X\\,\\beta=X^{T}y" },
    ],
    keyIdeas: [
      "Least squares chooses the fit that minimises the sum of squared vertical misses.",
      "For a constant fit, the answer is the mean.",
      "With an intercept, the misses add to zero and are perpendicular to the data columns.",
    ],
    pitfalls: [
      "Least squares does not remove errors; it only picks the best fit in the squared sense.",
      "One extreme outlier can pull the line strongly because its miss is squared.",
    ],
  },
  glossary: [
    { term: "least squares", plain: "A way to pick the fit that makes the sum of the squared misses as small as possible.", definition: "A method that chooses model parameters to minimise the sum of squared residuals.", origin: "First published by Legendre in 1805 (méthode des moindres carrés); Gauss claimed earlier use and published in 1809." },
    { term: "residual", plain: "The gap between a measured value and the value the fitted rule predicts.", definition: "The observed value minus the fitted value, y_i - ŷ_i.", etymology: "Latin residuum, 'what remains', from residere, 'to sit back'." },
    { term: "normal equations", plain: "The set of equations you solve to find the least squares fit.", definition: "The linear system X^T X β = X^T y obtained by setting the gradient of the squared error to zero.", etymology: "Normal here means perpendicular, from Latin norma, 'a carpenter's square'." },
    { term: "line of best fit", plain: "The straight line that comes closest to a cloud of points, by some stated measure.", definition: "Usually the least squares line y = a + bx fitted to data points." },
  ],
});
