import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "point-set-topology",
  title: "Point-Set Topology",
  strand: "topology",
  era: "rigor",
  year: 1914,
  yearNote: "Hausdorff, Grundzuge der Mengenlehre, 1914.",
  origin: "Felix Hausdorff",
  prerequisites: ["topology-surfaces", "metric-spaces"],
  difficulty: 4,
  summary: "Open sets and continuity in general.",
  minutes: 30,
  objectives: [
    "Explain what an open set is and check the rules for a topology.",
    "Compute with open sets in a small finite example.",
    "Use preimages of open sets to decide whether a function is continuous.",
  ],
  lesson: md`
> **In simple words.** Topology (the study of shape that ignores exact size and bending) can be built on one idea: the open set. An open set is a collection of points where each point has some room around it inside the collection. Continuity can be defined using open sets alone, with no distances.

## Room to move: open sets on a line

On the number line, the interval $(0, 1)$ means all numbers strictly between 0 and 1. Pick any point in it, such as $0.999$. You can always step a little to the left or right and stay inside. The point $0.9999$ is closer to the edge, but there is still some room.

A collection like this is called **open**. Each of its points has a small interval around it that lies entirely in the collection.

Now look at $[0, 1]$, which includes the end points. At the point $0$, any step to the left leaves the collection. So $[0,1]$ is not open. Open does not mean "no edge at all." It means the edge points are left out.

Examples on the line: $(2, 5)$ is open. $(0,1) \cup (2,3)$ is open, since a union of open collections is open. A single point $\{0\}$ is not open, because it has no room around it.

## From distances to a general idea

In what is called a metric space, each pair of points has a distance. There, an open set is one where each point has a small ball of room around it. Then continuity can be written with distances.

Felix Hausdorff asked a bolder question: can we talk about nearness without any distance? In his 1914 book he built spaces from a rule about neighbourhoods (the regions around a point). Later authors, in the 1920s and 1930s, settled on the cleaner version that starts from open sets. Here is that version.

A **topology** on a set $X$ is a collection $\tau$ of subsets of $X$, called the open sets, that obeys three rules:

1. The empty set $\varnothing$ and the whole set $X$ are open.
2. Any union of open sets is open.
3. The intersection of any two (and so of any finite number) of open sets is open.

Together, the pair $(X, \tau)$ is called a **topological space**. Distances are gone. Only the list of open sets remains.

## A worked example with three points

Let $X = \{a, b, c\}$ and $\tau = \{\varnothing, \{a\}, \{a,b\}, X\}$. Check the rules.

- Rule 1 holds, since $\varnothing$ and $X$ are listed.
- Unions: $\{a\} \cup \{a,b\} = \{a,b\}$, which is in the list. Any union with $X$ gives $X$. Any union with $\varnothing$ changes nothing. So rule 2 holds.
- Intersections: $\{a\} \cap \{a,b\} = \{a\}$, which is in the list. The other pairs are also fine. So rule 3 holds.

Now compare with $\{\varnothing, \{a\}, \{b\}, X\}$. Here $\{a\} \cup \{b\} = \{a,b\}$ is not in the list, so this is not a topology. Adding $\{a,b\}$ would fix it.

On a two-point set there are exactly four topologies. Always $\varnothing$ and $X$ are open. The other open sets can be none, only $\{a\}$, only $\{b\}$, or both.

> **Try it.** Let $X = \{1, 2\}$. Which of these lists is a topology? (A) $\{\varnothing, \{1\}, X\}$ (B) $\{\varnothing, \{1\}, \{2\}, X\}$ (C) $\{\varnothing, \{1\}, \{2\}\}$. The answer is that (A) and (B) are topologies, and (C) fails because $X$ is missing.

Why only finite intersections? Take the open intervals $(-\tfrac1n, \tfrac1n)$ for $n = 1, 2, 3, \ldots$ All of them are open. But their intersection is $\{0\}$, which is not open. So infinite intersections of open sets may fail to be open.

## Continuity with open sets only

A function $f : X \to Y$ is **continuous** (it does not tear the space) when the preimage of every open set is open. The preimage $f^{-1}(U)$ is the set of all $x$ in $X$ with $f(x)$ in $U$.

Example: take $f(x) = 2x + 1$ on the real line, and the open interval $U = (3, 7)$. We need $3 < 2x+1 < 7$. That gives $1 < x < 3$. So $f^{-1}(U) = (1, 3)$, which is open.

For functions on the line with the usual distance, this is the same notion as the older definition with tiny error sizes. But it makes sense for any topology, even ones with no distance.

:::detailed
### A closer look

**Equivalence with epsilon-delta.** On $\mathbb R$ with the usual metric, $f$ is continuous at every point in the epsilon-delta sense if and only if $f^{-1}(U)$ is open for each open $U$. The proof shows that an open set is a union of open balls. This is a standard exercise.

**Standard examples.** The discrete topology on $X$ makes every subset open, so a 4-point set has $2^4 = 16$ open sets. The indiscrete topology has only $\varnothing$ and $X$. A function into an indiscrete space is always continuous. A function out of a discrete space is always continuous.

**Hausdorff spaces.** A space is Hausdorff if any two different points have disjoint open sets around them. Metric spaces are Hausdorff. Hausdorff's 1914 axioms for a space with neighbourhoods included this separation property, so it was part of his original definition. Later work dropped it from the definition and made it one axiom among several.

**Compactness and connectedness.** A space is compact if every cover by open sets has a finite subcover. A space is connected if it is not the union of two disjoint non-empty open sets. A continuous image of a compact set is compact, and of a connected set is connected. For subsets of $\mathbb R$, compact means closed and bounded (Heine-Borel).

**Homeomorphism.** A bijection $f$ such that both $f$ and $f^{-1}$ are continuous is a homeomorphism. It is the notion of "same shape" in topology. The open interval $(-1,1)$ and the whole line $\mathbb R$ are homeomorphic through $x \mapsto \tan(\pi x/2)$.

**Closed sets and history.** A set is closed if its complement is open. Kuratowski gave an axiom system based on closure around 1922, and by the 1930s the open-set definition was standard. Attributions between Hausdorff, Fréchet, Riesz, Kuratowski and others vary in accounts, so single-name credit is only approximate.

**Not shown here.** The count of topologies on larger finite sets (for example 29 on three points) is a known result stated without proof.
:::

## Quick check

1. Is $[0, 1)$ open on the number line? ||| No. The point $0$ has no room to its left, so a small interval around $0$ leaves the set.
2. How many open sets does the discrete topology on a 3-point set have? ||| Every subset is open, so $2^3 = 8$.
3. For $f(x) = 2x+1$, what is the preimage of the open interval $(5, 9)$? ||| $5 < 2x+1 < 9$ gives $2 < x < 4$, so it is $(2, 4)$.
`,
  problems: [
    {
      id: "point-set-topology-open-choice",
      kind: "choice",
      level: 1,
      prompt: md`Which of these subsets of the number line is open?`,
      options: ["$[0, 1]$", "$(0, 1]$", "$\\{0\\}$", "$(0, 1) \\cup (2, 3)$"],
      correct: 3,
      hints: ["Does every point in the set have a small interval around it that stays in the set?"],
      solution: md`$[0,1]$ and $(0,1]$ include an edge point with no room on one side. $\{0\}$ has no room at all. The union $(0,1)\cup(2,3)$ is open, since each point has room inside one of its two pieces.`,
    },
    {
      id: "point-set-topology-discrete-count",
      kind: "numeric",
      level: 1,
      prompt: md`In the discrete topology on a 4-point set, every subset is open. How many open sets are there?`,
      answer: 16,
      hints: ["Count the subsets of a 4-point set."],
      solution: md`A 4-point set has $2^4 = 16$ subsets (including $\varnothing$ and the whole set), and all are open.`,
    },
    {
      id: "point-set-topology-two-point",
      kind: "numeric",
      level: 2,
      prompt: md`How many different topologies are there on the two-point set $\{a, b\}$?`,
      answer: 4,
      hints: ["$\\varnothing$ and $\\{a,b\\}$ must always be open.", "Decide whether $\\{a\\}$ is open and whether $\\{b\\}$ is open."],
      solution: md`The two sets $\{a\}$ and $\{b\}$ can each be open or not, and any choice works because unions and intersections stay in the list. That gives $2 \times 2 = 4$ topologies.`,
    },
    {
      id: "point-set-topology-preimage-symbolic",
      kind: "symbolic",
      level: 2,
      prompt: md`Let $f(x) = 2x + 1$. The preimage of the open interval $(a, b)$ is an open interval $(L, R)$. Write the right end point $R$ in terms of $b$.`,
      answer: "(b-1)/2",
      variables: ["b"],
      hints: ["Solve $2x + 1 < b$ for $x$."],
      solution: md`$a < 2x+1 < b$ gives $\tfrac{a-1}{2} < x < \tfrac{b-1}{2}$. So $R = \tfrac{b-1}{2}$.`,
    },
    {
      id: "point-set-topology-infinite-intersection",
      kind: "choice",
      level: 3,
      prompt: md`Consider the open intervals $(-\tfrac1n, \tfrac1n)$ for $n = 1, 2, 3, \ldots$ What is their intersection, and is it open?`,
      options: [
        "$\\{0\\}$, which is not open",
        "$\\{0\\}$, which is open",
        "$(-1, 1)$, which is open",
        "The empty set, which is not open",
      ],
      correct: 0,
      hints: ["Which numbers lie in every one of these intervals?", "Does $\\{0\\}$ have room around it?"],
      solution: md`Only $0$ is in every interval, so the intersection is $\{0\}$. A single point has no interval around it inside the set, so it is not open. This shows rule 3 allows only finite intersections.`,
    },
    {
      id: "point-set-topology-check-topology",
      kind: "choice",
      level: 2,
      prompt: md`Let $X = \{a,b,c\}$. Which collection is a topology on $X$?`,
      options: [
        "$\\{\\varnothing, \\{a\\}, \\{b\\}, X\\}$",
        "$\\{\\varnothing, \\{a\\}, \\{a,b\\}, X\\}$",
        "$\\{\\varnothing, \\{a,b\\}, \\{b,c\\}, X\\}$",
        "$\\{\\{a\\}, \\{a,b\\}, X\\}$",
      ],
      correct: 1,
      hints: ["Check unions and intersections of pairs.", "$\\varnothing$ and $X$ must be in the list."],
      solution: md`Option 1 fails since $\{a\}\cup\{b\} = \{a,b\}$ is missing. Option 3 fails since $\{a,b\}\cap\{b,c\} = \{b\}$ is missing. Option 4 lacks $\varnothing$. Option 2 passes every check.`,
    },
    {
      id: "point-set-topology-preimage-number",
      kind: "numeric",
      level: 2,
      prompt: md`Let $f(x) = 2x + 1$. The preimage $f^{-1}\big((5, 9)\big)$ is an open interval $(L, R)$. Find the length $R - L$.`,
      answer: 2,
      hints: ["Solve $5 < 2x+1 < 9$."],
      solution: md`$4 < 2x < 8$, so $2 < x < 4$. The interval is $(2,4)$ and its length is $2$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Topology rules", tex: "\\varnothing, X\\in\\tau;\\quad \\bigcup_i U_i\\in\\tau;\\quad U\\cap V\\in\\tau" },
      { name: "Continuity", tex: "f:X\\to Y\\ \\text{continuous}\\iff f^{-1}(U)\\ \\text{open for every open }U\\subseteq Y" },
      { name: "Preimage", tex: "f^{-1}(U)=\\{x\\in X : f(x)\\in U\\}" },
    ],
    keyIdeas: [
      "A topology is a list of open sets obeying three rules: contains the empty set and the whole set, closed under unions, closed under finite intersections.",
      "Open means each point has room around it inside the set; the edge points are left out.",
      "Continuity means preimages of open sets are open; no distances are needed.",
    ],
    pitfalls: [
      "Open is not the opposite of closed: a set can be both open and closed, or neither, such as $[0,1)$.",
      "Infinite intersections of open sets need not be open.",
    ],
  },
  glossary: [
    { term: "open set", plain: "A collection of points in which each point has some room around it inside the collection.", definition: "A member of the chosen collection $\\tau$ in a topology; in a metric space, a set containing a ball around each of its points." },
    { term: "topological space", plain: "A set of points together with a list of which subsets count as open.", definition: "A pair $(X,\\tau)$ where $\\tau$ contains the empty set and $X$ and is closed under unions and finite intersections.", origin: "Hausdorff gave a neighbourhood-based definition in 1914." },
    { term: "continuity via open sets", plain: "The idea that a function does not tear its space apart; nearby points go to nearby points.", definition: "A function is continuous when the preimage of every open set is open.", etymology: "Latin continuus, 'hanging together'." },
    { term: "preimage", plain: "All the inputs that a function sends into a given set of outputs.", definition: "For $f:X\\to Y$ and $U\\subseteq Y$, the set $\\{x : f(x)\\in U\\}$.", etymology: "'Pre-' (before) + 'image' (the set of outputs)." },
    { term: "Hausdorff space", plain: "A space in which any two different points can be surrounded by open sets that do not overlap.", definition: "A topological space where distinct points have disjoint open neighbourhoods.", origin: "Named for Felix Hausdorff, whose 1914 axioms included this property." },
  ],
});
