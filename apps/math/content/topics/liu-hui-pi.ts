import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "liu-hui-pi",
  title: "Liu Hui: Polygons, Pi and Volumes",
  strand: "geometry",
  era: "greece",
  year: 263,
  yearNote: "Liu Hui's commentary on the Nine Chapters, 263 CE.",
  origin: "Liu Hui",
  prerequisites: ["archimedes-pi", "nine-chapters"],
  difficulty: 3,
  summary: "Approximating π with a 3072-gon and improving volume methods.",
  minutes: 28,
  objectives: [
    "Explain how doubling the sides of a polygon inside a circle closes in on the circle's area.",
    "Compute the side and area of an inscribed 12-gon and 24-gon from the hexagon.",
    "Use Liu Hui's slicing idea to compare the volume of a pyramid with the volume of a box.",
  ],
  lesson: md`
> **In simple words.** In 263 CE Liu Hui wrote a commentary that explained why the rules in the Nine Chapters work. He found pi by doubling the sides of a polygon inside a circle, up to 3072 sides, and got about 3.14. He also reasoned about solid shapes by cutting them into thin pieces.

## Rules with reasons

The Nine Chapters on the Mathematical Art is an old Chinese collection of problems and rules. It tells you what to do but rarely says why. Liu Hui lived in the state of Wei in the third century CE. In 263 CE he wrote a commentary on the book.

Liu Hui wanted the reasons. He tested the rules with pictures, cuttings and rearrangements. Where a rule was wrong, he said so.

One example is the circle. The old rule treated pi as exactly 3, so a circle of diameter 10 had circumference 30. Liu Hui showed this number is really the perimeter of the hexagon (a six-sided shape) that fits inside the circle. A circle is longer than its hexagon, so pi must be bigger than 3.

## Squeezing the circle with polygons

Put a regular hexagon inside a circle of radius 1. Each side of the hexagon is exactly 1, the same as the radius. Its perimeter is 6.

Now double the sides. Cut each side's arc in half and join the new corner points. You get a 12-gon, then a 24-gon, then a 48-gon, and so on. Each polygon fills more of the circle. The leftover gaps get thinner and thinner.

So the area of the polygon creeps up toward the area of the circle. For radius 1, the circle's area is exactly $\pi$. That is how a list of polygon areas gives a list of guesses for pi.

## How the side changes when you double

Let $s$ be the side of the polygon with $n$ sides, inside a circle of radius 1. The side of the polygon with $2n$ sides is
$$s_{2n} = \sqrt{2 - \sqrt{4 - s^2}}.$$
Liu Hui found this by using the Pythagorean rule on right triangles, not with this modern notation. The idea is that the half-side, the radius and a small leftover piece form right triangles.

The area is then easy. The $2n$-gon is made of $n$ four-sided pieces. Each piece has two perpendicular diagonals, one the radius and one the side $s$ of the $n$-gon. So each piece has area $\tfrac12 \cdot s \cdot 1$, and
$$A_{2n} = \tfrac{n \cdot s}{2}.$$
This uses the side of the smaller polygon to give the area of the larger one.

## Worked example from the hexagon

Start with $n = 6$ and $s_6 = 1$.

The 12-gon has area $A_{12} = \tfrac{6 \cdot 1}{2} = 3$. So already $\pi$ is a bit more than 3.

Its side is
$$s_{12} = \sqrt{2 - \sqrt{4 - 1}} = \sqrt{2 - \sqrt3} \approx 0.5176.$$

The 24-gon has area
$$A_{24} = \tfrac{12 \cdot 0.5176}{2} \approx 3.1058.$$

The next side is $s_{24} = \sqrt{2 - \sqrt{4 - 0.2679}} \approx 0.2611$, and then $A_{48} = \tfrac{24 \cdot 0.2611}{2} \approx 3.1326$.

> **Try it.** Use the area rule once more with the 48-gon side. First find $s_{48}$ with the doubling formula, then compute $A_{96} = \tfrac{48 \cdot s_{48}}{2}$. You should get about 3.1394.

Here is the table of areas, starting from the hexagon.

| Sides | Area (radius 1) |
|---|---|
| 12 | 3.0000 |
| 24 | 3.1058 |
| 48 | 3.1326 |
| 96 | 3.1394 |
| 192 | 3.1410 |
| 3072 | 3.14159 |

Going from 6 to 3072 sides takes 9 doublings, since $6 \cdot 2^9 = 3072$. Liu Hui is traditionally reported to have used the 96-gon and 192-gon in his main text, and the 3072-gon is the one often tied to his name. He gave pi as about 3.14 (the fraction $\tfrac{157}{50}$) and also a finer value near 3.1416. Sources and later retellings differ in small details.

## Slicing solids

Liu Hui also cared about volumes. A box with sides $a$, $b$ and height $h$ has volume $abh$. A pyramid with a rectangular base that rises over one corner holds exactly one third of that box. Liu Hui had a careful argument for the ratio of its parts.

Think of a box cut into pieces by flat planes. The pieces come in two shapes, and the ratio of their volumes is always 2 to 1. Liu Hui split each piece again into smaller copies of the same shapes, and kept splitting. The leftover bits become too small to matter. The ratio 2 to 1 stays, so it must be exact. This idea of cutting into thin slices is a distant ancestor of modern calculus.

:::detailed
### Details and cautions

**The doubling formula.** Let a chord of the unit circle subtend angle $\theta$ at the centre, so its length is $s = 2\sin(\theta/2)$. The chord for half that angle has length $s' = 2\sin(\theta/4)$, and
$$s'^2 = 4\sin^2(\theta/4) = 2 - 2\cos(\theta/2) = 2 - \sqrt{4 - s^2},$$
because $2\cos(\theta/2) = \sqrt{4 - 4\sin^2(\theta/2)} = \sqrt{4 - s^2}$. This matches the right-triangle reasoning Liu Hui used. For radius $r$ the same formula is $s'^2 = 2r^2 - r\sqrt{4r^2 - s^2}$.

**The area formula.** An inscribed $n$-gon with side $s_n$ and the $2n$-gon built on its arcs satisfy $A_{2n} = \tfrac12 \, n\, s_n\, r$. With trigonometry, $A_n = \tfrac n2 r^2 \sin(2\pi/n)$, and the two descriptions agree. For $r=1$ the 3072-gon gives $A_{3072} \approx 3.141592$. The true value is $\pi = 3.14159265\ldots$

**The error trick.** Liu Hui noticed that $A_{2n} - A_n$ tells you how much area is left over, and that the true area lies between $A_{2n}$ and about $A_{2n} + (A_{2n} - A_n)$. This gave an upper bound without building a polygon outside the circle. Check with the numbers: $A_{96} = 3.13935$, $A_{192} = 3.14103$, so the sum is about 3.14271, a bound bigger than pi. This is a modern reading of his method, and scholars interpret his wording in slightly different ways.

**Volumes.** Liu Hui's argument uses two named solids. A *qiandu* is a wedge shaped like a triangular prism. A *yangma* is a pyramid with a rectangular base and one edge perpendicular to the base. A *bienao* is a tetrahedron with right-angled corners. A box splits into two qiandu, and each qiandu splits into one yangma and one bienao, with volumes in ratio $2:1$. Liu Hui proved the ratio by repeated subdivision, so the yangma has one third of the box volume. He argued by infinite subdivision, but he did not have a modern theory of limits. This is a rigorous sketch in spirit, not a proof by today's standards.

**Two cylinders and the sphere.** Liu Hui compared the volume of a sphere with the shape formed when two equal cylinders cross at right angles. He found that the sphere is $\tfrac{\pi}{4}$ of that shape, but could not find the shape's volume. The shape was solved later by Zu Chongzhi and his son Zu Gengzhi, in the 5th century, with a principle like Cavalieri's from 17th-century Europe.

**Relation to Archimedes.** Archimedes used inscribed and circumscribed polygons up to 96 sides to prove $3\tfrac{10}{71} < \pi < 3\tfrac17$. Liu Hui's method differs: he uses areas and the error trick above. There is no evidence that Liu Hui knew Archimedes' work, so the two should be treated as independent developments.

**Later results.** Zu Chongzhi is reported to have obtained $3.1415926 < \pi < 3.1415927$ and the fraction $\tfrac{355}{113}$. We do not have his own text. Our knowledge comes from later sources, so the details of his method are uncertain.
:::

## Quick check

1. A regular hexagon sits inside a circle of radius 1. What is its perimeter, and what does that say about pi? ||| Each side is 1, so the perimeter is 6. The circle is longer than the hexagon, so $2\pi > 6$ and $\pi > 3$.
2. How many doublings take you from a hexagon to a 3072-gon? ||| Nine, because $6 \cdot 2^9 = 3072$.
3. What is the area of the inscribed 12-gon when the radius is 1? ||| $A_{12} = \tfrac{6 \cdot 1}{2} = 3$.
`,
  problems: [
    {
      id: "liu-hui-pi-area-12",
      kind: "numeric",
      level: 1,
      prompt: md`Use $A_{2n} = \tfrac{n \cdot s}{2}$ with radius 1. A hexagon ($n=6$) has side $s=1$. What is the area of the inscribed 12-gon?`,
      answer: 3,
      hints: ["Put $n = 6$ and $s = 1$ into the formula."],
      solution: md`$A_{12} = \tfrac{6 \cdot 1}{2} = 3$.`,
    },
    {
      id: "liu-hui-pi-area-24",
      kind: "numeric",
      level: 2,
      prompt: md`The inscribed 12-gon in a unit circle has side $s_{12} = \sqrt{2-\sqrt3} \approx 0.5176$. Find the area of the 24-gon using $A_{24} = \tfrac{12\, s_{12}}{2}$. Round to 3 decimals.`,
      answer: 3.106,
      tolerance: 0.001,
      hints: ["$A_{24} = 6 \\cdot s_{12}$."],
      solution: md`$A_{24} = 6 \times 0.5176 = 3.1058 \approx 3.106$.`,
    },
    {
      id: "liu-hui-pi-doublings",
      kind: "numeric",
      level: 2,
      prompt: md`Starting from a hexagon and doubling the number of sides each time, how many doublings give 3072 sides?`,
      answer: 9,
      hints: ["You need $6 \\cdot 2^k = 3072$.", "Divide 3072 by 6 first."],
      solution: md`$3072 / 6 = 512 = 2^9$, so $k = 9$. The sequence is 12, 24, 48, 96, 192, 384, 768, 1536, 3072.`,
    },
    {
      id: "liu-hui-pi-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`An inscribed $n$-gon in a circle of radius $r$ has side $s$. The $2n$-gon built on it has area $\tfrac12 \cdot n \cdot s \cdot r$. Enter this area as an expression in $n$, $s$ and $r$.`,
      answer: "n*s*r/2",
      variables: ["n", "s", "r"],
      hints: ["The $2n$-gon splits into $n$ four-sided pieces with perpendicular diagonals $r$ and $s$.", "Each piece has area $\\tfrac12 \\cdot r \\cdot s$."],
      solution: md`Each piece has area $\tfrac12 r s$, and there are $n$ of them, so the area is $\tfrac{n s r}{2}$. With $r = 1$ this is $\tfrac{ns}{2}$.`,
    },
    {
      id: "liu-hui-pi-archimedes",
      kind: "choice",
      level: 1,
      prompt: md`What do historians say about Liu Hui and Archimedes?`,
      options: [
        "Liu Hui copied Archimedes' book directly",
        "Both used polygons, and there is no known contact between them",
        "Archimedes learned the method from Liu Hui",
        "Neither of them used polygons",
      ],
      correct: 1,
      hints: ["They lived about 500 years apart in very different places."],
      solution: md`Both used polygons to approximate pi, but there is no evidence of contact. Liu Hui worked out his own method, so the other choices are not supported.`,
    },
    {
      id: "liu-hui-pi-pyramid",
      kind: "numeric",
      level: 3,
      prompt: md`A box measures $6 \times 4 \times 3$. A *yangma* (a rectangular-base pyramid with an edge perpendicular to the base) fitting that box has one third of its volume. Find its volume.`,
      answer: 24,
      hints: ["Find the box volume first.", "Then take one third."],
      solution: md`The box has volume $6 \cdot 4 \cdot 3 = 72$. The yangma has $\tfrac13 \cdot 72 = 24$.`,
    },
    {
      id: "liu-hui-pi-hexagon",
      kind: "choice",
      level: 1,
      prompt: md`The old rule "pi equals 3" really gives which shape's perimeter for a circle of diameter 1?`,
      options: ["A square inside the circle", "A hexagon inside the circle", "A hexagon around the circle", "A triangle inside the circle"],
      correct: 1,
      hints: ["The hexagon's side equals the radius."],
      solution: md`For diameter 1 the radius is $\tfrac12$ and the inscribed hexagon has six sides of $\tfrac12$, so its perimeter is 3. Liu Hui pointed out that this is smaller than the circle's circumference.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Doubling the sides (radius 1)", tex: "s_{2n} = \\sqrt{2 - \\sqrt{4 - s_n^{2}}}" },
      { name: "Area from the half-size polygon", tex: "A_{2n} = \\tfrac{1}{2}\\, n\\, s_n\\, r" },
      { name: "Yangma volume", tex: "V = \\tfrac13\\, a\\, b\\, h", note: "Pyramid with a rectangular base a by b and a perpendicular edge of height h." },
    ],
    keyIdeas: [
      "Liu Hui explained why the Nine Chapters rules work, instead of only repeating them.",
      "Doubling the sides of an inscribed polygon from the hexagon up to 3072 sides gives pi near 3.1416.",
      "Cutting solids into smaller and smaller pieces shows volume ratios such as 2 to 1.",
      "He and Archimedes found similar ideas independently, as far as we know.",
    ],
    pitfalls: [
      "Do not say Liu Hui copied Archimedes; there is no known link between them.",
      "The old value 3 is the hexagon's perimeter ratio, not the circle's.",
      "Exact details of his published numbers vary between retellings, so hedge when quoting them.",
    ],
  },
  glossary: [
    { term: "Nine Chapters on the Mathematical Art", plain: "An old Chinese book of problems and rules that Liu Hui explained in his commentary.", definition: "A Chinese collection of 246 problems in nine chapters, compiled over centuries and finalised in roughly the first century CE.", etymology: "The Chinese title is Jiuzhang suanshu.", origin: "Liu Hui's commentary of 263 CE added the reasons behind the rules." },
    { term: "yangma", plain: "A pyramid with a rectangular base and one edge standing straight up from a corner.", definition: "In Liu Hui's solid geometry, a pyramid with rectangular base and a lateral edge perpendicular to the base; its volume is one third of the enclosing box.", origin: "The Chinese term is used in the Nine Chapters and Liu Hui's commentary." },
    { term: "qiandu", plain: "A wedge shaped like a triangular prism, made by cutting a box in half along a slanting plane.", definition: "A solid wedge with right-triangle ends; two of them make up a box.", origin: "The Chinese term is used in the Nine Chapters and Liu Hui's commentary." },
  ],
});
