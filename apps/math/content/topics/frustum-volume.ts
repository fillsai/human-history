import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "frustum-volume",
  title: "Volume of a Truncated Pyramid",
  strand: "geometry",
  era: "rivers",
  year: -1850,
  yearNote: "Moscow Mathematical Papyrus, c. 1850 BCE (problem 14).",
  origin: "Egyptian scribes (Moscow Papyrus)",
  prerequisites: ["geometry-basics"],
  difficulty: 2,
  summary: "An exact formula for the volume of a frustum, centuries before its proof.",
  minutes: 25,
  objectives: [
    "Explain what a frustum is and what problem 14 of the Moscow Papyrus computes.",
    "Compute the volume of a square frustum from its height and two sides.",
    "Use a pyramid cut off the top to check the formula.",
  ],
  lesson: md`
> **In simple words.** A frustum is a pyramid with its top sliced off flat. It has a square base, a smaller square top and some height between. An Egyptian scribe gave a rule for the exact space inside it, centuries before anyone wrote a proof.

## What is a frustum?

Take a pyramid with a square base. Slice off the pointed tip with a cut parallel to the base. What is left is a **frustum**. It has a big square at the bottom, a smaller square at the top and sloping sides.

Picture a flower pot that is wide at the rim and narrow at the bottom, with square sides. The question is how much soil fits inside.

Let the base have side $a$ and the top have side $b$. Let the height, straight up from base to top, be $h$.

## The Egyptian problem

The Moscow Mathematical Papyrus is a scroll of maths problems, now in a museum in Moscow. Experts date it to about 1850 BCE. Its problem 14 asks for the volume of a frustum.

The numbers in the problem are height 6, base side 4 and top side 2. The scribe's steps, in modern words, are:

1. Square the base side: $4^2 = 16$.
2. Multiply the two sides: $4 \times 2 = 8$.
3. Square the top side: $2^2 = 4$.
4. Add these three numbers: $16 + 8 + 4 = 28$.
5. Take one third of the height: $6 \div 3 = 2$.
6. Multiply: $2 \times 28 = 56$.

The papyrus says the volume is 56, and then declares that you have found it correctly. In symbols, the rule is

$$V = \frac{h}{3}\left(a^2 + ab + b^2\right).$$

The scribe wrote steps for these numbers. They did not write a general letter formula, and the papyrus does not explain why it works.

## Does the rule make sense?

Test two easy cases.

If the top is as big as the base, then $b = a$. The shape is a plain box with a square floor. The rule gives $\frac{h}{3}(3a^2) = a^2 h$. That is exactly base area times height.

If the top shrinks to a point, then $b = 0$. The shape is a whole pyramid. The rule gives $\frac{h}{3} a^2$, which is one third of base area times height. That is the right volume for a pyramid.

So the rule fits a box at one end and a pyramid at the other. Its middle values are a clever blend.

## A tempting wrong rule

It is tempting to average the two square areas and multiply by the height. For the papyrus numbers that gives

$$6 \times \frac{16 + 4}{2} = 6 \times 10 = 60.$$

That is too big, because the sides get narrower as you go up. The correct answer is 56.

Another wrong idea is to use the average side, 3, and take $6 \times 3^2 = 54$. This is too small. The true rule sits in between, and neither shortcut is right.

> **Try it.** Take height 3, base side 2 and top side 1. Add $2^2$, $2 \times 1$ and $1^2$, then multiply by $3/3 = 1$. You should get 7.

## Checking by cutting off a pyramid

Here is a second way to see the answer. Use a frustum with base side 6, top side 3 and height 4.

Because the top is half as wide as the base, the missing tip must be a small pyramid of height 4 too. So the whole pyramid had height 8.

The whole pyramid has volume $\frac13 \times 6^2 \times 8 = 96$. The tip has volume $\frac13 \times 3^2 \times 4 = 12$. So the frustum holds $96 - 12 = 84$.

Now use the rule: $\frac{4}{3}(36 + 18 + 9) = \frac{4}{3} \times 63 = 84$. The two methods agree.

:::detailed
### A proof of the formula

Let the frustum have base side $a$, top side $b < a$ and height $h$. Complete it to a full pyramid of height $H$. The cut-off tip is a smaller pyramid of height $H - h$. Similar triangles give

$$\frac{H-h}{H} = \frac{b}{a}, \quad\text{so}\quad H = \frac{ha}{a-b}.$$

The frustum equals the big pyramid minus the tip:

$$V = \tfrac13 a^2 H - \tfrac13 b^2 (H-h) = \tfrac13\left[(a^2-b^2)H + b^2 h\right].$$

Since $(a^2 - b^2)H = (a-b)(a+b)\cdot\frac{ha}{a-b} = ha(a+b)$, we get

$$V = \tfrac13 h\left[a(a+b) + b^2\right] = \frac h3\left(a^2 + ab + b^2\right). \qquad \blacksquare$$

This proof uses the fact that a pyramid has volume one third of base times height. That fact is itself not obvious. Greek writers later credited Democritus with the statement and Eudoxus with the first proof. Euclid's *Elements*, Book XII, contains a proof by exhaustion.

### What we do not know

We do not know how the Egyptian scribe found the rule. Some historians have guessed that it came from cutting shapes into pieces, or from earlier measuring experience. Nothing in the papyrus decides the question, so any story about the method is speculation.

The date of about 1850 BCE is an estimate for the text, and scholars disagree on how much of it copies older material.

### Related idea: the rule as a mean

Another way to write the rule is $V = \tfrac13 h \,(a^2 + ab + b^2)$. The bracket is a blend of three areas: the base area $a^2$, the top area $b^2$ and the geometric mean $ab$ of the two areas, since $\sqrt{a^2 b^2} = ab$. Later this led to the prismoidal formula, which handles more general slices.
:::

## Quick check

1. A frustum has height 6, base side 4 and top side 2. What is its volume? ||| $\frac{6}{3}(16 + 8 + 4) = 2 \times 28 = 56$.
2. What does the rule give when the top side equals the base side? ||| It gives $\frac{h}{3}(3a^2) = a^2h$, the volume of a box with a square floor.
3. Why is "average the two areas, then multiply by the height" wrong? ||| The sides shrink as you go up, so the average area overstates the typical slice. With the papyrus numbers it gives 60 instead of 56.
`,
  problems: [
    {
      id: "frustum-volume-moscow",
      kind: "numeric",
      level: 1,
      prompt: md`Use the Egyptian rule for a frustum with height 6, base side 4 and top side 2. Find the volume.`,
      answer: 56,
      hints: ["Compute $a^2 + ab + b^2$ first.", "Multiply by $h/3$."],
      solution: md`$a^2 + ab + b^2 = 16 + 8 + 4 = 28$ and $\frac{6}{3} \times 28 = 56$.`,
    },
    {
      id: "frustum-volume-small",
      kind: "numeric",
      level: 1,
      prompt: md`A frustum has height 9, base side 5 and top side 1. Find its volume.`,
      answer: 93,
      hints: ["Compute $25 + 5 + 1$.", "Then multiply by $9/3 = 3$."],
      solution: md`$a^2 + ab + b^2 = 25 + 5 + 1 = 31$ and $\frac{9}{3} \times 31 = 93$.`,
    },
    {
      id: "frustum-volume-wrong-rule",
      kind: "choice",
      level: 2,
      prompt: md`For height 6, base side 4 and top side 2, a student says the volume is $6 \times \frac{16+4}{2}$. What is wrong with this?`,
      options: [
        "Nothing, the answer 60 is correct",
        "It gives 60, which is too large, because the sides shrink as you go up",
        "It gives 54, which is too small",
        "Averaging is never allowed in geometry",
      ],
      correct: 1,
      hints: ["Compare with the correct answer 56."],
      solution: md`The shortcut gives $6 \times 10 = 60$. The right answer is 56, so the shortcut overstates the volume.`,
    },
    {
      id: "frustum-volume-full-height",
      kind: "numeric",
      level: 3,
      prompt: md`A frustum has base side 6, top side 3 and height 4. If you extend it to a full pyramid, what is the height of the full pyramid?`,
      answer: 8,
      hints: ["The top is half as wide as the base, so the missing tip is half as tall as the whole pyramid."],
      solution: md`Let the full height be $H$. Then the tip has height $H - 4$ and $\frac{H-4}{H} = \frac{3}{6}$. So $H = 8$.`,
    },
    {
      id: "frustum-volume-subtract",
      kind: "numeric",
      level: 3,
      prompt: md`For the frustum with base side 6, top side 3 and height 4, compute its volume as (full pyramid) minus (tip). The full pyramid has height 8.`,
      answer: 84,
      hints: ["A pyramid has volume $\\frac13 \\times$ base area $\\times$ height.", "The tip has base side 3 and height 4."],
      solution: md`Full: $\frac13 \times 36 \times 8 = 96$. Tip: $\frac13 \times 9 \times 4 = 12$. Frustum: $96 - 12 = 84$. The rule gives $\frac43(36+18+9) = 84$ too.`,
    },
    {
      id: "frustum-volume-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Write the volume of a frustum with height $h$, base side $a$ and top side $b$.`,
      answer: "h/3*(a^2+a*b+b^2)",
      variables: ["h", "a", "b"],
      hints: ["Multiply $h/3$ by the sum of the base square, the product of the sides, and the top square."],
      solution: md`$V = \dfrac{h}{3}\left(a^2 + ab + b^2\right)$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Frustum volume (square base and top)", tex: "V = \\dfrac{h}{3}\\left(a^2 + ab + b^2\\right)" },
      { name: "Pyramid volume", tex: "V = \\dfrac{1}{3}\\, a^2 h" },
      { name: "Box check (b = a)", tex: "\\dfrac{h}{3}(3a^2) = a^2 h" },
    ],
    keyIdeas: [
      "A frustum is a pyramid with the top cut off parallel to the base.",
      "Moscow Papyrus problem 14 computes the volume for height 6, base 4, top 2 and gets 56.",
      "The rule works exactly, but the papyrus gives no proof, and we do not know how it was found.",
    ],
    pitfalls: ["Do not average the two areas and multiply by the height; that overstates the volume.", "The rule needs h as the straight-up height, not the slanting side length."],
  },
  glossary: [
    { term: "frustum", plain: "What is left of a pyramid after you slice off its pointed top with a flat cut.", definition: "The part of a pyramid or cone between its base and a plane parallel to the base.", etymology: "Latin frustum, 'a piece broken off'." },
    { term: "Moscow Mathematical Papyrus", plain: "An Egyptian scroll of about 25 maths problems from roughly 1850 BCE, now kept in Moscow.", definition: "An Egyptian papyrus of the Middle Kingdom with worked problems, including the frustum volume in problem 14.", origin: "Named for the Pushkin State Museum in Moscow, where it is held; bought by Vladimir Golenishchev in the 1890s." },
    { term: "square pyramid", plain: "A solid with a square floor and four triangle faces meeting at one point.", definition: "A pyramid whose base is a square; its volume is one third of base area times height.", etymology: "Greek pyramis, of uncertain origin." },
  ],
});
