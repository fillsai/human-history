import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "graph-theory-konigsberg",
  title: "Graph Theory: The Königsberg Bridges",
  strand: "discrete",
  era: "calculus",
  year: 1736,
  yearNote: "Euler, 1736 (published 1741).",
  origin: "Leonhard Euler",
  prerequisites: ["geometry-basics"],
  difficulty: 2,
  summary: "Networks, degrees and Euler trails.",
  minutes: 25,
  objectives: [
    "Explain why the Königsberg bridge walk is impossible.",
    "Compute the degree of each vertex of a small graph and count its odd vertices.",
    "Use the odd-vertex rule to decide whether a graph can be traced in one walk.",
  ],
  lesson: md`
> **In simple words.** The town of Königsberg had seven bridges. People asked whether you could cross each bridge exactly once on one walk. Euler turned the map into dots and links and counted the links at each dot. That count shows the walk is impossible.

## The puzzle

Königsberg was a city in Prussia. Today it is called Kaliningrad and lies in Russia. The river Pregel ran through it and split the town into four pieces of land. Seven bridges joined those pieces.

A popular puzzle said: can you take a walk that crosses every bridge exactly once? You may start and finish anywhere. Nobody could find such a walk, but nobody could prove there was none either.

In 1735 Euler presented his answer to the St Petersburg Academy. It was published in 1741. He proved that no such walk exists.

## Forget the map, keep the connections

Euler's key idea was to throw away what does not matter. The shape of the river, the size of the islands and the length of the bridges are all irrelevant. Only one thing matters: which pieces of land are joined by which bridges.

It is like a subway map. The twists of the real streets are not drawn, only which stations connect.

So draw each piece of land as a dot and each bridge as a line between two dots. The result is called a **graph** (dots joined by links). The dots are **vertices** and the links are **edges**.

Königsberg gives four vertices, called $A$, $B$, $C$ and $D$, and seven edges. The island $A$ in the middle has 5 bridges. Each of the other three pieces has 3 bridges.

## Counting links at each dot

The **degree** of a vertex is the number of edges that meet there. In Königsberg the degrees are

$$5,\ 3,\ 3,\ 3.$$

All four are odd. Now think about a walk. Each time you pass through a dot, you arrive along one edge and leave along another. That uses edges in pairs.

So a dot you only pass through must have an even number of edges. The only dots that can have an odd number are the place where you start and the place where you finish. That gives Euler's rule.

> A walk that uses every edge exactly once can exist only if at most two vertices have odd degree.

Königsberg has four odd vertices. So the walk is impossible, however clever you are. The answer depends on the counts alone, not on your route.

## Worked example: when it is possible

Take a square with corners $P, Q, R, S$ and add one diagonal from $P$ to $R$. There are 5 edges. The degrees are $P = 3$, $Q = 2$, $R = 3$, $S = 2$.

Exactly two vertices are odd, so a walk should exist, and it must start at one odd vertex and end at the other. Try this: $P \to Q \to R \to S \to P \to R$. It uses all five edges once each.

Now add the second diagonal from $Q$ to $S$. The degrees become $3, 3, 3, 3$. There are four odd vertices, so this figure cannot be traced in one walk.

> **Try it.** Draw a square with both diagonals on paper. Try to trace it without lifting your pen or repeating a line. You will always fail, just like the walkers of Königsberg.

## A check you can always do

Every edge has two ends. So if you add up all the degrees, you count each edge twice:

$$\text{sum of degrees} = 2 \times (\text{number of edges}).$$

For Königsberg this gives $5 + 3 + 3 + 3 = 14 = 2 \times 7$. A consequence is that the sum is always even. So the number of odd vertices is always even too: 0, 2, 4, and so on.

Euler also noted that if the walk must return to its start, then every vertex must be even.

## Why it matters

This was one of the first problems solved by looking only at connections, not at measurements. Euler called such questions part of the "geometry of position". Later this grew into topology (the study of shapes that survive stretching) and graph theory, which now helps to study networks like roads, the internet and friendships.

:::detailed
### Precise statements

A graph is **connected** if you can get from any vertex to any other along edges. An **Euler trail** is a walk that uses every edge exactly once. It is an **Euler circuit** when it starts and ends at the same vertex.

For a connected graph (multiple edges between the same two vertices are allowed, as in Königsberg):

- It has an Euler circuit if and only if every vertex has even degree.
- It has an Euler trail that is not a circuit if and only if exactly two vertices have odd degree. The trail must start at one of them and end at the other.

### What Euler proved

Euler's 1735 paper proved the necessity of the condition: the counting argument above. He stated that the condition is also sufficient, but his argument for this is not complete by modern standards. The first full published proof of sufficiency is usually credited to Carl Hierholzer, whose paper appeared in 1873, after his death.

### Sufficiency, in outline

Suppose all degrees are even and the graph is connected. Start anywhere and keep walking along unused edges. Since every vertex has even degree, you can never get stuck anywhere except at your start, so you eventually close a circuit. If some edges are left unused, one of them touches the circuit (by connectedness). Start a new circuit from that vertex using only unused edges, and splice it into the first one. Repeat until all edges are used. This is Hierholzer's idea; we only sketch it here.

### Several strokes

If a connected graph has $2k$ odd vertices with $k \ge 1$, then its edges can be covered by $k$ trails, and no fewer, since each trail has only two ends. For the square with both diagonals, $k = 2$.

### Terminology

Euler did not use the words graph, vertex or edge. The word graph in this sense was introduced by Sylvester in 1878. Euler's original paper is titled "Solutio problematis ad geometriam situs pertinentis" (a solution of a problem belonging to the geometry of position).
:::

## Quick check

1. A graph has 9 edges. What is the sum of all the degrees? ||| Each edge has two ends, so the sum is $2 \times 9 = 18$.
2. A graph has vertices of degree 4, 3, 3, 2 and 2. Can its edges be traced in one walk? ||| Two vertices are odd (the two of degree 3), and the graph is assumed connected, so yes. The walk must start at one degree-3 vertex and end at the other.
3. Why does Königsberg fail? ||| It has four vertices of odd degree (5, 3, 3, 3). A walk can have at most two odd vertices, the start and the finish, so no such walk exists.
`,
  problems: [
    {
      id: "graph-theory-konigsberg-degree-sum",
      kind: "numeric",
      level: 1,
      prompt: md`A graph has 10 edges. What is the sum of the degrees of all its vertices?`,
      answer: 20,
      hints: ["Every edge has two ends."],
      solution: md`Each edge adds 1 to the degree at each of its two ends, so the sum of degrees is $2 \times 10 = 20$.`,
    },
    {
      id: "graph-theory-konigsberg-edges-k6",
      kind: "numeric",
      level: 2,
      prompt: md`Six towns are joined so that every pair of towns has exactly one road between them. How many roads are there?`,
      answer: 15,
      hints: ["Each town has 5 roads leaving it.", "Use sum of degrees $= 2 \\times$ edges."],
      solution: md`Each of the 6 towns has degree 5, so the sum of degrees is $6 \times 5 = 30$. Then the number of roads is $30 / 2 = 15$.`,
    },
    {
      id: "graph-theory-konigsberg-which-trail",
      kind: "choice",
      level: 2,
      prompt: md`Which of these networks can be traced in one walk that uses each link exactly once?`,
      options: [
        "4 dots, every pair joined by a link",
        "1 centre dot joined to 4 outer dots (a star)",
        "5 dots, every pair joined by a link",
        "6 dots in two rows of 3, every top dot joined to every bottom dot",
      ],
      correct: 2,
      hints: ["Find the degree of every dot.", "A walk needs at most two odd degrees."],
      solution: md`With 4 dots all joined, every degree is 3 (four odd vertices): no. In the star the degrees are 4,1,1,1,1 (four odd): no. With 5 dots all joined, every degree is 4, all even, so a closed walk exists: yes. In the last network every degree is 3 (six odd): no.`,
    },
    {
      id: "graph-theory-konigsberg-degree-sum-formula",
      kind: "symbolic",
      level: 1,
      prompt: md`A graph has $m$ edges. Write the sum of all vertex degrees in terms of $m$.`,
      answer: "2*m",
      variables: ["m"],
      hints: ["Count the ends of the edges."],
      solution: md`Each edge has two ends and each end adds 1 to some degree, so the sum is $2m$.`,
    },
    {
      id: "graph-theory-konigsberg-add-bridge",
      kind: "numeric",
      level: 2,
      prompt: md`In Königsberg the degrees are 5, 3, 3, 3. A new bridge is built between two of the pieces of land that each had 3 bridges. How many vertices of odd degree are there now?`,
      answer: 2,
      hints: ["The new bridge raises both of those degrees by 1.", "Which degrees are still odd?"],
      solution: md`The two degrees 3 become 4. The degrees are now 5, 4, 4, 3. Exactly two (5 and 3) are odd, so a walk crossing all 8 bridges exactly once now exists.`,
    },
    {
      id: "graph-theory-konigsberg-strokes",
      kind: "numeric",
      level: 3,
      prompt: md`A connected network has exactly 6 vertices of odd degree. What is the smallest number of separate walks needed to cover every link exactly once?`,
      answer: 3,
      hints: ["Each walk can have only two ends.", "Each odd vertex must be the end of some walk."],
      solution: md`Each odd vertex must be an end of some walk, and each walk has two ends, so at least $6 / 2 = 3$ walks are needed. Three are also enough for a connected network, which is a known result.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Handshake rule", tex: "\\sum_v \\deg(v) = 2E", note: "E is the number of edges." },
      { name: "Edges of a complete graph", tex: "E = \\frac{n(n-1)}{2}", note: "Every pair of n vertices joined once." },
      { name: "Euler trail condition", tex: "\\#\\{\\text{odd vertices}\\} \\in \\{0, 2\\}", note: "For a connected graph." },
    ],
    keyIdeas: [
      "Only the connections matter, not the distances or shapes.",
      "The degree of a vertex counts the edges meeting there.",
      "A connected graph can be traced in one walk exactly when it has 0 or 2 odd vertices.",
    ],
    pitfalls: [
      "Zero odd vertices gives a closed walk; two odd vertices means the walk starts and ends at those two.",
      "The condition needs the graph to be connected; separate pieces cannot be covered by one walk.",
    ],
  },
  glossary: [
    { term: "vertex degree", plain: "The number of links that meet at a dot in a network.", definition: "The number of edges incident to a vertex, with loops counted twice.", etymology: "Latin gradus, 'step'." },
    { term: "Euler trail", plain: "A walk along a network that uses every link exactly once.", definition: "A trail in a graph that contains every edge exactly once; it is a circuit if it ends where it began.", origin: "Named after Euler's 1735 analysis of the Königsberg bridges." },
    { term: "Königsberg bridge problem", plain: "The puzzle of crossing all seven bridges of Königsberg exactly once.", definition: "The question whether the graph of Königsberg's seven bridges has an Euler trail; Euler showed that it does not.", origin: "Presented by Euler in 1735; published in 1741." },
    { term: "edge of a graph", plain: "A link joining two dots in a network.", definition: "An unordered pair of vertices (possibly repeated, giving multiple edges), drawn as a line.", etymology: "Old English ecg, 'sharp side, border'." },
  ],
});
