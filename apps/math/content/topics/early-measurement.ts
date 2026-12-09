import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "early-measurement",
  title: "Weights, Lengths and Standard Units",
  strand: "numbers",
  era: "rivers",
  year: -2500,
  yearNote: "Indus weights and Mesopotamian units are standardised from c. 2500 BCE; exact dates vary by site.",
  origin: "Indus Valley and Mesopotamia",
  prerequisites: ["arithmetic-basics"],
  difficulty: 1,
  summary: "Standardised weights and lengths make trade and building repeatable and drive the need for exact ratios.",
  minutes: 20,
  objectives: [
    "Explain why a standard unit lets distant people get the same measurement.",
    "Compute with ancient unit chains such as shekels, minas, fingers, cubits and rods.",
    "Use a doubling series of weights to build any total by choosing which weights to use.",
  ],
  lesson: md`
> **In simple words.** A standard unit is a length or a weight that everyone agrees on. Once it is fixed, two people in different towns can measure the same thing and get the same answer. Ancient Indus and Mesopotamian communities made matching weights and set units, and that made fair trade and repeatable building possible.

## Why agree on a unit?

Imagine a baker who sells "a handful of flour." A big hand gives more than a small hand, so buyers argue. Now give every shop the same scoop. The argument ends, because the scoop is the **unit**, the fixed amount that we count.

Early cities had this same problem on a much larger scale. They moved grain, metal and cloth between towns. They built walls, canals and temples from thousands of bricks. If a "length" changed from place to place, a wall would not fit and a payment would not be fair.

The first lengths came from the body. A **finger** was the width of a finger. A **cubit** was the length of the forearm, from the elbow to the tip of the middle finger. Bodies differ, so a ruler or a rod was needed. A rod of wood or stone gave everyone the same cubit.

## Weights in the Indus Valley

Cities of the Indus Valley, such as Mohenjo-daro and Harappa, used small stone weights. Many were neat cubes, often made of a hard stone called chert. Archaeologists have found them over a huge area, and they match each other closely.

The smaller weights go up by doubling: 1, 2, 4, 8, 16, 32, 64 in units of one basic weight. Larger ones follow other fixed steps, and some of those look decimal. A commonly quoted size for the basic unit is about 13 to 14 grams, but the exact value varies between sites and between scholars.

Doubling is clever. Take the weights 1, 2, 4, 8, 16, 32 and 64. You can balance any whole total from 1 to 127. Place each weight on the pan once, or leave it off.

**Worked example.** How can a trader weigh out 45 units?

- The biggest weight that fits is 32. Now 45 − 32 = 13 is left.
- The biggest weight that fits in 13 is 8. Now 13 − 8 = 5 is left.
- Next is 4, and then 5 − 4 = 1, which is the weight 1.

So 45 = 32 + 8 + 4 + 1. Four weights are enough, and no other choice of single weights from this set gives 45.

> **Try it.** Use the same method to find which of the weights 1, 2, 4, 8, 16, 32, 64 add up to 100. Check your answer by adding them.

## Lengths and weights in Mesopotamia

Mesopotamia is the land between the Tigris and Euphrates rivers, in what is now Iraq. Its scribes wrote units in chains, where each unit is a whole number of smaller ones. In the common scheme:

- 1 cubit = 30 fingers.
- 1 rod (a longer measuring cord or pole) = 12 cubits.
- 1 mina (a weight) = 60 shekels.
- 1 talent (a large weight) = 60 minas.

You can see the base 60 again here. The scribes also counted in sixties, as you may know from the Babylonian number system.

The **shekel** was a small weight of silver or grain, roughly eight grams in many periods. Do not rely on that value too closely, since it changed with time and place.

**Worked example.** A field is 3 rods long and 2 rods wide. How many square cubits is that?

- 3 rods is $3 \times 12 = 36$ cubits.
- 2 rods is $2 \times 12 = 24$ cubits.
- The area is $36 \times 24 = 864$ square cubits.

Also, one rod is $12 \times 30 = 360$ fingers. Converting between units is just multiplying along the chain.

## Ratios, bricks and building

A **ratio** compares two sizes, such as "this is twice that." Standard units turn comparisons into numbers.

Many bricks from Indus cities have length, width and height in the ratio 4 : 2 : 1. A brick 28 cm long is then 14 cm wide and 7 cm high. Bricks with the same shape fit together in many neat patterns. That is why a mason can build a straight wall without measuring each brick again.

Egypt had its own cubit too, the royal cubit of about 52 centimetres. It was split into 7 palms of 4 fingers each. Egyptian builders cut a master cubit rod in stone and copied it.

:::detailed
### What we know, and what we do not

**Indus weights.** Excavated cubical weights fall into a series with a ratio pattern: 1, 2, 4, 8, 16, 32, 64, then larger values such as 160, 320, 640 and more, in units of the basic weight. The exact basic mass is debated, and measured weights scatter slightly around the ideal ones. It is not known how they were used for every purpose, nor how the Indus authorities enforced them. The Indus script is undeciphered, so we have no written rules.

**Lengths.** Inscribed scales of shell and ivory have been reported from Mohenjo-daro and Lothal. Their marked unit is often quoted at about 1.32 inches (about 33.5 mm) for Mohenjo-daro, but both the identification and the size are discussed by specialists.

**Mesopotamian units.** Units varied by city and period. The chain "30 fingers = 1 cubit, 12 cubits = 1 rod" is standard in many Old Babylonian texts, and the mina of 60 shekels is common. Mass values for the shekel differ from site to site.

**Doubling as binary.** A weight series 1, 2, 4, ..., $2^{k}$ lets you make every total from 1 to $2^{k+1}-1$ using each weight at most once. This works because every whole number has exactly one binary expansion. The Indus makers probably chose doubling for practical balance weighing, and we do not know that they thought in terms of binary numerals.

**Why ratios matter.** If the unit is fixed, a measurement becomes a number, and two measurements can be compared by dividing. This is the practical seed of the idea of ratio that later Greek mathematics treated in a rigorous way.
:::

## Quick check

1. How many fingers are in one rod, if 1 cubit = 30 fingers and 1 rod = 12 cubits? ||| $12 \times 30 = 360$ fingers.
2. Which single weights from 1, 2, 4, 8, 16, 32 add up to 21? ||| $21 = 16 + 4 + 1$.
3. Why does a fixed unit help trade? ||| Two people in different places can measure the same thing and get the same number, so payment is fair.
`,
  problems: [
    {
      id: "early-measurement-weights-45",
      kind: "numeric",
      level: 1,
      prompt: md`A trader has weights of 1, 2, 4, 8, 16, 32 and 64 units. Each weight can be used at most once, all on one pan. What is the smallest number of weights needed to balance exactly 45 units?`,
      answer: 4,
      hints: ["Start with the largest weight that is not more than 45.", "Subtract it and repeat with what is left."],
      solution: md`$45 = 32 + 8 + 4 + 1$, so 4 weights. This is the only way to build 45 from distinct weights in this set, so 4 is also the smallest.`,
    },
    {
      id: "early-measurement-rod-fingers",
      kind: "numeric",
      level: 1,
      prompt: md`In a Mesopotamian scheme, 1 cubit is 30 fingers and 1 rod is 12 cubits. How many fingers are in 1 rod?`,
      answer: 360,
      unit: "fingers",
      hints: ["Multiply along the chain of units."],
      solution: md`$12 \times 30 = 360$ fingers.`,
    },
    {
      id: "early-measurement-why-standard",
      kind: "choice",
      level: 1,
      prompt: "What is the main benefit of a standard unit for two towns that trade?",
      options: [
        "Every object becomes the same size.",
        "Objects are never lost on the way.",
        "The same measurement gives the same number in both towns.",
        "Everyone must use the same language.",
      ],
      correct: 2,
      hints: ["Think about two people measuring the same sack of grain."],
      solution: md`A standard unit means a measurement of the same thing gives the same number in every town. It does not change the objects, and it has nothing to do with language or loss.`,
    },
    {
      id: "early-measurement-mina-shekels",
      kind: "numeric",
      level: 2,
      prompt: md`With 1 mina = 60 shekels, how many shekels are in 3 minas and 20 shekels?`,
      answer: 200,
      unit: "shekels",
      hints: ["Change the minas to shekels first, then add the extra 20."],
      solution: md`$3 \times 60 = 180$, and $180 + 20 = 200$ shekels.`,
    },
    {
      id: "early-measurement-field-area",
      kind: "symbolic",
      level: 2,
      prompt: md`A field is $a$ rods long and $b$ rods wide, with 1 rod = 12 cubits. Write its area in square cubits.`,
      answer: "144*a*b",
      variables: ["a", "b"],
      hints: ["Change each side to cubits first.", "Length is $12a$ cubits and width is $12b$ cubits."],
      solution: md`Length $12a$ cubits, width $12b$ cubits, so area $=12a \cdot 12b = 144ab$ square cubits. For $a=3,b=2$ this gives 864.`,
    },
    {
      id: "early-measurement-brick-volume",
      kind: "numeric",
      level: 3,
      prompt: md`A brick has length, width and height in the ratio $4:2:1$, and its height is 7 cm. What is its volume in cubic centimetres?`,
      answer: 2744,
      unit: "cm³",
      hints: ["Find the length and width from the ratio.", "Volume is length times width times height."],
      solution: md`Height 7, so width $=14$ and length $=28$. Volume $=28\cdot14\cdot7=2744\ \text{cm}^3$.`,
    },
    {
      id: "early-measurement-doubling-set",
      kind: "choice",
      level: 3,
      prompt: md`A trader owns the weights 1, 2, 4, 8, 16 and 32, each used at most once. Which total can he NOT weigh out exactly?`,
      options: ["63", "64", "50", "37"],
      correct: 1,
      hints: ["Add all six weights to find the largest total."],
      solution: md`All six weights add to $1+2+4+8+16+32=63$, so 64 is out of reach. The others work: $63$ is all of them, $50=32+16+2$, $37=32+4+1$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Mesopotamian length chain", tex: "1\\ \\text{rod} = 12\\ \\text{cubits} = 360\\ \\text{fingers}" },
      { name: "Mesopotamian weight chain", tex: "1\\ \\text{talent} = 60\\ \\text{minas} = 3600\\ \\text{shekels}" },
      { name: "Doubling weights", tex: "1+2+4+\\cdots+2^{k} = 2^{k+1}-1" },
      { name: "Area from rods", tex: "A = (12a)(12b) = 144ab\\ \\text{square cubits}" },
    ],
    keyIdeas: [
      "A standard unit is an agreed amount that lets different people get the same number.",
      "Units come in chains: to convert, multiply or divide along the chain.",
      "Doubling weights (1, 2, 4, 8, ...) can make every whole total with each weight used once.",
      "Fixed units turn comparisons into numbers, which leads to the idea of ratio.",
    ],
    pitfalls: [
      "Ancient unit values varied by place and time; modern equivalents are estimates.",
      "To convert square units you must convert both sides first, so 1 square rod is 144 square cubits, not 12.",
    ],
  },
  glossary: [
    { term: "cubit", plain: "An old length that was about the distance from the elbow to the fingertip.", definition: "A unit of length based on the forearm, standardised by rods; the Egyptian royal cubit was about 52 cm.", etymology: "Latin cubitum, 'elbow'." },
    { term: "shekel", plain: "A small ancient weight, used for silver and grain, and later also a coin.", definition: "A Mesopotamian weight unit, 1/60 of a mina; its mass varied by place and period.", etymology: "From a Semitic root meaning 'to weigh' (Hebrew shāqal)." },
    { term: "mina", plain: "An ancient weight equal to sixty shekels.", definition: "A Mesopotamian weight unit equal to 60 shekels; 60 minas made a talent.", etymology: "Greek mna, borrowed from a Semitic source such as Akkadian manû." },
    { term: "standard unit", plain: "A length or weight that everyone agrees on so measurements match.", definition: "A fixed, agreed quantity used as the basis for counting measurements of one kind." },
  ],
});
