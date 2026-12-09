import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "lunar-calendars",
  title: "Counting Time: Lunar Calendars",
  strand: "numbers",
  era: "counting",
  year: -8000,
  yearNote: "Pit alignments at Warren Field, Scotland, date to c. 8000 BCE; notched bones claimed as lunar tallies are older (c. 25000-30000 BCE) but their interpretation is debated.",
  origin: "Mesolithic and Neolithic peoples (earliest claims debated)",
  prerequisites: ["tally-counting"],
  difficulty: 1,
  summary: "Tracking moon phases and seasons with marks: the first applied mathematics of time.",
  minutes: 18,
  objectives: [
    "Explain how counting moon cycles gives a calendar and why it drifts from the seasons.",
    "Compute the length of several lunar months and the gap between 12 of them and a solar year.",
    "Use the 19-year cycle of 235 months to show how lunar and solar time can be matched.",
  ],
  lesson: md`
> **In simple words.** The moon goes from new to full and back again in about 29 and a half days. People marked these cycles and counted them to keep track of time. Twelve moon cycles are about 11 days shorter than a year, so a purely lunar calendar slides against the seasons.

## Why the moon makes a good clock

Look at the sky on several nights. The moon is a thin sliver, then half lit, then round and bright. Then it shrinks and vanishes, and the whole cycle starts again.

One full cycle, from one new moon to the next, is called a **lunar month**, or lunation. Its average length is about 29.53 days. Everyone can see it, so it is a free clock that all can share.

A hunter or farmer needs to plan ahead. When will the herds move? When is the river high? Counting moons gave a way to say "three moons from now".

## Early marks: what we know and what we guess

Some very old bones have rows of notches. The Lebombo bone from southern Africa has 29 notches. The Ishango bone from central Africa has groups of marks. Some scholars have suggested that these record moon phases.

This is possible, but it is a hypothesis. The same marks could count something else. Historians disagree, so we should not treat it as fact.

A better-supported case is a row of 12 pits at Warren Field in Scotland, dated to about 8000 BCE. Its excavators argued that the pits track the moon through the year and line up with a midwinter sunrise. Other researchers are not convinced. It is a fascinating claim, not a settled one.

## Counting the days in a lunar month

Real months are not whole numbers of days. The moon takes about 29.53 days, so calendars use months of 29 and 30 days in turn.

Here is a worked example. Take six months of 29 days and six months of 30 days:

$$6 \times 29 + 6 \times 30 = 174 + 180 = 354 \text{ days.}$$

The true length of 12 moon cycles is $12 \times 29.53 = 354.36$ days. So the 354-day year matches the moon cycle well. The average month is $354 \div 12 = 29.5$ days. That is very close to 29.53.

## The problem: the year is longer

The seasons depend on the sun, not the moon. A solar year is about 365.25 days. So 12 lunar months fall short:

$$365.25 - 354.36 = 10.89 \text{ days.}$$

That is almost 11 days. After one year, a lunar calendar starts 11 days earlier against the seasons. After about three years it is a whole month behind.

So a calendar of pure moon months, like the Islamic calendar, slides through the seasons over time. Its months move through summer and winter in a cycle of about 33 years.

> **Try it.** Count the days from one full moon to the next in a real sky, or use a calendar. Is it 29 or 30? Then work out how far 12 months fall short of 365 days.

## Fixing the drift

Some peoples wanted both moons and seasons. They added an extra month every few years. A calendar that follows both is called **lunisolar**. The traditional Jewish and Chinese calendars work this way.

How often should we add a month? There are about

$$\frac{365.25}{29.53} \approx 12.37$$

lunar months in a year. The extra 0.37 of a month builds up. In 19 years there are

$$19 \times 12 = 228 \text{ months,}$$

but the real count of moon cycles is close to 235. So 7 extra months must be added in each 19-year stretch.

Check the match. $235 \times 29.53 = 6939.55$ days, and $19 \times 365.25 = 6939.75$ days. These differ by just 0.2 days. This 19-year pattern is known as the Metonic cycle, after the Greek astronomer Meton of Athens, who is dated to the fifth century BCE. Babylonian astronomers also knew it.

:::detailed
### More precise numbers

The mean synodic month (new moon to new moon) is 29.530589 days. The tropical year (equinox to equinox) is about 365.2422 days. Then

$$235 \times 29.530589 = 6939.688 \text{ days}, \qquad 19 \times 365.2422 = 6939.602 \text{ days},$$

so the gap is about 0.09 days. The real moon varies in length by several hours from month to month, so these are averages.

### A rule for months of 29 and 30 days

The Islamic civil calendar uses a 30-year cycle with 11 leap years. It has $19 \times 354 + 11 \times 355 = 6726 + 3905 = 10631$ days. Meanwhile 360 lunar months last $360 \times 29.530589 = 10631.01$ days. So the match is about 0.01 days in 30 years, which is excellent.

Notice that this keeps the moon, not the sun. The calendar still drifts against the seasons, by design.

### The evidence for early lunar tallies

Alexander Marshack proposed in the 1960s and 1970s that Ice Age notches record moon phases. Later researchers argue the marks may have many causes. The Lebombo bone has 29 notches, but only a part of the bone survives, so the full count is unknown.

Warren Field was published in 2013 by Gaffney, Murray and colleagues. They interpret 12 pits as a month-counting device that is corrected against the winter sunrise. Critics note that the pits are very eroded and the lunar link is an interpretation.

### Why 12 months and 365 days do not mix

If $m$ is the length of the month and $y$ the length of the year, the ratio $y/m$ is not a whole number. Any calendar that wants to track both must approximate this ratio with fractions. $12.37 \approx 235/19$ is one such fraction. This is the same kind of problem as approximating irrational numbers by fractions, which later lessons study.
:::

## Quick check

1. A calendar has 6 months of 29 days and 6 months of 30 days. How many days is the year? ||| $6 \times 29 + 6 \times 30 = 354$ days.
2. About how many days shorter than a 365.25-day year are 12 moon cycles of 29.53 days? ||| $365.25 - 354.36 = 10.89$, so almost 11 days.
3. Why do lunisolar calendars add a month every few years? ||| Twelve moon months fall about 11 days short of a year, so an extra month keeps the calendar in step with the seasons.
`,
  problems: [
    {
      id: "lunar-calendars-six-months",
      kind: "numeric",
      level: 1,
      prompt: md`Take a lunar month to be 29.5 days. How many days are there in 6 lunar months?`,
      answer: 177,
      hints: ["Multiply the length of one month by 6."],
      solution: md`$6 \times 29.5 = 177$ days.`,
    },
    {
      id: "lunar-calendars-gap",
      kind: "numeric",
      level: 2,
      prompt: md`Use a solar year of 365.25 days and a lunar month of 29.53 days. By how many days do 12 lunar months fall short of the solar year? Give the answer in days.`,
      answer: 10.89,
      tolerance: 0.01,
      unit: "days",
      hints: ["First compute $12 \\times 29.53$.", "Subtract it from 365.25."],
      solution: md`$12 \times 29.53 = 354.36$. Then $365.25 - 354.36 = 10.89$ days.`,
    },
    {
      id: "lunar-calendars-metonic",
      kind: "numeric",
      level: 2,
      prompt: md`In the 19-year Metonic cycle there are 235 lunar months. Using 29.53 days for a month, how many days is that in total?`,
      answer: 6939.55,
      tolerance: 0.01,
      hints: ["Multiply 235 by 29.53."],
      solution: md`$235 \times 29.53 = 6939.55$ days. For comparison, $19 \times 365.25 = 6939.75$ days, so the two nearly match.`,
    },
    {
      id: "lunar-calendars-extra-months",
      kind: "numeric",
      level: 2,
      prompt: md`A plain 12-month lunar calendar would have $19 \times 12$ months in 19 years, but the cycle needs 235 months. How many extra months must be added in 19 years?`,
      answer: 7,
      hints: ["Compute $19 \\times 12$ first."],
      solution: md`$19 \times 12 = 228$, and $235 - 228 = 7$ extra months.`,
    },
    {
      id: "lunar-calendars-choice",
      kind: "choice",
      level: 2,
      prompt: md`Why does a calendar of 12 moon months slide against the seasons?`,
      options: [
        "The moon changes speed every year.",
        "Twelve lunar months are about 354 days, which is shorter than the 365-day solar year.",
        "Seasons are caused by the moon's phases.",
        "Lunar months are longer than 31 days.",
      ],
      correct: 1,
      hints: ["Compare 12 months with the length of a year."],
      solution: md`Twelve moon cycles last about $12 \times 29.53 \approx 354$ days. The seasons follow the sun, whose year is about 365 days, so the calendar gains about 11 days of drift each year.`,
    },
    {
      id: "lunar-calendars-symbolic",
      kind: "symbolic",
      level: 3,
      prompt: md`Using a month of 29.5 days, write the number of days in $n$ lunar months as an expression in $n$.`,
      answer: "29.5*n",
      variables: ["n"],
      hints: ["Multiply the days in one month by the number of months."],
      solution: md`Each month has 29.5 days, so $n$ months have $29.5\,n$ days.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Days in n lunar months", tex: "D \\approx 29.53\\,n", note: "29.53 is the average length of one lunar month in days." },
      { name: "Year gap", tex: "365.25 - 12 \\times 29.53 \\approx 10.89", note: "Days a 12-month lunar year falls short of a solar year." },
      { name: "Metonic cycle", tex: "235 \\text{ months} \\approx 19 \\text{ years}", note: "About 6939.6 days either way." },
    ],
    keyIdeas: [
      "A lunar month is about 29.53 days, so calendars alternate months of 29 and 30 days.",
      "Twelve lunar months are about 354 days, so a pure lunar calendar drifts about 11 days a year against the seasons.",
      "Lunisolar calendars add a month now and then; the 19-year, 235-month cycle is a famous fit.",
    ],
    pitfalls: [
      "Do not assume 12 moon cycles equal one year; they fall short by about 11 days.",
      "Claims that Ice Age notched bones are moon calendars are debated, not proven.",
      "The lunar month is an average; individual months vary by hours.",
    ],
  },
  glossary: [
    { term: "lunar month", plain: "The time from one new moon to the next, about 29.5 days.", definition: "The synodic month: the mean time between successive new moons, about 29.53 days.", etymology: "English month comes from Old English monath, related to moon." },
    { term: "lunisolar calendar", plain: "A calendar that follows both the moon's cycles and the sun's seasons.", definition: "A calendar whose months follow the moon and which adds extra months to stay in step with the solar year.", etymology: "Latin luna, 'moon', and sol, 'sun'." },
    { term: "Metonic cycle", plain: "A 19-year pattern in which 235 moon months nearly equal 19 solar years.", definition: "The near-equality of 19 tropical years and 235 synodic months, about 6939.6 days.", origin: "Named for Meton of Athens, fifth century BCE; also known to Babylonian astronomers." },
    { term: "synodic month", plain: "The time the moon takes to return to the same phase, about 29.53 days.", definition: "The mean interval between two successive new moons, 29.530589 days.", etymology: "Greek synodos, 'meeting', here the meeting of sun and moon." },
  ],
});
