import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "turing-machines",
  title: "Turing Machines and Computability",
  strand: "computation",
  era: "modern",
  year: 1936,
  yearNote: "Turing, 1936.",
  origin: "Alan Turing",
  prerequisites: ["algorithm-concept","cantor-set-theory","frege-predicate-logic"],
  difficulty: 4,
  summary: "What can be computed at all.",
  minutes: 35,
  objectives: [
    "Explain how a Turing machine reads, writes, moves and changes state.",
    "Trace a small Turing machine step by step and count its steps.",
    "Use the halting problem to explain why some questions have no mechanical answer.",
  ],
  lesson: md`
> **In simple words.** A Turing machine is an imaginary device with an endless tape, a head that reads and writes symbols, and a short list of rules. Alan Turing used it in 1936 to say exactly what a step-by-step method can do. He also showed that some questions cannot be answered by any such method.

## A clerk with a paper roll

Think of a clerk with an endless roll of paper and a card of instructions. The paper is divided into squares, and each square holds one symbol or is blank. The clerk looks at one square at a time.

The clerk follows the card with no cleverness at all. At each step the clerk does exactly three things:

1. **Write** a symbol in the square (possibly the same one that was there).
2. **Move** one square left or right.
3. **Switch** to a new mood, called a **state**, which says which part of the card to read next.

That is the whole machine. The roll of paper is the **tape**, the clerk's eye and pen are the **head**, and the card is the list of **rules**. One rule has the form: "If I am in state $q$ and I see symbol $a$, then write $b$, move $L$ or $R$, and go to state $q'$."

There is also a special state called **halt**. When the machine reaches it, the work is over and the tape holds the answer.

## A worked example: add one to a binary number

Numbers can be written with the digits 0 and 1 (binary). For example, 1011 stands for $8 + 0 + 2 + 1 = 11$. We want a machine that adds 1. The head starts on the rightmost digit, in state $C$ (for carry).

The rules are:

- In state $C$ reading 1: write 0, move left, stay in $C$. (A 1 plus 1 gives 0, carry 1.)
- In state $C$ reading 0: write 1, then halt. (The carry is absorbed.)
- In state $C$ reading a blank: write 1, then halt. (The number grew a new leading digit.)

Run it on 1011:

1. See 1: write 0, move left. The tape is 1010.
2. See 1: write 0, move left. The tape is 1000.
3. See 0: write 1, halt. The tape is 1100.

The answer 1100 is $8 + 4 = 12$, which is $11 + 1$. The machine took 3 steps.

Now run it on 111 (the number 7). The first three steps turn each 1 into 0, giving 000. Then the head sees a blank, writes 1 and halts. The tape reads 1000, which is 8, after 4 steps.

> **Try it.** Run the machine on 0111 (the number 7 with a leading zero) and on 110 (the number 6). Count the steps each time. For 0111 you should find 4 steps, and for 110 only 1 step.

## Why this is such a big deal

Anything you can do by following exact steps, like long multiplication or sorting a list, can be done by some Turing machine. People have tried many other ways to define "mechanical method", and all of them turned out to do the same tasks. That is why Turing machines became the standard picture of a computer.

They are not a design for a real machine. They are a thinking tool. A modern computer is much faster, but it can compute exactly the same things, apart from running out of memory.

One more fact is surprising. There is a single Turing machine, called a **universal machine**, that can imitate every other one. You give it a description of any machine on its tape, plus that machine's input, and it carries out the same steps. This is the idea behind a computer that can run any program.

## Questions no machine can answer

Mathematicians at the time asked whether every question could be settled by a mechanical method. In German this was the Entscheidungsproblem, which means "decision problem". Turing's model let him prove that the answer is no.

Here is the key question. Given a machine and an input, will the machine ever stop, or will it run forever? This is the **halting problem**. Turing showed that no machine can answer it correctly for every machine and input.

The reasoning is a trick of self-reference. Suppose such a "stop checker" existed. Build a new machine that asks the checker about itself, and then does the opposite: it loops forever if the checker says "stops", and stops if the checker says "loops". Asking that new machine about itself gives a contradiction. So the checker cannot exist.

This does not mean no single machine can ever be analysed. Many machines are easy to check. It means no one method works for all of them. A question like this is called undecidable (no procedure can always give the right yes or no answer).

:::detailed
### A closer look

**Formal definition.** A Turing machine is a tuple $(Q, \Gamma, \sqcup, \Sigma, \delta, q_0, q_{\text{halt}})$. Here $Q$ is a finite set of states, $\Gamma$ a finite tape alphabet, $\sqcup \in \Gamma$ the blank symbol, $\Sigma \subseteq \Gamma \setminus \{\sqcup\}$ the input alphabet, $q_0$ the start state, and $\delta : (Q \setminus \{q_{\text{halt}}\}) \times \Gamma \to Q \times \Gamma \times \{L, R\}$ the transition function. The tape is a two-way (or one-way) infinite sequence of cells, only finitely many non-blank at any time. A computation is a sequence of configurations; it halts if it reaches $q_{\text{halt}}$.

**The increment machine in this form.** With $Q = \{C, q_{\text{halt}}\}$ and $\Gamma = \{0, 1, \sqcup\}$: $\delta(C,1) = (C, 0, L)$, $\delta(C,0) = (q_{\text{halt}}, 1, R)$, $\delta(C,\sqcup) = (q_{\text{halt}}, 1, R)$. The final move direction after writing is irrelevant here, so we chose R. If the input has $m$ trailing ones, the machine takes $m + 1$ steps.

**Diagonal proof sketch.** Machines can be encoded as finite strings, so they can be listed and used as inputs to other machines. Suppose a machine $H$ decides, for every pair $(M, x)$, whether $M$ halts on $x$. Define $D$ that on input a machine description $\langle M \rangle$ runs $H(M, \langle M \rangle)$, then loops forever if $H$ says "halts" and halts if $H$ says "loops". Running $D$ on $\langle D \rangle$ halts exactly when it does not halt, a contradiction. This is the same diagonal idea Cantor used to show the real numbers cannot be listed, which is why Cantor's set theory is a prerequisite.

**History.** Turing's paper "On Computable Numbers, with an Application to the Entscheidungsproblem" was read in 1936 and appeared in the Proceedings of the London Mathematical Society (1936 to 1937). Alonzo Church reached a negative answer to the Entscheidungsproblem independently, a little earlier in 1936, using lambda calculus. Turing's machines originally defined computable real numbers, not the halting problem as it is often stated today. The name "halting problem" is usually credited to Martin Davis in the 1950s, though the precise history of the name is not settled. Hilbert and Ackermann's 1928 textbook posed the Entscheidungsproblem in the form used.

**The Church–Turing thesis.** The claim that every effectively calculable function is computable by a Turing machine is a thesis, not a theorem. "Effectively calculable" is an informal idea, so the claim cannot be proved in the usual sense. The evidence is that every formal model proposed (lambda calculus, recursive functions, register machines) computes the same class of functions, and that Turing gave philosophical arguments in his paper.

**Not covered here.** Complexity (how long or how much memory a computation needs), the proof of the existence of a universal machine, and Rice's theorem are not proved here. Time-bounded versions of these questions lead to the study of NP-completeness.
:::

## Quick check

1. How many steps does the increment machine take on the input 1111? ||| 5 steps: four 1s are each turned into 0, and then a blank is turned into a 1.
2. What three things does a Turing machine do at each step? ||| It writes a symbol, moves the head one square left or right, and changes its state.
3. What does the halting problem ask? ||| Given a machine and an input, will the machine eventually stop? Turing proved no machine answers this correctly for every case.
`,
  problems: [
    {
      id: "turing-machines-increment-steps",
      kind: "numeric",
      level: 1,
      prompt: md`The binary increment machine from the lesson starts with its head on the rightmost digit of the tape 0111. How many steps does it take before halting?`,
      answer: 4,
      hints: ["Each 1 is turned into 0 and the head moves left.", "The machine halts when it writes a 1."],
      solution: md`Steps 1 to 3 turn the three 1s into 0s, giving 0000. Step 4 sees the leading 0, writes 1 and halts, giving 1000 (the number 8). Total: 4 steps.`,
    },
    {
      id: "turing-machines-steps-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`The increment machine is run on a tape holding exactly $m$ ones in a row (so the number $2^m - 1$) with blanks on both sides, head on the rightmost 1. Find the number of steps in terms of $m$.`,
      answer: "m+1",
      variables: ["m"],
      hints: ["Each of the $m$ ones costs one step. Then there is one more step at the blank."],
      solution: md`The machine flips each of the $m$ ones to 0 using $m$ steps. Then it reads a blank, writes 1 and halts, which is one more step. Total $m + 1$. For $m = 4$ (the number 15) this gives 5 steps, and the result is 10000, which is 16.`,
    },
    {
      id: "turing-machines-halting",
      kind: "choice",
      level: 2,
      prompt: md`Which of these questions was shown by Turing to have no mechanical method that always answers correctly?`,
      options: [
        "Is a given whole number even?",
        "Does a given Turing machine eventually halt on a given input?",
        "Is a given list of numbers in increasing order?",
        "Does a given Turing machine halt on a given input within 1000 steps?",
      ],
      correct: 1,
      hints: ["Three of these can be checked by finishing a bounded amount of work."],
      solution: md`The first and third are simple checks. The fourth can be settled by running the machine for 1000 steps and watching. Only the unbounded question "does it ever halt?" is undecidable, since waiting forever never gives a "no".`,
    },
    {
      id: "turing-machines-thesis",
      kind: "choice",
      level: 3,
      prompt: md`What is the status of the Church–Turing thesis, the claim that every effectively calculable function is computable by a Turing machine?`,
      options: [
        "A theorem proved by Turing in 1936 from the axioms of arithmetic",
        "A claim that cannot be formally proved, because 'effectively calculable' is an informal idea, but is supported by strong evidence",
        "A claim that has been disproved by modern computers",
        "A definition of the word 'computer' with no connection to other models",
      ],
      correct: 1,
      hints: ["Which words in the statement have no formal definition?"],
      solution: md`The phrase 'effectively calculable' is not a formal mathematical notion, so the claim is a thesis rather than a theorem. Evidence: every formal model proposed so far computes the same functions. Modern computers are faster but not more powerful in this sense.`,
    },
    {
      id: "turing-machines-count-rules",
      kind: "numeric",
      level: 3,
      prompt: md`Count Turing machines with 2 working states, tape symbols 0 and 1 only (no blank), plus one extra halt state. Every one of the $2 \times 2 = 4$ pairs (working state, symbol) needs a rule that picks the symbol to write (2 choices), the move L or R (2 choices), and the next state (any of the 3 states including halt). How many different rule tables are there?`,
      answer: 20736,
      hints: ["How many different rules can one pair have?", "There are 4 pairs, each chosen independently."],
      solution: md`One pair has $2 \times 2 \times 3 = 12$ possible rules. With 4 independent pairs, there are $12^4 = 20736$ tables.`,
    },
    {
      id: "turing-machines-universal",
      kind: "choice",
      level: 2,
      prompt: md`What does a universal Turing machine do?`,
      options: [
        "It solves the halting problem for all machines.",
        "It runs faster than any other machine.",
        "It imitates any other Turing machine, given that machine's description and input on its tape.",
        "It needs an infinite number of states.",
      ],
      correct: 2,
      hints: ["Think about a computer that can run any program."],
      solution: md`A universal machine reads an encoded description of another machine and its input, and simulates it step by step. It has a finite number of states, is not faster, and cannot solve the halting problem.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Transition rule", tex: "\\delta(q,a) = (q',\\,b,\\,D),\\quad D\\in\\{L,R\\}", note: "In state q reading a: write b, move D, go to state q'." },
      { name: "Increment machine steps", tex: "\\text{steps} = m+1 \\text{ for } m \\text{ trailing ones}" },
      { name: "Number of rule tables", tex: "\\big(2\\,|\\Gamma|\\,(|Q|+1)\\big)^{|Q|\\,|\\Gamma|}", note: "For |Q| working states, |Γ| symbols, plus a halt state and left or right moves." },
    ],
    keyIdeas: [
      "A Turing machine reads a symbol, writes a symbol, moves one square and changes state.",
      "Anything computable by a mechanical method can be computed by some Turing machine (the Church–Turing thesis).",
      "A universal machine can imitate every other machine.",
      "The halting problem has no mechanical answer for all inputs; the proof uses self-reference.",
    ],
    pitfalls: [
      "A Turing machine is not a blueprint for real hardware.",
      "Undecidable does not mean every instance is hard; it means no single method handles every instance.",
      "The Church–Turing thesis is a thesis, not a proved theorem.",
    ],
  },
  glossary: [
    { term: "Turing machine", plain: "An imaginary device with an endless tape, a reading head and a finite list of rules.", definition: "A finite-state controller operating on an unbounded tape, with a transition function giving the symbol to write, the move and the next state.", origin: "Alan Turing, 1936; Church later called such devices 'Turing machines' in a review." },
    { term: "halting problem", plain: "The question of whether a given machine on a given input will ever stop.", definition: "The decision problem whose instances are pairs (machine, input), answered yes when the machine halts. It is undecidable.", origin: "Result due to Turing (1936); the name is usually credited to Martin Davis, in the 1950s." },
    { term: "Church–Turing thesis", plain: "The belief that anything that can be computed by a clear step-by-step method can be done by a Turing machine.", definition: "The thesis that the effectively calculable functions are exactly the Turing-computable functions.", origin: "Named for Alonzo Church and Alan Turing, who in 1936 proposed equivalent formalizations." },
    { term: "universal Turing machine", plain: "A single machine that can imitate any other Turing machine.", definition: "A Turing machine that, given an encoding of a machine M and an input x, simulates M on x.", origin: "Described by Turing in his 1936 paper." },
    { term: "Entscheidungsproblem", plain: "The question of whether a mechanical method can decide if any given statement of logic is provable.", definition: "The decision problem for first-order logic: find a procedure that decides, for any statement, whether it is universally valid. It was shown to have no solution.", etymology: "German for 'decision problem'.", origin: "Stated in this form in Hilbert and Ackermann's 1928 textbook; answered negatively by Church and by Turing in 1936." },
  ],
});
