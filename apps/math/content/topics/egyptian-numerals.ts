import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "egyptian-numerals",
  title: "Egyptian Hieroglyphic Numerals",
  strand: "numbers",
  era: "counting",
  year: -3200,
  yearNote: "Hieroglyphic numerals are attested on the Narmer Macehead and Abydos labels, c. 3200-3100 BCE.",
  origin: "Early dynastic Egypt",
  prerequisites: ["tally-counting"],
  difficulty: 1,
  summary: "A decimal grouping system with a separate sign for each power of ten.",
  minutes: 15,
  objectives: [
    "Explain how Egyptian hieroglyphic numerals use a separate sign for each power of ten.",
    "Compute the value of a written Egyptian number and convert a number into signs.",
    "Use the add-and-regroup method to add two Egyptian numbers.",
  ],
  lesson: md`
> **In simple words.** The Egyptians wrote numbers with a different picture for one, ten, one hundred, one thousand and so on. To write a number, you drew each picture as many times as needed. The order of the pictures did not change the value, and there was no sign for zero.

## One picture for each size of group

Remember the tally gates from the first lesson. Egyptian scribes had the same idea, but they used groups of ten, not five. Each power of ten got its own sign. A **power of ten** means 1, 10, 100, 1000 and so on, each ten times the one before.

The signs, as scholars usually describe them, are:

| Value | Sign (usual description) |
| --- | --- |
| 1 | a single vertical stroke |
| 10 | an arch or hobble shape |
| 100 | a coil of rope |
| 1,000 | a lotus flower |
| 10,000 | a pointing finger |
| 100,000 | a tadpole or frog |
| 1,000,000 | a kneeling figure with raised arms |

Each sign always has the same value. Where it sits in the row does not matter.

## Reading and writing a number

To write a number, repeat each sign as many times as that digit says. Take 134. It has 1 hundred, 3 tens and 4 ones. So you draw one coil of rope, three arches and four strokes. The number of signs is $1 + 3 + 4 = 8$.

To read a number, add up the signs. For three lotus flowers, two coils of rope, five arches and six strokes, the value is

$$3 \times 1000 + 2 \times 100 + 5 \times 10 + 6 = 3256.$$

Scribes could write in rows from right to left or left to right, and the signs could be stacked. Because position gives no value, 3256 could be drawn in several orders and still mean the same thing. Compare this with our own writing, where 3256 and 6523 are different numbers.

There is also no sign for zero. If a number had no tens, the scribe simply left out the arch. So 204 has two coils and four strokes and no arches.

## Adding Egyptian numbers

Adding is easy because you just combine the signs. Then you swap groups of ten for the next sign.

Here is a worked example: $276 + 158$.

1. Strokes: $6 + 8 = 14$. Ten strokes become one arch. Keep 4 strokes and carry 1 arch.
2. Arches: $7 + 5 + 1 = 13$. Ten arches become one coil. Keep 3 arches and carry 1 coil.
3. Coils: $2 + 1 + 1 = 4$.

The answer is 4 coils, 3 arches and 4 strokes, which is 434. Check: $276 + 158 = 434$.

## Why big numbers get long

This system is good for big numbers because you do not need thousands of strokes. But the number of signs still grows with the digits. The number 999 needs $9 + 9 + 9 = 27$ signs. A tally would need 999 strokes.

The Egyptians recorded large counts of grain, cattle and people. One famous example is the Narmer Macehead, around 3100 BCE. It shows counts of captured animals and people in the hundreds of thousands, and some in the millions. Scholars debate whether these numbers are real or ceremonial.

> **Try it.** Write 1,234 in Egyptian style: one lotus, two coils, three arches and four strokes. Count the signs. Then write 2,100 and notice that you need no arches or strokes.

The Egyptians also had a handwritten, faster form of numerals called hieratic. It used special symbols for digits like 7 or 40, so it was shorter. Hieroglyphic numerals stayed in use for stone carving and ceremony.

:::detailed
### Additive versus positional

A system is **additive** if the value of a number is the sum of the values of its signs. Egyptian numerals are additive and decimal. With signs for $10^0, 10^1, \dots, 10^6$, a number $n$ is written with $d_k$ copies of the sign for $10^k$, where

$$n = \sum_{k=0}^{6} d_k\, 10^k, \qquad 0 \le d_k \le 9 \text{ in normal writing.}$$

The $d_k$ are exactly the decimal digits of $n$. So the writing is a decimal expansion in which each digit is shown by repetition and not by a separate symbol. What is missing is place value, which would let one symbol mean different powers of ten.

The number of signs used is $d_0 + d_1 + \dots + d_6$, the digit sum of $n$. The largest number below $10^7$ that the signs can write is $9{,}999{,}999$, using 63 signs.

### Why no zero was needed

Without place value, an empty group needs no mark: you just draw nothing for it. Zero as a placeholder only becomes necessary when position carries the meaning. The Egyptians did use a sign for "nothing" in bookkeeping, a hieroglyph usually read as *nfr*, but this was for accounting balances and building levels, not for writing numbers. This is a point scholars describe carefully, so treat it as background and not a core fact.

### Caveats on the early evidence

The Narmer Macehead and the labels from Abydos are among the earliest inscriptions with numerals. The macehead is often cited as showing 400,000 oxen, 1,422,000 goats and 120,000 prisoners. Some scholars suspect these are formulaic or symbolic and not real tallies. The sign shapes and names above are the standard scholarly labels, but their original meaning is not always clear.

### Other ancient additive systems

The Roman system is also mostly additive, with a subtractive habit such as IV. Greek acrophonic (Attic) numerals are additive too. In contrast, the Babylonian and Maya systems used place value. Comparing them shows why place value was such a big step.
:::

## Quick check

1. In Egyptian writing, what is the value of 2 coils, 3 arches and 5 strokes? ||| $2 \times 100 + 3 \times 10 + 5 = 235$.
2. Does the order of the signs change the value? ||| No. Each sign has a fixed value, so the order does not matter.
3. How many signs are needed to write 999? ||| $9 + 9 + 9 = 27$ signs.
`,
  problems: [
    {
      id: "egyptian-numerals-read",
      kind: "numeric",
      level: 1,
      prompt: md`An Egyptian number has 3 lotus flowers (1000 each), 2 coils of rope (100 each), 5 arches (10 each) and 6 strokes (1 each). What is its value?`,
      answer: 3256,
      hints: ["Value each kind of sign, then add."],
      solution: md`$3 \times 1000 + 2 \times 100 + 5 \times 10 + 6 = 3000 + 200 + 50 + 6 = 3256$.`,
    },
    {
      id: "egyptian-numerals-sign-count",
      kind: "numeric",
      level: 2,
      prompt: md`How many hieroglyphic signs are needed to write 3,478 in the standard way, with each sign repeated as needed?`,
      answer: 22,
      hints: ["Find the number of lotus, coil, arch and stroke signs.", "Add the digits."],
      solution: md`3,478 has 3 lotus, 4 coils, 7 arches and 8 strokes. That is $3 + 4 + 7 + 8 = 22$ signs.`,
    },
    {
      id: "egyptian-numerals-add",
      kind: "numeric",
      level: 2,
      prompt: md`Add the Egyptian numbers for 276 and 158 by combining signs and swapping ten of a kind for one of the next sign. What is the total?`,
      answer: 434,
      hints: ["Strokes: $6 + 8 = 14$, so carry one arch.", "Then do the arches and coils."],
      solution: md`Strokes: 14 gives 4 strokes and a carry. Arches: $7 + 5 + 1 = 13$ gives 3 arches and a carry. Coils: $2 + 1 + 1 = 4$. The total is $434$.`,
    },
    {
      id: "egyptian-numerals-choice-order",
      kind: "choice",
      level: 1,
      prompt: md`In Egyptian hieroglyphic numerals, what happens if a scribe writes the signs of a number in a different order?`,
      options: [
        "The number becomes ten times larger.",
        "The value is the same, because each sign has a fixed value.",
        "The number becomes zero.",
        "The number changes to a different one, as in 12 and 21.",
      ],
      correct: 1,
      hints: ["Is this a place-value system?"],
      solution: md`The system is additive. The value is the sum of the signs, so rearranging them changes nothing. Our own system is positional, so 12 and 21 differ.`,
    },
    {
      id: "egyptian-numerals-choice-sign",
      kind: "choice",
      level: 1,
      prompt: md`Which sign stands for 100 in the usual description of Egyptian numerals?`,
      options: ["A single stroke", "A lotus flower", "A coil of rope", "A pointing finger"],
      correct: 2,
      hints: ["Strokes are 1, arches 10, then the next one up."],
      solution: md`The order is stroke (1), arch (10), coil of rope (100), lotus (1000), finger (10,000).`,
    },
    {
      id: "egyptian-numerals-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`An Egyptian number has $a$ lotus flowers, $b$ coils of rope, $c$ arches and $d$ strokes. Write its value as an expression in $a$, $b$, $c$ and $d$.`,
      answer: "1000*a+100*b+10*c+d",
      variables: ["a", "b", "c", "d"],
      hints: ["The values are 1000, 100, 10 and 1."],
      solution: md`The value is $1000a + 100b + 10c + d$.`,
    },
    {
      id: "egyptian-numerals-max-signs",
      kind: "numeric",
      level: 3,
      prompt: md`What is the greatest number of signs that the standard writing of a number below 1000 can need? Each sign type is repeated at most 9 times.`,
      answer: 27,
      hints: ["There are three sign types below 1000: stroke, arch, coil.", "The worst case is 999."],
      solution: md`The most signs come from 9 coils, 9 arches and 9 strokes, which is 999. That is $9 + 9 + 9 = 27$ signs.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Value of a written number", tex: "n = 1000a + 100b + 10c + d", note: "Counts of lotus, coil, arch and stroke signs." },
      { name: "Signs needed", tex: "\\text{signs} = a + b + c + d", note: "The digit sum of n." },
    ],
    keyIdeas: [
      "There is a separate sign for each power of ten, from 1 up to 1,000,000.",
      "The system is additive: value is the sum of the signs, and order does not matter.",
      "There is no place value and no zero, so an empty group is just left out.",
    ],
    pitfalls: [
      "Do not read it as place value; moving a sign does not change the number.",
      "Large digits need many repeated signs; 999 takes 27.",
      "The details of the earliest numerals on the Narmer Macehead are debated.",
    ],
  },
  glossary: [
    { term: "hieroglyph", plain: "A picture sign used in ancient Egyptian writing.", definition: "A pictorial character of the Egyptian script used for sounds, words and numbers.", etymology: "Greek hieros, 'sacred', and glyphe, 'carving'.", origin: "The Greek name described the carved script seen on temples." },
    { term: "additive numeral system", plain: "A way of writing numbers where you add up the values of the signs.", definition: "A numeral system in which the value of a number is the sum of the values of its signs, regardless of order." },
    { term: "hieratic", plain: "A faster, handwritten form of Egyptian writing used on papyrus.", definition: "A cursive script derived from hieroglyphs, with its own compact numeral signs.", etymology: "Greek hieratikos, 'priestly'." },
    { term: "Narmer Macehead", plain: "A carved ceremonial stone club-head from early Egypt that shows large numbers.", definition: "A decorated ceremonial macehead from Hierakonpolis, c. 3100 BCE, carrying some of the earliest numerals." },
  ],
});
