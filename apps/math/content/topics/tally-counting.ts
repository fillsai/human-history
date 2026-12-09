import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "tally-counting",
  title: "Tally Marks and the Birth of Counting",
  strand: "numbers",
  era: "counting",
  year: -20000,
  yearNote: "Notched bones date from at least 43,000 years ago (Lebombo) and about 20,000 years ago (Ishango).",
  origin: "Paleolithic Africa (Lebombo and Ishango bones)",
  prerequisites: [],
  difficulty: 1,
  summary: "Before words for numbers, people matched notches to things. One-to-one correspondence is the root of all counting.",
  minutes: 12,
  objectives: [
    "Explain one-to-one correspondence and why it lets you compare quantities without number words.",
    "Read and write tally marks grouped in fives.",
    "Describe the limits of unary notation and why grouping leads to bases.",
  ],
  lesson: md`
> **In simple words.** Long before people had number words, they could still keep count by matching one thing to one mark. This lesson shows that trick and how tally marks work. The big idea is grouping, which later grew into number bases.

## The idea: match, don't name

Picture a shepherd long ago. Every morning each sheep leaves the pen, and the shepherd drops one pebble in a pouch for it. In the evening each sheep that comes back takes one pebble out.

If a pebble is left over, a sheep is missing. Nobody said a number, yet the shepherd recorded an exact amount. This trick is called **one-to-one correspondence**, which means pairing each item in one pile with exactly one item in another pile.

## The oldest records

The oldest records of this idea are notches cut in bone. The **Lebombo bone** is a baboon leg bone from Eswatini. It has 29 clear notches and is over 40,000 years old.

The **Ishango bone** comes from the Democratic Republic of the Congo. It is about 20,000 years old and has three columns of grouped notches. Nobody is sure what the notches were for, so it is safest to say that people were already recording amounts with marks.

## Tally marks

A **tally mark** is one stroke for each thing you count. A long row of single strokes is hard to read, so we group them. The familiar "gate" is four strokes with a fifth stroke drawn across them.

Say you have $g$ complete gates and $r$ extra strokes. Then the total is

$$n = 5g + r, \qquad 0 \le r < 5.$$

For example, 4 gates and 3 extra strokes make $4 \times 5 + 3 = 23$.

Counting in groups of five is counting in **base five**. A base is the size of the group you count in. Hands suggest five and ten. Some peoples grouped by twenty (fingers and toes), and the Babylonians later grouped by sixty.

## What tally marks can and cannot do

One mark per thing is called unary notation. It is simple and honest:

- **Adding** two tallies means putting the marks side by side.
- **Comparing** two tallies means pairing marks off. The leftover marks show the difference.
- **Subtracting** means crossing marks out.

But it gets long fast. A thousand needs a thousand strokes. You also cannot tell eleven strokes from thirteen at a glance.

The fix is to invent a new symbol for a bigger group, such as one sign for ten and another for a hundred. The Egyptians did this. The next big step is to let the position of a symbol give its value. That is the idea of place value, which comes later in this course.

> **Try it.** Count the days of a week with one gate and a pair of strokes. Then see how many single strokes you can read at a glance. Most people stall at about five, which is why gates exist.

## Why this matters

The word *calculate* comes from the Latin *calculus*, a small pebble used for counting. Whenever you check one list against another, you use one-to-one correspondence. A computer does the same when it compares two lists item by item.

:::detailed
### A closer look at the bones

The Lebombo bone is a baboon fibula, the thin lower leg bone. Some researchers suggest its 29 notches tracked days of a lunar month, which is about 29.5 days. That is a hypothesis, not a proven fact.

The Ishango bone is even more debated. Its notch groups have been read as a counting tool, a calendar, or a record of simple arithmetic. The evidence does not settle the question, so treat each reading as a possibility.

### Same size, even for infinite collections

In 1874 Georg Cantor made one-to-one correspondence the definition of "same size", even for endless collections. Pair each counting number $n$ with the even number $2n$. Every counting number gets exactly one partner and no even number is missed.

So by this definition the counting numbers and the even numbers are the same size. That surprised many mathematicians, and it started the modern study of infinity.
:::

## Quick check

1. A tally shows 6 complete gates and 2 extra strokes. How many things were counted? ||| $6 \times 5 + 2 = 32$.
2. 38 sheep leave and 35 come back, each taking one pebble out of the pouch. How many pebbles are left, and what does that mean? ||| $38 - 35 = 3$ pebbles are left, so 3 sheep are missing.
3. You counted 29 things with gates of five. How many complete gates and how many extra strokes do you draw? ||| $29 = 5 \times 5 + 4$, so 5 gates and 4 extra strokes.
`,
  problems: [
    {
      id: "tally-count-gates",
      kind: "numeric",
      level: 1,
      prompt: md`A tally shows 4 complete gates (each a group of five) and 3 extra strokes. How many objects were counted?`,
      answer: 23,
      hints: ["Each gate stands for 5 strokes.", "Multiply the gates by 5, then add the extras."],
      solution: md`Each gate is 5 strokes, so 4 gates make $4 \times 5 = 20$. Add the 3 extra strokes: $20 + 3 = 23$.`,
    },
    {
      id: "tally-leftover",
      kind: "numeric",
      level: 1,
      prompt: md`You tally 47 objects, drawing as many complete gates of five as possible. How many single strokes are left over?`,
      answer: 2,
      hints: ["How many times does 5 fit into 47?", "Subtract that many fives from 47."],
      solution: md`$47 = 5 \times 9 + 2$, so there are 9 gates and $r = 2$ extra strokes.`,
    },
    {
      id: "tally-pebbles",
      kind: "numeric",
      level: 1,
      prompt: md`A shepherd drops one pebble in a pouch for each of 38 sheep leaving in the morning. In the evening 35 sheep return, each taking one pebble out. How many pebbles remain?`,
      answer: 3,
      hints: ["Each returning sheep removes exactly one pebble."],
      solution: md`$38 - 35 = 3$ pebbles remain, so three sheep are missing. This is one-to-one correspondence: the leftover pebbles measure the difference.`,
    },
    {
      id: "tally-choice",
      kind: "choice",
      level: 2,
      prompt: md`Why can the pebble method detect a missing sheep without anyone knowing any number words?`,
      options: [
        "Each sheep is matched with exactly one pebble, so a leftover pebble means an unmatched sheep.",
        "Pebbles are heavier than sheep, so the pouch is easy to weigh.",
        "Shepherds memorised the sheep's names.",
        "Pebbles count themselves.",
      ],
      correct: 0,
      hints: ["Think about what is paired with what."],
      solution: md`Pairing each sheep with one pebble makes the two collections *equinumerous*. Any imbalance after the returns shows up as leftover pebbles. This is one-to-one correspondence.`,
    },
    {
      id: "tally-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A tally has $g$ complete gates of five and $r$ extra strokes. Write the total number $n$ of objects as an expression in $g$ and $r$.`,
      answer: "5*g+r",
      variables: ["g", "r"],
      hints: ["One gate = 5 strokes."],
      solution: md`$g$ gates contribute $5g$ strokes and there are $r$ more, so $n = 5g + r$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Tally total", tex: "n = 5g + r,\\quad 0 \\le r < 5", note: "g = complete gates of five, r = extra strokes." },
    ],
    keyIdeas: [
      "One-to-one correspondence: pair objects with marks or pebbles; leftovers measure the difference.",
      "Grouping (gates of five) makes tallies readable; grouping is the seed of number bases.",
      "Unary notation is simple to add and compare, but long to write.",
    ],
    pitfalls: ["Do not read single strokes by eye beyond about five; group them.", "The Ishango bone's purpose is debated; do not state it as fact."],
  },
  glossary: [
    { term: "tally", plain: "A record made by drawing one mark for each thing you count.", definition: "A running record made by one mark per item counted.", etymology: "Old French taille, from Latin talea, 'twig' or 'cutting', after notched wooden counting sticks.", origin: "Notched sticks were used as records in medieval England (the Exchequer tally)." },
    { term: "calculate", plain: "To work out an answer by counting or doing sums.", definition: "To work out a number by reckoning.", etymology: "Latin calculus, 'small pebble', used on counting boards.", origin: "Roman counting boards (abaci) used pebbles." },
    { term: "digit", plain: "One of the single symbols used to write numbers, like 3 or 7.", definition: "A single numeral symbol; also a finger.", etymology: "Latin digitus, 'finger'.", origin: "Counting on fingers is the oldest calculator." },
    { term: "one-to-one correspondence", plain: "Matching each thing in one pile with exactly one thing in another pile.", definition: "A pairing in which each item of one collection is matched with exactly one item of another.", origin: "Made the definition of equal cardinality by Georg Cantor in 1874." },
  ],
});
