import type { ExplainMap } from "@/lib/schema";

export const COUNTING: ExplainMap = {
  "tally-counting": {
    inSimpleWords: "A tally is a scratch or notch that stands for one thing. You make one mark for each sheep, day or jar, and never need a number word. When you compare the marks with the things, you can tell whether any are missing. Notched bones found in Africa are some of the oldest signs that people did this.",
    analogy: "It is like keeping score in a game by drawing one line for each point. You never say the score out loud, but the lines still tell the truth.",
    whyItMattered: "People needed to remember how many animals, days or goods they had, long before anyone could write. A notched bone kept that memory outside the head.",
    whatItUnlocks: ["body-counting-number-words", "clay-tokens", "lunar-calendars", "egyptian-numerals", "arithmetic-basics"],
    commonConfusion: "People think counting begins with number words like one, two and three. It can start with matching, one mark for each thing, and words come later.",
    tryIt: "A herder sends out 7 sheep and drops one pebble in a bowl for each. At night 5 sheep come back and she removes one pebble for each. How many pebbles are left, and what does that mean? (Answer: 2 pebbles, so 2 sheep are missing.)",
  },
  "body-counting-number-words": {
    inSimpleWords: "Your fingers are always with you, so they make a handy counting tool. Many languages count in fives, tens or twenties because people counted on one hand, two hands, or fingers and toes. Some cultures also counted using other body parts, such as wrists, elbows and shoulders. Our own word system still shows this habit.",
    analogy: "It is like carrying a pocket calculator that you were born with. The catch is that it only goes as far as the parts you can point to.",
    whyItMattered: "People who traded, shared food or told others a quantity needed a way to say how many. The body was the one tool everyone had. The exact date of this habit is unknown because it is prehistoric.",
    whatItUnlocks: [],
    commonConfusion: "Some people think that counting in tens is the only natural way. Many peoples used fives, twenties or other body-based systems, and ten is just the most common.",
    tryIt: "You count on your fingers, and each time you finish both hands you put down one pebble. You have 3 pebbles and 4 fingers up. What number is that? (Answer: 34.)",
  },
  "clay-tokens": {
    inSimpleWords: "Clay tokens were small shapes, such as cones, spheres and discs. Each shape stood for an amount of some good, like a measure of grain or one animal. People used them to keep track of who owed what. Some scholars think these tokens led to written numbers, but historians still debate this link.",
    analogy: "Think of poker chips or board game money. Each chip is not the real thing, but everyone agrees what it stands for.",
    whyItMattered: "Farming villages had stores of grain and herds that had to be shared, taxed and remembered. Tokens gave them a record that could be checked later and passed from person to person.",
    whatItUnlocks: ["sumerian-numerals"],
    commonConfusion: "People often say that tokens clearly turned into writing. The idea is popular, but historians disagree about how direct the link was.",
    tryIt: "Each token stands for one sheep. A farmer has 8 tokens in a jar, then sells 3 sheep and removes the matching tokens. How many tokens are left? (Answer: 5.)",
  },
  "lunar-calendars": {
    inSimpleWords: "The moon goes from new to full and back again in about 29 and a half days. People noticed this cycle and marked it, perhaps on bones or in the ground. Counting these cycles gave them a way to measure time and plan for the seasons. It may be the first use of mathematics for something other than counting objects.",
    analogy: "It works like tearing a page off a calendar each time the moon is new. You keep the tally of the pages and you know how long it has been.",
    whyItMattered: "Hunters and early farmers had to know when animals would move and when to plant. The moon and the seasons were the only clock they had. Some claims of very early moon records are debated.",
    whatItUnlocks: [],
    commonConfusion: "People assume that 12 moon cycles make exactly one year. They fall about 11 days short, so lunar calendars drift away from the seasons.",
    tryIt: "A moon cycle is about 29.5 days. How many days do 12 cycles take, and how far short of 365 is that? (Answer: 354 days, so about 11 days short.)",
  },
  "egyptian-numerals": {
    inSimpleWords: "Egyptians wrote numbers using a different picture for one, ten, one hundred, one thousand and so on. To write a number you drew each sign as many times as you needed. The order of the signs did not change the value. This system groups things in tens, as ours does, but it has no place for a zero.",
    analogy: "It is like paying with coins and notes. You hand over three 10 coins and four 1 coins and nobody asks which came first.",
    whyItMattered: "A growing state had to count grain, cattle and workers, and it had to record them on stone and papyrus. A clear sign for each power of ten made big counts easy to write and read.",
    whatItUnlocks: [],
    commonConfusion: "People think that this was the same as our place value system. Here each sign always has the same value, so the position of a sign does not matter.",
    tryIt: "To write 134 you need one hundred sign, three ten signs and four single strokes. How many signs is that in all? (Answer: 8.)",
  },
  "sumerian-numerals": {
    inSimpleWords: "In the city of Uruk, scribes pressed signs into wet clay to record amounts of grain, beer and animals. Different signs stood for different sizes of count, and some sizes grew by factors of 10 and 6. This mix is the root of the base 60 counting that later grew in Mesopotamia. Its echo is still on every clock.",
    analogy: "It is like a till drawer with slots for different notes and coins. You count each slot, then add the slots up.",
    whyItMattered: "Uruk was a big city with temples that collected and handed out food. Officials needed records of what came in and went out, and clay tablets gave them a lasting account.",
    whatItUnlocks: [],
    commonConfusion: "People think that early Sumerian scribes already used full place value. Their signs were closer to a set of separate units, and the positional method came later.",
    tryIt: "Suppose one sign means 60, another means 10 and another means 1. You see 2 of the 60 sign, 1 of the 10 sign and 3 of the 1 sign. What total is that? (Answer: 133.)",
  },
};
