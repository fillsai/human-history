import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "body-counting-number-words",
  title: "Body Counting and Number Words",
  strand: "numbers",
  era: "counting",
  year: -15000,
  yearNote: "Undatable: finger and body counting is prehistoric. c. 15000 BCE is a placeholder for 'Upper Palaeolithic or earlier'.",
  origin: "Many cultures worldwide",
  prerequisites: ["tally-counting"],
  difficulty: 1,
  summary: "Fingers, toes and body parts as counting systems, and why so many languages count in fives, tens and twenties.",
  minutes: 15,
  objectives: [
    "Explain why many languages group numbers in fives, tens, twelves or twenties.",
    "Compute a number in groups of 5, 12 or 20 plus a remainder, and rebuild it from its groups.",
    "Use finger-joint counting to reach 12 on one hand and 60 on two hands.",
  ],
  lesson: md`
> **In simple words.** Your hands are the first counting tool you ever own. Many languages group numbers in fives, tens or twenties because people counted on fingers and toes. Our own number words still carry traces of this habit.

## The calculator you were born with

Hold up one hand. Five fingers give you five things to point at. Hold up both hands and you can show ten.

Counting on fingers needs no tools and no teacher. This is why people in almost every part of the world have done it. We cannot say when it began, because fingers leave no fossils. It is certainly older than writing.

The word **digit** shows the link. It comes from the Latin word for a finger. The symbols 0 to 9 are still called digits today.

## Counting in groups of five, ten and twenty

A hand holds five fingers. When you run out of fingers, you start a new group. That simple move gives a **number base**, which is the size of the group you count in.

- Groups of 5 make a **quinary** system (from the Latin for "five each").
- Groups of 10 make a **decimal** system, from two hands.
- Groups of 20 make a **vigesimal** system (from the Latin for "twentieth"), from fingers and toes together.

Ten is the most common choice in the world today, but it is not the only one. Many languages have words that are built on five, such as "one hand plus three" for eight. Some languages in the Americas, Africa and Europe count in twenties.

Here is a worked example. Write 8 in groups of five. Since $8 = 5 + 3$, you show one full hand and three fingers of the other.

Now write 47 in groups of twenty. Divide: $47 = 2 \times 20 + 7$. So 47 is "two twenties and seven".

To go back, rebuild the number. Two twenties are 40, and $40 + 7 = 47$.

In general, if the group size is $b$, any whole number $n$ can be written as

$$n = b\,q + r, \qquad 0 \le r < b,$$

where $q$ is how many full groups you have and $r$ is what is left over.

## Counting beyond the fingers

Fingers stop at ten. Some peoples therefore used more body parts. They named a path along the body: fingers, wrist, elbow, shoulder, neck, face and then down the other side. Each spot stood for the next number.

Anthropologists have recorded such systems in places like Papua New Guinea and the Torres Strait. The Oksapmin people of Papua New Guinea are often reported to use around 27 body positions. The exact count can differ between reports, so treat 27 as approximate.

The catch is that the system only goes as far as the parts you can point to. To say a bigger number, people had to add a new idea, such as counting how many times they had gone round.

## Counting twelve on one hand

There is a clever trick that fits more on one hand. Use your thumb to touch the three segments of each of the other four fingers. That gives $3 \times 4 = 12$ spots on one hand.

Now use the other hand to keep score of how many twelves you have finished. Five fingers count up to five twelves. So two hands can reach $12 \times 5 = 60$.

Some historians suggest that this method explains why 12 and 60 matter so much in our clocks and angles. This is a guess and cannot be proved. The Babylonians certainly counted in sixties, but their reasons are still debated.

> **Try it.** Count to 12 on one hand using your thumb and the finger segments. Then show the number 37 by working out how many full twelves and how many extra ones you need. Check your answer with the rule $n = 12q + r$.

## Number words keep the old habits

Our words still carry body counting. English "eleven" and "twelve" come from old words that mean "one left over" and "two left over" after ten. The pattern shows people counted ten first and then added the leftovers.

French says *quatre-vingts* for 80, which means "four twenties". This is a trace of counting by twenties. The English word "score" for twenty is a similar trace, as in "four score and seven".

The Roman numeral V may be a picture of an open hand, and X may be two hands joined. That is a popular idea, but it is a guess and some scholars doubt it.

:::detailed
### What the evidence can and cannot show

Finger counting leaves no direct trace, so the story is rebuilt from language and from recent fieldwork. Linguists compare number words across many languages. They find that a large share are built on five, ten or twenty, and that the words for these often come from words for "hand" or "person".

The number words for 5 and 10 are often the same word as "hand" or "two hands" in many languages. The word for 20 is often the word for "person" or "a whole person", which is what fingers plus toes make. These patterns support the body-counting idea. They do not give dates.

### Not all systems are body-based

Some languages have only a few number words, such as one, two and many. Studies of such peoples show that they can still compare amounts by matching, as in the tally lesson. They need number words mainly to say exact amounts. This is a reminder that counting words and counting ability are different things.

### Base and place value are different ideas

A base tells you how big the groups are. Place value is a separate idea: the position of a symbol tells you which group size it stands for. A language can count in twenties without having a written place-value system. The Maya, for example, counted in twenties and also wrote with a form of place value.

### The division rule

The statement $n = bq + r$ with $0 \le r < b$ is the division algorithm. For every whole number $n$ and group size $b \ge 1$, the numbers $q$ and $r$ exist and are unique. Repeating the step on $q$ gives the full base-$b$ expansion, which is how we write 47 as $2\,7$ in a base-20 system with digit values 0 to 19.
:::

## Quick check

1. Write 47 as full groups of twenty plus a remainder. ||| $47 = 2 \times 20 + 7$, so two twenties and seven.
2. How many things can you count with the finger-segment method on two hands (12 on one hand, five twelves on the other)? ||| $12 \times 5 = 60$.
3. The French word for 80 means "four twenties". What does that show about the old way of counting? ||| It shows counting in groups of twenty, a vigesimal habit, left over in the number word.
`,
  problems: [
    {
      id: "body-counting-number-words-score",
      kind: "numeric",
      level: 1,
      prompt: md`A trader counts in groups of twenty. She has 3 full groups and 8 extra items. How many items does she have?`,
      answer: 68,
      hints: ["Each full group is 20 items.", "Multiply the groups by 20, then add the extras."],
      solution: md`$3 \times 20 = 60$, and $60 + 8 = 68$ items.`,
    },
    {
      id: "body-counting-number-words-segments",
      kind: "numeric",
      level: 1,
      prompt: md`Use the thumb on the three segments of each of the four other fingers of one hand. How many different spots can you count to on that hand?`,
      answer: 12,
      hints: ["How many segments does each finger have?", "Multiply by the number of fingers."],
      solution: md`$3 \text{ segments} \times 4 \text{ fingers} = 12$ spots.`,
    },
    {
      id: "body-counting-number-words-quatre-vingt",
      kind: "numeric",
      level: 2,
      prompt: md`The French *quatre-vingt-treize* is built as four twenties plus thirteen. What number is it?`,
      answer: 93,
      hints: ["Four twenties is $4 \\times 20$.", "Then add thirteen."],
      solution: md`$4 \times 20 + 13 = 80 + 13 = 93$.`,
    },
    {
      id: "body-counting-number-words-remainder",
      kind: "numeric",
      level: 2,
      prompt: md`Count 100 objects in groups of twelve (a dozen). After making as many full dozens as you can, how many objects are left over?`,
      answer: 4,
      hints: ["How many times does 12 fit into 100?", "$12 \\times 8 = 96$."],
      solution: md`$100 = 12 \times 8 + 4$, so there are 8 full dozens and 4 left over.`,
    },
    {
      id: "body-counting-number-words-choice",
      kind: "choice",
      level: 2,
      prompt: md`Why do many languages count in tens, fives or twenties?`,
      options: [
        "Because ten is the only number that works for counting.",
        "Because people counted on hands and feet, which come in groups of five, ten and twenty.",
        "Because the moon has ten phases.",
        "Because early writing needed exactly ten symbols.",
      ],
      correct: 1,
      hints: ["Think about the tools that every person carries."],
      solution: md`Fingers and toes make natural groups of 5, 10 and 20. Other systems exist, so ten is common but not the only choice. The other options are not supported by evidence.`,
    },
    {
      id: "body-counting-number-words-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`A shopkeeper counts in dozens. She has $d$ full dozens and $r$ single items. Write the total number of items as an expression in $d$ and $r$.`,
      answer: "12*d+r",
      variables: ["d", "r"],
      hints: ["One dozen is 12 items."],
      solution: md`$d$ dozens give $12d$ items, and there are $r$ more, so the total is $12d + r$.`,
    },
    {
      id: "body-counting-number-words-eleven",
      kind: "choice",
      level: 3,
      prompt: md`The English word "eleven" comes from an old word meaning "one left over" after ten. What does this suggest about early English counting?`,
      options: [
        "People counted ten first, then named the leftover beyond it.",
        "People had no word for ten.",
        "People counted in twelves only.",
        "The word was copied from Latin.",
      ],
      correct: 0,
      hints: ["Which number is the 'left over' counted from?"],
      solution: md`"One left over" only makes sense after a full group of ten has been counted. So ten was already a unit, and eleven is described as ten plus one left over.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Groups and remainder", tex: "n = b\\,q + r,\\quad 0 \\le r < b", note: "b = group size, q = full groups, r = left over." },
      { name: "Two-hand finger-segment count", tex: "12 \\times 5 = 60", note: "12 spots on one hand, five dozens kept on the other." },
    ],
    keyIdeas: [
      "Fingers and toes give natural group sizes: 5, 10 and 20.",
      "A number base is the size of the group you count in.",
      "Number words such as eleven, twelve and quatre-vingts keep traces of older counting habits.",
    ],
    pitfalls: [
      "Ten is common, but it is not the only natural base.",
      "Claims that 12 or 60 come from finger-joint counting are guesses, not proven history.",
      "A base is not the same as place value; a language can have one without the other.",
    ],
  },
  glossary: [
    { term: "quinary system", plain: "A way of counting in groups of five.", definition: "A number system with base five, usually linked to the five fingers of one hand.", etymology: "From Latin quini, 'five each'." },
    { term: "vigesimal system", plain: "A way of counting in groups of twenty.", definition: "A number system with base twenty, often linked to fingers and toes together.", etymology: "From Latin vicesimus, 'twentieth'." },
    { term: "number base", plain: "The size of the group a counting system uses, such as five, ten or twenty.", definition: "The group size b in which a system counts; every whole number is written as full groups of b plus a remainder smaller than b." },
  ],
});
