import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "hindu-arabic-numerals",
  title: "Hindu–Arabic Numerals",
  strand: "numbers",
  era: "transmission",
  year: 700,
  yearNote: "Decimal place value with zero developed in India between the 3rd and 7th centuries CE (the Bakhshali manuscript is c. 3rd-4th century), reached Baghdad c. 770 CE, and was described by al-Khwarizmi c. 820 CE. 700 CE is a midpoint.",
  origin: "India, transmitted via the Islamic world",
  prerequisites: ["zero-negatives"],
  difficulty: 1,
  summary: "The ten-digit decimal system that conquered the world.",
  minutes: 20,
  objectives: [
    "Explain how the position of a digit gives its value in the Hindu–Arabic system.",
    "Compute the value of a number from its digits and multiply two numbers using place value.",
    "Use the story of the numerals to say where they came from and how they travelled.",
  ],
  lesson: md`
> **In simple words.** The ten digits 0 to 9 that you use every day grew in India and were passed on through the Islamic world to Europe. The place of a digit tells you its worth, so the 7 in 3,704 means seven hundred. This makes writing and calculating much easier.

## Ten digits and the power of position

Look at the number 3,704. It uses four digits, but each one counts for something different because of where it sits:

$$3{,}704 = 3 \times 1000 + 7 \times 100 + 0 \times 10 + 4 \times 1.$$

Picture a row of labelled jars: ones, tens, hundreds, thousands. Each digit says how many things go in its jar. The 7 sits in the hundreds jar, so it is worth 700.

Each jar is ten times as big as the one to its right. That is why we call it a **decimal** system (based on ten, from the Latin word for "tenth"). Ten digits are enough, since ten of one jar become one of the next.

The digit 0 matters most. It marks an empty jar. Without it, 3,704 and 374 would look almost the same. A zero is a placeholder that keeps the other digits in the right jars.

## Why it beat older systems

Compare the Roman way of writing 1692. It is MDCXCII. Roman numerals add up symbols and have no jars, so there is no neat way to line up numbers for adding or multiplying.

With place value, multiplying $47 \times 36$ is quick:

- $47 \times 30 = 1410$.
- $47 \times 6 = 282$.
- Add: $1410 + 282 = 1692$.

Each step uses only the small facts you already know, such as $7 \times 6 = 42$. Traders, tax collectors and astronomers all needed big sums done fast and with few mistakes. The method for doing sums on paper was a major gain.

> **Try it.** How much is the digit 7 worth in the number 3,704? (Answer: 700.) Now write the number that has 5 in the thousands jar, 0 in the hundreds jar, 2 in the tens jar and 9 in the ones jar. (Answer: 5,029.)

## From India to the world

The story has several steps, and some dates are uncertain.

**India.** The idea of writing numbers with ten digits and place value, including a zero, was developed in India. The date is hard to fix. A Jain text called the *Lokavibhaga* (usually dated 458 CE) uses place-value numbers. The *Bakhshali manuscript*, a birch-bark book of arithmetic, uses a dot for zero. Radiocarbon dating gives it a range of centuries, and scholars still argue about its exact age.

**The Islamic world.** A Syriac bishop named Severus Sebokht wrote in 662 CE about the clever Indian "nine signs." Around 820 CE, the Baghdad scholar **al-Khwarizmi** wrote a book on Indian calculation. The Arabic original is lost, but Latin translations survive. His name, in its Latin form, became our word **algorithm** (a step-by-step method for calculating).

**Europe.** Leonardo of Pisa, known as Fibonacci, wrote the *Liber Abaci* ("Book of Calculation") in 1202 after learning the numerals in North Africa. He explained them to merchants. Europe adopted them slowly, over a few centuries. Some city authorities were suspicious of them, since a zero was easy to alter into a 6 or a 9.

The shapes of the digits changed along the way. The forms used in modern Europe descend from those used in the Arabic-speaking west, called *ghubar* numerals. The digits used today in the Middle East look different. That is why the name "Arabic numerals" can mislead. Arab scholars did not invent them, but they carried and improved them.

:::detailed
### Precise statement and caveats

**What the system is.** A positional base-10 system writes a whole number as
$$N = d_k 10^k + d_{k-1}10^{k-1} + \dots + d_1 10 + d_0, \qquad d_i \in \{0, 1, \dots, 9\},$$
and records only the digits $d_k \dots d_0$. Every positive whole number has exactly one such representation with $d_k \neq 0$. Decimal fractions extend the idea with negative powers of ten, which came into wide use later (see the topic on decimal fractions).

**The role of zero.** Two things must be separated. First, a zero as a placeholder (a mark for an empty position). Babylonian scribes had one in a base-60 system. Second, zero as a number you can add and multiply, which is treated by Brahmagupta in 628 CE. The Indian system combined the placeholder with a true base-10 position system and later with rules for zero as a number.

**Dating cautions.**
- The *Lokavibhaga* is known from a later copy, and its date is deduced from astronomical details it contains. Scholars generally accept 458 CE but not unanimously.
- Radiocarbon tests on the Bakhshali manuscript (published in 2017) gave three different ranges of centuries for different leaves. Whether the text itself is older than the birch bark is debated, so the yearNote above gives only a broad window.
- The earliest dated inscription with a zero written as a small circle that most historians accept is from Gwalior, 876 CE. Earlier inscriptions in South-East Asia have been proposed, and some claims remain disputed.

**Transmission.** The exact path and dates are not fully known. The sources we have are Severus Sebokht (662), al-Khwarizmi's lost work (c. 820), the treatise of al-Uqlidisi (952-953, which is notable for early decimal fractions), and Fibonacci (1202). Words show the route as well: the Latin *algorismus* ("calculation with Hindu digits") comes from al-Khwarizmi's name.

**Not a single invention.** The Hindu–Arabic system was refined over centuries by many hands. We do not credit one person.
:::

## Quick check

1. In 3,704, what is the value of the digit 7? ||| It sits in the hundreds place, so it is worth $7 \times 100 = 700$.
2. What does the digit 0 do in 3,704? ||| It marks the empty tens place, so the 3 and 7 stay in the thousands and hundreds places. Without it, the number would read 374.
3. Where was the system developed, and how did it reach Europe? ||| It was developed in India. Scholars of the Islamic world, such as al-Khwarizmi, adopted and described it, and it reached Europe through works such as Fibonacci's *Liber Abaci* in 1202.
`,
  problems: [
    {
      id: "hindu-arabic-numerals-expand",
      kind: "numeric",
      level: 1,
      prompt: md`What number is $4 \times 1000 + 0 \times 100 + 9 \times 10 + 6 \times 1$?`,
      answer: 4096,
      hints: ["Write each digit in its jar: thousands, hundreds, tens, ones."],
      solution: md`$4000 + 0 + 90 + 6 = 4096$.`,
    },
    {
      id: "hindu-arabic-numerals-multiply",
      kind: "numeric",
      level: 2,
      prompt: md`Compute $47 \times 36$ by splitting 36 into $30 + 6$.`,
      answer: 1692,
      hints: ["Find $47 \\times 30$ and $47 \\times 6$ separately."],
      solution: md`$47 \times 30 = 1410$ and $47 \times 6 = 282$. Then $1410 + 282 = 1692$.`,
    },
    {
      id: "hindu-arabic-numerals-digit-value",
      kind: "numeric",
      level: 1,
      prompt: md`What is the value of the digit 5 in the number 85,203?`,
      answer: 5000,
      hints: ["Which place is the 5 in? Count from the right: ones, tens, hundreds, thousands."],
      solution: md`The digits from the right are 3 (ones), 0 (tens), 2 (hundreds), 5 (thousands), 8 (ten thousands). So the 5 is worth $5 \times 1000 = 5000$.`,
    },
    {
      id: "hindu-arabic-numerals-origin",
      kind: "choice",
      level: 1,
      prompt: md`Which statement best describes the origin of the "Arabic numerals"?`,
      options: [
        "Arab merchants invented them in the 1200s.",
        "Greek mathematicians invented them with the Elements.",
        "They were developed in India and spread through the Islamic world to Europe.",
        "Roman engineers created them to replace the old numerals.",
      ],
      correct: 2,
      hints: ["Think of the name: Hindu–Arabic."],
      solution: md`The system, with its zero and place value, was developed in India. Scholars of the Islamic world, such as al-Khwarizmi, described it, and later Fibonacci helped introduce it to Europe.`,
    },
    {
      id: "hindu-arabic-numerals-zero-role",
      kind: "choice",
      level: 2,
      prompt: md`What is the main job of the 0 in 3,704?`,
      options: [
        "It makes the number bigger by ten.",
        "It shows that the number is odd.",
        "It marks an empty tens place so the other digits keep their positions.",
        "It is just decoration and could be removed.",
      ],
      correct: 2,
      hints: ["What would the number look like without it?"],
      solution: md`Without the zero we would write 374, a very different number. The zero holds the tens place open.`,
    },
    {
      id: "hindu-arabic-numerals-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`A three-digit number has hundreds digit $a$, tens digit $b$ and ones digit $c$. Write its value in terms of $a$, $b$, $c$.`,
      answer: "100*a+10*b+c",
      variables: ["a", "b", "c"],
      hints: ["Each digit is multiplied by the value of its place."],
      solution: md`The value is $100a + 10b + c$. For $a = 3$, $b = 7$, $c = 4$ it gives $374$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Place-value expansion", tex: "d_k\\cdots d_1 d_0 = d_k 10^k + \\dots + d_1 \\cdot 10 + d_0" },
      { name: "Three-digit number", tex: "\\overline{abc} = 100a + 10b + c" },
    ],
    keyIdeas: [
      "A digit's value is the digit times the value of its place.",
      "Zero marks an empty place, so other digits stay in position.",
      "The system developed in India and spread through the Islamic world; Fibonacci's 1202 book helped bring it to Europe.",
    ],
    pitfalls: [
      "The name Arabic numerals hides the Indian origin.",
      "Dropping a zero changes the value: 3,704 is not 374.",
    ],
  },
  glossary: [
    { term: "algorism", plain: "The old name for doing sums with the ten Indian digits and place value.", definition: "Medieval Latin term for calculation with the Hindu–Arabic numerals; the source of the word algorithm.", etymology: "Medieval Latin algorismus, from the name of al-Khwarizmi.", origin: "Used in Latin works from the 12th century that translated al-Khwarizmi." },
    { term: "Bakhshali manuscript", plain: "An old birch-bark book of arithmetic from India that uses a dot for zero.", definition: "A manuscript found in 1881 near Bakhshali (in modern Pakistan) containing arithmetic rules and place-value numbers; its date is debated, from the 3rd to the 10th century CE.", etymology: "Named after the village of Bakhshali where it was found." },
    { term: "ghubar numerals", plain: "The digit shapes used in the western Arabic world, from which European digits come.", definition: "The style of Hindu–Arabic digits used in North Africa and Spain, ancestors of the digits used in Europe.", etymology: "Arabic ghubar, 'dust'; the name is often linked to dust-covered calculating boards, though this link is uncertain." },
  ],
});
