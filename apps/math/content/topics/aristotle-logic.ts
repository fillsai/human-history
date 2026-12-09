import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "aristotle-logic",
  title: "Syllogistic Logic",
  strand: "logic",
  era: "greece",
  year: -350,
  yearNote: "Prior Analytics, c. 350 BCE.",
  origin: "Aristotle",
  prerequisites: ["proof-and-deduction"],
  difficulty: 2,
  summary: "The first formal system of valid reasoning.",
  minutes: 25,
  objectives: [
    "Explain what a syllogism is and what makes one valid.",
    "Compute with the four statement types and test an argument with a circle diagram.",
    "Use the shape of an argument to separate valid reasoning from bad reasoning.",
  ],
  lesson: md`
> **In simple words.** Aristotle studied arguments built from statements like "all A are B". From two such statements, a third can sometimes follow for certain. He listed which patterns always work, so you can check an argument by its shape alone, without caring what it is about.

## Arguments with a shape

Here is a famous argument.

- All humans are mortal.
- All Greeks are human.
- So all Greeks are mortal.

Now swap the words. Use "all cats are animals" and "all Siamese are cats". Then "all Siamese are animals" follows in just the same way. The topic changed, but the shape did not.

Aristotle noticed this around 350 BCE. In his work called the *Prior Analytics* he asked which shapes of argument can never lead from true starting points to a false ending. He is usually credited with the first formal study of reasoning in the West. Other traditions, in India and China, built their own logics.

## The four kinds of statement

Aristotle looked at statements that link two groups, such as "humans" and "mortals". Call the first group $S$ (the subject) and the second $P$ (the predicate (the thing said about it)). There are four kinds.

| Kind | Form | Example |
|---|---|---|
| A | All $S$ are $P$ | All humans are mortal |
| E | No $S$ are $P$ | No humans are fish |
| I | Some $S$ are $P$ | Some humans are tall |
| O | Some $S$ are not $P$ | Some humans are not tall |

"Some" here means "at least one". The letters A, E, I and O were used by medieval students, not by Aristotle. They come from the Latin words *affirmo* (I say yes) and *nego* (I say no).

## The syllogism

A **syllogism** (a three-line argument with two starting statements and a conclusion) has exactly three groups. In our example they are humans, Greeks and mortals.

- The **major term** is the group in the conclusion's second slot: "mortal".
- The **minor term** is the group in the conclusion's first slot: "Greeks".
- The **middle term** is the group that appears in both starting statements but not in the conclusion: "human".

The middle term is the link. It joins the two starting statements, then drops out.

The pattern is, with $M$ the middle term:

$$\text{All } M \text{ are } P, \quad \text{All } S \text{ are } M \quad\Longrightarrow\quad \text{All } S \text{ are } P.$$

Medieval students named this pattern *Barbara*, because its three vowels are A, A, A. Its cousins are *Celarent* (E, A, E), *Darii* (A, I, I) and *Ferio* (E, I, O). Together these four are the core of Aristotle's first figure, where the middle term sits as in the pattern above.

## Seeing validity with circles

Draw each group as a circle. "All $S$ are $M$" means the $S$ circle sits entirely inside the $M$ circle. "All $M$ are $P$" means the $M$ circle sits inside the $P$ circle. Then the $S$ circle is inside the $P$ circle, and the conclusion has to be true.

Here is a worked example of *Celarent*:

1. No reptiles have fur. (E)
2. All snakes are reptiles. (A)
3. So no snakes have fur. (E)

The snake circle is inside the reptile circle. The reptile circle does not overlap the fur circle at all. So the snake circle cannot overlap the fur circle either.

## A bad shape

Now try this argument.

1. All dogs are animals.
2. All cats are animals.
3. So all cats are dogs.

Both starting statements are true, yet the ending is false. The shape is bad. The middle term "animals" is only a big circle that holds both dogs and cats. Being inside the same big circle does not put one small circle inside the other.

Because one bad example is enough, this shape is not valid. A shape is **valid** only when it can *never* take true starting statements to a false ending.

> **Try it.** Make up an argument of the form "All $S$ are $M$, all $P$ are $M$, so all $S$ are $P$" using animals or foods. Pick words that make both starting statements true and the ending false.

:::detailed
### Validity is not truth

A valid argument is not always a sound one. Validity says only: *if* the starting statements are true, the ending must be. Take "All fish can fly. All sharks are fish. So all sharks can fly." This is a perfect *Barbara*, so it is valid. Its first statement is false, so the ending is not guaranteed to be true. An argument is called sound when it is valid *and* its starting statements are true.

### The figures and moods

A syllogism has three statements, each of type A, E, I or O. So there are $4^3 = 64$ possible vowel patterns, called moods. The middle term can sit in the two starting statements in 4 ways, called figures. That gives $4 \times 64 = 256$ possible forms. Aristotle himself treated three figures; the fourth was added later. Only a small fraction of the 256 forms are valid.

How many exactly depends on a convention. In the traditional reading, the groups are assumed to have members, so "All $S$ are $P$" lets you conclude "Some $S$ are $P$". That gives the familiar count of 24 valid forms. Modern logic does not assume non-empty groups, and then only 15 forms stay valid. The mathematics is the same; the disagreement is about what "all" is allowed to promise.

### Why the bad shape fails, in a precise way

To show a form is invalid, give a counter-model: groups making the starting statements true and the ending false. For "All $S$ are $M$, all $P$ are $M$, so all $S$ are $P$", let $S$ = cats, $P$ = dogs, $M$ = animals. Aristotle used this same method of counter-examples. A form passes only if no counter-model exists.

### What Aristotle did and did not do

Aristotle reduced the valid forms of the later figures to the first-figure ones, so a few clear patterns carry the rest. This is an early example of an axiomatic system, in which a few accepted rules generate many results. His logic handles statements about groups. It cannot express reasoning like "if $x < y$ and $y < z$ then $x < z$", where the relation links two individuals. This limit was only overcome in the 19th century, notably by Frege, whose new logic went well beyond Aristotle's.
:::

## Quick check

1. Name the middle term in: "All poets are writers. All writers are readers. So all poets are readers." ||| The middle term is "writers". It appears in both starting statements and not in the ending.
2. How many different vowel patterns (moods) are possible for a three-statement syllogism with four statement kinds? ||| Each of the 3 statements has 4 choices, so $4^3 = 64$.
3. True starting statements and a false ending: is the form valid? ||| No. A valid form can never lead from true starting statements to a false ending, so one such example proves the form invalid.
`,
  problems: [
    {
      id: "aristotle-logic-moods",
      kind: "numeric",
      level: 1,
      prompt: md`A syllogism has 3 statements. Each is one of the four kinds A, E, I or O. How many different vowel patterns (moods) are possible?`,
      answer: 64,
      hints: ["Each statement has 4 choices.", "Multiply the choices for the three statements."],
      solution: md`$4 \times 4 \times 4 = 4^3 = 64$.`,
    },
    {
      id: "aristotle-logic-forms",
      kind: "numeric",
      level: 2,
      prompt: md`There are 64 moods and 4 positions (figures) for the middle term. How many possible syllogism forms are there in total, valid or not?`,
      answer: 256,
      hints: ["Each mood can appear in each figure."],
      solution: md`$64 \times 4 = 256$.`,
    },
    {
      id: "aristotle-logic-valid",
      kind: "choice",
      level: 1,
      prompt: md`Which argument has a valid shape?`,
      options: [
        "All cats are animals. All dogs are animals. So all dogs are cats.",
        "All poets are writers. All writers are readers. So all poets are readers.",
        "Some birds can fly. Some planes can fly. So some planes are birds.",
        "No fish are mammals. Some whales are not fish. So all whales are mammals.",
      ],
      correct: 1,
      hints: ["Try to imagine a counter-example for each shape.", "Draw circles."],
      solution: md`The second is *Barbara*: the poet circle is inside the writer circle, which is inside the reader circle. The first and third have two groups sharing a larger group without one being inside the other. The fourth jumps to a conclusion the starting statements do not give.`,
    },
    {
      id: "aristotle-logic-sound",
      kind: "choice",
      level: 2,
      prompt: md`"All fish can fly. All sharks are fish. So all sharks can fly." Which description is correct?`,
      options: [
        "The shape is invalid.",
        "The shape is valid but the first statement is false, so the ending is not guaranteed.",
        "The argument is sound because the shape is valid.",
        "The ending must be false because the first statement is false.",
      ],
      correct: 1,
      hints: ["Separate the shape from the truth of the statements.", "A false starting statement does not force a false ending."],
      solution: md`The shape is *Barbara*, which is valid. A valid argument with a false starting statement is not sound, and its ending may be true or false. Here the ending happens to be false, but that does not follow from the shape alone.`,
    },
    {
      id: "aristotle-logic-middle",
      kind: "choice",
      level: 1,
      prompt: md`In "No reptiles have fur. All snakes are reptiles. So no snakes have fur", which group is the middle term?`,
      options: ["fur", "snakes", "reptiles", "mammals"],
      correct: 2,
      hints: ["It appears in both starting statements but not in the ending."],
      solution: md`"Reptiles" appears in both starting statements and is missing from the ending, so it is the middle term.`,
    },
    {
      id: "aristotle-logic-count",
      kind: "symbolic",
      level: 3,
      prompt: md`A chain argument uses $k$ statements, each of the four kinds A, E, I or O. Write the number of possible vowel patterns in terms of $k$.`,
      answer: "4^k",
      variables: ["k"],
      hints: ["Each statement has 4 choices, independently."],
      solution: md`There are $4$ choices for each of $k$ statements, so $4^k$ patterns. For $k = 3$ this gives $64$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Barbara (AAA)", tex: "\\text{All } M \\text{ are } P,\\ \\text{All } S \\text{ are } M \\ \\Rightarrow\\ \\text{All } S \\text{ are } P" },
      { name: "Number of moods", tex: "4^3 = 64" },
      { name: "Possible forms (4 figures)", tex: "4 \\times 64 = 256" },
    ],
    keyIdeas: [
      "Four statement kinds: A (all), E (none), I (some), O (some are not).",
      "A syllogism joins two starting statements through a middle term that drops out of the ending.",
      "Validity is about shape: true starting statements can never give a false ending.",
      "To show a shape is invalid, find one counter-example with true starts and a false end.",
    ],
    pitfalls: [
      "A valid argument can have a false ending if a starting statement is false.",
      "Two groups sharing a bigger group does not make one inside the other.",
      "'Some' means 'at least one', not 'some but not all'.",
    ],
  },
  glossary: [
    { term: "middle term", plain: "The group that appears in both starting statements of a syllogism and links them, then vanishes from the ending.", definition: "In a syllogism, the term that occurs in both premises but not in the conclusion.", etymology: "Latin terminus medius, translating Aristotle's Greek meson, 'the middle'." },
    { term: "Prior Analytics", plain: "Aristotle's book that first set out the rules for valid arguments.", definition: "The work of Aristotle's Organon that develops the theory of the syllogism.", origin: "Written around the mid-4th century BCE; the exact date is uncertain." },
    { term: "Barbara syllogism", plain: "The pattern 'all M are P, all S are M, so all S are P'.", definition: "The valid syllogistic mood with three universal affirmative (A) statements in the first figure.", origin: "A medieval mnemonic name, from the 13th century, not Aristotle's own." },
    { term: "categorical statement", plain: "A statement that says something about all, none or some members of a group.", definition: "A statement of one of the forms A, E, I or O relating a subject group to a predicate group.", etymology: "Greek katēgoria, 'accusation, assertion', from katēgoreein, 'to speak against, to assert'." },
  ],
});
