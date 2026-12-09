import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "aryabhata",
  title: "Aryabhata: Sines and Planetary Mathematics",
  strand: "geometry",
  era: "transmission",
  year: 499,
  yearNote: "Aryabhatiya, 499 CE.",
  origin: "Aryabhata",
  prerequisites: ["ptolemy-trig","place-value"],
  difficulty: 3,
  summary: "Sine tables, π ≈ 3.1416 and algorithmic astronomy.",
  minutes: 26,
  objectives: [
    "Explain what Aryabhata's jya (half-chord) is and how it relates to the modern sine.",
    "Compute values of the half-chord for a circle of radius 3438 and compare his value of pi with other approximations.",
    "Use a half-chord table to turn an angle into a length.",
  ],
  lesson: md`
> **In simple words.** Aryabhata was an Indian astronomer who wrote a short book of rules for the sky. It contains a table of sines, which turn angles into lengths. It also gives pi as about 3.1416, which is very close. Its rules for planets are step-by-step recipes.

## The author and the book

Aryabhata wrote the *Aryabhatiya* in India. A verse in the book gives the date, and historians read it as 499 CE. He says he was 23 years old when he wrote it, which would put his birth in 476 CE. Where he lived is debated. He worked at a place called Kusumapura, usually identified with the city of Pataliputra (modern Patna).

The book is very short, about 120 verses. It is written in Sanskrit verse so that it could be memorised. It has four parts. The first holds large time units and the table of sines. The others cover arithmetic and geometry, time and planets, and the sphere of the sky.

Aryabhata used the place-value system with ten digits that you studied earlier. His tables and numbers, however, were written in a letter code that fitted the verses.

## From chords to half-chords

Draw a circle and pick two points on it. The straight line joining them is a **chord**. Greek astronomers such as Ptolemy used tables of chords.

Aryabhata instead used the **half-chord**. For an arc of the circle, he took half of the chord of double that arc. He called it *jya*. This is the same quantity as the modern **sine** (the height of a point on a circle above the middle line, for a given angle). The difference is the size of the circle. A modern sine uses a circle of radius 1. Aryabhata used a circle of radius $R = 3438$.

Why 3438? A full circle is 360 degrees, which is $360 \times 60 = 21600$ minutes of arc. Aryabhata measured the radius in the same minutes. Then the circumference is 21600 units, and the radius is about $21600 \div (2 \times 3.1416) \approx 3437.7$. Rounded, that gives 3438.

His table lists 24 values, one for each step of $3^\circ 45'$ (one twenty-fourth of a right angle). The first values are 225, 449, 671, 890 and 1105. The last one, for a right angle, is 3438, the radius itself.

## A worked example

Find the half-chord of $30^\circ$ in the circle of radius 3438.

Inside a circle, put six equal chords around it. Each chord of $60^\circ$ is exactly as long as the radius. So the half-chord of $30^\circ$ is half of the radius:

$$3438 \div 2 = 1719.$$

This is the eighth value in the table, because $8 \times 3.75^\circ = 30^\circ$. Now the table is useful. In a right triangle with a $30^\circ$ angle and hypotenuse 3438 (the longest side), the side opposite the angle has length 1719.

To use the table in general, scale. If the hypotenuse is $h$, the side opposite the angle $\theta$ is

$$h \times \frac{\text{table value for } \theta}{3438}.$$

> **Try it.** In a right triangle with a $30^\circ$ angle, the side facing that angle is half the hypotenuse. If the hypotenuse is 10 metres long, how long is that side? (Answer: 5 metres.)

## How good was his value of pi?

Aryabhata gave a rule: add 4 to 100, multiply by 8, and add 62000. The result, 62832, is "approximately" the circumference of a circle with diameter 20000. So he used

$$\pi \approx \frac{62832}{20000} = 3.1416.$$

The true value of pi is 3.14159265..., so his value is off by less than 0.00001. The common school value 22/7 is 3.142857..., about 0.0013 too big. Both numbers are only approximations, because pi never ends and never repeats. It is notable that Aryabhata himself called his value approximate.

## The sky as a calculation

Aryabhata's astronomy used circles and rules, not pictures. He gave periods of the planets in huge time units and recipes to find where a planet is on a given day. Many historians read his verses as saying that the Earth turns on its axis, which explains the daily motion of the stars. He also explained eclipses as shadows of the Earth and Moon. Scholars still discuss some details of his planetary models, so treat the finer points with care.

:::detailed
### Historical caveats and the sine table

**Dating.** The verse that gives 499 CE is interpreted from his statement about the Kali Yuga year 3600. The date of his own birth, 476 CE, comes from the same reading. Few other facts about his life are secure.

**The word "sine".** The Sanskrit *jya* ("bowstring") and its synonym *jiva* were borrowed into Arabic as *jiba*. Arabic is written without short vowels, so later readers took it for the real Arabic word *jayb* ("fold" or "pocket"). A twelfth-century Latin translator is traditionally said to have rendered it *sinus*, which gives "sine". Historians accept this chain in outline.

**Precision.** For a circle of radius $R$ and an angle $\theta$ the modern relation is $\text{jya}(\theta) = R\sin\theta$. With $R = 3438$ and $\theta = 45^\circ$,
$$3438 \times \frac{1}{\sqrt 2} \approx 2431,$$
which agrees with the twelfth table entry ($12 \times 3.75^\circ = 45^\circ$). Most entries computed with true sines to the nearest whole number match the traditional table, though a few differ by 1.

**Rule for the table.** Aryabhata describes a method for building the table by differences. Let $s_k$ be the $k$-th value, with $s_1 = 225$, and let $d_k = s_k - s_{k-1}$ with $s_0 = 0$. His rule says that $d_{k+1}$ is the first difference 225 minus $(s_1 + \dots + s_k)/225$. For the second value this gives $d_2 = 225 - 225/225 = 224$, so $s_2 = 449$. For the third, $d_3 = 225 - (225 + 449)/225 \approx 222$, so $s_3 = 671$. Both match the table.

The rule works because sines obey $\sin((k+1)h) - 2\sin(kh) + \sin((k-1)h) = -4\sin^2(h/2)\,\sin(kh)$. Adding these relations up gives the rule, with $225$ replaced by $1/(4\sin^2(h/2)) \approx 233.5$ for the step $h = 3.75^\circ$. So his divisor 225 is a convenient approximation, and the rule is only approximately right.

**Where Aryabhata stands.** Similar sine ideas appear in earlier Indian astronomical texts such as the *Surya Siddhanta* tradition, whose exact dates are uncertain. The *Aryabhatiya* is the earliest surviving text with a complete sine table that is dated with confidence.

**What is not claimed here.** We do not check his table entry by entry. We also do not settle how his planetary models should be described. In their basic layout the planets move on circles around the Earth, and scholars debate finer points.
:::

## Quick check

1. In Aryabhata's circle of radius 3438, what is the half-chord of $30^\circ$? ||| Half the radius: $3438 \div 2 = 1719$.
2. Which is closer to the true pi: 22/7 or 3.1416? ||| 3.1416. It is off by about 0.000007, whereas 22/7 is off by about 0.0013.
3. What does jya mean in plain words? ||| It is the half-chord of a circle, which is what we now call the sine, measured in a circle of radius 3438.
`,
  problems: [
    {
      id: "aryabhata-pi-circumference",
      kind: "numeric",
      level: 1,
      prompt: md`Use Aryabhata's value $\pi \approx 62832/20000$ to find the circumference of a circle of diameter 10000.`,
      answer: 31416,
      hints: ["Circumference is pi times diameter.", "Half the diameter 20000 gives half of 62832."],
      solution: md`$\dfrac{62832}{20000} \times 10000 = 31416$.`,
    },
    {
      id: "aryabhata-half-chord-30",
      kind: "numeric",
      level: 2,
      prompt: md`In a circle of radius 3438, a chord of $60^\circ$ is as long as the radius. What is the half-chord (jya) of $30^\circ$?`,
      answer: 1719,
      hints: ["Take half of the chord of double the arc."],
      solution: md`The chord of $60^\circ$ equals the radius 3438, so the half-chord of $30^\circ$ is $3438/2 = 1719$.`,
    },
    {
      id: "aryabhata-radius",
      kind: "numeric",
      level: 2,
      prompt: md`A full circle is $360 \times 60 = 21600$ minutes of arc. Using $\pi = 3.1416$, the radius is $21600 / (2\pi)$. Round to the nearest whole number.`,
      answer: 3438,
      hints: ["Compute $2 \\times 3.1416 = 6.2832$.", "Divide 21600 by 6.2832 and round."],
      solution: md`$21600 / 6.2832 \approx 3437.74$, which rounds to $3438$. This is Aryabhata's radius.`,
    },
    {
      id: "aryabhata-pi-compare",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about pi approximations is correct?`,
      options: [
        md`$22/7$ is exactly pi.`,
        md`$3.1416$ is closer to pi than $22/7$ is.`,
        md`$22/7$ is closer to pi than $3.1416$ is.`,
        md`$3.1416$ is exactly pi.`,
      ],
      correct: 1,
      hints: ["Compute both values and compare with 3.14159265."],
      solution: md`$22/7 = 3.142857\ldots$ is off by about 0.0013. $3.1416$ is off by about 0.000007. Neither is exact, because pi is irrational.`,
    },
    {
      id: "aryabhata-jya-word",
      kind: "choice",
      level: 1,
      prompt: md`Aryabhata's *jya* corresponds to which modern idea?`,
      options: [
        "The full chord of an arc",
        "The tangent of an angle",
        md`The sine, scaled to a circle of radius 3438`,
        "The ratio of circumference to diameter",
      ],
      correct: 2,
      hints: ["Jya is a half-chord."],
      solution: md`The jya of an arc is half the chord of double the arc. This equals $R\sin\theta$ with $R = 3438$.`,
    },
    {
      id: "aryabhata-pi-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Write the circumference of a circle with diameter $d$ using Aryabhata's ratio $62832/20000$.`,
      answer: "62832*d/20000",
      variables: ["d"],
      hints: ["Circumference equals pi times diameter."],
      solution: md`$C = \dfrac{62832}{20000}\, d = 3.1416\, d$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Half-chord (jya)", tex: "\\text{jya}(\\theta) = R\\sin\\theta,\\quad R = 3438" },
      { name: "Aryabhata's pi", tex: "\\pi \\approx \\dfrac{62832}{20000} = 3.1416" },
      { name: "Radius in minutes of arc", tex: "R = \\dfrac{21600}{2\\pi} \\approx 3438" },
    ],
    keyIdeas: [
      "A half-chord table turns angles into lengths without drawing.",
      "Aryabhata's radius of 3438 comes from measuring the circle in minutes of arc.",
      "His pi, 3.1416, is a very good approximation but is not exact, and he called it approximate.",
    ],
    pitfalls: [
      "The Indian table gives half-chords for a circle of radius 3438, not for radius 1.",
      "Neither 22/7 nor 3.1416 is exactly pi.",
    ],
  },
  glossary: [
    { term: "jya", plain: "The Sanskrit word for half of a circle's chord, which is what we now call the sine.", definition: "Half the chord of double an arc in a circle of fixed radius; equals R sin θ.", etymology: "Sanskrit jya, 'bowstring'.", origin: "Used in Indian astronomy before and in the Aryabhatiya (499 CE)." },
    { term: "Aryabhatiya", plain: "Aryabhata's short Sanskrit book of rules on arithmetic, geometry and astronomy.", definition: "A Sanskrit astronomical and mathematical treatise of about 120 verses, dated 499 CE.", etymology: "Sanskrit: Aryabhata plus the suffix -iya, 'belonging to'.", origin: "Aryabhata, 499 CE." },
    { term: "Kusumapura", plain: "The city in northern India where Aryabhata is said to have worked, usually identified with Pataliputra.", definition: "A name of the city of Pataliputra (modern Patna), where Aryabhata taught according to later tradition.", etymology: "Sanskrit kusuma, 'flower', plus pura, 'city': 'city of flowers'." },
    { term: "minute of arc", plain: "One sixtieth of a degree, used to measure tiny angles in the sky.", definition: "An angular unit equal to 1/60 of a degree; a full circle has 21600 minutes.", etymology: "Latin pars minuta prima, 'first small part'." },
  ],
});
