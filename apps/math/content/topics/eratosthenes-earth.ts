import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "eratosthenes-earth",
  title: "Measuring the Earth",
  strand: "geometry",
  era: "greece",
  year: -240,
  yearNote: "c. 240 BCE; the exact length of the stadion he used is uncertain, so the accuracy of his result is debated.",
  origin: "Eratosthenes of Cyrene",
  prerequisites: ["euclid-elements"],
  difficulty: 2,
  summary: "Estimating Earth's circumference from shadows and angles.",
  minutes: 25,
  objectives: [
    "Explain how a shadow angle and a distance give the size of the Earth.",
    "Compute the circumference from an angle and an arc length.",
    "Use the assumptions behind the method to judge how accurate it can be.",
  ],
  lesson: md`
> **In simple words.** Eratosthenes measured the whole Earth using shadows. At noon on one day the sun was straight overhead in the town of Syene. In Alexandria, far to the north, a stick cast a shadow of about one fiftieth of a full circle. So the distance between the towns is one fiftieth of the way around the Earth.

## The question

Educated Greeks already knew that the Earth is round. They saw the curved shadow it casts on the Moon in an eclipse. They saw ships sink below the horizon hull first. The question was *how big* it is.

Eratosthenes (about 276 to 194 BCE) came from Cyrene, in what is now Libya, and worked as head of the great library at Alexandria in Egypt. Around 240 BCE he found a clever way to measure the Earth without leaving Egypt. His own book on the subject is lost. We know his method from later writers, especially Cleomedes, so details such as the exact numbers come to us second-hand.

## What he saw

He had a report that at noon on the summer solstice (the longest day of the year) the sun at the town of Syene shone straight down a deep well. Syene is the modern Aswan. A stick standing upright there cast no shadow at all. The sun was directly overhead.

At the same moment in Alexandria, an upright stick did cast a shadow. By measuring the stick and its shadow, the angle of the sun away from straight overhead came to about $\tfrac{1}{50}$ of a full circle. A full circle is $360^\circ$, so the angle was

$$\frac{360^\circ}{50} = 7.2^\circ.$$

Alexandria is about 5000 stadia from Syene, according to the traditional account. A **stadion** (plural stadia) is an ancient unit of length, roughly the length of a running track.

## The key picture

The sun is very far away. So its rays arrive at the Earth almost parallel, like lines on lined paper.

Now draw the Earth as a circle with its centre $O$. Mark Syene $S$ and Alexandria $A$ on the circle. Draw the line from the centre through Syene, and the line from the centre through Alexandria. These are the "straight up" directions at each town.

The sun's rays at $S$ run along the "up" line. The ray at $A$ is parallel to that one, but it makes a slanted angle with the "up" line at $A$. A line crossing two parallel lines makes equal alternate angles. So the shadow angle at Alexandria equals the angle at the Earth's centre between the two towns.

That means the arc from $S$ to $A$ is the same fraction of the whole circle as $7.2^\circ$ is of $360^\circ$.

## The calculation

The angle $7.2^\circ$ is $\tfrac{1}{50}$ of $360^\circ$. So the distance of 5000 stadia is $\tfrac{1}{50}$ of the whole circumference (the distance around the Earth). Then

$$C = 50 \times 5000 = 250{,}000 \text{ stadia}.$$

In general, if the shadow angle is $\theta$ degrees and the distance between the towns is $d$, then

$$C = \frac{360}{\theta}\, d.$$

Later writers report the figure 250,000 stadia, and some report 252,000. The second number is often explained as a change that made it easier to divide into degrees. Historians are not sure of the details.

## How good was it?

The answer depends on how long a stadion was, and that is uncertain.

- With an Egyptian stadion of about 157.5 metres, $250{,}000 \times 157.5 \text{ m} = 39{,}375 \text{ km}$.
- With the Attic stadion of about 185 metres, the answer is $46{,}250 \text{ km}$.

The true distance around the Earth is about 40,000 km. The first reading is within about 2 percent, which is astonishing. The second is about 15 percent too large. Which stadion he meant is unknown, so we cannot say how accurate he really was.

> **Try it.** On a sunny day at noon, measure the shadow of a stick with a friend living in a town 300 km north or south. Compare the sun angles. Use $C = \tfrac{360}{\theta} d$ to estimate the Earth's circumference.

## Why the method was not perfect

Eratosthenes made several simplifications. Syene is not exactly on the line where the sun is overhead on the solstice. Alexandria is not exactly due north of Syene. The distance of 5000 stadia was likely a rounded figure from travel estimates. These errors happen to partly cancel. So his closeness to the truth is a mix of good method and some luck.

:::detailed
### The geometry in detail

Let $O$ be the centre of the Earth, treated as a sphere. Let the vertical line at $A$ extended downward meet $O$. Let the sun's ray through the tip of the stick at $A$ have angle $\theta$ with the stick. The ray through $S$ points along $OS$ toward the sun.

Rays from the sun are treated as parallel. Take the line $OS$ extended outward. It is parallel to the ray at $A$. The line $OA$ extended outward is a transversal across both parallels. The alternate angles at $O$ and at $A$ are equal, by Euclid's *Elements* I.29. So $\angle SOA = \theta$.

On a circle, arc length is proportional to the central angle:

$$\frac{\text{arc } SA}{C} = \frac{\theta}{360^\circ}.$$

Rearranging gives $C = (360/\theta)\,d$ with $d$ the arc length. The radius follows from $C = 2\pi R$:

$$R = \frac{C}{2\pi} = \frac{250{,}000}{2\pi} \approx 39{,}789 \text{ stadia}.$$

With a 157.5 m stadion this is about 6267 km, compared with a modern mean radius of about 6371 km.

### What went wrong, and what went right

Syene lies slightly north of the Tropic of Cancer as the Tropic was then, so the sun was not exactly overhead there at the solstice. Alexandria is also about 3 degrees of longitude west of Syene, so the two towns are not on one meridian (a north-south line). The real angle between them is close to 7 degrees, so the angle he used was reasonable. The travel distance was probably measured by surveyors, or from the time caravans took, and then rounded.

### The unit problem

The stadion varied by region and period. Some modern scholars argue for a stadion near 157.5 m, which matches Egyptian measurement and gives a close result. Others argue for about 185 m. The debate is real and unresolved, so any claim of "he was off by exactly X percent" depends on an assumed unit.

### A myth to avoid

The idea that people before Columbus believed in a flat Earth is a later myth. Greek and medieval scholars knew the Earth was a sphere. Disagreements before Columbus were about the *size* of the Earth, and so about the distance to Asia, not its shape.
:::

## Quick check

1. The shadow angle is $9^\circ$ and the towns are 4000 stadia apart. What is the circumference? ||| $360 / 9 = 40$, so $C = 40 \times 4000 = 160{,}000$ stadia.
2. Why can the sun's rays be treated as parallel? ||| The sun is so far away that rays reaching different places on the Earth are almost exactly parallel.
3. Why do we not know exactly how accurate Eratosthenes was? ||| We do not know the exact length of the stadion he used, and the answer changes with that length.
`,
  problems: [
    {
      id: "eratosthenes-earth-fraction",
      kind: "numeric",
      level: 1,
      prompt: md`The shadow angle at Alexandria is $7.2^\circ$. This is what fraction of a full circle, written as a number $\tfrac{1}{n}$? Give $n$.`,
      answer: 50,
      hints: ["Divide $360$ by $7.2$."],
      solution: md`$360 / 7.2 = 50$, so the angle is $\tfrac{1}{50}$ of a circle.`,
    },
    {
      id: "eratosthenes-earth-circ",
      kind: "numeric",
      level: 1,
      prompt: md`Eratosthenes used a distance of 5000 stadia as $\tfrac{1}{50}$ of the circumference. What circumference, in stadia, does that give?`,
      answer: 250000,
      unit: "stadia",
      hints: ["Multiply 5000 by 50."],
      solution: md`$50 \times 5000 = 250{,}000$ stadia.`,
    },
    {
      id: "eratosthenes-earth-km",
      kind: "numeric",
      level: 2,
      prompt: md`Take one stadion to be 0.1575 km. Convert 250,000 stadia to kilometres.`,
      answer: 39375,
      unit: "km",
      hints: ["Multiply $250{,}000$ by $0.1575$."],
      solution: md`$250{,}000 \times 0.1575 = 39{,}375$ km.`,
    },
    {
      id: "eratosthenes-earth-modern",
      kind: "numeric",
      level: 2,
      prompt: md`Two towns are 800 km apart on a north-south line. The noon shadow angles differ by $6^\circ$. Estimate the Earth's circumference in km.`,
      answer: 48000,
      unit: "km",
      hints: ["$6^\\circ$ is $\\tfrac{1}{60}$ of $360^\\circ$."],
      solution: md`$360/6 = 60$, so $C = 60 \times 800 = 48{,}000$ km. (The true value is about 40,000 km, so the data here are only an exercise.)`,
    },
    {
      id: "eratosthenes-earth-radius",
      kind: "numeric",
      level: 3,
      prompt: md`From $C = 39{,}375$ km, find the radius $R = C / (2\pi)$ in km. Round to the nearest whole number.`,
      answer: 6267,
      tolerance: 1,
      unit: "km",
      hints: ["Divide by $2\\pi \\approx 6.2832$."],
      solution: md`$39{,}375 / 6.28319 \approx 6266.7$, which rounds to 6267 km.`,
    },
    {
      id: "eratosthenes-earth-parallel",
      kind: "choice",
      level: 2,
      prompt: md`Why was it reasonable to treat the sun's rays as parallel?`,
      options: [
        "The sun is so far away that the rays reaching different places are nearly parallel.",
        "The Earth is flat, so rays cannot cross.",
        "The two towns were at the same spot.",
        "Light always travels in straight parallel lines from any source.",
      ],
      correct: 0,
      hints: ["Think about how far the sun is compared with the distance between the towns."],
      solution: md`The sun is far away compared with the distance between Syene and Alexandria. The rays reaching both towns are therefore almost parallel. This lets us use equal alternate angles.`,
    },
    {
      id: "eratosthenes-earth-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`The shadow angle is $t$ degrees and the towns are $d$ apart. Write the circumference in terms of $t$ and $d$.`,
      answer: "360*d/t",
      variables: ["d", "t"],
      hints: ["The arc is $t/360$ of the whole circle."],
      solution: md`The arc $d$ is the fraction $t/360$ of the circle, so $C = 360\,d/t$. For $t = 7.2$ and $d = 5000$ this gives $250{,}000$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Circumference from shadow angle", tex: "C = \\dfrac{360}{\\theta}\\, d" },
      { name: "Eratosthenes' numbers", tex: "\\dfrac{360^\\circ}{7.2^\\circ}=50,\\quad C = 50\\times 5000 = 250{,}000\\ \\text{stadia}" },
      { name: "Radius from circumference", tex: "R = \\dfrac{C}{2\\pi}" },
    ],
    keyIdeas: [
      "A shadow angle equals the angle at the Earth's centre between two towns.",
      "The arc between the towns is the same fraction of the circle as the angle is of 360 degrees.",
      "The answer's accuracy depends on the unknown length of the stadion.",
    ],
    pitfalls: [
      "Do not treat the stadion as a known length: 157.5 m and 185 m are both proposed.",
      "Do not claim people before Columbus thought the Earth was flat.",
    ],
  },
  glossary: [
    { term: "stadion", plain: "An ancient Greek unit of length, about the length of a running track.", definition: "A Greek unit of length of uncertain size, roughly 157 to 185 metres depending on the regional standard.", etymology: "Greek stadion, 'a fixed standard of length', also the foot-race course.", origin: "Its exact size in Eratosthenes' work is debated." },
    { term: "Syene", plain: "The ancient Egyptian town, now called Aswan, where the sun shone straight down at noon on the solstice.", definition: "An ancient town on the Nile, modern Aswan, used by Eratosthenes as the place where the sun was overhead at the summer solstice." },
    { term: "solstice", plain: "The day when the sun is at its highest or lowest point in the sky.", definition: "Either of the two days of the year when the sun's noon height is greatest or least.", etymology: "Latin solstitium, from sol, 'sun' + sistere, 'to stand still'." },
    { term: "gnomon", plain: "An upright stick whose shadow shows the sun's height.", definition: "The upright part of a sundial, or any vertical rod used to measure the sun's angle from its shadow.", etymology: "Greek gnōmōn, 'one who knows, an indicator'." },
  ],
});
