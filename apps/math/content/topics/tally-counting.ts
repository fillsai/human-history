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
## The idea: match, don't name

Long before anyone had a word for "seven", a shepherd could tell whether every sheep had come home. The trick is **one-to-one correspondence**: drop one pebble in a pouch for each sheep that leaves in the morning, and take one out for each sheep that returns. If a pebble is left over, a sheep is missing. No number was spoken, yet a precise quantity was recorded.

The oldest surviving records of this idea are notches cut in bone. The **Lebombo bone**, a baboon fibula from Eswatini, carries 29 clear notches and is over 40,000 years old; some researchers suggest it tracked days of the lunar month, though that is a hypothesis. The **Ishango bone**, from the Democratic Republic of the Congo, is about 20,000 years old and has three columns of grouped notches. Its meaning is debated: a counting tool, a calendar, or something else. It is safest to say that people were already recording quantity by marks.

## Tally marks

A tally mark is one stroke per object counted. Reading a long row of single strokes is slow and error-prone, so we group them. The familiar **gate** puts four strokes down and crosses them with a fifth. A tally of $g$ complete gates plus $r$ extra strokes records

$$n = 5g + r, \qquad 0 \le r < 5.$$

This is the first appearance of an idea that will return in every later topic: **grouping**. Counting in groups of five is counting in *base five*. Our hands suggest five and ten, and many cultures used them. Others grouped by twenty (fingers and toes) or later by sixty.

## What tally marks can and cannot do

Unary notation, one mark per thing, is honest and simple:

- **Adding** two tallies means placing the marks side by side.
- **Comparing** two tallies means pairing marks off; the leftover marks show the difference.
- **Subtracting** means crossing marks out.

But it scales badly. Writing a thousand takes a thousand strokes, and you cannot tell $||||||||||||$ from eleven or thirteen at a glance. The cure is to invent symbols for groups: a new sign for ten, another for a hundred. That is how Egyptian numerals worked, and the next step, giving a symbol its value by *position*, is the invention of place value.

> **Try it.** Count the days in a week with a gate and a pair. Then find the biggest tally you can read at a glance. Most people hit a wall at about five, which is exactly why gates exist.

## Why this matters

The word *calculate* comes from Latin *calculus*, a small pebble used for counting. Whenever you check a list against another list, or a computer compares two arrays element by element, you use one-to-one correspondence. In the nineteenth century, Georg Cantor made it the *definition* of "same size" even for infinite sets.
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
    { term: "tally", definition: "A running record made by one mark per item counted.", etymology: "Old French taille, from Latin talea, 'twig' or 'cutting', after notched wooden counting sticks.", origin: "Notched sticks were used as records in medieval England (the Exchequer tally)." },
    { term: "calculate", definition: "To work out a number by reckoning.", etymology: "Latin calculus, 'small pebble', used on counting boards.", origin: "Roman counting boards (abaci) used pebbles." },
    { term: "digit", definition: "A single numeral symbol; also a finger.", etymology: "Latin digitus, 'finger'.", origin: "Counting on fingers is the oldest calculator." },
    { term: "one-to-one correspondence", definition: "A pairing in which each item of one collection is matched with exactly one item of another.", origin: "Made the definition of equal cardinality by Georg Cantor in 1874." },
  ],
});
