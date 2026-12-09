import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "information-theory",
  title: "Information Theory",
  strand: "computation",
  era: "modern",
  year: 1948,
  yearNote: "Shannon, A Mathematical Theory of Communication, 1948.",
  origin: "Claude Shannon",
  prerequisites: ["expected-value","logarithms"],
  difficulty: 4,
  summary: "Entropy and channel capacity.",
  minutes: 30,
  objectives: [
    "Explain information as surprise measured in bits, and entropy as the average surprise of a source.",
    "Compute the entropy of a source and the average length of a simple code.",
    "Use the capacity formula for a binary symmetric channel, and state what Shannon's two coding theorems promise.",
  ],
  lesson: md`
> **In simple words.** Information theory measures how much surprise a message holds, counted in bits. A bit is the answer to one fair yes or no question. Claude Shannon showed in 1948 that every source has a limit to how far it can be squeezed. He also showed how much a noisy channel can carry reliably.

## Twenty questions and bits

A prize is hidden in one of 8 equally likely boxes. You may ask only yes or no questions. Ask "is it in the left four?" Then "the left two of those?" Then "the left one?" Three questions always find it.

Each fair yes or no answer is one **bit** of information. Finding one of 8 equally likely boxes takes 3 bits, because $2^3 = 8$. The power you must raise 2 to in order to get 8 is called the logarithm (log) of 8 to base 2, written $\log_2 8 = 3$.

In general, one outcome out of $N$ equally likely ones carries $\log_2 N$ bits. A fair coin flip carries $\log_2 2 = 1$ bit. A fair die roll carries $\log_2 6 \approx 2.585$ bits. The count need not be a whole number, because we are measuring an average.

## Surprise depends on probability

Now suppose the outcomes are not equally likely. If an event has probability $p$, its **surprise** is $\log_2 \tfrac1p$ bits. A sure event ($p=1$) has surprise 0. An event with probability $\tfrac1{16}$ has surprise $\log_2 16 = 4$ bits.

Rare events surprise you more. "It is sunny in the desert" tells you little. "It snowed in the desert" tells you a lot. Notice that "information" here does not mean meaning. A string of random letters carries a lot of information, because nothing lets you predict it.

## Entropy: the average surprise

A source sends symbols with probabilities $p_1, p_2, \ldots, p_n$. Its **entropy** (the average surprise per symbol, in bits) is

$$H = \sum_i p_i \log_2 \frac1{p_i} = -\sum_i p_i \log_2 p_i.$$

This is the expected value of the surprise: each surprise weighted by how often it happens.

**Worked example 1.** A coin lands heads with probability 0.9. Heads has surprise $\log_2 \tfrac1{0.9} \approx 0.152$ bits. Tails has surprise $\log_2 \tfrac1{0.1} \approx 3.322$ bits. Then

$$H = 0.9(0.152) + 0.1(3.322) \approx 0.137 + 0.332 = 0.469 \text{ bits.}$$

A fair coin has $H = 1$ bit. The biased coin is easier to predict, so each flip is worth less than one bit.

**Worked example 2.** A source sends A, B, C, D with probabilities $\tfrac12, \tfrac14, \tfrac18, \tfrac18$. Then

$$H = \tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.75 \text{ bits.}$$

## Squeezing a message

Plain coding gives each of the 4 letters 2 bits. But we can give short codewords to common letters: A = 0, B = 10, C = 110, D = 111. No codeword is the start of another, so a bit stream can be read with no gaps or commas. Such a code is called a **prefix code**.

The average length is $\tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = 1.75$ bits per letter. That is exactly the entropy. It beats the plain 2 bits, and no code can do better on average.

> **Try it.** A prize is in one of 8 equally likely boxes. How many yes or no questions do you need? Now put it in one of 4 boxes with chances $\tfrac12, \tfrac14, \tfrac18, \tfrac18$. Can you average fewer than 2 questions? (Yes: 1.75.)

## Noise and capacity

Real wires and radio links make mistakes. Take the simplest noisy link, which flips each bit with probability $p$ and leaves it alone otherwise. It is called a binary symmetric channel.

Intuition says that errors force you to repeat everything many times, so the rate of useful bits falls toward zero as you demand fewer errors. Shannon proved this is false. For each channel there is a number $C$, its **capacity**. For the binary symmetric channel,

$$C = 1 - H(p), \qquad H(p) = -p\log_2 p - (1-p)\log_2(1-p).$$

With $p = 0.1$ we found $H(0.1) \approx 0.469$, so $C \approx 0.531$ bits per use of the channel. Shannon's noisy channel theorem (a fact that has been proved) says you can send at any rate below $C$ with errors as rare as you like. It says nothing can do so above $C$. The trick is to code long blocks of data cleverly, not to repeat bits.

:::detailed
### Precise statements and history

**Definitions.** For a discrete random variable $X$ with probabilities $p(x)$, $H(X) = -\sum_x p(x)\log_2 p(x)$, with $0\log 0 := 0$. It satisfies $0 \le H(X) \le \log_2 |\mathcal X|$, with the maximum exactly when $X$ is uniform. The mutual information is $I(X;Y) = H(X) - H(X\mid Y)$, and the capacity of a channel is $C = \max_{p(x)} I(X;Y)$ over input distributions. For the binary symmetric channel with flip probability $p$, the maximum is reached by uniform input and equals $1 - H(p)$.

**Source coding theorem.** A prefix code for $X$ has average length $L \ge H(X)$, and an optimal prefix code (Huffman, 1952) has $L < H(X) + 1$. Coding blocks of $n$ symbols together brings the cost per symbol within $1/n$ of $H(X)$. In the example above all probabilities are powers of $\tfrac12$, so $L = H$ exactly. In general equality fails for single symbols.

**Noisy channel coding theorem.** For a discrete memoryless channel of capacity $C$ and any rate $R < C$, there exist codes of rate $R$ whose maximum error probability tends to 0 as the block length grows. For $R > C$ the error probability is bounded away from 0. The standard proof is by random coding: choose codewords at random and show the average error is small, so some code is good. This proves that good codes exist, but does not construct them. Practical codes approaching capacity came decades later.

**What this lesson does not prove.** We state both theorems without proof. We also assume a memoryless source and channel (each use independent of the earlier ones), which is the setting of the formulas above.

**History and caveats.** Shannon published "A Mathematical Theory of Communication" in the Bell System Technical Journal in 1948. Ralph Hartley (1928) had earlier proposed the logarithm of the number of possible messages as a measure of information. Shannon credits J. W. Tukey with the word "bit", short for "binary digit". The name "entropy" echoes thermodynamics, where Clausius coined it in 1865 from Greek roots. A popular story says John von Neumann suggested the name to Shannon. Accounts differ, so treat it as an anecdote, not a certainty.
:::

## Quick check

1. How many bits does it take to identify one of 16 equally likely boxes? ||| $\log_2 16 = 4$ bits, since $2^4 = 16$.
2. What is the entropy of a fair coin? ||| 1 bit. Each outcome has probability $\tfrac12$ and surprise 1 bit.
3. Can a channel with capacity $C = 0.5$ bits per use carry data reliably at rate 0.7? ||| No. Reliable transmission is possible only at rates below the capacity.
`,
  problems: [
    {
      id: "information-theory-die",
      kind: "numeric",
      level: 1,
      prompt: md`A fair six-sided die is rolled. How many bits of entropy does one roll carry? Round to 2 decimals.`,
      answer: 2.58,
      tolerance: 0.01,
      hints: ["All 6 outcomes are equally likely, so entropy is $\\log_2 6$.", "$2^2 = 4$ and $2^3 = 8$, so the answer is between 2 and 3."],
      solution: md`With $N=6$ equal outcomes, $H = \log_2 6 = \ln 6/\ln 2 \approx 1.7918/0.6931 = 2.585$ bits. To 2 decimals this is $2.58$ (or $2.59$ if you round up; both are within tolerance).`,
    },
    {
      id: "information-theory-biased-coin",
      kind: "numeric",
      level: 2,
      prompt: md`A coin shows heads with probability $0.9$ and tails with probability $0.1$. Find its entropy in bits per flip. Round to 2 decimals.`,
      answer: 0.47,
      tolerance: 0.01,
      hints: ["Use $H = -\\sum p_i\\log_2 p_i$ with two terms.", "$\\log_2 0.9 \\approx -0.152$ and $\\log_2 0.1 \\approx -3.322$."],
      solution: md`$H = -0.9\log_2 0.9 - 0.1\log_2 0.1 \approx 0.9(0.152) + 0.1(3.322) = 0.137 + 0.332 = 0.469 \approx 0.47$ bits.`,
    },
    {
      id: "information-theory-capacity",
      kind: "numeric",
      level: 3,
      prompt: md`A binary symmetric channel flips each bit with probability $p = 0.1$. Using $C = 1 - H(p)$, find its capacity in bits per use. Round to 2 decimals.`,
      answer: 0.53,
      tolerance: 0.01,
      hints: ["You need $H(0.1)$, the entropy of a coin with probabilities 0.1 and 0.9.", "$H(0.1) \\approx 0.469$."],
      solution: md`$H(0.1) = 0.469$, so $C = 1 - 0.469 = 0.531 \approx 0.53$ bits per use.`,
    },
    {
      id: "information-theory-uniform",
      kind: "symbolic",
      level: 2,
      prompt: md`A source has $n$ equally likely outcomes. Write its entropy in bits as a formula in $n$, using $\ln$ for the natural logarithm.`,
      answer: "ln(n)/ln(2)",
      variables: ["n"],
      hints: ["For equally likely outcomes the entropy is $\\log_2 n$.", "Change of base: $\\log_2 n = \\ln n/\\ln 2$."],
      solution: md`Each outcome has probability $1/n$, so $H = n\cdot\tfrac1n\log_2 n = \log_2 n = \dfrac{\ln n}{\ln 2}$.`,
    },
    {
      id: "information-theory-meaning",
      kind: "choice",
      level: 1,
      prompt: md`In Shannon's theory, which message carries the most information per letter?`,
      options: [
        "A meaningful sentence in English",
        "A string of letters chosen uniformly at random",
        "A string that is the letter A repeated many times",
        "A famous poem that everyone knows by heart",
      ],
      correct: 1,
      hints: ["Information measures unpredictability, not meaning."],
      solution: md`Entropy measures how hard the next symbol is to predict. Uniformly random letters are the hardest to predict. Repeated A's have entropy 0, and English text is partly predictable.`,
    },
    {
      id: "information-theory-code",
      kind: "choice",
      level: 2,
      prompt: md`A source sends A, B, C, D with probabilities $\tfrac12, \tfrac14, \tfrac18, \tfrac18$. Which code is a prefix code with average length equal to the entropy, 1.75 bits?`,
      options: [
        "A = 00, B = 01, C = 10, D = 11",
        "A = 0, B = 01, C = 011, D = 111",
        "A = 0, B = 10, C = 110, D = 111",
        "A = 1, B = 0, C = 01, D = 10",
      ],
      correct: 2,
      hints: ["A prefix code has no codeword that starts another codeword.", "Compute the average length of the remaining candidates."],
      solution: md`The first code is a prefix code but averages 2 bits. The second has $0$ as a prefix of $01$. The fourth has $0$ as a prefix of $01$ and $1$ as a prefix of $10$. The third is a prefix code with average length $\tfrac12+\tfrac24+\tfrac38+\tfrac38=1.75$.`,
    },
    {
      id: "information-theory-theorem",
      kind: "choice",
      level: 3,
      prompt: md`A channel has capacity $C = 0.5$ bits per use. What does Shannon's noisy channel coding theorem say?`,
      options: [
        "Rates below 0.5 can be sent with arbitrarily small error using good long codes; rates above 0.5 cannot",
        "Any rate can be sent reliably if each bit is repeated enough times",
        "Only rate exactly 0.5 can be sent reliably",
        "Reliable sending needs the error probability of the channel to be 0",
      ],
      correct: 0,
      hints: ["Repeating bits forces the rate toward 0. Shannon's point is that clever coding avoids that."],
      solution: md`The theorem has two halves: every rate $R<C$ is achievable with error probability tending to 0, and rates $R>C$ are not. Repeating bits lowers the rate and is not the way to reach capacity.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Surprise of an event", tex: "I(p) = \\log_2\\frac1p" },
      { name: "Entropy", tex: "H = -\\sum_i p_i\\log_2 p_i" },
      { name: "Binary entropy", tex: "H(p) = -p\\log_2 p - (1-p)\\log_2(1-p)" },
      { name: "Capacity of the binary symmetric channel", tex: "C = 1 - H(p)" },
      { name: "Source coding bound", tex: "H(X) \\le L < H(X) + 1" },
    ],
    keyIdeas: [
      "One bit is the answer to one fair yes or no question; $N$ equal outcomes carry $\\log_2 N$ bits.",
      "Entropy is the average surprise, and it is the best possible average code length per symbol (for long blocks).",
      "A noisy channel has a capacity $C$: reliable communication is possible exactly for rates below $C$, by clever coding of long blocks.",
    ],
    pitfalls: [
      "Information is not meaning: random noise has high entropy.",
      "Entropy is a property of the source's probabilities, not of one particular message.",
      "The noisy channel theorem proves good codes exist; it does not say repeating each bit is good.",
    ],
  },
  glossary: [
    { term: "bit (information)", plain: "The amount of information in the answer to one fair yes or no question.", definition: "The unit of information equal to the entropy of a fair coin flip, $\\log_2 2 = 1$.", etymology: "Short for 'binary digit'.", origin: "The word bit is credited by Shannon to J. W. Tukey, in the 1948 paper." },
    { term: "Shannon entropy", plain: "The average surprise per symbol of a source, counted in bits.", definition: "$H = -\\sum p_i\\log_2 p_i$ for a source with symbol probabilities $p_i$.", etymology: "Greek en, 'in' + tropē, 'turning' or 'transformation'; the word was coined by Clausius for thermodynamics in 1865.", origin: "Applied to communication by Shannon in 1948." },
    { term: "channel capacity", plain: "The top rate at which data can be sent through a noisy channel with errors as rare as you like.", definition: "The maximum, over input distributions, of the mutual information between channel input and output.", origin: "Defined and proved achievable by Shannon in 1948." },
    { term: "prefix code", plain: "A code in which no codeword is the beginning of another, so messages can be read without separators.", definition: "A set of binary codewords none of which is a prefix of another; it is uniquely decodable.", etymology: "Latin prae, 'before' + fixus, 'fixed'." },
  ],
});
