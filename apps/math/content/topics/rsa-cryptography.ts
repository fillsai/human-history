import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "rsa-cryptography",
  title: "Public-Key Cryptography (RSA)",
  strand: "computation",
  era: "modern",
  year: 1977,
  yearNote: "Rivest, Shamir and Adleman, 1977; Cocks at GCHQ discovered it in 1973 (classified).",
  origin: "Rivest, Shamir, Adleman",
  prerequisites: ["modular-arithmetic", "euler-number-theory"],
  difficulty: 4,
  summary: "Secrets from factoring.",
  minutes: 35,
  objectives: [
    "Explain why a public key can lock a message that only a private key can open.",
    "Compute an RSA key pair, an encryption and a decryption for small primes.",
    "Use Euler's theorem to show that decryption undoes encryption.",
  ],
  lesson: md`
> **In simple words.** Public-key cryptography lets you publish a key that anyone can use to lock a message, while only you can unlock it. RSA does this with two big primes. Multiplying them is easy. Splitting the answer back into the two primes is believed to be very hard.

## The problem of sharing a secret

For thousands of years, secret codes worked like a door with one key. Sender and receiver both needed the same secret, and they had to share it safely before they could talk. That is hard to do with a stranger far away.

In 1976 Whitfield Diffie and Martin Hellman published a bold idea: use **two** keys. One is public, and one is private. Anyone can lock a message with the public key. Only the owner of the private key can open it. They did not yet have a full method for this. Ron Rivest, Adi Shamir and Leonard Adleman found one in 1977, and it is named RSA after their initials.

Think of a padlock that you hand out already open. Anyone can snap it shut. Only you hold the key that opens it.

## Clock arithmetic

RSA uses **modular arithmetic**, which is clock arithmetic. On a 12-hour clock, 9 + 5 gives 2, because you wrap around after 12. We write $14 \equiv 2 \pmod{12}$ and say "14 and 2 are the same on a clock of size 12".

For a clock of size $n$, we keep only the remainder after dividing by $n$. For example $8 \times 8 = 64$, and $64 = 1 \cdot 55 + 9$, so $64 \equiv 9 \pmod{55}$.

## The one-way street

Pick two primes, say 11 and 13. Multiplying is quick: $11 \times 13 = 143$. Now go backwards. Someone gives you 143 and asks for its two prime factors. For a small number you can try 2, 3, 5, 7, 11 and succeed.

For a number with hundreds of digits, this search is far too slow. No fast method for a normal computer is known. This is the one-way street that RSA uses.

> **Try it.** Two primes were multiplied to give 143. Find the smaller prime. Try dividing 143 by 2, 3, 5, 7 and 11. The first one that divides evenly is 11, and $143 = 11 \times 13$.

## Building a key pair

Here is the recipe, with small numbers so that you can follow it. Real keys are far bigger.

1. Choose two primes $p$ and $q$. Take $p = 5$ and $q = 11$.
2. Multiply them: $n = pq = 55$. This number $n$ is called the **modulus**, the size of the clock.
3. Compute $\varphi = (p-1)(q-1) = 4 \cdot 10 = 40$.
4. Choose a number $e$ that shares no factor with 40. Take $e = 3$.
5. Find $d$ such that $e \cdot d$ leaves remainder 1 when divided by 40. Here $d = 27$, because $3 \cdot 27 = 81 = 2 \cdot 40 + 1$.

The **public key** is the pair $(n, e) = (55, 3)$. You can tell everyone. The **private key** is $d = 27$. You keep it secret, along with $p$ and $q$.

## Locking and unlocking a message

Turn the message into a number $m$ smaller than $n$. Say $m = 8$.

**Lock** (anyone can do this): $c = m^e \bmod n$. Here $8^3 = 512$, and $512 = 9 \cdot 55 + 17$. So $c = 17$.

**Unlock** (only the owner can do this): compute $c^d \bmod n$. Here $17^{27} \bmod 55 = 8$, which is the original message. You can check this on a computer. The next section explains why it always works.

An eavesdropper sees $n = 55$, $e = 3$ and $c = 17$. To find $d$ they need $\varphi = 40$, and to get $\varphi$ they need $p$ and $q$. That means they must factor $n$. With 55 this is easy. With a 600-digit $n$ it is not.

## Why unlocking works

The key fact is **Euler's theorem** (a rule that has been proved). It says that if $m$ and $n$ share no factor, then $m^{\varphi(n)} \equiv 1 \pmod n$. Here $\varphi(n)$ counts the numbers from 1 to $n$ that share no factor with $n$. For $n = pq$ this count is $(p-1)(q-1)$.

We chose $e \cdot d = 1 + k\varphi$ for some whole number $k$. Then
$$c^d = (m^e)^d = m^{1 + k\varphi} = m \cdot (m^{\varphi})^k \equiv m \cdot 1^k = m \pmod n.$$
So raising to the power $d$ undoes raising to the power $e$.

## What keeps it safe

Safety rests on a belief, not on a proof. Nobody has proved that factoring is hard. We only know that nobody has found a fast method, in spite of a lot of effort. Real RSA keys today are commonly 2048 bits (about 617 digits) or longer.

Also, the toy method shown here is only the core idea. Real systems add random padding to each message and usually use RSA only to share a short key for a faster code. Without padding, small messages and repeated messages can be attacked.

:::detailed
### Details, proofs and history

**Setup.** Let $p \ne q$ be primes, $n = pq$, $\varphi = (p-1)(q-1)$, $\gcd(e, \varphi) = 1$, and $d \equiv e^{-1} \pmod \varphi$. Encryption is $E(m) = m^e \bmod n$ and decryption is $D(c) = c^d \bmod n$.

**Correctness for every $m$ (even if $\gcd(m, n) > 1$).** Write $ed = 1 + k(p-1)(q-1)$. Look modulo $p$.

- If $p \nmid m$, Fermat's little theorem gives $m^{p-1} \equiv 1 \pmod p$, so $m^{ed} = m \cdot (m^{p-1})^{k(q-1)} \equiv m \pmod p$.
- If $p \mid m$, both $m^{ed}$ and $m$ are $\equiv 0 \pmod p$.

So $m^{ed} \equiv m \pmod p$. The same argument works modulo $q$. Since $p$ and $q$ are distinct primes, the Chinese remainder theorem gives $m^{ed} \equiv m \pmod{pq}$.

**Why $d$ exists.** Because $\gcd(e, \varphi) = 1$, the extended Euclidean algorithm gives integers with $ed - k\varphi = 1$. For $e = 7$ and $\varphi = 120$ one gets $d = 103$, since $7 \cdot 103 = 721 = 6 \cdot 120 + 1$.

**Fast powers.** Computing $m^e \bmod n$ does not need $e$ multiplications. Repeated squaring takes about $\log_2 e$ steps. For $17^{27} \bmod 55$: $17^2 = 289 \equiv 14$, $17^4 \equiv 196 \equiv 31$, $17^8 \equiv 961 \equiv 26$, $17^{16} \equiv 676 \equiv 16$. Then $27 = 16 + 8 + 2 + 1$, so $17^{27} \equiv 16 \cdot 26 \cdot 14 \cdot 17 \equiv 8 \pmod{55}$.

**The assumption.** Recovering $m$ from $(n, e, c)$ is called the RSA problem. It is no harder than factoring $n$, and knowing $\varphi(n)$ is equivalent to factoring $n$. Whether breaking RSA is as hard as factoring is not known in general. Shor's algorithm (1994) would factor large numbers quickly on a large enough quantum computer, which is why other schemes are being developed.

**History.** Diffie and Hellman (1976) introduced public-key ideas, and the key-exchange method named after them. Rivest, Shamir and Adleman, at MIT, published RSA in 1977 (the journal paper appeared in 1978). Earlier, at the British agency GCHQ, James Ellis had proposed the idea of non-secret encryption, and in 1973 Clifford Cocks found a method essentially equal to RSA. Malcolm Williamson found the equivalent of Diffie–Hellman in 1974. This work was classified and became public only in 1997. Details of exact dates come from later GCHQ releases, so treat the year labels as the generally cited ones.

**Small-number warning.** Our toy example has $n = 55$, which can be factored by hand. In practice the primes are chosen at random with about a thousand bits each, and $e = 65537$ is a common public value.
:::

## Quick check

1. What is $7 \times 8 \bmod 11$? ||| $56 = 5 \cdot 11 + 1$, so the answer is 1.
2. In RSA, which of $n$, $e$ and $d$ must be kept secret? ||| Only $d$ (with $p$, $q$ and $\varphi$). The public key $(n, e)$ is shared openly.
3. Why can an eavesdropper not easily find $d$? ||| To compute $d$ they need $\varphi$, which requires factoring $n$ into $p$ and $q$. Factoring a huge number is believed to be very hard.
`,
  problems: [
    {
      id: "rsa-cryptography-factor",
      kind: "numeric",
      level: 1,
      prompt: md`The public modulus of a toy RSA key is $n = 143$, the product of two primes. What is the smaller prime?`,
      answer: 11,
      hints: ["Try dividing 143 by small primes: 2, 3, 5, 7, 11."],
      solution: md`$143 = 11 \times 13$, and 11 is the smaller prime.`,
    },
    {
      id: "rsa-cryptography-phi",
      kind: "numeric",
      level: 1,
      prompt: md`For $n = 77 = 7 \times 11$, compute $\varphi = (p-1)(q-1)$.`,
      answer: 60,
      hints: ["Subtract 1 from each prime first."],
      solution: md`$\varphi = (7-1)(11-1) = 6 \cdot 10 = 60$.`,
    },
    {
      id: "rsa-cryptography-encrypt",
      kind: "numeric",
      level: 2,
      prompt: md`A public key is $(n, e) = (55, 3)$. Encrypt the message $m = 8$ by computing $m^e \bmod n$.`,
      answer: 17,
      hints: ["Compute $8^3$ first.", "Divide 512 by 55 and keep the remainder."],
      solution: md`$8^3 = 512$. Since $55 \cdot 9 = 495$, the remainder is $512 - 495 = 17$. So $c = 17$.`,
    },
    {
      id: "rsa-cryptography-private",
      kind: "numeric",
      level: 3,
      prompt: md`With $p = 11$, $q = 13$ we have $\varphi = 120$. For the public exponent $e = 7$, find the private exponent $d$ with $1 \le d < 120$ and $7d \equiv 1 \pmod{120}$.`,
      answer: 103,
      hints: [
        "You need $7d = 1 + 120k$ for some whole number $k$.",
        "Try $k = 1, 2, \\ldots$ until $1 + 120k$ is divisible by 7.",
      ],
      solution: md`$1 + 120k$ must be a multiple of 7. Since $120 \equiv 1 \pmod 7$, we need $1 + k \equiv 0 \pmod 7$, so $k = 6$. Then $7d = 721$ and $d = 103$.`,
    },
    {
      id: "rsa-cryptography-decrypt",
      kind: "numeric",
      level: 3,
      prompt: md`Toy key: $n = 33$, private exponent $d = 7$. Decrypt the ciphertext $c = 31$ by computing $c^d \bmod n$.`,
      answer: 4,
      hints: ["Note that $31 \\equiv -2 \\pmod{33}$.", "Compute $(-2)^7$."],
      solution: md`$31 \equiv -2 \pmod{33}$, so $31^7 \equiv (-2)^7 = -128$. Since $-128 + 4 \cdot 33 = 4$, the result is $4$. (The original message was 4: $4^3 = 64 \equiv 31$.)`,
    },
    {
      id: "rsa-cryptography-secret",
      kind: "choice",
      level: 1,
      prompt: md`In RSA, which piece must the owner keep secret?`,
      options: [
        "The private exponent $d$",
        "The public exponent $e$",
        "The modulus $n$",
        "The ciphertext $c$",
      ],
      correct: 0,
      hints: ["Which value lets you unlock messages?"],
      solution: md`The pair $(n, e)$ is public, and the ciphertext travels openly. The private exponent $d$ unlocks messages, so it must stay secret.`,
    },
    {
      id: "rsa-cryptography-phi-formula",
      kind: "symbolic",
      level: 2,
      prompt: md`For distinct primes $p$ and $q$, write $\varphi(pq)$ as an expression in $p$ and $q$.`,
      answer: "(p-1)*(q-1)",
      variables: ["p", "q"],
      hints: ["Count numbers up to $pq$ that share no factor with $pq$."],
      solution: md`Of the $pq$ numbers up to $pq$, $q$ are multiples of $p$ and $p$ are multiples of $q$, and $pq$ itself is counted twice. So $\varphi = pq - p - q + 1 = (p-1)(q-1)$.`,
    },
    {
      id: "rsa-cryptography-security",
      kind: "choice",
      level: 2,
      prompt: md`What is the safety of RSA based on?`,
      options: [
        "A proof that factoring is impossible",
        "The belief that nobody can factor a huge product of two primes quickly",
        "Keeping the public key hidden",
        "Using a short modulus",
      ],
      correct: 1,
      hints: ["Has factoring been proved hard?"],
      solution: md`No proof is known. RSA is trusted because, in spite of much effort, no fast factoring method is known for ordinary computers.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Modulus and totient", tex: "n = pq,\\qquad \\varphi(n) = (p-1)(q-1)" },
      { name: "Key relation", tex: "e\\,d \\equiv 1 \\pmod{\\varphi(n)}" },
      { name: "Encrypt / decrypt", tex: "c = m^{e} \\bmod n,\\qquad m = c^{d} \\bmod n" },
      { name: "Euler's theorem", tex: "\\gcd(m,n)=1 \\Rightarrow m^{\\varphi(n)} \\equiv 1 \\pmod n" },
    ],
    keyIdeas: [
      "Public key $(n, e)$ locks; private key $d$ unlocks.",
      "Multiplying two primes is easy; recovering them from the product is believed hard.",
      "Decryption works because $ed = 1 + k\\varphi(n)$ and Euler's theorem.",
    ],
    pitfalls: [
      "No one has proved that factoring is hard; the safety rests on that belief.",
      "Toy examples with small primes are not secure, and real RSA needs random padding.",
    ],
  },
  glossary: [
    { term: "public-key cryptography", plain: "A way of keeping messages secret using one key to lock them and a different key to unlock them.", definition: "Encryption in which the encryption key can be published while the decryption key stays private.", origin: "Introduced by Diffie and Hellman in 1976; earlier secret work at GCHQ by Ellis, Cocks and Williamson." },
    { term: "RSA", plain: "A public-key method that is safe because multiplying primes is easy but factoring the product is hard.", definition: "The public-key system using $n = pq$, a public exponent $e$ and a private exponent $d$ with $ed \\equiv 1 \\pmod{\\varphi(n)}$.", origin: "Named for Rivest, Shamir and Adleman, 1977." },
    { term: "totient", plain: "For a whole number n, the count of numbers up to n that share no factor with n.", definition: "Euler's function $\\varphi(n)$, the number of integers from 1 to $n$ coprime to $n$.", etymology: "From Latin totiens, 'so many times'; the word was coined by Sylvester.", origin: "Euler studied the function in the 1700s; Sylvester named it 'totient' in the 1880s." },
    { term: "RSA modulus", plain: "The size of the clock in clock arithmetic, the number after which counting wraps around.", definition: "The number $n$ in a congruence $a \\equiv b \\pmod n$.", etymology: "Latin modulus, 'a small measure'.", origin: "The modern notation $\\equiv \\pmod n$ comes from Gauss's Disquisitiones Arithmeticae (1801)." },
  ],
});
