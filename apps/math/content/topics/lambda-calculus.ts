import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "lambda-calculus",
  title: "Lambda Calculus",
  strand: "computation",
  era: "modern",
  year: 1936,
  yearNote: "Church's lambda calculus 1932; the undecidability result, 1936.",
  origin: "Alonzo Church",
  prerequisites: ["frege-predicate-logic"],
  difficulty: 5,
  summary: "Computation by function application.",
  minutes: 35,
  objectives: [
    "Explain what a lambda term is and how beta reduction evaluates it.",
    "Compute with Church numerals by applying a function repeatedly.",
    "Use the example of a term with no normal form to explain why some computations never finish.",
  ],
  lesson: md`
> **In simple words.** Lambda calculus is a tiny language made only of functions. A function takes an input and gives back a result, and functions can be fed to other functions. Alonzo Church used it in the 1930s to say exactly what it means to compute something.

## One tool in the kitchen

Imagine a kitchen with a single tool: a machine that takes an ingredient and returns a new one. You can put the output of one machine into another. By chaining machines, you can cook anything that can be computed.

Lambda calculus works like this. It has only three kinds of expression, called **terms**:

1. A **variable**, such as $x$. It is a name waiting to be filled in.
2. A **function**, written $\lambda x.\, M$. Read it as "the function that takes $x$ and gives $M$". The Greek letter $\lambda$ (lambda) is just the symbol that says "a function starts here".
3. An **application**, written $M\,N$. It means "feed $N$ to the function $M$".

For example, $\lambda x.\, x$ is the function that returns whatever it is given. It is the identity function.

## How a computation runs

The one rule is called **beta reduction**. To apply a function to an input, replace the function's variable with the input inside the body:

$$(\lambda x.\, M)\,N \;\longrightarrow\; M \text{ with } N \text{ put in place of } x.$$

Here is a small example. Apply $\lambda x.\, x$ to $y$. The body is $x$, and we replace $x$ with $y$. The result is $y$.

A more interesting function ignores one of its inputs. Let $K = \lambda x.\, \lambda y.\, x$. It takes $x$, and returns a function that takes $y$ and gives back $x$. Apply it to $a$ and then to $b$:

$$K\,a\,b = (\lambda x.\, \lambda y.\, x)\,a\,b \to (\lambda y.\, a)\,b \to a.$$

So $K$ picks the first of its two inputs. A function with several inputs is just a function that returns another function. This trick is named after Haskell Curry, though Moses Schönfinkel had used the idea earlier.

## Numbers from nothing but functions

Lambda calculus has no built-in numbers. But we can build them. The number $n$ is a function that takes $f$ and $x$ and applies $f$ to $x$ exactly $n$ times. These are called **Church numerals**:

- $0 = \lambda f.\, \lambda x.\, x$ (apply $f$ zero times)
- $1 = \lambda f.\, \lambda x.\, f\,x$
- $2 = \lambda f.\, \lambda x.\, f\,(f\,x)$
- $3 = \lambda f.\, \lambda x.\, f\,(f\,(f\,x))$

To see a numeral at work, let $f$ be "add 2" and $x = 1$. The numeral 3 applies "add 2" three times: $1 \to 3 \to 5 \to 7$. So the numeral 3 given "add 2" and 1 returns 7.

## Adding one

To add 1 to a number, we want one more application of $f$. Define $\text{SUCC} = \lambda n.\, \lambda f.\, \lambda x.\, f\,(n\,f\,x)$. Given a numeral $n$, it runs $n$ copies of $f$ as before, then applies $f$ one more time.

> **Try it.** Using $f$ = "double" and $x = 5$, apply the numeral 2. You get $5 \to 10 \to 20$. Now apply SUCC to 2, which is the numeral 3. You should get $5 \to 10 \to 20 \to 40$.

Addition and multiplication can be built as well. Addition is $\lambda m.\, \lambda n.\, \lambda f.\, \lambda x.\, m\,f\,(n\,f\,x)$: run $n$ copies of $f$, then $m$ more. Multiplication is $\lambda m.\, \lambda n.\, \lambda f.\, m\,(n\,f)$: bundle $n$ applications into one step, and repeat that step $m$ times.

True and false can be built too. Let $\text{TRUE} = \lambda x.\, \lambda y.\, x$ and $\text{FALSE} = \lambda x.\, \lambda y.\, y$. A choice "if $c$ then $a$ else $b$" is just $c\,a\,b$: TRUE picks the first, and FALSE picks the second.

## A computation that never ends

Some terms never reach a final answer. Let $\omega = \lambda x.\, x\,x$ (it applies its input to itself). Then

$$\omega\,\omega = (\lambda x.\, x\,x)\,(\lambda x.\, x\,x) \to (\lambda x.\, x\,x)\,(\lambda x.\, x\,x).$$

One step brings us back to exactly where we started. The computation runs forever, like a loop that never stops. A term where no more steps can be done is said to be in **normal form**. The term $\omega\,\omega$ has no normal form.

This is the same kind of limit that Turing found. Church proved in 1936 that no method written in lambda calculus can decide for every term whether it has a normal form. Combined with the work of Turing, this answered the old question about mechanical decision methods with a no.

:::detailed
### A closer look

**Formal syntax.** Terms are generated by $M ::= x \mid \lambda x.\, M \mid M\,M$. Application associates to the left, so $a\,b\,c = (a\,b)\,c$. The body of a $\lambda$ extends as far right as possible. In $\lambda x.\, M$ the variable $x$ is bound; a variable that is not bound is free. Terms that differ only in the names of bound variables are identified (alpha-equivalence), so $\lambda x.\, x$ and $\lambda y.\, y$ are the same function.

**Beta reduction and capture.** $(\lambda x.\, M)\,N \to_\beta M[x := N]$, where substitution must avoid capturing free variables of $N$. For example, in $(\lambda x.\, \lambda y.\, x)\,y$ the free $y$ must not fall under the binder $\lambda y$. Rename first: $(\lambda x.\, \lambda z.\, x)\,y \to \lambda z.\, y$.

**Church–Rosser.** If a term reduces in two different ways, the results can be reduced to a common term (confluence, proved by Church and Rosser in 1936). So a term has at most one normal form, regardless of the order of reductions. Some strategies find the normal form whenever one exists (normal order, which always reduces the leftmost outermost redex), while others can loop.

**Worked reduction of successor.** With $1 = \lambda f.\, \lambda x.\, f\,x$:
$\text{SUCC}\,1 \to \lambda f.\, \lambda x.\, f\,(1\,f\,x) \to \lambda f.\, \lambda x.\, f\,(f\,x) = 2$. Likewise $\text{PLUS}\,2\,3 \to \lambda f.\, \lambda x.\, 2\,f\,(3\,f\,x)$, which reduces to $\lambda f.\, \lambda x.\, f^5 x = 5$. For multiplication, $\text{MULT}\,2\,3 \to \lambda f.\, 2\,(3\,f)$, which applies $3\,f$ twice, giving $f^6$.

**Recursion.** The fixed-point combinator $Y = \lambda f.\, (\lambda x.\, f\,(x\,x))\,(\lambda x.\, f\,(x\,x))$ satisfies $Y\,F =_\beta F\,(Y\,F)$. This lets terms define recursive functions even though no function has a name. So lambda calculus can express every computable function on numbers, matching Turing's machines (shown equivalent by Turing in 1937, and independently by Kleene and others).

**History and caveats.** Church introduced the lambda notation in the early 1930s as part of an attempt at a foundation for logic. That original system was shown inconsistent by Kleene and Rosser in 1935, and Church kept the pure computational part. A commonly told account is that the symbol $\lambda$ came, through a typographical change, from a hat notation used by Russell and Whitehead, but Church's own recollections on this were informal and the story should be treated cautiously. Church's 1936 paper "An unsolvable problem of elementary number theory" proved that equivalence of lambda terms is undecidable, and a later 1936 note derived the unsolvability of the Entscheidungsproblem. Currying is named for Haskell Curry, but the idea predates him in Schönfinkel's 1924 work on combinators.

**Not covered here.** Typed lambda calculus (which forbids $\omega\,\omega$ and leads to type theory), the proof of confluence, and the encoding of pairs, lists and predecessor are not given here.
:::

## Quick check

1. What does $(\lambda x.\, x)\,y$ reduce to? ||| It reduces to $y$, because the body $x$ is replaced by the input $y$.
2. Which Church numeral applies $f$ exactly twice? ||| $2 = \lambda f.\, \lambda x.\, f\,(f\,x)$.
3. Why does $\omega\,\omega$ never finish? ||| Each beta reduction step produces exactly the same term again, so no normal form is ever reached.
`,
  problems: [
    {
      id: "lambda-calculus-numeral-add2",
      kind: "numeric",
      level: 1,
      prompt: md`Let $f$ be the function "add 2". Apply the Church numeral $3 = \lambda f.\, \lambda x.\, f\,(f\,(f\,x))$ to $f$ and then to the number 1. What number results?`,
      answer: 7,
      hints: ["The numeral 3 applies $f$ three times."],
      solution: md`$f(f(f(1)))$: $1 \to 3 \to 5 \to 7$. The result is 7.`,
    },
    {
      id: "lambda-calculus-numeral-double",
      kind: "numeric",
      level: 1,
      prompt: md`Let $f$ be "double the number". Apply the Church numeral $2$ to $f$ and then to the number 5. What number results?`,
      answer: 20,
      hints: ["The numeral 2 applies $f$ twice."],
      solution: md`$f(f(5)) = f(10) = 20$.`,
    },
    {
      id: "lambda-calculus-k",
      kind: "choice",
      level: 2,
      prompt: md`What does $(\lambda x.\, \lambda y.\, x)\,a\,b$ reduce to?`,
      options: ["$b$", "$a$", "$a\\,b$", "$\\lambda y.\\, b$"],
      correct: 1,
      hints: ["Reduce the leftmost application first: replace $x$ by $a$."],
      solution: md`$(\lambda x.\, \lambda y.\, x)\,a \to \lambda y.\, a$. Then $(\lambda y.\, a)\,b \to a$, since the body $a$ does not use $y$.`,
    },
    {
      id: "lambda-calculus-substitution",
      kind: "symbolic",
      level: 2,
      prompt: md`Extend the language with arithmetic. Reduce $(\lambda x.\, x^2 + 2x)\,(y + 1)$ and write the result as a polynomial expression in $y$ (any equivalent form is accepted).`,
      answer: "y^2+4*y+3",
      variables: ["y"],
      hints: ["Replace every $x$ by $(y+1)$.", "Then expand."],
      solution: md`The result is $(y+1)^2 + 2(y+1) = y^2 + 2y + 1 + 2y + 2 = y^2 + 4y + 3$.`,
    },
    {
      id: "lambda-calculus-omega",
      kind: "choice",
      level: 2,
      prompt: md`Which of these terms has no normal form (its reduction never ends)?`,
      options: [
        "$\\lambda x.\\, x$",
        "$(\\lambda x.\\, x)\\,y$",
        "$(\\lambda x.\\, \\lambda y.\\, x)\\,a\\,b$",
        "$(\\lambda x.\\, x\\,x)\\,(\\lambda x.\\, x\\,x)$",
      ],
      correct: 3,
      hints: ["Reduce each one. Which returns to its starting point?"],
      solution: md`The first is already finished. The second reduces to $y$, the third to $a$. The fourth reduces to itself, so it loops forever.`,
    },
    {
      id: "lambda-calculus-mult",
      kind: "numeric",
      level: 3,
      prompt: md`Multiplication is $\text{MULT} = \lambda m.\, \lambda n.\, \lambda f.\, m\,(n\,f)$. For $\text{MULT}\;2\;3$, how many times does the resulting numeral apply $f$?`,
      answer: 6,
      hints: ["$3\\,f$ means: apply $f$ three times, as one bundled step.", "The numeral $2$ then repeats that bundle twice."],
      solution: md`$2\,(3\,f)$ applies the bundle $3\,f$ twice, so $f$ is applied $3 + 3 = 6$ times. The result is the numeral 6.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Beta reduction", tex: "(\\lambda x.\\,M)\\,N \\to M[x:=N]" },
      { name: "Church numeral", tex: "\\underline{n} = \\lambda f.\\,\\lambda x.\\,f^{n}(x)" },
      { name: "Successor, addition, multiplication", tex: "\\mathrm{SUCC}=\\lambda n f x.\\,f(n f x),\\ \\ \\mathrm{PLUS}=\\lambda m n f x.\\,m f(n f x),\\ \\ \\mathrm{MULT}=\\lambda m n f.\\,m(n f)" },
      { name: "True and false", tex: "\\mathrm{TRUE}=\\lambda x y.\\,x,\\qquad \\mathrm{FALSE}=\\lambda x y.\\,y" },
    ],
    keyIdeas: [
      "Everything in lambda calculus is a function; computation is repeated beta reduction.",
      "Numbers and true or false can be encoded as functions (Church numerals and booleans).",
      "Some terms never reach a normal form, like omega applied to itself.",
      "Church (lambda calculus) and Turing (machines) gave equivalent definitions of computable.",
    ],
    pitfalls: [
      "The letter lambda has no special meaning beyond marking the start of a function.",
      "Be careful when substituting: a free variable must not be captured by a binder of the same name.",
      "A Church numeral is not a number but a function that repeats another function.",
    ],
  },
  glossary: [
    { term: "lambda term", plain: "An expression in lambda calculus: a variable, a function, or one expression applied to another.", definition: "A term generated by variables, abstraction $\\lambda x.\\,M$ and application $M\\,N$.", etymology: "Lambda is the eleventh letter of the Greek alphabet.", origin: "Introduced by Alonzo Church in the early 1930s." },
    { term: "beta reduction", plain: "The step of feeding an input to a function by putting the input in place of the function's variable.", definition: "The rewriting rule $(\\lambda x.\\,M)\\,N \\to M[x:=N]$.", etymology: "Beta is the second Greek letter; it names the second of the basic rewriting rules (alpha, beta, eta)." },
    { term: "Church numeral", plain: "A number written as a function that repeats another function that many times.", definition: "The term $\\lambda f.\\,\\lambda x.\\,f^n(x)$ representing the natural number $n$.", origin: "Devised by Alonzo Church in the 1930s." },
    { term: "normal form", plain: "A term in which no more beta reduction steps can be done.", definition: "A term containing no subterm of the shape $(\\lambda x.\\,M)\\,N$." },
    { term: "combinator", plain: "A function with no free variables, which only rearranges and applies its inputs.", definition: "A closed lambda term, such as $K = \\lambda x.\\,\\lambda y.\\,x$.", origin: "Introduced by Moses Schönfinkel (talk 1920, paper 1924) and developed by Haskell Curry." },
  ],
});
