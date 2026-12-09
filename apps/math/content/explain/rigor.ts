import type { ExplainMap } from "@/lib/schema";

export const RIGOR: ExplainMap = {
  "group-theory": {
    inSimpleWords:
      "A group is a collection of moves that you can do one after another. Every move can be undone, and doing nothing counts as a move. Turning a square by a quarter turn is one such move, and the four turns together form a group. Group theory studies what all such collections have in common, whatever they are made of.",
    analogy:
      "Think of the moves you can make on a Rubik's cube. Any move can be reversed, and two moves in a row give another move.",
    whyItMattered:
      "Galois had used the symmetries of equations in 1832 to show why some equations cannot be solved by a formula. Cayley's abstract definition in 1854 let people study the idea of symmetry by itself, apart from equations.",
    whatItUnlocks: ["rings-and-ideals", "lie-groups", "fundamental-group", "finite-simple-groups"],
    commonConfusion:
      "People think a group has to be about shapes or turning things. In fact numbers on a clock, whole numbers with addition, and shuffles of cards are all groups too.",
    tryIt:
      "Picture a clock with only four hours, 0, 1, 2 and 3, where 4 counts as 0. Which move undoes moving forward 3 hours? (Answer: moving forward 1 hour, since 3 + 1 = 4, which is back at 0.)",
  },

  "riemann-integral": {
    inSimpleWords:
      "An integral (the exact area under a curve) can be found by cutting that area into thin strips. You add up the strips, then make them thinner and thinner. If the total settles on one number whatever way you cut, that number is the area. Riemann turned this picture into a precise rule that says exactly when it works.",
    analogy:
      "It is like measuring a hilly field by laying down many narrow boards side by side and adding up their areas. Thinner boards fit the hills more closely.",
    whyItMattered:
      "Mathematicians had used areas under curves for almost two centuries, but they had no clear rule for which functions have an area at all. Riemann's definition gave one, so arguments about wild functions could be settled.",
    whatItUnlocks: ["lebesgue-measure"],
    commonConfusion:
      "Many people think every function has an area under it. Some very jagged functions fail the strip test, which is why later mathematicians built a stronger method.",
    tryIt:
      "Take the straight line y = x from x = 0 to x = 4. The area under it is a triangle. What is that area? (Answer: 8, because half of 4 times 4 is 8.)",
  },

  "riemannian-geometry": {
    inSimpleWords:
      "Riemannian geometry studies curved spaces of any size, from a bent surface to spaces with many directions. At every point you are given a rule for measuring small distances. From that rule alone you can work out lengths, angles and how much the space curves. You never need to step outside the space to look at it from above.",
    analogy:
      "Imagine an ant living on a ball. It can find out the ball is curved just by walking and measuring, without ever seeing the ball from outside.",
    whyItMattered:
      "Gauss had shown that a surface has a curvature that its own inhabitants can measure. Riemann's lecture of 1854 pushed this to spaces of any number of dimensions, which later gave Einstein the right setting for gravity.",
    whatItUnlocks: ["tensor-calculus", "differential-topology", "poincare-conjecture"],
    commonConfusion:
      "People think a curved space must sit inside a bigger flat space to curve. Curvature can be measured from inside, so no outside is needed.",
    tryIt:
      "Start at the North Pole and walk straight down to the equator. Turn left a right angle, walk a quarter of the way round the equator, turn left a right angle again and walk straight back to the pole. How many degrees are the angles of this triangle in total? (Answer: 270, since there are three right angles of 90 each.)",
  },

  "matrices-linear-algebra": {
    inSimpleWords:
      "A matrix (a rectangular grid of numbers) is treated as a single object that you can add and multiply. A grid can stand for a whole set of equations, or for an action such as turning or stretching a picture. Multiplying two grids gives the grid for doing one action after the other. Cayley wrote down the rules for this arithmetic in 1858.",
    analogy:
      "A grid of numbers is like a recipe card for transforming things. Multiplying two cards gives a card that does both steps in a row.",
    whyItMattered:
      "People solving many equations at once, and describing changes of position, were juggling tables of numbers. Cayley's memoir gave those tables their own algebra, so one short formula could replace pages of working.",
    whatItUnlocks: ["eigenvalues-diagonalization", "vector-spaces", "markov-chains", "backpropagation", "linear-programming"],
    commonConfusion:
      "Grids do not multiply like ordinary numbers, because the order matters. Doing a turn and then a stretch usually gives a different result from a stretch and then a turn.",
    tryIt:
      "Take the grid with first row 1 2 and second row 3 4, and apply it to the pair (1, 1) by multiplying each row with the pair and adding. What pair do you get? (Answer: (3, 7), since 1 + 2 = 3 and 3 + 4 = 7.)",
  },

  "topology-surfaces": {
    inSimpleWords:
      "In 1858 Möbius and Listing each found a surface with only one side. You make it by taking a paper strip, giving one end a half twist, and gluing the ends together. An ant walking along it ends up on both sides of the paper without crossing an edge. This was an early step in topology (the study of shape that ignores exact size and bending).",
    analogy:
      "A rubber band can be stretched into many shapes while staying one loop. Topology cares about what survives stretching, not about exact lengths.",
    whyItMattered:
      "Earlier geometry was all about measuring lengths and angles. The one-sided strip showed there are important facts about shape that have nothing to do with measurement.",
    whatItUnlocks: ["fundamental-group", "point-set-topology", "knot-theory"],
    commonConfusion:
      "People think the strip has two edges like an ordinary ribbon. A Möbius strip has just one edge and one side, which you can check by tracing along it with a finger.",
    tryIt:
      "Make a Möbius strip from paper and cut it all the way along the middle line. How many separate loops do you get? (Answer: one loop, not two, and it is twice as long.)",
  },

  "riemann-zeta": {
    inSimpleWords:
      "Add up 1 plus 1/2 to a power, plus 1/3 to the same power, and so on forever. The answer depends on the power you choose, and that rule is the zeta function. Euler saw that it can be rewritten using only prime numbers. Riemann in 1859 allowed the power to be stranger kinds of numbers, and found that the points where the function equals zero control how the primes are spread.",
    analogy:
      "The function is like a musical chord whose hidden notes are the primes. Where the chord goes silent tells you how the notes are arranged.",
    whyItMattered:
      "People had long wanted to know how often primes appear among the whole numbers. Riemann tied that question to a function whose zeros can be studied with strong tools.",
    whatItUnlocks: ["prime-number-theorem"],
    commonConfusion:
      "The famous Riemann hypothesis is not the function itself. It is Riemann's guess that all its interesting zeros lie on one straight line, a guess that has resisted proof for over a century and a half.",
    tryIt:
      "Euler's rewrite uses one piece for each prime. For the prime 2 and power 1 that piece is 1 + 1/2 + 1/4 + 1/8 and so on, using only powers of 2. What does it add up to? (Answer: 2.)",
  },

  "epsilon-delta": {
    inSimpleWords:
      "Saying a function gets close to a value needs care. Weierstrass turned it into a challenge game. You name any small error size, written with the Greek letter ε (epsilon, meaning a small gap). I must then find how close the input has to be so the output stays within your error. If I can always win, the limit is real.",
    analogy:
      "It is like a quality inspector who says the part must be within one hair of the right size. The factory must then show how precisely the machine has to be set.",
    whyItMattered:
      "Early calculus talked about quantities that were almost zero but not quite, and critics found this hard to defend. Weierstrass' lectures from around 1861 replaced that talk with plain statements about numbers, building on Cauchy's earlier wording.",
    whatItUnlocks: ["real-numbers-dedekind", "metric-spaces"],
    commonConfusion:
      "People think the game says the function reaches the limit value. It only says the output can be made as close as you like, not that it ever lands there.",
    tryIt:
      "Take the function 2x near x = 3, where the output approaches 6. You demand the output within 0.1 of 6. How close must x be to 3? (Answer: within 0.05, since doubling 0.05 gives 0.1.)",
  },

  "eigenvalues-diagonalization": {
    inSimpleWords:
      "A grid of numbers can turn, stretch and slant a picture all at once. Yet for many grids there are special directions where the action is only a stretch. The stretch factor in such a direction is called an eigenvalue. Once you know these directions, a complicated action breaks into simple stretches along each one.",
    analogy:
      "Pull on a rubber sheet from the sides. Most lines on it get tilted, but the lines along the pull stay pointing the same way and only get longer.",
    whyItMattered:
      "Cauchy met these special numbers in 1829 while studying the motion of objects, and Jordan worked out the full theory by 1870. They show up whenever you want to know how a system behaves after many repeated steps.",
    whatItUnlocks: ["inner-product-spaces"],
    commonConfusion:
      "People think every direction must be special for the idea to work. Only a few directions are special, and finding them is the whole point.",
    tryIt:
      "An action sends every point (x, y) to (3x, 2y). Where does the point (0, 5) go, and by what factor is it stretched? (Answer: to (0, 10), a stretch by 2.)",
  },

  "algebraic-number-theory": {
    inSimpleWords:
      "Whole numbers split into primes in exactly one way. In larger number systems, such as numbers of the form a + b times the square root of −5, that can fail. There the number 6 splits in two different ways. Kummer and Dedekind fixed this by working with whole collections of numbers instead of single numbers, which restored unique splitting.",
    analogy:
      "Imagine building a wall from bricks and finding two different sets of bricks that make the same wall. The fix is to look at the pattern of bricks, not individual bricks.",
    whyItMattered:
      "Kummer was trying to attack Fermat's equation in the 1840s when he found that unique factoring breaks down. His ideal numbers of 1847 and Dedekind's ideals of 1871 repaired the damage.",
    whatItUnlocks: ["fermat-last-theorem"],
    commonConfusion:
      "People think unique prime factoring is true for every kind of number. It holds for the whole numbers but can fail in other systems.",
    tryIt:
      "In the system with numbers a + b√−5, multiply (1 + √−5) by (1 − √−5). (Answer: 6, because 1 minus −5 is 6, so 6 equals both 2 × 3 and this product.)",
  },

  "rings-and-ideals": {
    inSimpleWords:
      "A ring is a number system where you can add, subtract and multiply, but you may not be able to divide. The whole numbers are the standard example. Dedekind's ideals are special collections inside a ring, such as all multiples of 3. Add two members, or multiply one by anything in the ring, and you stay inside the collection.",
    analogy:
      "A ring is like a kitchen with only three tools: add, subtract and multiply. An ideal is a shelf that you can never leave using those tools.",
    whyItMattered:
      "Kummer in 1847 and Dedekind in 1871 needed a way to repair broken factoring in new number systems. The word ring itself was introduced later by Hilbert, in 1897.",
    whatItUnlocks: ["algebraic-number-theory", "fields-and-extensions", "modules-noether", "algebraic-geometry"],
    commonConfusion:
      "People expect division to work in every ring. In the whole numbers you cannot divide 1 by 2 and stay inside, and that is perfectly normal.",
    tryIt:
      "Take the multiples of 3, like 12 and 21. Is 12 + 21 a multiple of 3, and is 12 × 50? (Answer: yes to both, since 33 = 3 × 11 and 600 = 3 × 200.)",
  },

  "real-numbers-dedekind": {
    inSimpleWords:
      "Numbers like the square root of 2 are irrational (not equal to any fraction), yet we use them as if they were obviously there. In 1872 Dedekind and Cantor each built them from fractions alone. Dedekind cut all fractions into a lower group and an upper group, and the cut itself is the number. Cantor used lists of fractions that crowd closer and closer together.",
    analogy:
      "Fractions are like the marks on a ruler, with tiny gaps between the marks. A cut is a knife slid through the gap, and the knife position is the new number.",
    whyItMattered:
      "After Weierstrass cleaned up limits, the number line itself still rested on intuition. Building it from fractions meant the whole of calculus could stand on firm ground.",
    whatItUnlocks: ["cantor-set-theory"],
    commonConfusion:
      "People think the gap at the square root of 2 is a trick of drawing. The fractions truly have a hole there, and cuts fill it.",
    tryIt:
      "Cut the fractions for the square root of 2: a fraction goes in the lower group when its square is less than 2. Which group do 7/5 and 3/2 go in? (Answer: 7/5 is lower, since its square is 1.96, and 3/2 is upper, since its square is 2.25.)",
  },

  "lie-groups": {
    inSimpleWords:
      "A Lie group is a group of moves that change smoothly, like turning a wheel by any angle rather than in fixed clicks. Because the moves are smooth, you can study them using tiny nudges near doing nothing. Those tiny nudges form a structure called a Lie algebra. It is much easier to handle and still tells you most of the story.",
    analogy:
      "A light switch has two states, but a dimmer dial has endless settings. Lie groups are the dials.",
    whyItMattered:
      "Around 1873 Sophus Lie was studying the symmetries of equations that describe change, hoping for a method like the one Galois had found for ordinary equations. His smooth symmetries later became central to physics.",
    whatItUnlocks: ["langlands-program", "finite-simple-groups"],
    commonConfusion:
      "People think these are only about rotations. Rotations are the best known case, but stretches, slides and many other smooth moves form Lie groups.",
    tryIt:
      "Turn a wheel by 100 degrees and then by 270 degrees. What single turn gives the same final position? (Answer: 10 degrees, because 370 minus a full turn of 360 is 10.)",
  },

  "cantor-set-theory": {
    inSimpleWords:
      "To compare two collections, you do not need to count. You just try to pair them off one for one. By this test, the whole numbers and the even numbers are the same size, even though the evens look like only half. In 1874 Cantor proved that the real numbers cannot be paired off with the whole numbers, so some infinities are bigger than others.",
    analogy:
      "A theatre where every seat is taken and nobody stands has as many people as seats, without counting either. Cantor used pairing the same way for endless collections.",
    whyItMattered:
      "Mathematicians had avoided completed infinities since the Greeks. Cantor showed they could be handled with care, and that they come in different sizes.",
    whatItUnlocks: ["transfinite-numbers", "russell-paradox", "lebesgue-measure", "turing-machines"],
    commonConfusion:
      "People think all infinities are the same, or that a part must be smaller than the whole. For endless collections, a part can match the whole exactly.",
    tryIt:
      "Pair each whole number n with the even number 2n. Which whole number is paired with the even number 84? (Answer: 42.)",
  },

  "frege-predicate-logic": {
    inSimpleWords:
      "Frege's 1879 book gave logic a full written language. Its key new tools are the words 'for every' and 'there is', known as quantifiers. They can be stacked, so you can say that every number has a bigger one. With a fixed list of rules for writing proofs, a proof could be checked step by step like a sum.",
    analogy:
      "Older logic was like a short phrasebook with ready-made sentences. Frege's logic is a full grammar that lets you build new sentences.",
    whyItMattered:
      "Aristotle's logic could handle statements like 'all men are mortal', but not the layered statements found in real mathematics. Frege wanted mathematics to rest on logic with no gaps.",
    whatItUnlocks: ["russell-paradox", "lambda-calculus", "model-theory", "turing-machines"],
    commonConfusion:
      "People think swapping 'for every' and 'there is' changes nothing. It changes everything: 'everyone has a mother' is true, but 'someone is everyone's mother' is false.",
    tryIt:
      "Is it true that for every whole number n there is a whole number bigger than n? Is it true that there is one whole number bigger than every whole number? (Answer: the first is true, the second is false.)",
  },

  "regression-correlation": {
    inSimpleWords:
      "Regression draws the best straight line through a cloud of data points, so you can predict one thing from another. Correlation is a single number between −1 and 1 that tells you how tightly the points hug a line. A value near 1 means they rise together, and near −1 means one falls as the other rises. Galton found these ideas in 1886 while studying heights of parents and children.",
    analogy:
      "It is like laying a stick on a scatter of pebbles so that it passes as close to all of them as possible.",
    whyItMattered:
      "Galton noticed that very tall parents tended to have children who were tall but closer to average. He wanted a way to describe and measure that pull toward the middle.",
    whatItUnlocks: ["fisher-inference"],
    commonConfusion:
      "A high correlation does not show that one thing causes the other. Ice cream sales and sunburns rise together because both depend on hot weather.",
    tryIt:
      "Three points are (1, 2), (2, 4) and (3, 6). They sit exactly on one rising line. What is the slope of that line, and what is the correlation? (Answer: slope 2 and correlation 1.)",
  },

  "vector-spaces": {
    inSimpleWords:
      "A vector space is any collection of things that you can add together and stretch by a number. The sums and stretches have to follow the usual fair rules, like order not mattering for addition. Arrows, lists of numbers and even sound waves all qualify. Once you prove something for the general rules, it holds for every one of them.",
    analogy:
      "Think of recipes as lists of amounts. You can combine two recipes by adding amounts, or double one by doubling each amount.",
    whyItMattered:
      "Grassmann had worked out these ideas in 1844, but few could follow him. Peano wrote the rules down clearly in 1888, which let mathematicians use one theory for many different kinds of objects.",
    whatItUnlocks: ["tensor-calculus", "inner-product-spaces"],
    commonConfusion:
      "People think a vector must be an arrow. Anything that obeys the adding and stretching rules counts, including whole functions.",
    tryIt:
      "Add the pairs (2, 1) and (1, 3), then double the result. What do you get? (Answer: (6, 8), since the sum is (3, 4).)",
  },

  "peano-axioms": {
    inSimpleWords:
      "Peano's axioms (starting rules accepted without proof) describe the counting numbers using almost nothing. There is a first number. Every number has exactly one next number, and different numbers have different next numbers. The first number is never a next number. The last rule says that if something is true for the first number and passes from each number to the next, it is true for all.",
    analogy:
      "It is like a line of dominoes. The first one falls, and each one knocks over the next, so all of them fall.",
    whyItMattered:
      "By the late 1800s mathematicians wanted to know what ordinary arithmetic truly depends on. Peano in 1889, and Dedekind a year earlier with a similar set, boiled it down to a few plain rules.",
    whatItUnlocks: ["goedel-incompleteness"],
    commonConfusion:
      "People think the rules are only a fancy way to list 1, 2, 3. They are a precise starting point from which sums and products are defined and proved.",
    tryIt:
      "Use only the rules a + 0 = a and a + next(b) = next(a + b). What is 3 + 2? (Answer: next(next(3)), which is 5.)",
  },

  "fields-and-extensions": {
    inSimpleWords:
      "A field is a number system where you can add, subtract, multiply and divide by anything except zero. Fractions form a field, and so do real numbers. A field extension makes a bigger field by adding a new number, such as the square root of 2. The new field then holds every number of the form a + b√2 with a and b fractions.",
    analogy:
      "A field is a full toolbox with all four tools. An extension is adding a new tool and then making everything that tool and the old ones can build.",
    whyItMattered:
      "Galois' work on equations was really about how fields sit inside bigger fields. Weber in 1893 gave the clean definition, after Dedekind had used fields since 1871.",
    whatItUnlocks: ["elliptic-curves", "algebraic-geometry"],
    commonConfusion:
      "People think whole numbers form a field. They do not, because you cannot divide 1 by 2 and stay among the whole numbers.",
    tryIt:
      "On a clock with 5 hours, where 5 counts as 0, division still works. Which number times 2 gives 1? (Answer: 3, since 2 × 3 = 6, which is 1 on this clock.)",
  },

  "fundamental-group": {
    inSimpleWords:
      "Poincaré's idea is to study a shape by walking loops on it. On a sphere every loop can be pulled tight to a point. On a donut, a loop through the hole cannot. Loops can be joined one after another and reversed, so they form a group, and that group tells shapes apart.",
    analogy:
      "Picture a rubber band around a pole. You can slide it but never lift it off, while a rubber band on a flat table slips away easily.",
    whyItMattered:
      "In 1895 Poincaré wanted tools to tell shapes apart that could not be told apart by lengths or angles. Turning loops into algebra gave him a strong test.",
    whatItUnlocks: ["homology", "poincare-conjecture"],
    commonConfusion:
      "People think the group only counts holes. It records how loops combine, which holds more information than a simple count.",
    tryIt:
      "Walk twice around a circle clockwise, then once back anticlockwise. What is the net result? (Answer: one trip clockwise, since 2 − 1 = 1.)",
  },

  "transfinite-numbers": {
    inSimpleWords:
      "Cantor gave two kinds of numbers for infinite collections. Cardinals tell you how big a collection is, and ordinals (numbers that say where something sits in a line) tell you its order. After all the counting numbers 1, 2, 3 and so on, he put a first infinite number, written ω. Then comes ω + 1, and the numbers keep going.",
    analogy:
      "Picture a never-ending queue. Cardinals ask how many people are in it, and ordinals ask who is in what place, even after the endless first part.",
    whyItMattered:
      "Cantor developed his ordinals by 1883 and set out the full theory in his writings of 1895 and 1897. He needed a way to talk about and compare endless collections without confusion.",
    whatItUnlocks: [],
    commonConfusion:
      "People think infinity is a single idea. Cantor showed there are many different infinite sizes, and also many infinite positions in a line.",
    tryIt:
      "A hotel has rooms 1, 2, 3 and so on forever, all full. A new guest arrives. How can you make room? (Answer: move everyone from room n to room n + 1, which frees room 1.)",
  },

  "prime-number-theorem": {
    inSimpleWords:
      "Primes get rarer as numbers grow, but they never stop. The prime number theorem (a fact that has been proved) says exactly how fast they thin out. The count of primes up to N is close to N divided by ln N. Here ln N is the natural logarithm (a slowly growing number that is about 4.6 when N is 100).",
    analogy:
      "It is like trees thinning out as you climb a mountain. You cannot say where the next tree is, but you can predict how many there are per mile.",
    whyItMattered:
      "Gauss and Legendre guessed this pattern around 1800 from tables of primes. Hadamard and de la Vallée Poussin proved it separately in 1896, using Riemann's zeta function.",
    whatItUnlocks: [],
    commonConfusion:
      "The theorem does not tell you where any prime is. It only describes how many there are on average.",
    tryIt:
      "How many primes are there below 100? The formula 100 divided by 4.6 gives about 22, so it should be close. (Answer: 25.)",
  },

  "hilbert-foundations": {
    inSimpleWords:
      "Euclid's geometry looked perfect for two thousand years, yet it quietly used facts that were never written down. Hilbert's book of 1899 listed a complete set of axioms (starting rules accepted without proof) for geometry. Nothing is left to the pictures. Hilbert then asked whether mathematics as a whole could be shown free of contradictions, a plan announced between 1900 and 1922.",
    analogy:
      "It is like turning a game played by habit into one with a full rulebook, where even obvious moves must be written down.",
    whyItMattered:
      "After the discovery of non-Euclidean geometry, people worried that the old pictures could not be trusted. Hilbert is said to have remarked that the results should still hold if the words point, line and plane were replaced by table, chair and mug.",
    whatItUnlocks: [],
    commonConfusion:
      "People think axioms must be obvious truths. Hilbert treated them as rules of a game, and asked only that they fit together without contradiction.",
    tryIt:
      "One rule says any two different points lie on exactly one line. In a tiny world with three points A, B and C, how many lines are there? (Answer: 3, namely AB, BC and AC.)",
  },

  "chi-squared-test": {
    inSimpleWords:
      "Pearson's test of 1900 asks whether data look like what chance would produce. You compare the counts you saw with the counts you expected. For each group, square the gap and divide by the expected count, then add everything up. A small total fits chance, and a large total suggests something real is going on.",
    analogy:
      "It is like checking a die you suspect is loaded. A few odd rolls mean little, but a long run far from even is suspicious.",
    whyItMattered:
      "Scientists in Pearson's day had tables of counts from experiments and surveys, and no fair way to judge whether differences were more than luck. His test gave a single number to judge by.",
    whatItUnlocks: [],
    commonConfusion:
      "People think a large score proves a specific cause. It only shows the data are unlikely under pure chance, not why.",
    tryIt:
      "A coin is flipped 100 times and you expect 50 heads and 50 tails. You see 60 heads and 40 tails. Add (60 − 50)² / 50 and (40 − 50)² / 50. (Answer: 4, since each part is 2.)",
  },

  "tensor-calculus": {
    inSimpleWords:
      "A tensor is a quantity whose meaning stays the same, whichever way you label the points of space. Its numbers change when you change the labelling, but they change by exact rules. Ricci and Levi-Civita built a system of these rules in 1900. It lets you write a law of nature once, in a form that works everywhere.",
    analogy:
      "A temperature can be written in Celsius or Fahrenheit. The numbers differ but the hotness is the same, and tensors keep track of that kind of change.",
    whyItMattered:
      "Curved spaces have no single natural set of labels. A tool that works in any labelling was exactly what Einstein later needed for general relativity.",
    whatItUnlocks: [],
    commonConfusion:
      "People think a tensor is just a big table of numbers. The table is only how it looks in one labelling, while the tensor is the thing that stays the same.",
    tryIt:
      "A rod is exactly one metre long. What number measures it in centimetres, and is it still the same rod? (Answer: 100, and yes, the rod is the same.)",
  },

  "russell-paradox": {
    inSimpleWords:
      "Naive set theory let you form the collection of all things with any property you liked. Russell asked about the collection of all collections that do not contain themselves. Does it contain itself? If yes, then it should not, and if no, then it should. Both answers are impossible, so the idea of forming any collection is broken.",
    analogy:
      "A village barber shaves exactly those who do not shave themselves. Who shaves the barber?",
    whyItMattered:
      "Frege was building arithmetic on set-like ideas, and Cantor's work depended on sets too. Russell found this problem in 1901 and published it in 1903, which forced everyone to set clear rules for sets.",
    whatItUnlocks: ["zfc-set-theory"],
    commonConfusion:
      "People think it is just a word puzzle. It is a real flaw in a natural rule, and fixing it changed the foundations of mathematics.",
    tryIt:
      "In the barber story, can the barber shave himself? Can he skip himself? (Answer: neither works, so no such barber can exist.)",
  },

  "lebesgue-measure": {
    inSimpleWords:
      "Riemann cuts the area under a curve into thin vertical strips. Lebesgue instead groups the input values by how high the curve is there, then measures how much input gives each height. The groups can be wild, so he needed a way to give length to messy collections of points. This worked for many functions that Riemann's method could not handle.",
    analogy:
      "To count a pile of coins, you can add them in the order they lie, or sort them by type first. Lebesgue chose to sort.",
    whyItMattered:
      "Mathematicians in 1902 faced functions that were too jagged for Riemann's rule, and limits of such functions that behaved badly. Lebesgue's integral (the exact area under a curve, in his new sense) fixed this and later gave probability its base.",
    whatItUnlocks: ["kolmogorov-probability", "distribution-theory"],
    commonConfusion:
      "People think it gives different answers for ordinary functions. For nice functions both methods agree, and Lebesgue's method only adds more cases.",
    tryIt:
      "A pocket holds, in this order, a dime, a quarter, a quarter, a dime and a quarter. Add them in order, then sort into 2 dimes and 3 quarters. What is the total in cents? (Answer: 95 both ways.)",
  },

  "inner-product-spaces": {
    inSimpleWords:
      "The dot product takes two lists of numbers, multiplies them place by place, and adds the results. It lets you define length and angle for lists of any size. If the answer is zero, the two are at right angles. Hilbert and Schmidt used the same idea for whole functions, so shapes and angles work in places we cannot draw.",
    analogy:
      "It is like a shadow check. The dot product tells you how much of one arrow falls along another.",
    whyItMattered:
      "Hilbert and Schmidt, between 1904 and 1907, were solving problems about functions and needed geometry for them. The general definition came later, in 1929, from von Neumann.",
    whatItUnlocks: ["hilbert-spaces"],
    commonConfusion:
      "People think right angles only make sense in two or three dimensions. The dot product gives the idea a meaning for lists of any length.",
    tryIt:
      "Take the pairs (3, 4) and (4, −3). Multiply place by place and add. What do you get, and what does it say about the angle? (Answer: 0, so they are at a right angle.)",
  },

  "markov-chains": {
    inSimpleWords:
      "A Markov chain is a process that moves between states, where the next state depends only on the present one. The past beyond today does not matter. You write the chances of each move in a table. By multiplying that table with itself you can get the chances after many steps.",
    analogy:
      "A board game with dice has this property. Where you land next depends only on your square now, not on how you got there.",
    whyItMattered:
      "In 1906 Markov wanted to show that averages settle down even when events are linked together. Earlier results of this kind had needed events to be independent.",
    whatItUnlocks: [],
    commonConfusion:
      "People think no memory means the chain is random with no pattern. Over time such a chain often settles into steady long-run proportions.",
    tryIt:
      "After a sunny day, the next day is sunny 80 percent of the time. After a rainy day, it is sunny 40 percent. Today is sunny. What is the chance that the day after tomorrow is sunny? (Answer: 0.72, since 0.8 × 0.8 + 0.2 × 0.4 = 0.64 + 0.08.)",
  },

  "metric-spaces": {
    inSimpleWords:
      "A metric (a rule that gives a distance between any two things) can be defined for many kinds of objects. Three fair rules are enough. The distance from something to itself is zero, the distance is the same in both directions, and a detour through a third point is never shorter. Fréchet saw in 1906 that these rules are all you need to talk about closeness and limits.",
    analogy:
      "Distance can mean walking blocks in a city or the flight path of a bird. Both fit the same three rules.",
    whyItMattered:
      "Analysts were now studying sets of functions and curves, not just numbers. They needed a way to say that two functions are close, and Fréchet provided it.",
    whatItUnlocks: ["hilbert-spaces", "point-set-topology", "functional-analysis"],
    commonConfusion:
      "People think distance must be a straight line. Taxi distance, which follows a street grid, also counts.",
    tryIt:
      "Compare the points (0, 0) and (3, 4). What is the straight-line distance, and what is the taxi distance along a street grid? (Answer: 5 and 7.)",
  },

  "hilbert-spaces": {
    inSimpleWords:
      "A Hilbert space is a place where infinitely long lists, or whole functions, act like points with lengths and angles. It also has no holes, so a sequence of points that keeps getting closer always lands on a point inside. These two features make the geometry of ordinary space work in endless dimensions. The Riesz-Fischer result of 1907 was a key step.",
    analogy:
      "Imagine ordinary flat geometry with endless directions instead of two. Pythagoras still works, and so do angles.",
    whyItMattered:
      "Hilbert studied equations for functions between 1904 and 1910, and needed a setting where such problems behave nicely. Von Neumann later gave the space its name, in 1929.",
    whatItUnlocks: ["functional-analysis", "quantum-hilbert-space"],
    commonConfusion:
      "People think endless dimensions make the space impossible to picture or use. The geometry is a direct stretch of what you already know.",
    tryIt:
      "Take the endless list 1, 1/2, 1/4, 1/8 and so on. Square each entry and add them all up. What is the total? (Answer: 4/3, since 1 + 1/4 + 1/16 + ... = 1 divided by 3/4.)",
  },

  "zfc-set-theory": {
    inSimpleWords:
      "ZFC is a short list of axioms (starting rules accepted without proof) for building sets. You start from nothing and use the rules to make new sets, one safe step at a time. One rule lets you pick out part of a set you already have. Nothing lets you form the set of all sets, so Russell's paradox cannot arise.",
    analogy:
      "It is like building with approved blocks only. You can make anything the blocks allow, but you cannot summon a blueprint of the whole workshop.",
    whyItMattered:
      "After Russell's paradox, mathematicians needed a safe version of set theory. Zermelo proposed one in 1908, and Fraenkel added a key rule in 1922.",
    whatItUnlocks: ["goedel-incompleteness", "forcing-continuum"],
    commonConfusion:
      "People think the rules are proven true. They are chosen starting points that nobody has found to contradict.",
    tryIt:
      "Start with nothing, written {}. Then {{}} is a set holding one thing. How many things does {{}, {{}}} hold? (Answer: 2, namely {} and {{}}.)",
  },

  "point-set-topology": {
    inSimpleWords:
      "Topology (the study of shape that ignores exact size and bending) can be built on one simple idea. An open set is a collection of points where each point has some room around it inside the collection. Continuity can be defined with open sets alone. Hausdorff's book of 1914 set this out, so no distances are needed.",
    analogy:
      "An open set is like a pond with no hard edge. Wherever you stand, you can always take a small step in any direction and remain in it.",
    whyItMattered:
      "Spaces with a distance rule still needed that distance. Hausdorff wanted the idea of nearness without one, so that it could cover more kinds of space.",
    whatItUnlocks: ["smooth-manifolds", "category-theory"],
    commonConfusion:
      "People think open means having no boundary at all. It means that each of its points has some room inside it, so the edge points are left out.",
    tryIt:
      "On the number line, is the stretch 0 < x < 1 open, and is the stretch 0 ≤ x ≤ 1 open? (Answer: the first yes, the second no, since at 0 you cannot step left and stay inside.)",
  },

  "modules-noether": {
    inSimpleWords:
      "A module is like a vector space, but the scaling numbers come from a ring instead of a field. Whole-number lists are a simple example. Noether's key observation was that in many rings, a growing chain of ideals must eventually stop. That single fact makes many hard proofs short, and it is why her 1921 paper became a model for modern algebra.",
    analogy:
      "Think of climbing a staircase that has a top. No matter how you climb, you must eventually run out of steps.",
    whyItMattered:
      "Number theory and geometry both needed to break big objects into simple pieces. Noether's paper of 1921 showed one clean property that makes it possible.",
    whatItUnlocks: [],
    commonConfusion:
      "People think abstract algebra is just a game with symbols. Noether found common structure in many different problems so one proof could cover them all.",
    tryIt:
      "Start with the multiples of 12. Enlarge to the multiples of 6, then 3, then 1. Can such growing go on forever? (Answer: no, since the multiples of 1 are all whole numbers and nothing is bigger.)",
  },

  "elliptic-curves": {
    inSimpleWords:
      "Despite the name, these curves are not stretched circles. They are given by equations like y² = x³ + 1. A line through two points on the curve hits it at a third point. Reflecting that point gives a rule for adding points, so the points on the curve form a group.",
    analogy:
      "It is like a game of billiards on the curve. Two shots from known points land on a third spot, and that spot is the sum.",
    whyItMattered:
      "The theory grew out of work by Abel, Jacobi and Weierstrass in the 1820s to 1860s. Mordell proved in 1922 that all points with fraction coordinates can be built from a finite list, which settled a big question about them.",
    whatItUnlocks: ["langlands-program", "fermat-last-theorem"],
    commonConfusion:
      "People think the name means the curve is a stretched circle. The name comes from a link to measuring part of the length of a stretched circle, nothing more.",
    tryIt:
      "Does the point (2, 3) lie on the curve y² = x³ + 1? (Answer: yes, since y² = 9 and x³ + 1 = 8 + 1 = 9.)",
  },

  "fisher-inference": {
    inSimpleWords:
      "Statistical inference means learning about a whole group from a small sample. Fisher's 1925 book showed researchers how to estimate a quantity and judge how sure to be. You ask how likely your result would be if nothing special were going on. If that chance is tiny, you have found evidence of something real.",
    analogy:
      "Tasting one spoonful of soup tells you about the whole pot, provided it has been stirred. Inference is the careful version of that.",
    whyItMattered:
      "Farm and laboratory experiments gave noisy results, and workers needed fair rules for deciding what counted as a real effect. Fisher's book gave them practical recipes, and a bar of 1 chance in 20 became common.",
    whatItUnlocks: [],
    commonConfusion:
      "People think a small chance means the result is surely true. It only says the result would be unusual if nothing special were happening.",
    tryIt:
      "If a fair coin is flipped 5 times, what is the chance of 5 heads in a row? (Answer: 1/32, because each flip halves the chance.)",
  },

  homology: {
    inSimpleWords:
      "Homology, which counts the holes in a shape, sorts them by kind. Some holes are gaps between separate pieces, some are loops you cannot fill, and some are hollow insides. A sphere has one hollow inside and no loop holes. A donut has two independent loop holes and one hollow inside. The method turns the counting into algebra, so it works for shapes you cannot draw.",
    analogy:
      "It is like counting windows, doors and rooms in a building. Each count tells you something different about the same building.",
    whyItMattered:
      "Poincaré started the idea in 1895. Noether and Hopf recast it in the language of algebra around 1925, which made it far easier to compute and use.",
    whatItUnlocks: ["differential-topology"],
    commonConfusion:
      "People think there is only one kind of hole. A loop hole and a hollow inside are different and are counted separately.",
    tryIt:
      "A circle drawn as a thin loop has one loop hole. How many loop holes does a figure eight drawn as a thin line have? (Answer: 2, one for each loop.)",
  },
};
