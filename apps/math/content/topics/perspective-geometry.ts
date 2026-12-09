import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "perspective-geometry",
  title: "Perspective",
  strand: "geometry",
  era: "renaissance",
  year: 1435,
  yearNote: "Brunelleschi's perspective experiments c. 1415; Alberti's De pictura, 1435.",
  origin: "Brunelleschi, Alberti",
  prerequisites: ["euclid-elements"],
  difficulty: 3,
  summary: "Painters discover projective geometry.",
  minutes: 25,
  objectives: [
    "Explain why parallel lines in a scene meet at a vanishing point in a picture.",
    "Compute the drawn size of an object from its real size and its distance.",
    "Use similar triangles to place the rows of a floor tiling in a perspective drawing.",
  ],
  lesson: md`
> **In simple words.** In the early 1400s, Italian artists found rules for drawing a flat picture that looks deep. Parallel lines in the real scene are drawn so they meet at one point on the horizon. Objects farther away are drawn smaller, by a steady rule. This was the start of projective geometry.

## The window idea

Imagine you stand still and look at a street through a window. Keep one eye closed and do not move your head. Now trace everything you see onto the glass with a marker. The drawing on the glass is a perspective picture.

This is the idea behind the rules. The flat glass is called the **picture plane**. Each line from your eye to a point in the scene crosses the glass at one spot. Marking all those spots gives the picture.

Two people are tied to this idea. The architect **Filippo Brunelleschi** of Florence made perspective experiments around 1415. The scholar **Leon Battista Alberti** wrote them up in his book *On Painting* (*De pictura*) in 1435. We know of Brunelleschi's work mainly from a biography written later, so the details are less certain than Alberti's text.

## Far things look small

Why are far objects drawn small? Because of similar triangles. Two triangles are similar when they have the same shape but different sizes, so their sides keep the same ratios.

Say your eye is at distance $d$ from the glass. A tree of height $H$ stands at distance $z$ from your eye. The line from your eye to the top of the tree crosses the glass at a height $h$. Similar triangles give

$$\frac{h}{d} = \frac{H}{z}, \qquad\text{so}\qquad h = \frac{d\,H}{z}.$$

Worked example. Your eye is $d = 0.5$ m from the glass. A tree 6 m tall stands $z = 12$ m away. Then

$$h = \frac{0.5 \times 6}{12} = 0.25 \text{ m}.$$

The same tree at 24 m would be drawn 0.125 m tall. Double the distance and the drawn size is cut in half. That is the steady rule.

> **Try it.** A fence post is drawn 8 cm tall when it is 5 m away. How tall is a post of the same size drawn at 20 m? Four times as far means one quarter the size, so 2 cm.

## The vanishing point

Now picture two rails of a straight railway track. In real life they are the same distance apart all the way. Yet in a picture they seem to come together far away.

The reason is the same rule. A rail that is 1.5 m from the centre line is drawn at a distance from the centre line of $d \times 1.5 / z$. As $z$ grows, that number shrinks toward zero. So both rails head for one point. This is called the **vanishing point**.

All the lines in the scene that point in the same direction share the same vanishing point. Lines that run level with the ground, such as the edges of a floor, vanish on the **horizon line**. That is the picture of your eye level.

Some people think the meeting of the rails is a mistake. It is not. It is exactly what your eye sees, because far parts of the scene look closer together.

## Drawing a tiled floor

Alberti showed painters how to draw a floor made of square tiles. Here is the idea with numbers. Let your eye be 1.6 m above the floor, and let the glass be $d = 1$ m from your eye. A row of tile edges at distance $z$ is drawn below the horizon line by

$$\frac{d \times 1.6}{z} = \frac{1.6}{z}.$$

For rows at $z = 2$, $4$ and $8$ metres, the rows are drawn 0.8, 0.4 and 0.2 below the horizon. Each row is half as far below the horizon as the one before, so the rows bunch together as they recede. This bunching is what makes the floor look flat and deep.

Painters used a ruler instead of a formula. They marked equal steps on the bottom edge of the picture and joined them to the vanishing point. A diagonal line then fixed where the cross rows should go.

:::detailed
### The mathematics of the pinhole picture

Place the eye at the origin. Let the picture plane be $z = d$. A scene point $(x, y, z)$ with $z > 0$ projects to

$$(X, Y) = \left(\frac{d\,x}{z},\ \frac{d\,y}{z}\right).$$

**Parallel lines meet.** A line through a point $P$ with direction $(a, b, c)$ is $P + t(a, b, c)$. If $c \neq 0$, then as $t \to \infty$ its image tends to $(da/c,\ db/c)$, which depends only on the direction. So all parallel lines with the same direction $(a,b,c)$ and $c\neq0$ share one vanishing point. If $c = 0$ (the lines are parallel to the picture plane), they have no vanishing point and stay parallel in the picture.

**Straight lines stay straight.** Every line in the scene, together with the eye, lies in a plane. That plane meets the picture plane in a straight line. So straight lines are drawn as straight lines.

**What is not preserved.** Lengths and angles are not preserved. Even the ratio of lengths along a line changes. What survives is a **cross-ratio** of four points on a line. That fact is what turned perspective into a theory of its own, later developed as projective geometry by Desargues (1639) and others.

**Alberti's tiles.** Alberti's construction first draws equal tile widths on the base line, joins them to the centric (vanishing) point, and then finds the depth of each row from a diagonal. The diagonal of a square tile runs at 45 degrees, so its image fixes how deep one row is. The formula $1.6/z$ above gives the same rows by direct projection.

**History caveat.** Brunelleschi's mirror demonstration of the Florence Baptistery is traditionally dated about 1415 to 1420, and it is known from the later account of Manetti. None of his panels survives. Piero della Francesca (second half of the 1400s) gave a fuller mathematical treatment, using Euclid's theorems on similar triangles.
:::

## Quick check

1. A 3 m wall is 6 m from the eye, and the glass is 1 m from the eye. How tall is the wall in the picture? ||| $h = dH/z = 1 \cdot 3 / 6 = 0.5$ m.
2. Where do the two rails of a straight track appear to meet? ||| At a vanishing point on the horizon line.
3. An object is moved three times as far away. How does its drawn height change? ||| It becomes one third as tall.
`,
  problems: [
    {
      id: "perspective-geometry-tree-height",
      kind: "numeric",
      level: 1,
      prompt: md`Your eye is $d = 0.5$ m from the glass. A tree 6 m tall stands 12 m from your eye. How tall, in metres, is it drawn on the glass?`,
      answer: 0.25,
      unit: "m",
      hints: ["Use $h = dH/z$.", "Put $d = 0.5$, $H = 6$, $z = 12$."],
      solution: md`$h = \dfrac{0.5 \times 6}{12} = 0.25$ m.`,
    },
    {
      id: "perspective-geometry-floor-row",
      kind: "numeric",
      level: 2,
      prompt: md`The eye is 1.6 m above a floor, and the glass is $d = 1$ m from the eye. A tile row lies at distance $z = 4$ m. How far, in metres, is it drawn below the horizon line?`,
      answer: 0.4,
      unit: "m",
      hints: ["The floor is 1.6 m below eye level.", "Use $d \\times 1.6 / z$."],
      solution: md`The floor point is 1.6 m below the eye, so it is drawn $\dfrac{1 \times 1.6}{4} = 0.4$ m below the horizon.`,
    },
    {
      id: "perspective-geometry-fence",
      kind: "numeric",
      level: 1,
      prompt: md`A post is drawn 12 cm tall when it is 5 m away. How tall, in centimetres, is the same post drawn when it is 15 m away?`,
      answer: 4,
      unit: "cm",
      hints: ["How many times farther is 15 m than 5 m?", "Drawn size is divided by that same number."],
      solution: md`$15/5 = 3$ times as far, so the drawn height is $12/3 = 4$ cm.`,
    },
    {
      id: "perspective-geometry-meeting",
      kind: "choice",
      level: 1,
      prompt: md`In a painting of straight railway tracks, where do the two rails appear to meet?`,
      options: [
        "At the bottom edge of the picture",
        "At the viewer's feet",
        "At a vanishing point on the horizon line",
        "They never appear to meet",
      ],
      correct: 2,
      hints: ["Think of the rails far away, where things look small."],
      solution: md`Parallel rails share one direction, so they share one vanishing point. For level ground it lies on the horizon line.`,
    },
    {
      id: "perspective-geometry-projection",
      kind: "symbolic",
      level: 2,
      prompt: md`A point is $x$ metres to the right of the eye and $z$ metres ahead. The picture plane is $d$ metres from the eye. Write the sideways position $X$ of its image.`,
      answer: "d*x/z",
      variables: ["d", "x", "z"],
      hints: ["Use similar triangles: $X/d = x/z$."],
      solution: md`The triangle from the eye to the point and the triangle from the eye to the image are similar, so $\dfrac{X}{d} = \dfrac{x}{z}$, which gives $X = \dfrac{dx}{z}$.`,
    },
    {
      id: "perspective-geometry-parallel",
      kind: "choice",
      level: 3,
      prompt: md`Which lines in a scene stay parallel in a perspective picture?`,
      options: [
        "All parallel lines",
        "Lines that point straight away from the viewer",
        "Lines that run level with the ground",
        "Parallel lines that are parallel to the picture plane",
      ],
      correct: 3,
      hints: ["A vanishing point needs the line to go into the depth of the scene.", "What about lines running left to right across your view?"],
      solution: md`A line with no depth component ($c = 0$ in the direction $(a,b,c)$) has no vanishing point, so parallel lines of that kind stay parallel in the picture.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Drawn height", tex: "h = \\frac{d\\,H}{z}", note: "d: eye to glass, H: real height, z: distance to object." },
      { name: "Projection of a point", tex: "(X, Y) = \\left(\\frac{d\\,x}{z}, \\frac{d\\,y}{z}\\right)" },
      { name: "Vanishing point of direction (a, b, c)", tex: "\\left(\\frac{d\\,a}{c}, \\frac{d\\,b}{c}\\right),\\ c \\ne 0" },
    ],
    keyIdeas: [
      "A perspective picture is the trace of lines from the eye on a flat window.",
      "Drawn size is proportional to one over the distance.",
      "Parallel lines that go into the scene share one vanishing point.",
    ],
    pitfalls: [
      "The meeting of parallel lines is correct, not a drawing error.",
      "Lines parallel to the picture plane stay parallel and have no vanishing point.",
      "Drawn size shrinks like 1/z, not like a fixed amount per metre.",
    ],
  },
  glossary: [
    { term: "vanishing point", plain: "The spot in a picture where parallel lines seem to meet.", definition: "The image of the point at infinity of a family of parallel lines that are not parallel to the picture plane.", origin: "Alberti's centric point (1435) is the vanishing point for lines straight into the picture." },
    { term: "horizon line", plain: "The line in a picture at the height of the viewer's eye.", definition: "The image of the points at infinity of all level directions; the vanishing points of level lines lie on it.", etymology: "Greek horizōn, 'bounding circle'." },
    { term: "picture plane", plain: "The flat window on which the scene is drawn.", definition: "The plane between eye and scene on which the image is traced; image points are where lines from the eye cross it.", origin: "Alberti described the picture as a window (De pictura, 1435)." },
    { term: "perspective", plain: "A way of drawing so that a flat picture looks deep.", definition: "A system for representing three-dimensional space on a plane by projecting from a single viewpoint.", etymology: "Latin perspicere, 'to look through'." },
  ],
});
