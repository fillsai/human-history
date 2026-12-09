import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "np-completeness",
  title: "P vs NP and NP-Completeness",
  strand: "computation",
  era: "modern",
  year: 1971,
  yearNote: "Cook 1971; Levin independently, 1973; Karp's 21 problems, 1972.",
  origin: "Stephen Cook, Leonid Levin, Richard Karp",
  prerequisites: ["turing-machines", "graph-theory-konigsberg"],
  difficulty: 5,
  summary: "The boundary of efficient computation.",
  minutes: 35,
  objectives: [
    "Explain the classes P and NP and what P versus NP asks.",
    "Use a certificate to check a yes-answer, and count the work in a brute-force search.",
    "Use a reduction to compare the hardness of two problems.",
  ],
  lesson: md`
> **In simple words.** Some problems are quick to check but seem slow to solve, like a jigsaw puzzle. P versus NP asks whether quick checking always means quick solving. Nobody knows. Some problems are provably as hard as every other quickly checkable problem. They are called NP-complete.

## Solving versus checking

Take a jigsaw puzzle. Finding the solution can take hours. Checking a finished puzzle takes one glance.

Numbers show the same gap. Is there a way to pick some numbers from the list $3, 34, 4, 12, 5, 2$ that add up to 9? If I tell you "take 4 and 5", you check it at once: $4 + 5 = 9$. Finding that answer yourself means trying choices.

That hint is called a **certificate** (a short piece of evidence that a yes-answer is right). For a list of 6 numbers there are $2^6 = 64$ ways to choose some of them. For 60 numbers there are $2^{60}$, which is about $1.15 \times 10^{18}$ ways. Trying all of them is hopeless, but checking one is easy.

## The classes P and NP

We only look at **decision problems**, which have the answer yes or no. The size $n$ of a problem is how many symbols it takes to write down.

We say a computation is *fast* when its number of steps is bounded by a **polynomial** (a sum of powers of $n$, like $n^2$ or $5n^3 + 7$) in the size $n$. This is called polynomial time. The reason for this choice is that polynomials stay manageable as $n$ grows, while $2^n$ explodes.

- **P** is the collection of decision problems that a computer can solve in polynomial time.
- **NP** is the collection of decision problems where every yes-answer has a certificate that a computer can check in polynomial time.

The letters NP stand for "nondeterministic polynomial time". They do not mean "not polynomial". Every problem in P is also in NP, because you can ignore the certificate and just solve it. So P sits inside NP.

The big question is whether $\mathrm P = \mathrm{NP}$. In other words, can every quickly checkable problem also be solved quickly? Most experts believe the answer is no, but nobody has a proof. It is one of the seven Millennium Prize problems listed by the Clay Mathematics Institute in 2000.

> **Try it.** Is 91 a product of two whole numbers bigger than 1? Checking "7 times 13" is one multiplication: $7 \cdot 13 = 91$. Finding the factors from scratch means trying divisors.

## A worked example: Boolean formulas

A **Boolean** (true-or-false) formula uses true/false variables joined by OR ($\vee$), AND ($\wedge$) and NOT ($\neg$). The problem **SAT** asks: can you set the variables true or false so the whole formula is true?

Here is a formula with three variables:

$$(x_1 \vee x_2) \wedge (\neg x_1 \vee x_3) \wedge (\neg x_2 \vee \neg x_3).$$

Try $x_1 = \text{true}$, $x_3 = \text{true}$, $x_2 = \text{false}$. Check each part:

1. $x_1 \vee x_2$ is true, because $x_1$ is true.
2. $\neg x_1 \vee x_3$ is true, because $x_3$ is true.
3. $\neg x_2 \vee \neg x_3$ is true, because $x_2$ is false.

All three parts hold, so the formula can be satisfied. This assignment is the certificate, and checking it takes one pass through the formula. A brute-force search over all assignments needs up to $2^n$ tries for $n$ variables. With $n = 3$ that is 8 tries. With $n = 20$ that is $1{,}048{,}576$.

## Reductions and NP-complete problems

A **reduction** turns instances of problem A into instances of problem B, using only polynomial time, so that the yes/no answers agree. Then a fast solver for B would give a fast solver for A. We write $A \le_p B$, read "A is no harder than B".

**Example.** In a network, an *independent set* is a group of points with no link between any two of them. A *vertex cover* is a group of points that touches every link. In a network with $n$ points, a set $S$ is independent exactly when the other points form a vertex cover. So a network has an independent set of size $k$ exactly when it has a vertex cover of size $n - k$.

Take the path $a - b - c - d$ with links $ab, bc, cd$. The set $\{a, c\}$ is independent. The other points $\{b, d\}$ touch $ab$, $bc$ and $cd$, so they form a vertex cover of size $4 - 2 = 2$.

A problem is **NP-complete** when it is in NP and every problem in NP reduces to it. Such a problem is a hardest one in NP. If any one of them could be solved quickly, then all of NP could, and P would equal NP.

In 1971 Stephen Cook proved that SAT is NP-complete. Leonid Levin, working in the Soviet Union, found a similar result independently, and published it in 1973. In 1972 Richard Karp showed that 21 well-known problems are NP-complete by reducing one to another, starting from SAT. His list included finding a vertex cover, finding a tour that visits every point of a network once, and choosing numbers that add up to a target.

Today thousands of problems from scheduling, circuit design and travel routes are known to be NP-complete. That explains why people who met them in different fields all failed to find fast methods.

:::detailed
**Formal definitions.** A language $L \subseteq \{0,1\}^*$ is in P if a deterministic Turing machine decides it in time $O(n^k)$ for some constant $k$. It is in NP if there is a polynomial $p$ and a polynomial-time machine $V$ with $x \in L \iff \exists w,\ |w| \le p(|x|),\ V(x,w) = 1$. Equivalently, NP is the class of languages decided by a nondeterministic Turing machine in polynomial time.

**Reductions.** Karp's reductions are polynomial-time many-one reductions: $A \le_p B$ if some polynomial-time computable $f$ satisfies $x \in A \iff f(x) \in B$. Cook's 1971 paper used a more general kind of reduction (a polynomial-time machine that can ask questions about $B$). The result is called the Cook–Levin theorem, and Karp's version is the one now standard for the definition of NP-completeness.

**Cook–Levin theorem.** SAT is NP-complete. The idea is that any computation of a polynomial-time machine on input $x$ is a grid of tape symbols with $p(n)$ rows and $p(n)$ columns, and each cell depends only on three cells in the row above. One writes a Boolean formula of polynomial size, saying that the grid starts with $x$ and a certificate, follows the machine's rules, and ends in an accepting state. That formula is satisfiable iff a valid certificate exists.

**Showing a new problem is NP-complete.** Show that it is in NP, and reduce a known NP-complete problem to it. Karp used this chain starting from SAT, going through 3-SAT (SAT in which each clause has three literals), clique, vertex cover and others. The problems 2-SAT and the question "is a number prime" are in P (primality since 2002, by Agrawal, Kayal and Saxena).

**What is not known.** If $\mathrm P \ne \mathrm{NP}$, Ladner's theorem (1975) says there are problems in NP that are neither in P nor NP-complete. Integer factoring (in decision form, for example "does $N$ have a factor below $k$?") is in NP and is not known to be in P or to be NP-complete. Most experts suspect that it is neither. The question $\mathrm P \overset?= \mathrm{NP}$ resists all known proof techniques, and known barriers include relativization (Baker, Gill, Solovay, 1975), natural proofs (Razborov, Rudich, 1994) and algebrization (Aaronson, Wigderson, 2008).

**Caveats.** P is not the same as "practical". An $n^{100}$ algorithm is in P but useless. Conversely, many SAT solvers handle huge real instances well, even though the worst case is believed to be exponential. NP-completeness is about the worst case, not typical cases.
:::

## Quick check

1. Is every problem in P also in NP? ||| Yes. To check a yes-answer you can just solve the problem in polynomial time and ignore the certificate.
2. A network with 10 points has an independent set of size 4. What size of vertex cover does it have? ||| The other 6 points form a vertex cover, so a vertex cover of size 6.
3. How many true/false assignments does a formula with 5 variables have? ||| $2^5 = 32$.
`,
  problems: [
    {
      id: "np-completeness-assignments",
      kind: "numeric",
      level: 1,
      prompt: md`A Boolean formula has 20 variables. How many different true/false assignments could a brute-force search have to try?`,
      answer: 1048576,
      hints: ["Each variable has 2 choices.", "Compute $2^{20}$."],
      solution: md`Each of 20 variables is true or false independently, so there are $2^{20} = 1{,}048{,}576$ assignments.`,
    },
    {
      id: "np-completeness-proved",
      kind: "choice",
      level: 2,
      prompt: md`Which of these statements has been proved?`,
      options: [
        "$\\mathrm P = \\mathrm{NP}$",
        "$\\mathrm P \\ne \\mathrm{NP}$",
        "Every problem in P is also in NP.",
        "Every NP-complete problem needs exponential time.",
      ],
      correct: 2,
      hints: ["Which statement can you justify in one line?", "Remember that P versus NP is open."],
      solution: md`If a problem is solved in polynomial time, then a yes-answer can be checked by just solving it, so $\mathrm P \subseteq \mathrm{NP}$. Whether $\mathrm P = \mathrm{NP}$ is open, so neither of the first two is proved. The last statement would imply $\mathrm P \ne \mathrm{NP}$, so it is not proved either.`,
    },
    {
      id: "np-completeness-subset-sum",
      kind: "numeric",
      level: 2,
      prompt: md`From the list $3, 34, 4, 12, 5, 2$, how many different groups of numbers (subsets) add up to exactly 9? Count a group by which items it contains, and use each item at most once.`,
      answer: 2,
      hints: ["Only the numbers 3, 4, 5, 2 are small enough.", "Try pairs, then triples."],
      solution: md`The groups are $\{4, 5\}$ and $\{3, 4, 2\}$. Any group with 34 or 12 is too big, since each is already above 9 on its own. So only $3,4,5,2$ matter. Their totals are: $4+5 = 9$, $3+4+2 = 9$, while $3+5+2 = 10$, $3+4+5 = 12$, $4+5+2 = 11$, $3+4 = 7$, $3+5 = 8$, $3+2 = 5$, $4+2 = 6$, $5+2 = 7$ and the four-number group totals 14. So there are 2 groups.`,
    },
    {
      id: "np-completeness-cover",
      kind: "numeric",
      level: 2,
      prompt: md`A network has 12 points and an independent set of size 5. What is the size of the vertex cover formed by the remaining points?`,
      answer: 7,
      hints: ["The other points are the complement of the independent set."],
      solution: md`The other points form a vertex cover, and there are $12 - 5 = 7$ of them.`,
    },
    {
      id: "np-completeness-reduction",
      kind: "choice",
      level: 3,
      prompt: md`You know that problem Y is NP-complete. You also know that problem X is in NP. To prove that X is NP-complete, what should you do?`,
      options: [
        "Reduce X to Y in polynomial time.",
        "Reduce Y to X in polynomial time.",
        "Find a fast algorithm for X.",
        "Show that X has a certificate.",
      ],
      correct: 1,
      hints: ["You want X to be at least as hard as Y.", "A fast solver for X should give a fast solver for Y."],
      solution: md`Reducing Y to X ($Y \le_p X$) shows that a fast solver for X would solve Y, so X is at least as hard as Y. Since Y is NP-complete, every NP problem reduces to Y and hence to X. Together with X being in NP, X is NP-complete. Reducing X to Y shows only that X is no harder than Y.`,
    },
    {
      id: "np-completeness-brute",
      kind: "symbolic",
      level: 2,
      prompt: md`A brute-force search tries every true/false assignment of $n$ variables. Write the number of assignments as a formula in $n$.`,
      answer: "2^n",
      variables: ["n"],
      hints: ["Each variable has 2 independent choices."],
      solution: md`$2 \cdot 2 \cdots 2$ with $n$ factors is $2^n$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "P inside NP", tex: "\\mathrm P \\subseteq \\mathrm{NP}", note: "The open question is whether the two classes are equal." },
      { name: "Reduction", tex: "A \\le_p B", note: "A reduces to B in polynomial time." },
      { name: "Brute-force size for n variables", tex: "2^n" },
      { name: "Independent set and vertex cover", tex: "\\alpha(G) + \\tau(G) = n", note: "Size of the largest independent set plus the smallest vertex cover equals the number of points." },
    ],
    keyIdeas: [
      "NP means yes-answers can be checked quickly; it does not mean 'not polynomial'.",
      "A problem is NP-complete if it is in NP and every problem in NP reduces to it.",
      "Cook (1971) and Levin (1973, independently) showed SAT is NP-complete; Karp (1972) found 21 more.",
      "Whether P = NP is open; most experts believe it is not.",
    ],
    pitfalls: [
      "Do not read NP as 'non-polynomial'.",
      "NP-complete means hardest within NP in the worst case, not unsolvable and not always slow in practice.",
      "A reduction goes from the known hard problem to the new one, not the other way around.",
    ],
  },
  glossary: [
    { term: "NP-complete", plain: "A problem in NP that is at least as hard as every other problem in NP.", definition: "A decision problem in NP to which every problem in NP reduces in polynomial time.", origin: "Idea from Cook (1971) and Levin (1973); the name and the 21 problems are from Karp (1972)." },
    { term: "polynomial time", plain: "A running time that grows like a fixed power of the size of the problem.", definition: "A running time bounded by n^k for some constant k.", etymology: "'Polynomial' joins Greek poly, 'many', with Latin nomen, 'name' or 'term'." },
    { term: "certificate", plain: "A short piece of evidence that lets you check a yes-answer quickly.", definition: "A string w of polynomial length such that a polynomial-time check accepts the pair of the input and w.", etymology: "Latin certus, 'sure' + facere, 'to make'." },
    { term: "Boolean satisfiability problem", plain: "The question of whether true/false values can be chosen to make a given formula true.", definition: "SAT: given a Boolean formula, decide whether some assignment makes it true.", origin: "Shown NP-complete by Cook (1971) and independently by Levin (1973)." },
    { term: "polynomial-time reduction", plain: "A fast way to turn questions of one kind into questions of another kind.", definition: "A function computable in polynomial time that maps yes-instances of A to yes-instances of B and no-instances to no-instances.", origin: "In the many-one form used today it is due to Karp (1972)." },
  ],
});
