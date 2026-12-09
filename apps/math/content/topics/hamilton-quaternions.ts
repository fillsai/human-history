import { defineTopic, md } from "./_h";

export default defineTopic({
  id: "hamilton-quaternions",
  title: "Quaternions",
  strand: "algebra",
  era: "enlightenment",
  year: 1843,
  yearNote: "Hamilton, 16 October 1843.",
  origin: "William Rowan Hamilton",
  prerequisites: ["complex-numbers"],
  difficulty: 4,
  summary: "A four-dimensional number system.",
  minutes: 30,
  objectives: [
    "Explain how quaternions extend complex numbers and why the order of multiplication matters.",
    "Compute products, norms and conjugates of quaternions using $i^2=j^2=k^2=ijk=-1$.",
    "Use a unit quaternion to describe a rotation in three-dimensional space.",
  ],
  lesson: md`
> **In simple words.** Complex numbers have two parts and describe turns in a flat plane. Hamilton wanted numbers for turns in space. He found that four parts work, and the result is the quaternions. Their strange feature is that $ij$ and $ji$ are not the same.

## From turns in a plane to turns in space

A complex number $a + bi$ has two parts. Multiplying by it turns the plane and stretches it. That is why complex numbers are good for describing rotations in a flat plane.

In the 1830s and 1840s, William Rowan Hamilton, an Irish mathematician, wanted the same kind of number for three-dimensional space. He looked for numbers with three parts, such as $a + bi + cj$, that could be added, multiplied and divided with the usual rules. For years he failed. There is a reason: with three parts, those rules cannot all hold.

Hamilton's breakthrough was to use **four** parts. A quaternion is a number

$$q = a + b\,i + c\,j + d\,k,$$

where $a, b, c, d$ are ordinary real numbers. The word comes from Latin for "four at a time". The part $a$ is called the real part. The part $b\,i + c\,j + d\,k$ is the vector part, because it looks like a point in space.

## The rules

Hamilton's rules for the three new units are

$$i^2 = j^2 = k^2 = ijk = -1.$$

From these you can work out how every pair multiplies:

$$ij = k,\quad jk = i,\quad ki = j,\qquad ji = -k,\quad kj = -i,\quad ik = -j.$$

Look at the first and last rows. $ij = k$ but $ji = -k$. So **the order of multiplication matters.** Multiplication that depends on order is called non-commutative. This is the big difference from ordinary numbers, where $3 \times 5 = 5 \times 3$.

Everything else works as you expect. Addition is simple: add part by part. Multiplication uses the rules above, and it is associative, meaning $(pq)r = p(qr)$.

## A worked example

Multiply $(1 + 2i)(3j + k)$. Expand each pair of terms, keeping the left factor on the left:

$$1\cdot 3j + 1\cdot k + 2i\cdot 3j + 2i \cdot k = 3j + k + 6\,ij + 2\,ik.$$

Now use $ij = k$ and $ik = -j$:

$$3j + k + 6k - 2j = j + 7k.$$

Swap the order: $(3j + k)(1 + 2i) = 3j + 6\,ji + k + 2\,ki = 3j - 6k + k + 2j = 5j - 5k$.

The two answers differ, $j + 7k$ against $5j - 5k$. Order matters.

## Size, conjugate and inverse

The **conjugate** of $q = a + bi + cj + dk$ flips the sign of the vector part: $\bar q = a - bi - cj - dk$. Multiply a quaternion by its conjugate and the vector parts cancel:

$$q\,\bar q = a^2 + b^2 + c^2 + d^2.$$

The square root of this is the **size** (or norm) of $q$, written $|q|$. For example $q = 1 + 2i + 2j + 4k$ has $|q|^2 = 1 + 4 + 4 + 16 = 25$, so $|q| = 5$.

Sizes multiply: $|pq| = |p|\,|q|$. This lets you divide. Any nonzero quaternion has an inverse, $q^{-1} = \bar q / |q|^2$. So you can divide by any quaternion except $0$, though you must say whether you multiply on the left or on the right.

## Turning things in space

A **unit quaternion** has size 1. To turn space by an angle $\theta$ around a line pointing in the direction of a unit vector $u$, use

$$q = \cos\tfrac\theta2 + \sin\tfrac\theta2\,u.$$

To rotate a point $v$ (written as a pure vector quaternion), compute $q\,v\,q^{-1}$. Notice the half angle: for a turn of $90^\circ$ the real part is $\cos 45^\circ$.

Example: rotate $i$ by $90^\circ$ around $k$. Here $q = \tfrac{1}{\sqrt2}(1 + k)$ and $q^{-1} = \tfrac{1}{\sqrt2}(1 - k)$. Then

$$q\,i\,q^{-1} = \tfrac12 (1+k)\,i\,(1-k) = \tfrac12 (i + j)(1 - k) = \tfrac12 (i + j + j - i) = j.$$

So $i$ is turned into $j$, which is exactly a quarter turn about the $k$ axis.

> **Try it.** Hold a book flat. Turn it a quarter turn forward (top edge away from you), then a quarter turn to the left. Now start again and do the two turns in the other order. The book ends up in different positions. Turns in space do not commute, and neither do quaternions.

Today, quaternions are used in computer graphics, video games, robots and spacecraft. They store a rotation with four numbers, avoid a problem called gimbal lock, and make it easy to blend smoothly between two orientations.

:::detailed
### A closer look

**The story of 16 October 1843.** According to Hamilton's own later letters, the key idea came to him on 16 October 1843, while he walked with his wife along the Royal Canal in Dublin toward a meeting of the Royal Irish Academy. He wrote that he scratched the formula $i^2 = j^2 = k^2 = ijk = -1$ into a stone of Broome Bridge. The carving did not last. A plaque there now marks the event. This account comes from Hamilton himself, written some years afterwards, so details may be remembered imperfectly.

**Why four, not three.** The real numbers, the complex numbers and the quaternions are the only finite-dimensional associative division algebras over the real numbers (Frobenius, 1878). Division here means every nonzero element has an inverse. Hurwitz (1898) showed the norm rule $|pq| = |p||q|$ with real coordinates only works in dimensions 1, 2, 4 and 8. The case of dimension 8, the octonions, loses associativity.

**Norm identity.** The rule $|pq|^2 = |p|^2|q|^2$ amounts to Euler's four-square identity: $(a^2+b^2+c^2+d^2)(w^2+x^2+y^2+z^2)$ is again a sum of four squares. Euler found it long before Hamilton, in 1748.

**Rotations.** Let $q$ be a unit quaternion. The map $v \mapsto q v q^{-1}$ sends pure vectors to pure vectors and preserves lengths and the angles between them, so it is a rotation. Writing $q = \cos\tfrac\theta2 + \sin\tfrac\theta2\,u$, the rotation is by angle $\theta$ about the axis $u$. Both $q$ and $-q$ give the same rotation, so unit quaternions form a double cover of the group of rotations of space. Composing rotations corresponds to multiplying quaternions, with the order mattering. Olinde Rodrigues described closely related parameters for composing rotations in 1840, before Hamilton.

**Lasting effects.** Hamilton introduced the terms *scalar* and *vector*. Later, Gibbs and Heaviside extracted the dot and cross products from the quaternion product to make vector analysis, which replaced quaternions in most physics. The cross product of two pure vectors $u, v$ is the vector part of $uv$, and minus the dot product is its real part.
:::

## Quick check

1. What is $ji$ in terms of $k$? ||| $ji = -k$, the opposite of $ij = k$.
2. Find $|q|$ for $q = 2 + 2i + 4j + 5k$. ||| $|q|^2 = 4 + 4 + 16 + 25 = 49$, so $|q| = 7$.
3. On what date did Hamilton say the idea for quaternions came to him? ||| 16 October 1843, as he recalled it in later letters.
`,
  problems: [
    {
      id: "hamilton-quaternions-ji",
      kind: "choice",
      level: 1,
      prompt: md`Given $ij = k$, what is $ji$?`,
      options: ["$k$", "$-1$", "$-k$", "$0$"],
      correct: 2,
      hints: ["Multiplication of quaternions depends on order."],
      solution: md`From $i^2=j^2=k^2=ijk=-1$ one finds $ji = -k$. The units anticommute: swapping the order changes the sign.`,
    },
    {
      id: "hamilton-quaternions-norm",
      kind: "numeric",
      level: 1,
      prompt: md`Find $|q|$ for $q = 1 + 2i + 2j + 4k$.`,
      answer: 5,
      hints: ["$|q|^2 = a^2+b^2+c^2+d^2$."],
      solution: md`$|q|^2 = 1 + 4 + 4 + 16 = 25$, so $|q| = 5$.`,
    },
    {
      id: "hamilton-quaternions-product",
      kind: "numeric",
      level: 2,
      prompt: md`Expand $(1 + 2i)(3j + k)$. What is the coefficient of $k$ in the answer?`,
      answer: 7,
      hints: ["Use $ij = k$ and $ik = -j$.", "Expand: $3j + k + 6\\,ij + 2\\,ik$."],
      solution: md`$(1+2i)(3j+k) = 3j + k + 6k - 2j = j + 7k$. The coefficient of $k$ is $7$.`,
    },
    {
      id: "hamilton-quaternions-order",
      kind: "numeric",
      level: 3,
      prompt: md`Now multiply in the other order: $(3j + k)(1 + 2i)$. What is the coefficient of $k$?`,
      answer: -5,
      hints: ["Use $ji = -k$ and $ki = j$.", "Expand: $3j + 6\\,ji + k + 2\\,ki$."],
      solution: md`$3j + 6(-k) + k + 2j = 5j - 5k$. The coefficient of $k$ is $-5$, different from the $7$ in the other order.`,
    },
    {
      id: "hamilton-quaternions-norm-sym",
      kind: "symbolic",
      level: 2,
      prompt: md`For $q = a + bi + cj + dk$, write $q\,\bar q$ (a real number) in terms of $a, b, c, d$.`,
      answer: "a^2+b^2+c^2+d^2",
      variables: ["a", "b", "c", "d"],
      hints: ["The conjugate flips the signs of $b, c, d$.", "Cross terms cancel in pairs."],
      solution: md`$q\bar q = a^2 + b^2 + c^2 + d^2$, which is $|q|^2$. For example, the $ij$ and $ji$ terms cancel because $ij = -ji$.`,
    },
    {
      id: "hamilton-quaternions-rotation",
      kind: "numeric",
      level: 2,
      prompt: md`A unit quaternion $q = \cos\tfrac\theta2 + \sin\tfrac\theta2\,u$ describes a rotation by angle $\theta$. What is its real part when $\theta = 120^\circ$?`,
      answer: 0.5,
      hints: ["Use the half angle."],
      solution: md`The real part is $\cos(120^\circ/2) = \cos 60^\circ = 0.5$.`,
    },
    {
      id: "hamilton-quaternions-why",
      kind: "choice",
      level: 3,
      prompt: md`Which statement about quaternion multiplication is true?`,
      options: [
        "It is commutative, like ordinary numbers.",
        "It is associative, but $pq$ and $qp$ can differ.",
        "It is neither associative nor commutative.",
        "Every nonzero quaternion fails to have an inverse.",
      ],
      correct: 1,
      hints: ["Think of the book turns, and recall $(pq)r = p(qr)$."],
      solution: md`Quaternion multiplication is associative, but not commutative: $ij = k$ while $ji = -k$. Every nonzero quaternion has an inverse $\bar q/|q|^2$. Failing associativity happens only for the next system, the octonions.`,
    },
  ],
  sheet: {
    formulas: [
      { name: "Quaternion", tex: "q = a + bi + cj + dk" },
      { name: "Hamilton's rule", tex: "i^2 = j^2 = k^2 = ijk = -1" },
      { name: "Products of units", tex: "ij=k,\\ jk=i,\\ ki=j,\\ ji=-k,\\ kj=-i,\\ ik=-j" },
      { name: "Norm and inverse", tex: "q\\bar q = a^2+b^2+c^2+d^2,\\quad q^{-1} = \\bar q / |q|^2" },
      { name: "Rotation by a unit quaternion", tex: "v \\mapsto q v q^{-1},\\quad q = \\cos\\tfrac\\theta2 + \\sin\\tfrac\\theta2\\,u" },
    ],
    keyIdeas: [
      "Quaternions have one real part and three imaginary units i, j, k, and extend complex numbers.",
      "Multiplication is associative but not commutative: ij = k, ji = -k.",
      "Unit quaternions represent 3D rotations, using the half angle; q and -q give the same rotation.",
    ],
    pitfalls: [
      "Do not swap the order of factors: pq is generally not qp.",
      "The rotation angle is theta but the quaternion uses theta/2.",
    ],
  },
  glossary: [
    { term: "quaternion", plain: "A number with one real part and three imaginary parts, written a + bi + cj + dk.", definition: "An element of the four-dimensional algebra over the reals with $i^2=j^2=k^2=ijk=-1$.", etymology: "From Latin quaterni, 'four at a time'.", origin: "Discovered and named by William Rowan Hamilton, 16 October 1843, according to his own account." },
    { term: "non-commutative", plain: "A kind of multiplication where swapping the order of the two things changes the answer.", definition: "An operation for which $xy \\neq yx$ for some $x, y$.", etymology: "Latin commutare, 'to change completely' (com- + mutare, 'to change').", origin: "The term 'commutative' is credited to François-Joseph Servois (1814)." },
    { term: "unit quaternion", plain: "A quaternion of size 1, used to describe a rotation in space.", definition: "A quaternion $q$ with $|q|=1$; $v \\mapsto q v q^{-1}$ is a rotation of three-dimensional space.", etymology: "Unit from Latin unitas, 'oneness'." },
    { term: "quaternion conjugate", plain: "The quaternion you get by flipping the signs of its three imaginary parts.", definition: "For $q = a+bi+cj+dk$, the conjugate is $\\bar q = a - bi - cj - dk$.", etymology: "Latin coniugare, 'to join together, yoke'." },
  ],
});
