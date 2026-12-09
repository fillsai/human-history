import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "category-theory",
  title: "Category Theory",
  strand: "algebra",
  era: "modern",
  year: 1945,
  yearNote: "Eilenberg and Mac Lane, 1945.",
  origin: "Eilenberg, Mac Lane",
  prerequisites: ["group-theory","rings-and-ideals","point-set-topology"],
  difficulty: 5,
  summary: "Mathematics about mathematics.",
  minutes: 35,
  objectives: [
    "Explain a category as objects with arrows that can be chained, with identities.",
    "Compute compositions of arrows and count the arrows between small sets.",
    "Use the functor rules to decide whether a translation between categories is valid.",
  ],
  lesson: md`
> **In simple words.** Category theory looks at mathematics through objects and the arrows between them. It cares less about what things are made of and more about how they relate. Arrows can be chained, and a chain is again an arrow. Eilenberg and Mac Lane introduced it in 1945.

## The subway map

A subway map ignores streets and buildings. It shows only the stations and which ones are joined. It also lets you chain journeys: ride from A to B, then from B to C, and you have a trip from A to C.

Category theory does this for mathematics. A **category** has three ingredients.

- **Objects**: the things, like stations.
- **Arrows** between objects: the connections, like train lines. An arrow $f$ from $A$ to $B$ is written $f : A \to B$.
- A way to **chain** arrows: given $f : A \to B$ and $g : B \to C$, there is an arrow $g \circ f : A \to C$ ("$g$ after $f$").

Two rules must hold. Every object has an **identity** arrow that does nothing: going along it and then along any other arrow changes nothing. And chaining is **associative**: $(h \circ g) \circ f = h \circ (g \circ f)$, so a long chain needs no brackets.

## Examples you already know

**Sets and functions.** The objects are sets, and the arrows are functions. Chaining is the usual "do one function, then the next". There are exactly 8 arrows from the set $\{1,2,3\}$ to the set $\{a,b\}$, because each of the 3 inputs can go to either of 2 outputs: $2^3 = 8$.

**Groups.** The objects are groups, and the arrows are homomorphisms (maps that respect the group operation). Rings and spaces work the same way, with maps that respect their own structure. For spaces in topology (the study of shape, where stretching is allowed), the arrows are continuous maps.

**A category with one object.** Let the whole numbers $0, 1, 2, \dots$ give arrows of a category with a single object. The arrow "$n$" means "add $n$". Chaining "add 2" and then "add 5" gives "add 7", since $2 + 5 = 7$. The identity arrow is "add 0". Associativity is the familiar $(a+b)+c = a+(b+c)$.

Notice that in this last example the arrows are not functions of a mysterious kind. The idea of "arrow" is more general than "function". Only the chaining rules matter.

## Seeing structure through arrows

Category theory defines things by how they connect to other things, not by what they contain. Take the positive whole numbers, with an arrow from $a$ to $b$ whenever $a$ divides $b$. Chaining works because if $a$ divides $b$ and $b$ divides $c$ then $a$ divides $c$.

Now take 12 and 18. Which number has an arrow into both, and is the biggest such number? The numbers that divide both are $1, 2, 3, 6$. The biggest is $6$. So 6 is the "best number mapping into both" in this category. In another category, namely sets and functions, the best object mapping into both $A$ and $B$ is the set of pairs $A \times B$. The same arrow-picture describes both: the greatest common divisor and the set of pairs are two cases of one pattern called a **product**.

## Translating between categories: functors

A **functor** (a rule that sends objects to objects and arrows to arrows) is a translation from one category to another. It must keep the structure. It must send each identity arrow to an identity arrow, and it must send a chain to the chain of the images: $F(g \circ f) = F(g) \circ F(f)$.

Try this on our one-object category of "add $n$". Define $F$ by sending "add $n$" to "add $2n$".

- Identity: "add 0" goes to "add 0". Good.
- Chains: "add $a$" then "add $b$" is "add $a + b$", which goes to "add $2(a+b)$". Sending each separately gives "add $2a$" then "add $2b$", which is "add $2a + 2b$". These agree.

So this is a valid functor. Now try "add $n$" to "add $n + 1$". The identity "add 0" would go to "add 1", which is not an identity. So this is not a functor. Squaring, "add $n$" to "add $n^2$", also fails. The chain "add 1" then "add 1" is "add 2", which goes to "add 4". But the images chained give "add 1" then "add 1", which is only "add 2".

Functors are the reason the theory was invented. Mathematicians kept translating shapes into algebra. For example, a loop-counting group is built from each shape, and a continuous map of shapes gives a homomorphism of groups. Each such translation is a functor.

> **Try it.** In the one-object category of "add $n$", check whether "add $n$" to "add $3n$" is a functor. The identity "add 0" goes to "add 0". A chain of "add 4" then "add 5" is "add 9", which goes to "add 27". Separately, "add 12" then "add 15" is "add 27". It works.

:::detailed
### Formal definitions

A **category** $\mathcal{C}$ consists of a class of objects, and for each pair of objects $A, B$ a set $\mathrm{Hom}(A,B)$ of arrows. There is a composition $\mathrm{Hom}(B,C) \times \mathrm{Hom}(A,B) \to \mathrm{Hom}(A,C)$, written $(g,f) \mapsto g\circ f$, and for each object $A$ an identity $1_A \in \mathrm{Hom}(A,A)$. The laws are: $h\circ(g\circ f) = (h\circ g)\circ f$, and $f \circ 1_A = f = 1_B \circ f$ for $f : A \to B$.

**Examples.** $\mathbf{Set}$ (sets and functions), $\mathbf{Grp}$ (groups and homomorphisms), $\mathbf{Ring}$, and $\mathbf{Top}$ (topological spaces and continuous maps). A **monoid** (a set with an associative operation and a unit) is the same thing as a category with one object, as with $(\mathbb{N}, +)$ above. A **partially ordered set** is a category with at most one arrow between any two objects. $\mathbf{Set}$ is a "large" category: its objects do not form a set, so one must be careful about size.

**Isomorphism.** An arrow $f : A \to B$ is an isomorphism if there is $g : B \to A$ with $g\circ f = 1_A$ and $f \circ g = 1_B$. In $\mathbf{Set}$ these are the bijections, in $\mathbf{Grp}$ the group isomorphisms, and in $\mathbf{Top}$ the homeomorphisms.

**Functors.** A **covariant functor** $F : \mathcal{C} \to \mathcal{D}$ sends objects to objects and arrows $f : A \to B$ to arrows $F(f) : F(A) \to F(B)$, with $F(1_A) = 1_{F(A)}$ and $F(g\circ f) = F(g)\circ F(f)$. A contravariant functor reverses the direction of arrows. For monoids viewed as one-object categories, functors are exactly monoid homomorphisms. In the lesson, $n \mapsto 2n$ is one, and $n \mapsto n+1$ is not, since it does not preserve the unit. The map $n \mapsto n^2$ fails because $(a+b)^2 \ne a^2 + b^2$ in general.

**Examples of functors.** The fundamental group is a functor from pointed spaces and base-point-preserving maps to groups. Abelianization is a functor from groups to abelian groups. The "forgetful" functor from $\mathbf{Grp}$ to $\mathbf{Set}$ forgets the operation.

**Natural transformations.** If $F, G : \mathcal{C} \to \mathcal{D}$ are functors, a natural transformation $\eta : F \Rightarrow G$ gives for each object $A$ an arrow $\eta_A : F(A) \to G(A)$ such that for every $f : A \to B$ we have $G(f)\circ\eta_A = \eta_B \circ F(f)$. This is the notion Eilenberg and Mac Lane had to capture: their 1945 paper is titled "General theory of natural equivalences". They had introduced the idea in the setting of groups a few years earlier.

**Products.** A product of $A$ and $B$ is an object $P$ with arrows $p : P \to A$ and $q : P \to B$ such that every pair of arrows $X \to A$, $X \to B$ factors through $P$ by a unique arrow $X \to P$. In $\mathbf{Set}$ it is $A\times B$. In the divisibility order it is the greatest common divisor: $\gcd(12,18) = 6$. Products are unique up to unique isomorphism.

**Where the words come from.** The word "category" was taken from philosophy, from Aristotle and Kant, and "functor" is reported to have come from the philosopher Carnap. I state this from memory of Mac Lane's own account and am not fully certain.

**Scope.** This lesson does not prove the uniqueness of products, does not state the Yoneda lemma, and does not treat adjoint functors, limits, or the foundations of large categories.
:::

## Quick check

1. In the category where an arrow "$n$" means "add $n$", what is "add 3 then add 4"? ||| "Add 7", because $3 + 4 = 7$.
2. How many functions are there from a 2-element set to a 4-element set? ||| Each of the 2 inputs has 4 choices, so $4^2 = 16$.
3. Is "add $n$" going to "add $n+1$" a functor? ||| No. The identity "add 0" would go to "add 1", which is not an identity.
`,
  problems: [
    {
      id: "category-theory-compose-add",
      kind: "numeric",
      level: 1,
      prompt: md`In the one-object category where the arrow "$n$" means "add $n$", you do "add 2" and then "add 5". Which $n$ is the composite arrow?`,
      answer: 7,
      hints: ["Doing one addition after the other adds both amounts.", "Compute $2 + 5$."],
      solution: md`Adding 2 and then 5 adds $2 + 5 = 7$ in total, so the composite is "add 7".`,
    },
    {
      id: "category-theory-identity-arrow",
      kind: "choice",
      level: 1,
      prompt: md`In the category of "add $n$" arrows, which arrow is the identity?`,
      options: ["add 1", "add $-1$", "add 0", "add 2"],
      correct: 2,
      hints: ["The identity arrow must change nothing.", "Which amount can you add without changing a number?"],
      solution: md`Adding 0 leaves every number unchanged, and composing with it changes nothing: $n + 0 = n$. So the identity is "add 0".`,
    },
    {
      id: "category-theory-count-functions",
      kind: "numeric",
      level: 2,
      prompt: md`In the category of sets and functions, how many arrows (functions) are there from $\{1,2,3\}$ to $\{a,b\}$?`,
      answer: 8,
      hints: ["Each input is sent to exactly one output.", "There are 2 choices for each of the 3 inputs."],
      solution: md`The 3 inputs are chosen independently, each with 2 possible outputs. So the count is $2\times2\times2 = 2^3 = 8$.`,
    },
    {
      id: "category-theory-which-functor",
      kind: "choice",
      level: 2,
      prompt: md`In the one-object category of "add $n$" arrows, which rule on arrows is a valid functor from the category to itself?`,
      options: [
        "add $n$ goes to add $n+1$",
        "add $n$ goes to add $n^2$",
        "add $n$ goes to add $n+3$",
        "add $n$ goes to add $3n$",
      ],
      correct: 3,
      hints: ["A functor must send the identity (add 0) to the identity.", "It must also send a chain to the chain of images, so $F(a+b) = F(a) + F(b)$."],
      solution: md`The rules $n+1$ and $n+3$ send "add 0" to a non-identity. The rule $n^2$ fails because $(a+b)^2 \ne a^2 + b^2$; for example $a=b=1$ gives $4 \ne 2$. The rule $3n$ sends 0 to 0 and satisfies $3(a+b) = 3a + 3b$, so it is a functor.`,
    },
    {
      id: "category-theory-gcd-product",
      kind: "numeric",
      level: 2,
      prompt: md`In the category of positive whole numbers with an arrow $a \to b$ whenever $a$ divides $b$, the best object with arrows to both 12 and 18 is the biggest number that divides both. What is it?`,
      answer: 6,
      hints: ["List the numbers that divide 12 and also divide 18.", "Choose the largest one."],
      solution: md`The common divisors of 12 and 18 are $1, 2, 3, 6$. The largest is 6, which is the greatest common divisor, and every other common divisor divides 6.`,
    },
    {
      id: "category-theory-hom-count",
      kind: "symbolic",
      level: 3,
      prompt: md`In the category of sets and functions, a set $X$ has $m$ elements and a set $Y$ has $n$ elements. Write the number of arrows from $X$ to $Y$ in terms of $m$ and $n$.`,
      answer: "n^m",
      variables: ["m", "n"],
      hints: ["Each element of $X$ is sent to one element of $Y$.", "There are $n$ choices for each of the $m$ elements."],
      solution: md`The $m$ elements of $X$ are sent independently, each to any of the $n$ elements of $Y$. That gives $n \cdot n \cdots n$ with $m$ factors, which is $n^m$.`,
    },
    {
      id: "category-theory-role",
      kind: "choice",
      level: 3,
      prompt: md`Which statement best describes the role of category theory?`,
      options: [
        "It replaces algebra, geometry and topology with one new branch.",
        "It is a language for comparing how different branches are built, using objects, arrows and translations between them.",
        "It studies only sets and functions.",
        "It proves that every arrow is an identity.",
      ],
      correct: 1,
      hints: ["Recall the subway map picture.", "Think about what functors do."],
      solution: md`Category theory gives a common language of objects, arrows and functors. It does not replace other branches, and sets with functions are only one example of a category.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Composition", tex: "g\\circ f : A \\to C \\quad (f : A\\to B,\\ g : B \\to C)" },
      { name: "Associativity", tex: "h\\circ(g\\circ f) = (h\\circ g)\\circ f" },
      { name: "Identity law", tex: "f\\circ 1_A = f = 1_B\\circ f" },
      { name: "Functor rules", tex: "F(1_A)=1_{F(A)},\\quad F(g\\circ f)=F(g)\\circ F(f)" },
      { name: "Functions between finite sets", tex: "|\\mathrm{Hom}(X,Y)| = |Y|^{|X|}" },
    ],
    keyIdeas: [
      "A category is objects plus arrows that can be chained, with identities and associativity.",
      "Things are described by how arrows connect them, not by what they contain.",
      "A functor translates one category into another and must keep identities and chains.",
      "The same pattern, like a product, shows up in many areas.",
    ],
    pitfalls: [
      "Arrows are not always functions; only the chaining rules matter.",
      "A rule on objects and arrows is a functor only if it keeps identities and composition.",
      "Category theory does not replace other branches; it compares them.",
    ],
  },
  glossary: [
    { term: "category", plain: "A collection of objects and arrows between them that can be chained, with an identity arrow at each object.", definition: "Objects, arrows with sources and targets, an associative composition and identity arrows satisfying the identity laws.", etymology: "The word was taken from philosophy, where Aristotle and Kant used it for kinds of things.", origin: "Introduced by Samuel Eilenberg and Saunders Mac Lane in 1945." },
    { term: "functor", plain: "A translation from one category to another that keeps identities and chains of arrows.", definition: "A map of objects and arrows with F(1_A) = 1_F(A) and F(g after f) = F(g) after F(f).", origin: "Introduced by Eilenberg and Mac Lane in 1945." },
    { term: "natural transformation", plain: "A way of turning one translation of categories into another, compatible with every arrow.", definition: "For functors F and G, arrows eta_A from F(A) to G(A) with G(f) after eta_A equal to eta_B after F(f).", origin: "The reason Eilenberg and Mac Lane wrote their 1945 paper." },
    { term: "categorical product", plain: "The best object that has an arrow to each of two given objects.", definition: "An object with projections to A and B such that every pair of arrows from another object factors through it uniquely." },
  ],
});
