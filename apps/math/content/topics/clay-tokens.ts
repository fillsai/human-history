import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "clay-tokens",
  title: "Clay Tokens and Accounting",
  strand: "numbers",
  era: "counting",
  year: -8000,
  yearNote: "Counting tokens appear in the Near East from c. 8000 BCE (Schmandt-Besserat); the link to writing is debated.",
  origin: "Neolithic Near East",
  prerequisites: ["tally-counting"],
  difficulty: 1,
  summary: "Small clay shapes stood for measures of grain and animals, the ancestors of written numerals.",
  minutes: 14,
  objectives: [
    "Explain how a clay token stands for an agreed amount of a good, and why that helps record keeping.",
    "Compute totals and balances with tokens, including tokens of different sizes.",
    "Use careful wording to describe what historians do and do not know about tokens and writing.",
  ],
  lesson: md`
> **In simple words.** Clay tokens were small shapes, such as cones, spheres and discs. Each shape stood for an agreed amount of some good, like grain or animals. Farmers used them to remember who owed what. Some scholars think tokens led to writing, but historians disagree about how directly.

## From pebbles to agreed shapes

In the tally lesson a shepherd matched one pebble to one sheep. That works for a single flock and a single day. A village needs more: grain in storage, sheep in the pen, jars of oil.

Archaeologists have found thousands of small baked-clay objects in sites across the ancient Near East. Many are only a few centimetres wide. The oldest are about 10,000 years old, from around 8000 BCE, when people were settling into farming villages.

The shapes are simple: cones, spheres, discs, cylinders and a few others. The scholar Denise Schmandt-Besserat studied them for decades and argued that each shape stood for a particular kind of good. Her main reading is the one most often quoted, but not every detail of it is settled.

## A token is an agreement

A token is not the real thing. A clay cone is not grain. It works because everyone agrees what it means.

Think of poker chips or board game money. A blue chip might be worth 5 points. The chip is worthless as plastic, but players trust what it stands for.

On Schmandt-Besserat's reading, a small cone stood for a small measure of grain, and a sphere stood for a larger measure. We do not know the exact sizes, so in this lesson we will make up a rule and say so.

## Keeping accounts with tokens

Here is a story with real arithmetic. A farmer keeps sheep, and one token stands for one sheep. The farmer has 8 tokens in a jar.

3 sheep are sold. The farmer takes 3 tokens out of the jar. Then $8 - 3 = 5$ tokens remain, and the jar says that 5 sheep remain. If a visitor counts the pen and finds only 4, something is wrong and someone must explain.

The jar is a record that can be checked later, and handed to someone else. That is the main gain over memory.

## Tokens of different sizes

Now suppose a made-up rule: a **sphere** token stands for 6 **cone** tokens. Someone hands over 3 spheres and 4 cones. How many cones is that?

Each sphere is worth 6 cones, so 3 spheres are worth $3 \times 6 = 18$ cones. Add the 4 cones: $18 + 4 = 22$ cones.

Notice what happened. Using a bigger token for a bigger group is the same trick as the gate of five in a tally. It keeps the record short.

If $s$ is the number of spheres and $c$ the number of cones, the total in cones is

$$n = 6s + c.$$

> **Try it.** Make your own tokens from paper: a small circle for 1 sheep and a big circle for 5 sheep. Show 17 sheep using as few pieces as possible. Then ask a friend to read your pile.

## Sealing the record

Later, around 3300 BCE, some tokens were sealed inside hollow clay balls called **bullae** (one ball is a bulla). The outside of the ball was often pressed with marks showing what was inside.

A person could break the ball open to check the tokens. This is a record that is hard to cheat. Some scholars see the marks on the outside as a step toward writing numbers on flat tablets.

## What we know and what we do not

We know that tokens existed, that they were widely used, and that bullae held them. We also know that numbers were written on clay in Uruk soon after.

What we do not know is how direct the link was. The popular statement that tokens turned into writing is a hypothesis. Some historians accept it in part. Others point out that most tokens are older than writing by thousands of years, and that many are hard to interpret.

:::detailed
### The evidence and the debate

Schmandt-Besserat distinguished **plain tokens**, simple shapes found from about 8000 BCE, from **complex tokens**, with extra marks or more varied shapes, which become common from about 3500 BCE. She proposed that plain tokens were the start of a single line of development leading to numerals and then to writing.

Critics raise several concerns. Many tokens were found in poorly recorded excavations, so their context is lost. Some shapes may have been toys, game pieces or ornaments. The same shape may have meant different things in different places. And the written numerals of Uruk are not simply copies of token shapes.

A sensible summary is this: tokens were a real accounting tool, and they are part of the background to early writing, but the exact path is debated.

### Why the arithmetic still matters

The made-up rule "1 sphere = 6 cones" is a tiny number system with two kinds of unit. Writing a quantity as $6s + c$ with $0 \le c < 6$ is exactly how base-six grouping works, and the later Sumerian signs mix factors of 10 and 6 in the same spirit. Whether the real token values were as regular as this is not established, so treat the rule only as an illustration.
:::

## Quick check

1. A jar holds 12 sheep tokens. 5 sheep are sold. How many tokens remain? ||| $12 - 5 = 7$ tokens.
2. With 1 sphere = 6 cones, how many cones equal 2 spheres and 3 cones? ||| $2 \times 6 + 3 = 15$ cones.
3. Why is "tokens clearly turned into writing" too strong a claim? ||| Historians disagree about how direct the link was, and many tokens are far older than writing.
`,
  problems: [
    {
      id: "clay-tokens-jar",
      kind: "numeric",
      level: 1,
      prompt: md`Each token stands for one sheep. A farmer has 8 tokens in a jar and sells 3 sheep, removing 3 tokens. How many tokens are left?`,
      answer: 5,
      hints: ["Selling a sheep removes one token."],
      solution: md`$8 - 3 = 5$ tokens remain, matching 5 sheep.`,
    },
    {
      id: "clay-tokens-spheres",
      kind: "numeric",
      level: 2,
      prompt: md`In a made-up system, one sphere token equals 6 cone tokens. How many cones equal 3 spheres and 4 cones together?`,
      answer: 22,
      unit: "cones",
      hints: ["Change the spheres into cones first.", "Then add the loose cones."],
      solution: md`$3 \times 6 = 18$ cones from the spheres, and $18 + 4 = 22$ cones.`,
    },
    {
      id: "clay-tokens-claim",
      kind: "choice",
      level: 2,
      prompt: md`Which sentence about tokens and writing is the most careful?`,
      options: [
        "Tokens were definitely the direct start of all writing.",
        "Tokens were never used for counting anything.",
        "Tokens were real accounting tools, and some scholars link them to early numerals, but the link is debated.",
        "Tokens were invented after cuneiform tablets.",
      ],
      correct: 2,
      hints: ["Look for the answer that admits disagreement."],
      solution: md`Tokens are well attested and were used for accounting. The idea that they led to writing is a debated hypothesis, so the third statement is the careful one.`,
    },
    {
      id: "clay-tokens-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`With 1 sphere $= 6$ cones, write the total number of cones $n$ for $s$ spheres and $c$ cones.`,
      answer: "6*s+c",
      variables: ["s", "c"],
      hints: ["Each sphere counts as 6 cones."],
      solution: md`The spheres give $6s$ cones and the loose cones add $c$, so $n = 6s + c$.`,
    },
    {
      id: "clay-tokens-bulla",
      kind: "choice",
      level: 1,
      prompt: md`What was the point of sealing tokens inside a clay ball (a bulla) with marks on the outside?`,
      options: [
        "To make the tokens heavier.",
        "To keep a record of the amount that could be checked later by opening the ball.",
        "To hide the tokens from everyone forever.",
        "To turn the tokens into coins.",
      ],
      correct: 1,
      hints: ["Think about checking and trust."],
      solution: md`The sealed ball protected the tokens from being changed, and the marks outside told what to expect inside. Opening the ball checked the record.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Mixed token total (illustrative rule)", tex: "n = 6s + c", note: "Made-up rule: 1 sphere = 6 cones. Not a historical value." },
    ],
    keyIdeas: [
      "A token stands for an agreed amount of a good; the agreement is what gives it meaning.",
      "Tokens give a record that can be checked later and passed to other people.",
      "Bigger tokens for bigger groups keep records short, like gates in a tally.",
    ],
    pitfalls: [
      "Do not state that tokens clearly became writing; historians disagree.",
      "The sizes in our sphere and cone rule are invented for practice, not real ancient values.",
    ],
  },
  glossary: [
    { term: "clay token", plain: "A small baked-clay shape that stood for an agreed amount of a good.", definition: "A small modelled clay object, such as a cone, sphere or disc, found at Near Eastern sites from about 8000 BCE and often read as an accounting counter.", origin: "Studied and catalogued by Denise Schmandt-Besserat, who published her main theory from the 1970s onward." },
    { term: "bulla", plain: "A hollow clay ball that held tokens and was sealed shut.", definition: "A hollow clay envelope, sealed and often marked on the outside, containing tokens (plural bullae).", etymology: "Latin bulla, 'bubble' or 'round object'.", origin: "Used in the Near East from about 3300 BCE." },
    { term: "one-to-one token rule", plain: "Using one token for each single item, like one token for one sheep.", definition: "A record in which each token matches exactly one item of the good being counted.", origin: "The same idea as one-to-one correspondence in tally marks." },
  ],
});
