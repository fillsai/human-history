import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "regression-correlation",
  title: "Regression and Correlation",
  strand: "probability",
  era: "rigor",
  year: 1886,
  yearNote: "Galton, 1886.",
  origin: "Francis Galton",
  prerequisites: ["least-squares","normal-distribution"],
  difficulty: 3,
  summary: "Quantifying relationships in data.",
  minutes: 30,
  objectives: [
    "Explain what a regression line and a correlation number tell you about paired data.",
    "Compute the slope, intercept and correlation for a small data set.",
    "Use a regression line to predict, and say why correlation does not prove cause.",
  ],
  lesson: md`
> **In simple words.** Regression draws the best straight line through a cloud of paired data points, so you can predict one value from the other. Correlation is one number between −1 and 1 that says how tightly the points hug a line. Galton found these ideas in the 1880s while studying the heights of parents and children.

## Pairs of measurements

Imagine you measure the height of many fathers and their grown sons. Each father and son make one **pair**. Plot each pair as a dot: the father's height goes across, the son's height goes up. The result is a cloud of dots called a **scatter plot**.

In the 1880s the English scientist Francis Galton did this kind of work on heredity (how traits pass from parents to children). He noticed two things. Taller fathers tended to have taller sons. But the sons of very tall fathers were usually not as far above average as their fathers were.

Galton first called this pull toward the middle "reversion" and later "regression" (a word meaning a going back). His 1886 paper on the heights of parents and children is the usual starting point for the topic.

## The best line through the cloud

Think of laying a stick on a scatter of pebbles so that it passes as close to all of them as possible. That stick is the **regression line**. We write it as

$$\hat y = a + b\,x.$$

Here $b$ is the **slope** (how much $\hat y$ goes up when $x$ goes up by 1) and $a$ is the **intercept** (the height of the line at $x = 0$). The hat on $\hat y$ means "predicted value".

"Closest" is made exact by the method of least squares from the earlier lesson. For each dot, take the vertical gap between the dot and the line. Square each gap and add them up. The best line makes that total as small as possible.

The least squares answer has a neat form. Let $\bar x$ and $\bar y$ be the averages of the $x$ values and the $y$ values. Then

$$b = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}, \qquad a = \bar y - b\,\bar x.$$

The second formula says the line always passes through the point of averages $(\bar x, \bar y)$.

## A worked example

Take five pairs $(x, y)$: $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$, $(5,6)$.

1. The averages are $\bar x = 3$ and $\bar y = 4$.
2. Write each distance from the average: the $x$ gaps are $-2,-1,0,1,2$ and the $y$ gaps are $-2,-1,1,0,2$.
3. Multiply the gaps in pairs and add: $4 + 1 + 0 + 0 + 4 = 9$.
4. Square the $x$ gaps and add: $4 + 1 + 0 + 1 + 4 = 10$.
5. The slope is $b = 9/10 = 0.9$.
6. The intercept is $a = 4 - 0.9\cdot 3 = 1.3$.

So the line is $\hat y = 1.3 + 0.9x$. To predict $y$ when $x = 6$, compute $1.3 + 0.9\cdot 6 = 6.7$.

## Correlation: how tight is the cloud?

The slope depends on the units you use. We want a number that does not. The **correlation coefficient** (a single number that measures how well a line fits), written $r$, is

$$r = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sqrt{\sum (x_i - \bar x)^2}\,\sqrt{\sum (y_i - \bar y)^2}}.$$

It always lies between −1 and 1.

- $r$ near 1: the dots rise together and hug a rising line.
- $r$ near −1: one value falls as the other rises, close to a falling line.
- $r$ near 0: no straight-line pattern.

In our example the $y$ gaps squared add to $4+1+1+0+4 = 10$. So $r = \dfrac{9}{\sqrt{10}\sqrt{10}} = 0.9$. That is a strong, but not perfect, upward pattern.

The number $r^2 = 0.81$ has a meaning too. About 81% of the ups and downs in $y$ are accounted for by the line.

> **Try it.** Sketch five dots of your own that lie exactly on a straight line going up. What should $r$ be? Now move one dot far off the line and guess whether $r$ goes up or down.

## Why "regression"? Heights again

Galton's puzzle has a clear answer. When $r$ is less than 1, the prediction for a very tall father is a son who is tall, but closer to average. The line is flatter than the "same height" line. This is called **regression to the mean**. It is not a force pulling people to the middle. It is what happens whenever two measurements are linked loosely rather than perfectly.

## Correlation is not cause

A high $r$ shows that two things move together. It does not show that one makes the other happen. Ice cream sales and sunburns rise together because both depend on hot weather. Always ask whether a third thing could drive both.

Also, $r$ only measures straight-line patterns. Dots that form a perfect U-shape can have $r$ near 0. And a line should only be trusted for predictions inside the range of the data you have seen.

:::detailed
### A closer look

**Standard form.** Let $s_x$ and $s_y$ be the standard deviations of the two variables. Then the least squares slope equals $b = r\,s_y / s_x$. In standardised units (each value minus its mean, divided by its standard deviation) the line is $\hat z_y = r\, z_x$. Because $|r| \le 1$, the predicted standardised value is never farther from 0 than the one you started with. That is regression to the mean, written exactly.

**Why $|r|\le 1$.** The numerator of $r$ is a dot product of the two lists of gaps, and the denominator is the product of their lengths. The Cauchy–Schwarz inequality says a dot product is at most the product of the lengths. Equality happens exactly when one list is a constant multiple of the other, which means the dots lie on a line.

**Fraction explained.** For the least squares line, the total squared gap $\sum (y_i-\bar y)^2$ splits into the part explained by the line and the leftover part $\sum (y_i-\hat y_i)^2$. The leftover part equals $(1-r^2)\sum (y_i-\bar y)^2$. So $r^2$ is the explained fraction.

**Links to the normal distribution.** If the pairs come from a bivariate normal distribution (a bell-shaped cloud in two directions), the average of $y$ given $x$ is exactly a straight line. Galton's heights were close to this shape. Without such a model, the formulas above still describe the best line for the data, but they say nothing certain about future data.

**History caveats.** Galton introduced regression in the 1880s, including the 1886 paper. He worked out the idea of a correlation measure around 1888. Karl Pearson later gave the product-moment formula for $r$ in the 1890s, and it is now called Pearson's correlation. The method of least squares itself is older, from Legendre and Gauss in the early 1800s. Galton's own data and some of his claims about heredity were later criticised, and he promoted eugenics, so his work is best read with that history in mind.

**Warnings.** Anscombe's quartet (1973) is four small data sets with nearly the same $r$ and the same line, yet very different shapes. Always look at the plot. A single extreme dot can change $r$ a lot. And a trend seen in each of several groups can reverse when the groups are mixed, which is called Simpson's paradox.
:::

## Quick check

1. For the points $(0,1)$, $(1,3)$, $(2,5)$, what is $r$? ||| $r = 1$. All three points lie exactly on the line $y = 1 + 2x$, rising, so the fit is perfect.
2. A line has slope $b = 0.5$ and passes through $(\bar x, \bar y) = (4, 10)$. What is the prediction at $x = 6$? ||| $\hat y = 10 + 0.5(6-4) = 11$.
3. Two things have $r = 0.95$. Does one cause the other? ||| Not necessarily. They move together, but a third factor or chance could explain it.
`,
  problems: [
    {
      id: "regression-correlation-slope",
      kind: "numeric",
      level: 2,
      prompt: md`Find the least squares slope $b$ for the points $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$, $(5,4)$.`,
      answer: 0.8,
      hints: ["Both averages are 3.", "The sum of products of gaps is 8 and the sum of squared $x$ gaps is 10."],
      solution: md`$\bar x = 3$ and $\bar y = 3$. The $x$ gaps are $-2,-1,0,1,2$ and the $y$ gaps are $-2,0,-1,2,1$. The products are $4+0+0+2+2 = 8$. The squared $x$ gaps add to $10$. So $b = 8/10 = 0.8$.`,
    },
    {
      id: "regression-correlation-predict",
      kind: "numeric",
      level: 2,
      prompt: md`For the same points $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$, $(5,4)$, the line is $\hat y = a + 0.8x$. Predict $y$ at $x = 6$.`,
      answer: 5.4,
      hints: ["The line passes through $(\\bar x, \\bar y) = (3,3)$.", "Find $a = \\bar y - 0.8\\bar x$ first."],
      solution: md`$a = 3 - 0.8\cdot 3 = 0.6$. So $\hat y = 0.6 + 0.8\cdot 6 = 0.6 + 4.8 = 5.4$.`,
    },
    {
      id: "regression-correlation-interpret",
      kind: "choice",
      level: 1,
      prompt: md`A study finds a correlation of $r = -0.8$ between hours of video games and exam scores. Which statement is best supported?`,
      options: [
        "More game hours go with lower scores, fairly strongly, in a roughly straight-line way.",
        "Playing games causes lower scores.",
        "Only 20% of students are affected.",
        "The correlation is weak because it is negative.",
      ],
      correct: 0,
      hints: ["What does the sign tell you? What does the size tell you?"],
      solution: md`The minus sign means the values move in opposite directions. The size $0.8$ is fairly close to 1, so the pattern is fairly strong. Correlation alone does not show cause, so the second option goes too far. Negative does not mean weak.`,
    },
    {
      id: "regression-correlation-cause",
      kind: "choice",
      level: 1,
      prompt: md`Ice cream sales and sunburn cases are strongly correlated across the months of a year. What is the most sensible explanation?`,
      options: [
        "Ice cream causes sunburn.",
        "Sunburn makes people buy ice cream.",
        "Hot, sunny weather drives both.",
        "The correlation must be a calculation error.",
      ],
      correct: 2,
      hints: ["Look for a third factor linked to both."],
      solution: md`Hot sunny months bring more ice cream sales and more time in the sun. A shared cause is the best explanation. This is why correlation does not show that one thing causes the other.`,
    },
    {
      id: "regression-correlation-rsq",
      kind: "numeric",
      level: 2,
      prompt: md`Two measurements have correlation $r = -0.6$. What fraction of the variation in $y$ is explained by the best line? Give a decimal.`,
      answer: 0.36,
      hints: ["The explained fraction is $r^2$."],
      solution: md`$r^2 = (-0.6)^2 = 0.36$. So 36% of the variation is explained by the line.`,
    },
    {
      id: "regression-correlation-slope-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`The correlation is $r$, the standard deviation of $x$ is $v$ and the standard deviation of $y$ is $u$. Write the least squares slope $b$ in terms of $r$, $u$ and $v$.`,
      answer: "r*u/v",
      variables: ["r", "u", "v"],
      hints: ["The slope is $r$ times a ratio of spreads.", "Which spread goes on top, that of $y$ or of $x$?"],
      solution: md`The slope is $b = r\,\dfrac{s_y}{s_x} = \dfrac{r\,u}{v}$. The spread of $y$ goes on top because the slope is rise (in $y$) over run (in $x$).`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Regression line", tex: "\\hat y = a + b x,\\quad b = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2},\\quad a = \\bar y - b\\bar x" },
      { name: "Correlation coefficient", tex: "r = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sqrt{\\sum (x_i-\\bar x)^2}\\sqrt{\\sum (y_i-\\bar y)^2}}", note: "Always between -1 and 1." },
      { name: "Slope from r", tex: "b = r\\,\\frac{s_y}{s_x}" },
      { name: "Explained fraction", tex: "r^2" },
    ],
    keyIdeas: [
      "The least squares line passes through the point of averages and minimises the sum of squared vertical gaps.",
      "r is unitless, lies between -1 and 1, and measures only straight-line association.",
      "When |r| < 1, predictions are closer to average than the input is: regression to the mean.",
    ],
    pitfalls: [
      "Correlation does not show cause: a third factor can drive both.",
      "r near 0 does not mean no relationship, only no straight-line one.",
      "Do not predict far outside the range of the data.",
    ],
  },
  glossary: [
    { term: "regression line", plain: "The straight line that passes as close as possible to a cloud of data points.", definition: "The line $\\hat y = a + bx$ minimising the sum of squared vertical gaps to the data.", etymology: "From Latin regressus, 'a going back'.", origin: "Galton used 'regression' in the 1880s for the pull of offspring heights back toward the average." },
    { term: "correlation coefficient", plain: "A number between -1 and 1 that says how closely points follow a straight line.", definition: "The ratio of the sum of products of gaps to the product of the root sums of squares; Pearson's $r$.", etymology: "Latin com-, 'together' + relatio, 'a bringing back'.", origin: "Galton developed the idea around 1888; Karl Pearson gave the modern formula in the 1890s." },
    { term: "scatter plot", plain: "A picture that shows each pair of measurements as one dot.", definition: "A graph of paired values $(x_i, y_i)$ as points in the plane." },
    { term: "regression to the mean", plain: "Extreme values tend to be followed by values closer to average when two measures are only loosely linked.", definition: "When $|r|<1$, the expected standardised $y$ is smaller in size than the standardised $x$.", origin: "Described by Galton in the 1880s from heights of parents and children." },
  ],
});
