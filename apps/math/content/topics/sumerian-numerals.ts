import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "sumerian-numerals",
  title: "Proto-Cuneiform Numerals",
  strand: "numbers",
  era: "counting",
  year: -3200,
  yearNote: "Proto-cuneiform numerical tablets from Uruk IV-III, c. 3350-3000 BCE.",
  origin: "Uruk, Sumer",
  prerequisites: ["clay-tokens"],
  difficulty: 1,
  summary: "Impressed signs in clay for counts of grain, beer and livestock: the roots of base 60.",
  minutes: 16,
  objectives: [
    "Explain how proto-cuneiform signs were pressed into clay and how the sizes of the signs were related.",
    "Compute the value of a collection of numeral signs with the factors 10 and 6.",
    "Use the difference between separate units and place value to describe what these early numerals were not.",
  ],
  lesson: md`
> **In simple words.** In the city of Uruk, scribes pressed signs into wet clay to record grain, beer and animals. Different signs stood for different sizes of count, and each size was 10 or 6 times the one before. This mix is the root of base 60, which still shows on every clock.

## Writing numbers in clay

Around 3350 to 3000 BCE, the city of Uruk in southern Mesopotamia (now Iraq) was one of the largest in the world. Its temples collected grain and handed out food, so officials needed lasting records.

Their solution was the clay tablet. A scribe took a lump of wet clay, flattened it, and pressed shapes into it with the end of a reed or a stick. This is the oldest known system of written numbers. Scholars call it **proto-cuneiform**, because it came before the wedge-shaped cuneiform of later centuries.

Several of the earliest tablets record only numbers and a sign for the thing counted. Others also list a few names or titles.

## Signs for different sizes

A sign is a shape for a quantity. In the best-studied system, used for counting many everyday goods, there were several signs. The first five had these values:

| Sign (size) | Value |
| --- | --- |
| small wedge | 1 |
| small circle | 10 |
| large wedge | 60 |
| large wedge with a circle | 600 |
| large circle | 3600 |

Look at how each value grows from the last: $1 \to 10$ is times 10, $10 \to 60$ is times 6, $60 \to 600$ is times 10, and $600 \to 3600$ is times 6. The pattern is 10, 6, 10, 6.

Because $10 \times 6 = 60$ and $60 \times 60 = 3600$, this scheme is the early form of counting in sixties.

## Reading a tablet

Here is a worked example. A tablet shows 2 large wedges, 3 small circles and 4 small wedges, all for sheep.

1. The 2 large wedges are worth $2 \times 60 = 120$.
2. The 3 small circles are worth $3 \times 10 = 30$.
3. The 4 small wedges are worth $4 \times 1 = 4$.

The total is $120 + 30 + 4 = 154$ sheep.

In general, if you have $p$, $q$, $r$, $s$, $t$ signs of the five sizes (from largest to smallest), the total is

$$N = 3600p + 600q + 60r + 10s + t.$$

This is just the till drawer idea: count each slot, then add the slots up.

> **Try it.** One sign means 60, another means 10 and another means 1. Show 137 using as few signs as you can. Then check by adding the values back up.

## What these numerals were not

A modern number like 154 uses place value, which means the position of a digit tells its size. The digit 5 in 154 means 50 because of where it sits.

The Uruk signs were not like that. Each shape had its own value wherever it was placed, like coins in a till. You could shuffle the signs and the total would not change.

True place value in base 60 came later, in Babylonian mathematics, about 1,500 years afterwards. That is a different topic.

## Why 60 still matters

Our clocks keep this echo. An hour has 60 minutes and a minute has 60 seconds. A circle is split into 360 degrees, and $360 = 6 \times 60$. Historians link these habits to Mesopotamian counting, though the full story is long and has many steps.

:::detailed
### Several systems, not one

Proto-cuneiform scribes did not use one single number system. Specialists have identified several, each used for different kinds of goods. The one in the lesson is usually called the sexagesimal system, labelled S. Another is often called the bisexagesimal system, used in some tablets for counting grain-related items, and there were others for measures of capacity, area and time.

The same sign can therefore stand for different values in different systems. A reader had to know the context, usually from the sign for the thing counted. Details of the less common systems are still studied, and some readings are uncertain.

### Why 10 and 6 alternate

Nobody knows for certain why the factors alternate. One suggestion is that base 60 is convenient because 60 has many divisors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 and 60. That makes splitting goods into equal shares easy. But the alternating pattern in Uruk is older than later place-value use, so it should not be explained only by later advantages.

### Not the same as Babylonian place value

In later Babylonian notation, the same wedge sign could mean 1, 60, or 3600, depending on position. For instance, a wedge followed by another wedge in the next place stood for $1 \times 60 + 1 = 61$. In Uruk notation, 61 would instead be written with a large wedge and a small wedge, each having its own fixed value. So the two systems share the number 60, but they work differently.
:::

## Quick check

1. A tablet shows 3 large wedges, 2 small circles and 5 small wedges. What is the total? ||| $3 \times 60 + 2 \times 10 + 5 = 205$.
2. By what factor does the value grow from the sign for 10 to the sign for 60? ||| By a factor of 6, since $10 \times 6 = 60$.
3. Why is it wrong to say Uruk scribes used full place value? ||| Each sign had a fixed value wherever it stood, so position did not matter; place value came later.
`,
  problems: [
    {
      id: "sumerian-numerals-total",
      kind: "numeric",
      level: 1,
      prompt: md`Using the signs 1, 10, 60, 600 and 3600, a tablet shows 3 signs of value 60, 2 signs of value 10 and 5 signs of value 1. What is the total?`,
      answer: 205,
      hints: ["Multiply each count by its value.", "Then add the three amounts."],
      solution: md`$3 \times 60 = 180$, $2 \times 10 = 20$, and $5 \times 1 = 5$. The total is $180 + 20 + 5 = 205$.`,
    },
    {
      id: "sumerian-numerals-factor",
      kind: "numeric",
      level: 1,
      prompt: md`By what factor does the sign value grow from the sign for 10 to the sign for 60?`,
      answer: 6,
      hints: ["Divide 60 by 10."],
      solution: md`$60 \div 10 = 6$, so the factor is 6.`,
    },
    {
      id: "sumerian-numerals-big",
      kind: "choice",
      level: 2,
      prompt: md`Going from the sign for 600 to the sign for 3600, the value is multiplied by which number?`,
      options: ["10", "60", "6", "5"],
      correct: 2,
      hints: ["Compute $3600 \\div 600$."],
      solution: md`$3600 \div 600 = 6$. The factors alternate 10, 6, 10, 6 along the signs 1, 10, 60, 600, 3600.`,
    },
    {
      id: "sumerian-numerals-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`A tablet has $p$ signs of 3600, $q$ of 600, $r$ of 60, $s$ of 10 and $t$ of 1. Write the total $N$ as an expression in $p, q, r, s, t$.`,
      answer: "3600*p+600*q+60*r+10*s+t",
      variables: ["p", "q", "r", "s", "t"],
      hints: ["Multiply each count by its sign value, then add."],
      solution: md`Each count is multiplied by its value, so $N = 3600p + 600q + 60r + 10s + t$.`,
    },
    {
      id: "sumerian-numerals-place",
      kind: "choice",
      level: 2,
      prompt: md`Which statement about the Uruk numeral signs is correct?`,
      options: [
        "Each sign had its own value wherever it was placed, so they were separate units, not place value.",
        "They used full base 60 place value just like later Babylonian tablets.",
        "They were written only with decimal digits 0 to 9.",
        "The sign shapes changed value depending on the column.",
      ],
      correct: 0,
      hints: ["Think about the till drawer: does the slot or the order matter?"],
      solution: md`The signs worked like separate coin types. Positional notation arrived about 1,500 years later in Babylonian mathematics.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Sign values", tex: "1,\\ 10,\\ 60,\\ 600,\\ 3600", note: "Factors alternate 10, 6, 10, 6 in the best-studied counting system." },
      { name: "Total from sign counts", tex: "N = 3600p + 600q + 60r + 10s + t", note: "p, q, r, s, t count the signs from largest to smallest." },
    ],
    keyIdeas: [
      "Uruk scribes pressed signs into wet clay to record counts of grain, beer and animals.",
      "Sign values grew by factors of 10 and 6 alternately, the root of base 60.",
      "The signs were separate units; the order did not matter, so this is not place value.",
    ],
    pitfalls: [
      "Do not say Uruk used full place value; that came later in Babylon.",
      "Several number systems existed for different goods, so a sign's value depends on context.",
    ],
  },
  glossary: [
    { term: "proto-cuneiform", plain: "The earliest clay writing from Uruk, before wedge-shaped cuneiform.", definition: "The earliest stage of writing in Mesopotamia, from about 3350 to 3000 BCE, with impressed number signs and drawn pictographic signs.", etymology: "Greek proto-, 'first', plus cuneiform, from Latin cuneus, 'wedge', and forma, 'shape'.", origin: "The term cuneiform was in use in Europe by the 1700s." },
    { term: "Uruk", plain: "A huge ancient city in southern Mesopotamia, home of the earliest known writing.", definition: "A Sumerian city, in present-day Iraq, whose temple archives hold the oldest known written tablets." },
    { term: "place value", plain: "The idea that where a digit sits tells how much it is worth.", definition: "A notation in which a symbol's value depends on its position, as in 154 where 5 means 50.", origin: "Babylonian base 60 notation, from the early second millennium BCE, is the earliest known positional system." },
  ],
});
