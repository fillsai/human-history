import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "four-colour-theorem",
  title: "The Four Colour Theorem",
  strand: "discrete",
  era: "modern",
  year: 1976,
  yearNote: "Appel and Haken, 1976.",
  origin: "Appel and Haken",
  prerequisites: ["graph-theory-konigsberg"],
  difficulty: 3,
  summary: "The first major computer-assisted proof.",
  minutes: 30,
  objectives: [
    "Explain what the four colour theorem says and what it does not say.",
    "Compute with maps turned into graphs, finding the fewest colours a small map needs.",
    "Use Euler's formula to count faces and edges of a planar graph.",
  ],
  lesson: md`
> **In simple words.** Colour the countries on any flat map so that countries sharing a border get different colours. Four colours are always enough, however tangled the map. This was suspected for over a century. In 1976 it was proved with the help of a computer.

## The puzzle

Imagine a map with countries drawn on a flat sheet. You want to colour it so that two countries that share a border never have the same colour. How many colours do you need?

You do not have to use every colour. The question is about the most colours you will ever be forced to use, on the worst map anyone can draw.

Two rules make the question precise:

- Countries that meet only at a single point do not count as neighbours. They may share a colour.
- Each country must be one connected piece. Countries with far-away islands that must match the mainland make the question different.

A map with one country needs 1 colour. A map with two neighbours needs 2. Three countries that all touch each other need 3.

## Four colours are sometimes needed

Can you build a map that needs four? Yes. Put one country in the middle and surround it with three others, each touching the other two as well as the middle one. All four countries touch each other, so all four need different colours.

So three colours are not enough for every map. The claim is that four always are.

> **Try it.** Three countries all touch each other. What is the fewest number of colours you need for them? Draw a triangle of three regions and give each region its own colour. No colour can be reused, so the answer is 3.

## Turning a map into a graph

The trick that makes the problem easier to think about is to forget the shapes. Put a dot inside each country. Draw a line between two dots when their countries share a border. The result is a **graph**, which is a set of dots joined by lines. This is the same idea Euler used for the bridges of Königsberg.

Now the colouring rule is simple. Give each dot a colour so that dots joined by a line never match. Because the map lies on a flat sheet, you can draw the lines without any crossing. A graph like that is called **planar** (it can be drawn flat with no crossings).

## A worked example: Australia

Take a simplified map of mainland Australia with six regions: Western Australia (WA), the Northern Territory (NT), South Australia (SA), Queensland (QLD), New South Wales (NSW) and Victoria (VIC). The shared borders are:

| Pair | Shares a border |
|---|---|
| WA | NT, SA |
| NT | WA, SA, QLD |
| SA | WA, NT, QLD, NSW, VIC |
| QLD | NT, SA, NSW |
| NSW | SA, QLD, VIC |
| VIC | SA, NSW |

Colour step by step:

1. SA touches all the others, so give it colour 1. No other region may use colour 1.
2. WA and NT touch each other and SA. Give WA colour 2 and NT colour 3.
3. QLD touches NT (3) and SA (1), so give it colour 2.
4. NSW touches SA (1) and QLD (2), so give it colour 3.
5. VIC touches SA (1) and NSW (3), so give it colour 2.

Three colours were enough here. Remember that this does not break the theorem, which only says four colours are enough for every map.

## A short history

The question is often said to have started in 1852, when Francis Guthrie noticed that four colours seemed enough while colouring a map of the counties of England. He passed it to his brother Frederick, who asked the mathematician Augustus De Morgan. Arthur Cayley raised it in public in 1878.

In 1879 Alfred Kempe published what was widely accepted as a proof. In 1890 Percy Heawood found a mistake in it. Heawood saved part of Kempe's idea to prove that **five** colours always suffice.

For almost a century nobody could close the gap between four and five. In 1976 Kenneth Appel and Wolfgang Haken, at the University of Illinois, announced a proof. It split the problem into a long list of special cases and used a computer to check them. John Koch helped with the computing.

## Why a computer, and why it was debated

The proof showed that any map that needs five colours must contain one of a long list of local patterns. Then it showed that each pattern on the list can be reduced to a smaller map. So a smallest map that needs five colours cannot exist.

The list had about 1,500 patterns in the final version, and checking them took far more work than a person could do by hand. Many mathematicians were uneasy. Was a proof that no human could read from start to end really a proof?

Later teams made the proof shorter and clearer. In 1997 Neil Robertson, Daniel Sanders, Paul Seymour and Robin Thomas gave a new proof with fewer patterns, still using a computer. In 2005 Georges Gonthier checked the whole argument inside a proof-assistant program, so a machine verified every logical step.

## What the theorem does not say

It does not say that every map needs four colours. Most maps need fewer, and the real map of Australia above needs only three. It also does not tell you an easy way to find the colouring. Finding a colouring with four colours can be done by a computer, but there is no short rule that a person can follow.

:::detailed
### Precise statement and the easy parts

**Theorem (Appel–Haken 1976).** Every loopless planar graph can have its vertices coloured with at most four colours so that adjacent vertices get different colours. Equivalently, the regions of any map in the plane (each region connected, neighbours meaning a shared border of positive length) can be coloured with four colours.

**Why the connected hypothesis matters.** If one "country" may be made of two separate pieces, as with an exclave, the statement fails. You can build maps in which many such split countries all touch each other, and then you need as many colours as you like.

**Euler's formula.** For a connected planar graph with $V$ vertices, $E$ edges and $F$ faces (counting the outside), we have
$$V - E + F = 2.$$
If the graph is simple (no loops, no repeated edges) and $V \ge 3$, every face is bounded by at least 3 edges and every edge borders at most 2 faces. This gives $3F \le 2E$, so
$$E \le 3V - 6.$$
The sum of all vertex degrees is $2E \le 6V - 12$, so the average degree is under 6. Hence **every simple planar graph has a vertex of degree at most 5.**

**The six colour theorem.** Use induction on $V$. Remove a vertex $v$ of degree at most 5, colour the rest with 6 colours, then give $v$ a colour not used by its at most 5 neighbours.

**The five colour theorem (Heawood 1890).** The same idea works with 5 colours, but when $v$ has degree exactly 5 and all five neighbours already use different colours, you need Kempe's chain argument. Take two neighbours and a chain of alternating colours; swapping colours along a chain frees a colour for $v$. Planarity guarantees that a chain from one neighbour cannot block the other. Kempe tried to use the same chains for four colours and the argument failed at exactly this point.

**Structure of the Appel–Haken proof.** There are two ingredients.

- *Unavoidable set.* A list of configurations (small clusters of regions) such that every planar graph with the right degree properties must contain at least one. The tool for proving this is called **discharging**: give each vertex a charge, move charge around by local rules, and show that some positive charge must remain in one of the listed configurations. The idea goes back to Heesch.
- *Reducible configurations.* A configuration is reducible if any colouring of the rest of the map extends over it, possibly after Kempe-chain recolouring. A computer checks this by running through all possible colourings of the boundary ring.

If a smallest counterexample existed, it would contain an unavoidable configuration, which is reducible, so it could be shrunk. This contradicts minimality. Appel and Haken's first list had 1,936 configurations. The 1997 proof by Robertson, Sanders, Seymour and Thomas used 633.

**What is hedged here.** The figure of "about 1,500" patterns in the plain text is a rough number for the final published list and varies across descriptions. The attribution of the 1852 origin story rests mostly on later letters by De Morgan and Frederick Guthrie, so historians describe it as traditional rather than fully documented.

**Colouring complexity.** Deciding whether a planar graph can be coloured with 3 colours is NP-complete, although 4 colours always suffice. A quadratic-time algorithm to find a four-colouring was given in the later proof.
:::

## Quick check

1. Four countries all touch each other. How many colours do they need? ||| 4. Every pair touches, so no two can share a colour.
2. Does the theorem say that every map needs four colours? ||| No. It says four colours are always enough. Many maps need only two or three.
3. How do you turn a map into a graph? ||| Put a dot in each country and join two dots with a line when their countries share a border.
`,
  problems: [
    {
      id: "four-colour-theorem-triangle",
      kind: "numeric",
      level: 1,
      prompt: md`Three countries all share borders with each other. What is the fewest number of colours needed to colour them?`,
      answer: 3,
      hints: ["Can any two of them share a colour?"],
      solution: md`Every pair of countries touches, so every pair needs different colours. Three countries need 3 colours.`,
    },
    {
      id: "four-colour-theorem-meaning",
      kind: "choice",
      level: 1,
      prompt: md`Which statement is what the four colour theorem says?`,
      options: [
        "Every map needs exactly four colours.",
        "Some maps need five colours.",
        "Every map can be coloured with at most four colours so that neighbours differ.",
        "Four colours always suffice, even if one country has far-away islands that must match it.",
      ],
      correct: 2,
      hints: ["The theorem is about the most colours you ever need, not the number you always need."],
      solution: md`The theorem says that four colours are enough for every map (each country in one piece). It does not say four are needed, and it does not apply when a country is split into separate parts.`,
    },
    {
      id: "four-colour-theorem-wheel",
      kind: "numeric",
      level: 2,
      prompt: md`A map has a centre country touching a ring of 5 countries. Each ring country also touches its two neighbours in the ring. What is the fewest number of colours needed?`,
      answer: 4,
      hints: [
        "Colour the ring first. A ring of 5 cannot be coloured with only 2 colours, because 5 is odd.",
        "The centre country touches every ring country.",
      ],
      solution: md`Going round the ring of 5, colours would have to alternate, which fails when the number is odd. So the ring needs 3 colours. The centre touches all ring countries, so it needs a fourth colour. The answer is 4.`,
    },
    {
      id: "four-colour-theorem-euler",
      kind: "numeric",
      level: 2,
      prompt: md`A connected planar graph has $V = 8$ vertices and $E = 13$ edges. Use Euler's formula $V - E + F = 2$ to find the number of faces $F$ (counting the outside face).`,
      answer: 7,
      hints: ["Rearrange to $F = 2 - V + E$."],
      solution: md`$F = 2 - V + E = 2 - 8 + 13 = 7$.`,
    },
    {
      id: "four-colour-theorem-edges",
      kind: "symbolic",
      level: 3,
      prompt: md`A simple planar graph with $n \ge 3$ vertices has at most how many edges? Give the sharp bound as an expression in $n$.`,
      answer: "3*n-6",
      variables: ["n"],
      hints: [
        "Every face has at least 3 edges around it, and each edge touches at most 2 faces. So $3F \\le 2E$.",
        "Put $F \\le 2E/3$ into $V - E + F = 2$.",
      ],
      solution: md`From $3F \le 2E$ and $V - E + F = 2$ we get $2 = V - E + F \le V - E + \tfrac{2E}{3}$. So $2 \le V - \tfrac E3$, which gives $E \le 3V - 6$. With $V = n$ the bound is $3n - 6$.`,
    },
    {
      id: "four-colour-theorem-history",
      kind: "choice",
      level: 2,
      prompt: md`Alfred Kempe published a proof in 1879 that was accepted for about a decade. What happened to it?`,
      options: [
        "A computer found the flaw in 1976.",
        "Percy Heawood found a mistake in 1890, though the idea still proves that five colours suffice.",
        "It was confirmed by Appel and Haken, who changed nothing.",
        "It was shown that four colours are not enough for some map.",
      ],
      correct: 1,
      hints: ["The computer proof came much later than 1890."],
      solution: md`Heawood found an error in Kempe's argument in 1890. The salvaged argument gives the five colour theorem. The four colour case waited until 1976.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Euler's formula (connected planar graph)", tex: "V - E + F = 2" },
      { name: "Edge bound (simple planar graph, $V\\ge 3$)", tex: "E \\le 3V - 6" },
      { name: "Average degree is below 6", tex: "\\frac{2E}{V} \\le 6 - \\frac{12}{V}" },
    ],
    keyIdeas: [
      "A map becomes a graph: one dot per country, one line per shared border.",
      "Four colours always suffice for a planar map, but many maps need fewer.",
      "Appel and Haken (1976) proved it with a computer check of many cases; Gonthier verified it fully by machine in 2005.",
    ],
    pitfalls: [
      "The theorem does not say that every map needs four colours.",
      "Countries meeting at a single point are not neighbours, and each country must be in one piece.",
    ],
  },
  glossary: [
    { term: "four colour theorem", plain: "Any flat map can be coloured with four colours so that countries sharing a border differ.", definition: "Every loopless planar graph has a proper vertex colouring with at most four colours.", origin: "Traditionally credited to Francis Guthrie in 1852; proved by Appel and Haken in 1976." },
    { term: "planar graph", plain: "A graph that can be drawn flat on paper with no lines crossing.", definition: "A graph that has an embedding in the plane in which edges meet only at their endpoints.", etymology: "Latin planus, 'flat'." },
    { term: "discharging", plain: "A way to prove that some pattern must appear by moving imaginary charge between the parts of a graph.", definition: "A method that assigns charges to vertices and faces, redistributes them by local rules, and uses the total to force a configuration.", origin: "Developed by Heinrich Heesch and used by Appel and Haken." },
    { term: "reducible configuration", plain: "A small cluster of regions that can always be removed and put back without needing a new colour.", definition: "A configuration such that every four-colouring of the surrounding map extends over it, possibly after Kempe-chain changes.", origin: "Idea from Kempe's 1879 work; made precise in the twentieth century." },
  ],
});
