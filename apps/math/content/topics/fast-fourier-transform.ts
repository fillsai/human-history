import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "fast-fourier-transform",
  title: "Fast Fourier Transform",
  strand: "computation",
  era: "modern",
  year: 1965,
  yearNote: "Cooley and Tukey, 1965; Gauss had the idea c. 1805.",
  origin: "Cooley, Tukey (earlier Gauss)",
  prerequisites: ["fourier-series", "algorithm-concept"],
  difficulty: 4,
  summary: "N log N signal analysis.",
  minutes: 30,
  objectives: [
    "Explain what the discrete Fourier transform computes and why the direct method costs about N squared steps.",
    "Compute a small transform by splitting into even and odd samples.",
    "Use the cost counts N squared and N log N to compare the two methods.",
  ],
  lesson: md`
> **In simple words.** The fast Fourier transform (FFT) is a quick way to split a signal into pure waves of different pitches. The direct method needs about $N \times N$ steps for $N$ samples. The fast method needs only about $N$ times the number of times you can halve $N$. Cooley and Tukey published it in 1965, and Gauss had used the trick by hand around 1805.

## What the transform does

A musical chord is a mix of pure notes. A pure note is a smooth wave, like a sine wave, with one pitch. The ear separates the mix into notes. The **discrete Fourier transform** (DFT) does the same job for a list of numbers.

Suppose you measure a signal $N$ times at equal gaps: $x_0, x_1, \dots, x_{N-1}$. The DFT turns this list into $N$ new numbers $X_0, X_1, \dots, X_{N-1}$. The number $X_k$ tells you how much of the wave that repeats $k$ times across the sample is hidden in the signal. The formula is

$$X_k = \sum_{n=0}^{N-1} x_n\, e^{-2\pi i\,kn/N}.$$

Here $i$ is the imaginary unit with $i^2 = -1$, and each term is a sample times a spinning arrow. You do not need to master the spinning arrows to follow the idea of counting steps below.

## The slow way

To get one $X_k$, you add $N$ terms. To get all $N$ values $X_0$ to $X_{N-1}$, you do $N$ such sums. That is about $N \times N = N^2$ multiplications.

For $N = 1024$ samples that is $1024^2 = 1{,}048{,}576$ multiplications, about a million. For a minute of CD-quality sound, with $N \approx 2.6$ million, it is about $7 \times 10^{12}$. That is too slow for early computers and still wasteful today.

## The fast way: split and combine

The trick is to split the list into its even-numbered samples $x_0, x_2, x_4, \dots$ and its odd-numbered samples $x_1, x_3, x_5, \dots$. Each half has $N/2$ samples. Take the transform of each half. Call the results $E_k$ (even) and $O_k$ (odd).

Then the full answer is a short combination. Let $W$ be the spinning arrow $e^{-2\pi i/N}$. For $k$ from $0$ to $N/2 - 1$,

$$X_k = E_k + W^k\,O_k, \qquad X_{k+N/2} = E_k - W^k\,O_k.$$

One pair of formulas, one multiplication $W^k O_k$, and you get two answers. If $N$ is a power of 2 you can split again and again until each piece has a single sample. Each level of splitting costs about $N/2$ multiplications, and there are $\log_2 N$ levels. Here $\log_2 N$ is how many times you can halve $N$ before reaching 1. So the total is about $\tfrac N2 \log_2 N$, which we usually write as roughly $N \log N$.

For $N = 1024$ you halve ten times ($1024 \to 512 \to \dots \to 1$), so $\log_2 1024 = 10$. That is $\tfrac{1024}{2}\times 10 = 5120$ multiplications, instead of over a million. It is about 200 times fewer, and the answer is exactly the same.

## A worked example with N = 4

Take the samples $x = (1, 2, 3, 4)$. Here $W = e^{-2\pi i/4} = -i$.

Even samples $(1, 3)$ give $E_0 = 1 + 3 = 4$ and $E_1 = 1 - 3 = -2$. Odd samples $(2, 4)$ give $O_0 = 2 + 4 = 6$ and $O_1 = 2 - 4 = -2$. Now combine:

- $X_0 = E_0 + O_0 = 10$
- $X_1 = E_1 + W O_1 = -2 + (-i)(-2) = -2 + 2i$
- $X_2 = E_0 - O_0 = -2$
- $X_3 = E_1 - W O_1 = -2 - 2i$

Check $X_1$ with the slow formula: $1 + 2(-i) + 3(-1) + 4(i) = -2 + 2i$. It matches.

> **Try it.** Find $X_0$ for $x = (5, 1, 2, 4)$ with no spinning arrows needed. It is just the sum of the samples, which is 12.

## Why it matters, and who found it

Radar, seismology and sound analysis produce very long signals. After 1965 the FFT made it practical to analyse them on computers. It is also used behind the scenes in image and audio compression, and for fast multiplication of huge numbers.

James Cooley and John Tukey published their method in 1965. Later historians found that Carl Friedrich Gauss had used the same idea by hand about 1805, to work out an asteroid orbit. His note was only printed after his death and was largely overlooked.

:::detailed
### Exact statements

**The DFT.** For $N$ complex samples, $X_k = \sum_{n=0}^{N-1} x_n \omega^{kn}$ with $\omega = e^{-2\pi i/N}$ (a primitive $N$-th root of unity). The inverse is $x_n = \tfrac1N \sum_k X_k\, \omega^{-kn}$. Here, the transform is a matrix-vector product with the $N \times N$ Fourier matrix, which is why the direct cost is $N^2$.

**Radix-2 decimation in time.** If $N = 2m$, split $x$ by index parity. Using $\omega_N^2 = \omega_m$ one gets $X_k = E_k + \omega_N^k O_k$ for $0 \le k < m$, where $E$ and $O$ are the $m$-point DFTs. Since $\omega_N^{k+m} = -\omega_N^k$ and the $m$-point transforms repeat with period $m$, $X_{k+m} = E_k - \omega_N^k O_k$.

**Cost.** Let $T(N)$ count the multiplications. Then $T(1) = 0$ and $T(N) = 2T(N/2) + N/2$. Solving gives $T(N) = \tfrac N2\log_2 N$. Check: $T(2) = 1$, $T(4) = 4$, $T(8) = 12$, $T(16) = 32$. This counts every twiddle multiplication, including the trivial ones with $\omega^0 = 1$. The count of additions is $N\log_2 N$. In big-O terms the algorithm costs $O(N \log N)$.

**What the FFT is not.** It is not an approximation. In exact arithmetic it returns exactly the DFT. In floating-point arithmetic, its rounding error is also smaller than that of the direct sum, typically growing like $\log N$ rather than $N$.

**Other sizes.** If $N$ is not a power of 2 you can still factor $N = N_1 N_2$ and apply the same splitting (mixed radix). When $N$ is prime, other methods such as Rader's algorithm are used.

### History

Gauss's calculation (around 1805, on the orbits of the asteroids Pallas and Juno) used trigonometric interpolation, and his notes appeared in his collected works in 1866. Heideman, Johnson and Burrus described this in 1984. Earlier partial versions exist too, for instance by Danielson and Lanczos in 1942. Cooley and Tukey's paper appeared in *Mathematics of Computation* in 1965. Accounts say it was prompted by the problem of detecting nuclear tests from seismic data, but the details are told differently in different sources.

### Why log N and not less?

No algorithm is known that computes the DFT in fewer than $O(N \log N)$ operations, and a matching lower bound has been proved only under restricted models of computation. It is an open question whether a fundamentally faster general algorithm exists.
:::

## Quick check

1. About how many multiplications does the direct DFT need for $N = 100$ samples? ||| About $N^2 = 10{,}000$.
2. What is $\log_2 16$? ||| It is 4, because $16 \to 8 \to 4 \to 2 \to 1$ takes four halvings.
3. Does the FFT give a different answer from the slow method? ||| No. It gives exactly the same result, only much sooner.
`,
  problems: [
    {
      id: "fast-fourier-transform-direct-cost",
      kind: "numeric",
      level: 1,
      prompt: md`The direct DFT of $N = 1024$ samples takes about $N^2$ multiplications. How many is that?`,
      answer: 1048576,
      hints: ["Compute $1024 \\times 1024$.", "$1024 = 2^{10}$."],
      solution: md`$1024^2 = 2^{20} = 1{,}048{,}576$.`,
    },
    {
      id: "fast-fourier-transform-fast-cost",
      kind: "numeric",
      level: 1,
      prompt: md`For $N = 1024$, the FFT uses about $N \log_2 N$ steps. Compute $N \log_2 N$.`,
      answer: 10240,
      hints: ["$\\log_2 1024$ is the number of halvings from 1024 down to 1."],
      solution: md`$\log_2 1024 = 10$ because $1024 = 2^{10}$. So $N\log_2 N = 1024 \times 10 = 10{,}240$.`,
    },
    {
      id: "fast-fourier-transform-speedup",
      kind: "numeric",
      level: 2,
      prompt: md`By what factor is $N^2$ larger than $N\log_2 N$ when $N = 1024$? Round to 1 decimal.`,
      answer: 102.4,
      tolerance: 0.1,
      hints: ["Divide $N^2$ by $N\\log_2 N$, which simplifies to $N / \\log_2 N$."],
      solution: md`$\dfrac{N^2}{N\log_2 N} = \dfrac{N}{\log_2 N} = \dfrac{1024}{10} = 102.4$.`,
    },
    {
      id: "fast-fourier-transform-x2",
      kind: "numeric",
      level: 2,
      prompt: md`For the 4 samples $x = (1, 2, 3, 4)$, the DFT value is $X_2 = x_0 - x_1 + x_2 - x_3$. Compute it.`,
      answer: -2,
      hints: ["Substitute the samples in order."],
      solution: md`$X_2 = 1 - 2 + 3 - 4 = -2$. This agrees with $E_0 - O_0 = 4 - 6 = -2$ from the split into even and odd samples.`,
    },
    {
      id: "fast-fourier-transform-why-fast",
      kind: "choice",
      level: 2,
      prompt: md`Why is the FFT much faster than the direct method?`,
      options: [
        "It approximates the answer and ignores small waves.",
        "It uses fewer samples than the direct method.",
        "It splits the job into smaller halves and reuses their results.",
        "It works only for signals that are already sines.",
      ],
      correct: 2,
      hints: ["Think of splitting a big pile of cards into small piles."],
      solution: md`The FFT splits the samples into even and odd halves, solves each half, and combines the results with a few extra steps. Repeating this saves work. It uses all the samples and gives exactly the same answer as the direct method.`,
    },
    {
      id: "fast-fourier-transform-gauss",
      kind: "choice",
      level: 1,
      prompt: md`Which mathematician is known to have used this same splitting trick by hand around 1805, long before Cooley and Tukey?`,
      options: ["Joseph Fourier", "Carl Friedrich Gauss", "Alan Turing", "James Cooley"],
      correct: 1,
      hints: ["He also worked out the orbits of asteroids."],
      solution: md`Carl Friedrich Gauss used the idea around 1805 in calculating an asteroid orbit. Cooley published in 1965, so he is not the answer.`,
    },
    {
      id: "fast-fourier-transform-recurrence",
      kind: "numeric",
      level: 3,
      prompt: md`The multiplication count satisfies $T(1) = 0$ and $T(N) = 2\,T(N/2) + N/2$. Find $T(16)$.`,
      answer: 32,
      hints: ["$T(2) = 2T(1) + 1 = 1$.", "Build up: $T(4)$, $T(8)$, then $T(16)$."],
      solution: md`$T(2) = 1$, $T(4) = 2(1) + 2 = 4$, $T(8) = 2(4) + 4 = 12$, $T(16) = 2(12) + 8 = 32$. This equals $\tfrac{16}{2}\log_2 16 = 8 \times 4 = 32$.`,
    },
    {
      id: "fast-fourier-transform-formula",
      kind: "symbolic",
      level: 3,
      prompt: md`The FFT needs $\tfrac n2\log_2 n$ multiplications for $n$ samples (a power of 2). Write this using only $\ln$, where $\log_2 n = \ln n / \ln 2$.`,
      answer: "n*ln(n)/(2*ln(2))",
      variables: ["n"],
      hints: ["Replace $\\log_2 n$ by $\\ln n/\\ln 2$."],
      solution: md`$\tfrac n2 \log_2 n = \tfrac n2 \cdot \dfrac{\ln n}{\ln 2} = \dfrac{n\ln n}{2\ln 2}$.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Discrete Fourier transform", tex: "X_k = \\sum_{n=0}^{N-1} x_n\\, e^{-2\\pi i\\,kn/N}" },
      { name: "Even-odd split", tex: "X_k = E_k + W^k O_k,\\quad X_{k+N/2} = E_k - W^k O_k,\\quad W = e^{-2\\pi i/N}" },
      { name: "Cost comparison", tex: "N^2 \\ \\text{(direct)} \\quad\\text{vs}\\quad \\tfrac N2 \\log_2 N \\ \\text{(FFT multiplications)}" },
      { name: "Recurrence", tex: "T(N) = 2\\,T(N/2) + N/2,\\quad T(1) = 0" },
    ],
    keyIdeas: [
      "The DFT splits a list of samples into pure waves of different pitches.",
      "The direct DFT costs about $N^2$ steps; the FFT costs about $N\\log N$.",
      "The FFT splits into even and odd samples and reuses the half-size results.",
      "The FFT gives exactly the same answer as the direct method.",
    ],
    pitfalls: [
      "The FFT is not an approximation of the DFT; it computes the same numbers.",
      "The simple radix-2 version needs $N$ to be a power of 2 (other sizes need other splits).",
      "Do not confuse $\\log_2 N$ (halvings) with $N$ or $\\ln N$ when counting steps.",
    ],
  },
  glossary: [
    { term: "discrete Fourier transform", plain: "A way to turn a list of measurements into a list telling how much of each pure wave is inside.", definition: "The map $x \\mapsto X$ with $X_k = \\sum_n x_n e^{-2\\pi i kn/N}$ taking $N$ equally spaced samples to $N$ frequency coefficients.", etymology: "Discrete from Latin discretus, 'separated'.", origin: "Named after Joseph Fourier, who introduced his series in 1807 to 1822." },
    { term: "radix-2 split", plain: "Cutting a list of samples into its even-numbered and odd-numbered halves.", definition: "The step of the Cooley-Tukey algorithm that rewrites an $N$-point DFT using two $N/2$-point DFTs.", etymology: "Radix is Latin for 'root'; here it means the base 2 of the repeated halving." },
    { term: "twiddle factor", plain: "A spinning-arrow number that multiplies the odd half when the two halves are combined.", definition: "The complex number $W^k = e^{-2\\pi i k/N}$ used in the combining step of the FFT.", origin: "The name is credited to W. M. Gentleman and G. Sande, 1966." },
    { term: "divide and conquer", plain: "Solving a big problem by splitting it into smaller copies of itself and combining their answers.", definition: "An algorithm design strategy; the FFT is a classic instance, with cost $T(N) = 2T(N/2) + O(N)$.", origin: "The phrase is an old maxim of statecraft, used by computer scientists from the 1960s onward." },
  ],
});
