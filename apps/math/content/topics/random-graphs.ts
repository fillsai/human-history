import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "random-graphs",
  title: "Random Graphs",
  strand: "discrete",
  era: "modern",
  year: 1959,
  yearNote: "Erdos and Renyi, 1959.",
  origin: "Erdős, Rényi",
  prerequisites: ["graph-theory-konigsberg","expected-value"],
  difficulty: 4,
  summary: "Probabilistic method.",
  minutes: 30,
  objectives: [
    "Explain how a random graph is built and compute expected counts of edges and triangles.",
    "Compute the chance of simple events, such as a vertex having no neighbours, and read the threshold at average degree 1.",
    "Use the probabilistic method: show an object exists by showing a random one works with positive chance.",
  ],
  lesson: md`
> **In simple words.** A random graph is a network where each possible link is added by a coin toss. Paul Erdős and Alfréd Rényi studied these around 1959. As the chance of links rises, sudden changes happen. A giant connected cluster appears fairly abruptly. The same ideas also prove that some objects exist.

## Building a random graph

A **graph** is a set of dots, called vertices, with some pairs joined by lines called edges. (This is the kind of picture Euler used for the bridges of Königsberg.)

To build a **random graph** $G(n,p)$, start with $n$ vertices. There are $\binom n2 = \tfrac{n(n-1)}2$ possible edges. For each one, toss a coin that lands "edge" with probability $p$. Every toss is independent of the others.

Think of guests at a party. Any two of them shake hands with probability $p$. At the end, the handshakes form the graph.

**Worked example.** Take $n=4$ and $p=\tfrac12$. There are $\binom42=6$ possible edges, and so $2^6 = 64$ possible graphs, each equally likely. The expected number of edges is $6\times\tfrac12=3$.

## Counting with expected values

The expected value of a count is the average over many random graphs. Add up the chances, one for each possible piece. In general:

- Expected number of edges: $\binom n2 p$.
- Expected number of triangles: $\binom n3 p^3$, since each triple of vertices needs 3 edges present.
- A given vertex has $n-1$ possible neighbours, so its expected degree is $(n-1)p$.
- A vertex has no neighbours at all with probability $(1-p)^{n-1}$.

For $n=6$ and $p=\tfrac12$ the expected number of triangles is $\binom63 \cdot \tfrac18 = \tfrac{20}8 = 2.5$. That is an average, so no single graph has exactly 2.5 triangles.

## The big surprise: a sudden giant

Let the graph get large, and let $p = c/n$, so each vertex has about $c$ neighbours on average. Erdős and Rényi found that the behaviour changes sharply near $c=1$.

- If $c<1$, almost all the pieces are small. The largest connected piece (called a component) has only about $\log n$ vertices.
- If $c>1$, one **giant component** appears. It holds a fixed fraction $\beta$ of all vertices, and every other piece is small.

The fraction $\beta$ solves $\beta = 1 - e^{-c\beta}$. For $c=2$, solving by repeated substitution from $\beta=\tfrac12$ gives $\beta \approx 0.797$. So with average degree 2, about 80 percent of the vertices sit in one giant piece.

A short reason: pick a vertex. It is outside the giant exactly when none of its neighbours lead into the giant. A vertex has about $c$ neighbours on average, and each leads in with chance about $\beta$. The chance that none does is about $e^{-c\beta}$. Setting this equal to $1-\beta$ gives the equation. This is a rough argument, not a full proof.

Go higher, to $p = \tfrac{\ln n}{n}$ (where $\ln n$ is the natural log of $n$). Then the whole graph becomes connected, since isolated vertices disappear. The sharpness of these changes is why people speak of a **phase transition**, like ice melting.

> **Try it.** A graph has $n=1000$ vertices and $p=0.002$. The expected degree is $999\times0.002\approx2$. Is it above the threshold $c=1$? (Yes, so expect a giant component with about 80 percent of the vertices.)

## The probabilistic method

Erdős used randomness to prove that some objects **exist**, without building them. The recipe: pick an object at random. Show that the chance it has the wanted property is more than 0. Then at least one such object exists.

**Example.** Colour every edge of the complete graph on $n$ vertices red or blue by fair coin tosses. A set of $k$ vertices is "bad" if all its $\binom k2$ edges get the same colour. The chance that one given set is bad is $2\cdot2^{-\binom k2}$. The expected number of bad sets is

$$\binom nk\, 2^{1-\binom k2}.$$

If this is less than 1, some colouring has no bad set at all. For $k=4$ and $n=6$ it is $15\cdot2^{-5} = \tfrac{15}{32}<1$. So 6 vertices can be coloured with no 4 vertices all one colour. For $k=5$ the same count is $\binom{11}5 2^{-9} = \tfrac{462}{512}<1$, so 11 vertices work.

The proof gives no recipe to find the colouring, only a guarantee that one exists.

:::detailed
### Precise statements and history

**Models.** In the model $G(n,p)$ each of the $\binom n2$ edges is present independently with probability $p$. Erdős and Rényi's papers "On random graphs I" (1959) and "On the evolution of random graphs" (1960) mostly used the closely related model $G(n,M)$, a graph chosen uniformly from all graphs with $M$ edges. Edgar Gilbert introduced $G(n,p)$ in 1959. The two models behave alike for large $n$ when $M\approx p\binom n2$. The common name "Erdős–Rényi graph" is used for either.

**Phase transition.** Let $p=c/n$. As $n\to\infty$: if $c<1$, with probability tending to 1 every component has $O(\log n)$ vertices. If $c>1$, with probability tending to 1 there is a unique component of size $(\beta+o(1))n$ where $\beta\in(0,1)$ is the positive solution of $\beta=1-e^{-c\beta}$. All other components have $O(\log n)$ vertices. At $c=1$ the largest component has order $n^{2/3}$. The idea behind the proof is that exploring a component from a vertex is approximated by a branching process with Poisson($c$) offspring. This survives with positive probability exactly when $c>1$, and the survival probability is $\beta$. The full proof needs careful concentration estimates, which we skip.

**Connectivity.** If $p=(\ln n + x)/n$ for a constant $x$, the number of isolated vertices tends to a Poisson distribution with mean $e^{-x}$, and the probability the graph is connected tends to $\exp(-e^{-x})$. So $\ln n/n$ is a sharp threshold. The expected number of isolated vertices is $n(1-p)^{n-1}\approx ne^{-np}$, which explains the formula.

**Probabilistic method.** Erdős (1947) proved a lower bound for the Ramsey number $R(k,k)$ (the least $n$ such that every red/blue colouring of $K_n$ has a one-colour $K_k$) this way: if $\binom nk 2^{1-\binom k2}<1$ then $R(k,k)>n$. This gives $R(k,k)>2^{k/2}$ for $k\ge3$. In the lesson's examples, the argument gives $R(4,4)>6$ and $R(5,5)>11$. These are far from the truth: $R(4,4)=18$, and $R(5,5)$ is known to be at least 43 (Exoo, 1989). Do not read the small examples as sharp bounds. The method's strength is in the exponential growth for large $k$.

**Linearity of expectation.** The expected count of bad sets is a sum of expectations of indicator variables, with no independence needed. That is why the argument is so short. Existence follows because a random variable with mean less than 1 that takes whole-number values must equal 0 with positive probability.

**Caveat.** The "$\beta$" heuristic in the main text treats vertices as locally tree-like, which is accurate for $p=c/n$ but fails for denser graphs.
:::

## Quick check

1. How many possible edges does a graph on 5 vertices have? ||| $\binom52 = 10$.
2. In $G(n,p)$ with $n=10$ and $p=0.2$, what is the expected degree of a vertex? ||| $(n-1)p = 9\times0.2 = 1.8$.
3. Is a giant component expected when the average degree is $c=0.5$? ||| No. Below $c=1$ all components are small, about $\log n$ vertices at most.
`,
  problems: [
    {
      id: "random-graphs-edges",
      kind: "numeric",
      level: 1,
      prompt: md`In a random graph $G(10, 0.3)$, what is the expected number of edges?`,
      answer: 13.5,
      hints: ["There are $\\binom{10}2$ possible edges.", "Multiply by the edge probability."],
      solution: md`$\binom{10}2 = 45$ possible edges. The expected number is $45\times0.3=13.5$.`,
    },
    {
      id: "random-graphs-triangles",
      kind: "numeric",
      level: 2,
      prompt: md`In $G(6,\tfrac12)$, what is the expected number of triangles?`,
      answer: 2.5,
      hints: ["Count triples of vertices: $\\binom63$.", "Each triple is a triangle with probability $p^3$."],
      solution: md`$\binom63=20$ triples, each a triangle with probability $(\tfrac12)^3=\tfrac18$. So the expected number is $20/8=2.5$.`,
    },
    {
      id: "random-graphs-isolated",
      kind: "numeric",
      level: 2,
      prompt: md`In $G(5,\tfrac12)$, what is the probability that vertex 1 has no neighbours? Give a decimal.`,
      answer: 0.0625,
      tolerance: 0.001,
      hints: ["Vertex 1 has 4 possible edges.", "Each must be absent."],
      solution: md`All 4 edges at vertex 1 must be absent: $(1-\tfrac12)^4=\tfrac1{16}=0.0625$.`,
    },
    {
      id: "random-graphs-giant",
      kind: "numeric",
      level: 3,
      prompt: md`For $G(n,c/n)$ with $c=2$, the giant component holds a fraction $\beta$ of the vertices, where $\beta = 1-e^{-2\beta}$ and $\beta>0$. Find $\beta$ to 2 decimals. (Try $\beta=0.8$ and check.)`,
      answer: 0.8,
      tolerance: 0.01,
      hints: ["Compute $1-e^{-2\\cdot0.8}$.", "Repeat the substitution a couple of times."],
      solution: md`Start at $0.8$: $1-e^{-1.6}=1-0.2019=0.7981$. Again: $1-e^{-1.5962}=0.7973$. The values settle near $0.7968$, so $\beta\approx0.80$.`,
    },
    {
      id: "random-graphs-ramsey",
      kind: "numeric",
      level: 3,
      prompt: md`Colour each edge of the complete graph on 6 vertices red or blue at random. Find the expected number of 4-vertex sets with all 6 edges the same colour. Round to 2 decimals.`,
      answer: 0.47,
      tolerance: 0.01,
      hints: ["There are $\\binom64$ sets of 4 vertices.", "Each is single-coloured with probability $2\\cdot2^{-6}$."],
      solution: md`$\binom64=15$ sets. Each is all red or all blue with probability $2/2^6=1/32$. Expected number $=15/32\approx0.47$. Since this is less than 1, some colouring has none.`,
    },
    {
      id: "random-graphs-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`In $G(n,p)$, write the expected number of triangles as a formula in $n$ and $p$.`,
      answer: "n*(n-1)*(n-2)*p^3/6",
      variables: ["n", "p"],
      hints: ["The number of triples is $\\binom n3=n(n-1)(n-2)/6$.", "Each triple is a triangle with probability $p^3$."],
      solution: md`$\binom n3 p^3 = \dfrac{n(n-1)(n-2)}6\,p^3$.`,
    },
    {
      id: "random-graphs-threshold",
      kind: "choice",
      level: 1,
      prompt: md`In $G(n,c/n)$ for large $n$, which value of $c$ gives a giant component holding a fixed fraction of the vertices?`,
      options: ["$c=0.5$", "$c=0.9$", "$c=1.5$", "$c=0$"],
      correct: 2,
      hints: ["The threshold is at average degree 1."],
      solution: md`A giant component appears when $c>1$. Only $c=1.5$ is above the threshold. For $c<1$ all components are small.`,
    },
    {
      id: "random-graphs-method",
      kind: "choice",
      level: 2,
      prompt: md`In the probabilistic method, what do you show to prove that an object with a property exists?`,
      options: [
        "That a randomly chosen object has the property with positive probability",
        "That most objects have the property, and you can list them",
        "That a computer search finds one example",
        "That the expected number of objects with the property is exactly 1",
      ],
      correct: 0,
      hints: ["If the chance is above 0, at least one object must have it."],
      solution: md`If a random object has the property with probability greater than 0, at least one object has it. No example needs to be built. The method often shows existence without a recipe.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Expected edges", tex: "\\mathbb E[\\#\\text{edges}]=\\binom n2 p" },
      { name: "Expected triangles", tex: "\\mathbb E[\\#\\text{triangles}]=\\binom n3 p^3" },
      { name: "Isolated vertex", tex: "\\Pr(\\deg v=0)=(1-p)^{n-1}" },
      { name: "Giant component fraction", tex: "\\beta=1-e^{-c\\beta},\\quad p=\\tfrac cn" },
      { name: "Ramsey lower bound (Erdős)", tex: "\\binom nk 2^{1-\\binom k2}<1\\ \\Rightarrow\\ R(k,k)>n" },
    ],
    keyIdeas: [
      "A random graph $G(n,p)$ includes each possible edge independently with probability $p$.",
      "At $p=c/n$ there is a sharp change at $c=1$: below it all pieces are small; above it a giant component holds a fixed fraction.",
      "The probabilistic method proves existence: if a random object works with positive probability, one exists.",
    ],
    pitfalls: [
      "Expected values need not be attainable: the expected number of triangles can be 2.5.",
      "A random graph is not shapeless; large ones have very sharp, predictable features.",
      "The small Ramsey bounds from the method are far from the truth. The method pays off for large $k$.",
    ],
  },
  glossary: [
    { term: "random graph", plain: "A network made by deciding each possible link with a separate coin toss.", definition: "The graph $G(n,p)$ on $n$ vertices where each edge is present independently with probability $p$.", origin: "Studied by Erdős and Rényi from 1959; Gilbert introduced the $G(n,p)$ form in the same year." },
    { term: "giant component", plain: "One big connected piece of a graph that holds a fixed fraction of all vertices.", definition: "A connected component of size $\\Theta(n)$; in $G(n,c/n)$ it appears for $c>1$." },
    { term: "probabilistic method", plain: "A way to prove something exists by showing that a random choice works with some chance above zero.", definition: "If $\\Pr(\\text{object has property})>0$ then an object with the property exists.", origin: "Popularized by Paul Erdős, beginning with his 1947 lower bound for Ramsey numbers." },
  ],
});
