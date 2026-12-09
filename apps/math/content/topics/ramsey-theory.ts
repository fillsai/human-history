import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "ramsey-theory",
  title: "Ramsey Theory",
  strand: "discrete",
  era: "modern",
  year: 1930,
  yearNote: "Ramsey, 1928 (published 1930).",
  origin: "Frank Ramsey",
  prerequisites: ["graph-theory-konigsberg"],
  difficulty: 4,
  summary: "Order inevitably appears in large structures.",
  minutes: 30,
  objectives: [
    "Explain why any group of six people contains three mutual friends or three mutual strangers.",
    "Compute how many pairs a group has and use counting to force a pattern.",
    "Use the Erdős-Szekeres bound to estimate a Ramsey number.",
  ],
  lesson: md`
> **In simple words.** Ramsey theory says that total disorder is impossible in a big enough collection. Somewhere inside, a neat pattern is forced to appear. The classic case is a party of six people: some three of them are all friends or all strangers, whatever the friendships are.

## The party of six

Imagine six people at a party. Any two of them are either **friends** or **strangers**. There are no other choices, and you may decide who is friends with whom in any way you like.

Claim: no matter how you decide, there are three people who are all friends with each other, or three people who are all strangers to each other. We call such a trio a **one-colour triangle**.

Here is why. Pick one person and call her Ann. There are five other people. Each is a friend of Ann or a stranger to her. Five people split into two types, so at least three of them have the same type. This is the pigeonhole idea: put 5 items into 2 boxes and some box holds at least 3.

Suppose three people, Bo, Cy and Di, are all friends of Ann. Look at the three pairs among them.

- If any pair, say Bo and Cy, are friends, then Ann, Bo and Cy are three mutual friends. Done.
- If none of the pairs are friends, then Bo, Cy and Di are all strangers to each other. Done.

If instead three people are all strangers to Ann, the same argument works with friends and strangers swapped. So every party of six has a one-colour triangle.

## Five people are not enough

Now try five people. Seat them around a round table, and let two people be friends exactly when they sit next to each other. Everyone else is a stranger.

Check any trio. Three mutual friends would need all three to be neighbours of each other, but around a ring of five that cannot happen. Three mutual strangers would need no two of them to sit together, but among three of five seats two always do. So there are no three mutual friends and no three mutual strangers.

So six is the smallest party size that forces the pattern. We write $R(3,3) = 6$. This is the first **Ramsey number**. In general, $R(s,t)$ is the smallest group size that forces $s$ mutual friends or $t$ mutual strangers.

## Counting pairs

A group of $n$ people has $n(n-1)/2$ pairs, because each person pairs with $n-1$ others and each pair is counted twice. For $n = 6$ this gives $6 \cdot 5 / 2 = 15$ pairs.

Ramsey theory is about colouring these pairs with two colours, such as "friend" and "stranger", and then hunting for a group of people whose pairs all have the same colour.

## Bigger numbers and a bound

Other Ramsey numbers are known only with great effort. Mathematicians have shown $R(3,4) = 9$ and $R(4,4) = 18$. For $R(5,5)$ nobody knows the exact value. It is known only to lie between 43 and a number in the mid-forties.

In 1935 Paul Erdős and George Szekeres proved a simple upper limit:

$$R(s,t) \le \binom{s+t-2}{s-1}.$$

The symbol $\binom{n}{k}$ means the number of ways to choose $k$ things from $n$. For $s = t = 3$ it gives $\binom{4}{2} = 6$, which is exactly right. For $s = t = 4$ it gives $\binom{6}{3} = 20$, a little above the true value 18.

## A worked example

Use the rule $R(s,t) \le R(s-1,t) + R(s,t-1)$, which is the party argument done in general. We know $R(2,t) = t$, because $t$ people either contain one pair of friends or are all strangers. Then

$$R(3,4) \le R(2,4) + R(3,3) = 4 + 6 = 10.$$

The true value is 9, so the bound is close but not exact. A bound gives a safe guarantee, even when it is not the smallest one.

> **Try it.** Draw five dots in a ring and join neighbours with red lines. Join the other pairs with blue lines. Check that no triangle has three red sides or three blue sides. Then add a sixth dot, join it to all five, and see that a triangle must appear.

## History

Frank Ramsey was a young Cambridge philosopher and mathematician. He proved the first result of this kind in 1928 while studying a question in logic. His paper appeared in 1930. He died in 1930 aged 26. The party-of-six puzzle was popularised later, and the field of study grew from the work of Erdős and many others.

## What it does not say

Ramsey theory does not say that random-looking data always hides a pattern you will notice. It says that once a collection is large enough, a pattern of a stated kind must exist. The required size can be enormous.

:::detailed
### A closer look

**Statement.** For all $s,t \ge 2$ there is a least integer $R(s,t)$ such that every red/blue colouring of the edges of the complete graph $K_n$ with $n \ge R(s,t)$ vertices contains a red $K_s$ or a blue $K_t$. Ramsey's 1928 paper proved the existence of such numbers, and an infinite version: every colouring of the pairs of an infinite set has an infinite subset whose pairs all have one colour. He proved it for $k$-element subsets in general. The finite versions follow from the infinite one by a compactness argument.

**Proof of the recursive bound.** Take $n = R(s-1,t) + R(s,t-1)$ vertices and fix a vertex $v$. Let $A$ be the vertices joined to $v$ by red edges and $B$ those joined by blue edges, so $|A| + |B| = n - 1$. Either $|A| \ge R(s-1,t)$ or $|B| \ge R(s,t-1)$. In the first case $A$ contains a red $K_{s-1}$, which together with $v$ gives a red $K_s$, or a blue $K_t$. The second case is symmetric. Induction on $s+t$ with base cases $R(2,t) = t$ and $R(s,2) = s$ gives $R(s,t) \le \binom{s+t-2}{s-1}$, using Pascal's rule $\binom{s+t-3}{s-2} + \binom{s+t-3}{s-1} = \binom{s+t-2}{s-1}$.

**Lower bounds.** Erdős (1947) used the probabilistic method: for $k \ge 3$, $R(k,k) > 2^{k/2}$. He showed that a random colouring of $K_n$ with $n \le 2^{k/2}$ has, with positive probability, no one-colour $K_k$. This proves existence without exhibiting a colouring. The exponential gap between $2^{k/2}$ and roughly $4^k$ remained for decades. Recent work has lowered the upper bound's exponent base slightly below 4, but the lower exponent $\sqrt2$ has not been improved in a comparable way, to my knowledge.

**Known values.** $R(3,3) = 6$, $R(3,4) = 9$, $R(3,5) = 14$, $R(4,4) = 18$. For $R(5,5)$ the published bounds are $43 \le R(5,5) \le 46$ at the time of writing; check a current source. Erdős's well-known remark compares computing $R(5,5)$ with a demand from aliens, but the exact wording is retold in different ways.

**The pentagon colouring.** On vertices $0,\dots,4$ colour edge $\{i,j\}$ red if $i - j \equiv \pm 1 \pmod 5$ and blue otherwise. The red edges form a 5-cycle and the blue edges form another 5-cycle (a pentagram). Neither contains a triangle, so $R(3,3) > 5$.

**Beyond.** Van der Waerden's 1927 theorem (any colouring of the integers with finitely many colours has long one-colour arithmetic progressions) is part of the same family. Hindman, Szemerédi and Green-Tao are further results of "pattern forced in large sets" type. Ramsey's own motivation was a decision question in logic, not graphs, and the graph-colouring view came later.
:::

## Quick check

1. In a party of six, how many pairs of people are there? ||| $6 \cdot 5/2 = 15$ pairs.
2. Why does the party argument for six people begin with "at least three of the other five have the same type"? ||| Five people split into two types (friend or stranger), so one type has at least three people. This is the pigeonhole idea.
3. What does $R(3,3)=6$ say? ||| Six people always contain three mutual friends or three mutual strangers, and five people do not always (the five-person ring is a counterexample).
`,
  problems: [
    {
      id: "ramsey-theory-pairs-six",
      kind: "numeric",
      level: 1,
      prompt: md`At a party of 6 people, how many different pairs of people are there?`,
      answer: 15,
      hints: ["Each person pairs with the 5 others.", "Each pair has been counted twice."],
      solution: md`Each of the 6 people pairs with 5 others, giving $6\cdot5 = 30$. Every pair is counted twice, so there are $30/2 = 15$ pairs.`,
    },
    {
      id: "ramsey-theory-r33-meaning",
      kind: "choice",
      level: 1,
      prompt: md`What does $R(3,3)=6$ tell us?`,
      options: [
        "Any group of 6 people has three mutual friends, always.",
        "Any group of 6 people has three mutual friends or three mutual strangers, and some group of 5 does not.",
        "Any group of 3 people has six friendships.",
        "Any group of 5 people has three mutual friends or three mutual strangers.",
      ],
      correct: 1,
      hints: ["The number is the smallest size that forces the pattern.", "The pattern is one-colour: all friends or all strangers."],
      solution: md`Six is the smallest group size that forces three mutual friends or three mutual strangers. Five people can avoid it, using the ring colouring, so the answer is the second option.`,
    },
    {
      id: "ramsey-theory-r34-bound",
      kind: "numeric",
      level: 2,
      prompt: md`Use $R(s,t) \le R(s-1,t) + R(s,t-1)$ with $R(2,4) = 4$ and $R(3,3) = 6$ to find the upper bound for $R(3,4)$.`,
      answer: 10,
      hints: ["Put $s = 3$ and $t = 4$ in the rule.", "Add $R(2,4)$ and $R(3,3)$."],
      solution: md`$R(3,4) \le R(2,4) + R(3,3) = 4 + 6 = 10$. (The true value is 9.)`,
    },
    {
      id: "ramsey-theory-pairs-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`Write a formula, in terms of $n$, for the number of pairs of people in a group of $n$ people.`,
      answer: "n*(n-1)/2",
      variables: ["n"],
      hints: ["Each person pairs with $n-1$ others.", "Divide by 2 because each pair is counted twice."],
      solution: md`There are $n(n-1)$ ordered ways to choose a first and a second person, and each pair appears twice. So there are $\dfrac{n(n-1)}{2}$ pairs.`,
    },
    {
      id: "ramsey-theory-pentagon",
      kind: "choice",
      level: 3,
      prompt: md`Five people sit around a table. Neighbours are friends and everyone else is a stranger. What does this show?`,
      options: [
        "That $R(3,3) = 5$, because a pattern appears among 5 people.",
        "That $R(3,3) \\le 4$, because every trio has two neighbours.",
        "That $R(3,3) > 5$, because this arrangement has no three mutual friends and no three mutual strangers.",
        "That friendships among five people must always form a ring.",
      ],
      correct: 2,
      hints: ["Check whether any trio of the five is all friends or all strangers.", "A counterexample for 5 people shows that 5 is not enough."],
      solution: md`The friendships form a 5-cycle and the non-friendships form another 5-cycle. Neither contains a triangle. So five people do not force the pattern, and $R(3,3) > 5$. Together with the party-of-six argument, $R(3,3) = 6$.`,
    },
    {
      id: "ramsey-theory-es-r44",
      kind: "numeric",
      level: 3,
      prompt: md`The Erdős-Szekeres bound is $R(s,t) \le \binom{s+t-2}{s-1}$. Compute the bound for $R(4,4)$.`,
      answer: 20,
      hints: ["For $s=t=4$ you need $\\binom{6}{3}$.", "$\\binom{6}{3} = \\dfrac{6\\cdot5\\cdot4}{3\\cdot2\\cdot1}$."],
      solution: md`$\binom{6}{3} = \dfrac{6\cdot5\cdot4}{3\cdot2\cdot1} = 20$. The true value $R(4,4) = 18$ is slightly smaller.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Number of pairs", tex: "\\binom{n}{2} = \\frac{n(n-1)}{2}" },
      { name: "Recursive bound", tex: "R(s,t) \\le R(s-1,t) + R(s,t-1)" },
      { name: "Erdős-Szekeres bound", tex: "R(s,t) \\le \\binom{s+t-2}{s-1}" },
      { name: "Known values", tex: "R(3,3)=6,\\ R(3,4)=9,\\ R(4,4)=18" },
    ],
    keyIdeas: [
      "A big enough collection cannot avoid a stated kind of one-colour pattern.",
      "The party-of-six proof uses the pigeonhole idea on one person's five acquaintances.",
      "A counterexample on 5 people shows that 6 is the smallest size that works.",
      "Ramsey numbers are very hard to compute exactly; bounds are usual.",
    ],
    pitfalls: [
      "Ramsey theory does not say a pattern is easy to spot in random data; it gives exact sizes where a pattern is forced.",
      "R(3,3)=6 does not mean six friendships; it is a group size.",
      "An upper bound such as 20 for R(4,4) is not the true value, which is 18.",
    ],
  },
  glossary: [
    { term: "Ramsey number", plain: "The smallest group size that forces a stated one-colour pattern to appear.", definition: "R(s,t) is the least n such that every red/blue colouring of the pairs among n points has a red group of s or a blue group of t.", origin: "Named for Frank Ramsey, whose 1928 result showed such numbers exist." },
    { term: "pigeonhole principle", plain: "If you put more items than boxes into boxes, some box gets at least two items.", definition: "If more than k·m objects go into m boxes, some box contains more than k objects.", origin: "Often credited to Dirichlet, who used it in the 1830s; the German name 'Schubfachprinzip' (drawer principle) is also used." },
    { term: "one-colour triangle", plain: "Three people whose three pairs are all friends, or all strangers.", definition: "A triangle in a two-coloured complete graph whose three edges have the same colour." },
  ],
});
