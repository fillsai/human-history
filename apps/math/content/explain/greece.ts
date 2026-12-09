import type { ExplainMap } from "@/lib/schema";

export const GREECE: ExplainMap = {
  "thales-geometry": {
    inSimpleWords:
      "Thales of Miletus is said to be the first person to ask why a geometry fact is true, not just that it works. One fact credited to him is that any angle drawn from the ends of a circle's diameter to a point on the circle is a right angle. Another is that triangles with the same shape have sides in the same proportions. With these you can measure things you cannot reach.",
    analogy:
      "It is like the difference between knowing a recipe works and knowing why the bread rises. Once you know why, you can fix it when it goes wrong.",
    whyItMattered:
      "Egyptians and Babylonians already used geometry for land and building. Thales and his followers wanted reasons that would convince anyone, which is where the habit of proof began. Which facts are really his comes from tradition written down centuries later.",
    whatItUnlocks: ["proof-and-deduction"],
    commonConfusion:
      "People think Thales invented geometry. Builders had used it for thousands of years before him; what is credited to him is arguing for the facts.",
    tryIt:
      "A triangle has its long side as the diameter of a circle and its third corner on the circle. One of its other angles is 50 degrees. What is the last angle? (Answer: 40 degrees, because the corner on the circle is 90 degrees and the three angles add to 180.)",
  },

  "pythagorean-theorem": {
    inSimpleWords:
      "Take a triangle with one square corner. Build a square on each of its three sides. The two smaller squares together have exactly the same area as the biggest square. This lets you find a missing side length from the other two, which is useful for building, mapping and measuring distance.",
    analogy:
      "Imagine cutting two small square rugs into pieces and rearranging them to cover one big square rug with no gaps and no leftovers.",
    whyItMattered:
      "Builders and surveyors needed a reliable way to make square corners and measure diagonal distances. The relation was known in Babylon, India and China before it was credited to the Pythagorean school, and the Greeks are remembered for proving it.",
    whatItUnlocks: [
      "irrational-numbers",
      "euclid-elements",
      "archimedes-pi",
      "hipparchus-trig",
      "heron-formula",
    ],
    commonConfusion:
      "It only works for triangles with a square corner, and the long side is always the one opposite that corner. For other triangles the squares do not add up this way.",
    tryIt:
      "A ladder is 13 feet long and its foot is 5 feet from a wall. How high up the wall does it reach? (Answer: 12 feet, because 5×5 + 12×12 = 25 + 144 = 169 = 13×13.)",
  },

  "figurate-numbers": {
    inSimpleWords:
      "Figurate numbers are counts of dots that can be arranged into a neat shape. Stack rows of 1, 2, 3, 4 dots and you get a triangle, so 1, 3, 6, 10 are triangular numbers. Rows of equal size give squares like 4, 9 and 16. Pictures like these let you spot patterns that are hard to see in plain digits.",
    analogy:
      "Think of bowling pins or stacked oranges at a market. The number of pins in a full triangle is a figurate number.",
    whyItMattered:
      "The Pythagorean school believed numbers explained the world, and they liked to see numbers as pebbles laid out in shapes. Shapes made it easy to prove facts about whole numbers just by looking, though our evidence for this is from later writers.",
    whatItUnlocks: [],
    commonConfusion:
      "It is easy to think these are just a game with dots. The dot pictures are real proofs: two neighbouring triangular numbers always fit together into a perfect square.",
    tryIt:
      "Add the triangular numbers 6 and 10. Is the answer a square number? (Answer: yes, 6 + 10 = 16, which is 4×4.)",
  },

  "proof-and-deduction": {
    inSimpleWords:
      "A proof is a chain of steps in which each step must follow from things already accepted. If the chain has no weak link, the final claim is certain, not merely likely. Greek mathematicians began demanding this of every claim. One trick is a proof by contradiction: assume the claim is false and show that this leads to nonsense.",
    analogy:
      "A proof is like a trail of stepping stones across a river. Every stone must be solid and within reach of the last one, or the whole crossing fails.",
    whyItMattered:
      "Greek thinkers lived in cities where arguments in public mattered, and they wanted mathematics to win those arguments for good. Historians disagree about exactly when proof appeared; it grew slowly over the 6th and 5th centuries BCE.",
    whatItUnlocks: ["zeno-paradoxes", "aristotle-logic", "non-euclidean-geometry"],
    commonConfusion:
      "Many people think a few examples that work make a proof. Even a thousand working examples can fail to cover the one case that breaks the rule.",
    tryIt:
      "Pick any two odd numbers and add them, for example 3 + 5. Will the sum always be even? (Answer: yes, because each odd number is one more than an even number, so the two extra ones make a pair.)",
  },

  "irrational-numbers": {
    inSimpleWords:
      "Some lengths cannot be written as one whole number over another, however large you make them. The diagonal of a square with side 1 is the classic case, written √2. In decimals it goes on forever without repeating. The old proof shows that if √2 were such a fraction, you would end up with a number that is both odd and even.",
    analogy:
      "It is like two rulers whose marks never line up, no matter how far you slide them. There is no tiny unit that fits evenly into both lengths.",
    whyItMattered:
      "Pythagoreans believed everything could be explained by whole numbers and their ratios. Finding a length that breaks this was a shock, and legend says Hippasus of Metapontum was punished for it. The story is a legend, but the mathematics is real.",
    whatItUnlocks: [
      "three-classical-problems",
      "eudoxus-proportion",
      "method-of-exhaustion",
      "archimedes-pi",
      "real-numbers-dedekind",
    ],
    commonConfusion:
      "People think it means √2 is a messy or inexact number. It is an exact length, the diagonal you can draw; only a fraction of whole numbers cannot capture it.",
    tryIt:
      "Is √2 closer to 1.4 or to 1.5? (Answer: 1.4, because 1.4×1.4 = 1.96, a little under 2, while 1.5×1.5 = 2.25 is well over.)",
  },

  "zeno-paradoxes": {
    inSimpleWords:
      "Zeno of Elea asked how anything can ever arrive anywhere. To walk across a room you must first cover half the way, then half of what is left, then half again, forever. That seems like infinitely many tasks. His puzzles forced people to think hard about motion and about adding up endless lists of smaller and smaller pieces.",
    analogy:
      "It is like trying to close a gap by always stepping half the remaining distance. Each step is real, yet the steps never seem to finish.",
    whyItMattered:
      "Zeno defended his teacher's view that motion and change are illusions. His arguments seemed airtight and nobody could easily refute them, so mathematicians had to learn to handle the infinite carefully. We know them mostly through Aristotle's account.",
    whatItUnlocks: ["geometric-series"],
    commonConfusion:
      "Some say motion is proved impossible. Modern mathematics shows that infinitely many shrinking pieces can add up to a finite total, so the walker does arrive.",
    tryIt:
      "You walk half a metre, then a quarter, then an eighth, then a sixteenth. How far short of 1 metre are you? (Answer: 1/16 of a metre, because the sum so far is 15/16.)",
  },

  "three-classical-problems": {
    inSimpleWords:
      "Greek geometers set themselves three puzzles that can only use an unmarked ruler and a compass. First, draw a square with exactly the same area as a given circle. Second, draw the edge of a cube with double the volume of a given cube. Third, split any angle into three equal parts. Nobody could do them, and in the 1800s they were finally proved impossible with just those two tools.",
    analogy:
      "It is like a puzzle that asks you to build a chair using only a hammer and one kind of nail. The rules are what make it impossible, not a lack of cleverness.",
    whyItMattered:
      "These puzzles came from the 5th century BCE, and Hippocrates of Chios and Hippias were among those who worked on them. Trying to solve them led to new curves, new methods and a better understanding of numbers like √2.",
    whatItUnlocks: ["conic-sections-menaechmus"],
    commonConfusion:
      "People think the problems have no solution at all. They are only impossible with an unmarked ruler and compass; with other tools or curves the Greeks did solve them.",
    tryIt:
      "If you double each edge of a cube, how many times bigger is its volume? (Answer: 8 times, because 2×2×2 = 8, so doubling the edge is far too much to double the volume.)",
  },

  "eudoxus-proportion": {
    inSimpleWords:
      "Eudoxus found a way to say that two ratios are equal without using fractions at all. You test them against every pair of whole-number multiples and see whether they always come out in the same order. This works even for lengths like √2, which are not fractions. So it lets you compare any two sizes, such as lengths or areas.",
    analogy:
      "It is like comparing two recipes by scaling both up by many different amounts and checking that one never overtakes the other at any size.",
    whyItMattered:
      "Pythagoreans had trusted only whole-number ratios, and then found lengths that were not such ratios. Eudoxus rescued geometry from that crisis, and his work appears in Book V of Euclid's Elements.",
    whatItUnlocks: ["method-of-exhaustion"],
    commonConfusion:
      "It can seem like a fancy way of writing fractions. The point is that it works for lengths that no fraction can capture.",
    tryIt:
      "Which ratio is bigger, 5 to 8 or 3 to 5? (Answer: 5 to 8, because cross-multiplying gives 5×5 = 25 against 3×8 = 24.)",
  },

  "method-of-exhaustion": {
    inSimpleWords:
      "To find the area of a curved shape, squeeze it between simple shapes you can measure. Put a polygon inside the curve and another outside. Add more sides, and the gap between them gets smaller and smaller. The true area is trapped in the shrinking gap, and you can prove it cannot be anything else.",
    analogy:
      "It is like finding the size of a pond by laying rectangular tiles on the inside and measuring tiles that cover the outside too. Smaller tiles give a tighter fit.",
    whyItMattered:
      "Greeks wanted exact areas and volumes of round shapes but were afraid of directly using infinity. Eudoxus gave a careful way around it, and Euclid and Archimedes used it later. It was the seed of what became integration.",
    whatItUnlocks: ["archimedes-sphere-parabola"],
    commonConfusion:
      "It sounds like a rough estimate. Because the proof shows the answer cannot be bigger or smaller, the result is exact.",
    tryIt:
      "A circle has radius 1. A square inside it has area 2 and a square around it has area 4. What do you know about the circle's area? (Answer: it is between 2 and 4.)",
  },

  "aristotle-logic": {
    inSimpleWords:
      "Aristotle studied arguments built from statements such as all A are B. From two such statements, a third can sometimes follow for certain. For example, all humans are mortal and all Greeks are human, so all Greeks are mortal. He listed which patterns always work and which do not, so you can check an argument by its shape alone.",
    analogy:
      "It is like a train track switch. If the rails are laid in the right shape, the train must end up at one particular station.",
    whyItMattered:
      "Greek debates in courts and assemblies were full of tricky arguments. Aristotle, around 350 BCE, wanted a rulebook to tell good reasoning from bad, and his book on reasoning gave the first such system.",
    whatItUnlocks: ["boolean-logic", "frege-predicate-logic"],
    commonConfusion:
      "A valid argument is not always a true one. If the starting statements are false, the shape can be perfect and the conclusion still wrong.",
    tryIt:
      "All squares are rectangles, and all rectangles have four sides. What must be true of squares? (Answer: they have four sides.)",
  },

  "conic-sections-menaechmus": {
    inSimpleWords:
      "Slice a cone with a flat cut and the edge of the cut makes a curve. Cut straight across and you get a circle. Tilt the cut and you get an ellipse (an oval). Cut parallel to the slanted side and you get a parabola (the curve of a thrown ball), and a steeper cut gives a hyperbola (a curve with two separate branches).",
    analogy:
      "Shine a torch on a wall. Pointed straight at it, the light makes a circle. Tilt the torch and the circle stretches into an oval.",
    whyItMattered:
      "Menaechmus is said to have found these curves around 350 BCE while trying to double a cube. He showed that two such curves cross at a point that gives the needed length. Euclid and then Apollonius later built the full theory.",
    whatItUnlocks: ["apollonius-conics", "omar-khayyam-cubics"],
    commonConfusion:
      "These curves look like unrelated shapes. They are all the same cone cut at different angles, which is why they share many properties.",
    tryIt:
      "You shine a torch straight at a wall, then tilt it a bit. What shape does the light make each time? (Answer: first a circle, then an oval.)",
  },

  "counting-rods": {
    inSimpleWords:
      "In China, small rods were laid out on a board to stand for numbers. Each column held one digit, so the position told you whether a digit meant ones, tens or hundreds. The rods could show negative numbers as well. You could add and subtract by moving rods around, long before paper was common.",
    analogy:
      "It is like an abacus that you build from loose sticks. The calculator is the board, and your hands do the work.",
    whyItMattered:
      "Officials in Warring States China needed to count taxes, grain and soldiers fast. Rod numerals are known from about 300 BCE, though the oldest rods found are from the later Han dynasty. They made a decimal system that was easy to calculate with.",
    whatItUnlocks: [],
    commonConfusion:
      "People think the rods were just a way to write numbers down. They were a tool for doing the calculating, and the answer was read off the board.",
    tryIt:
      "Suppose a single rod means 1 and a rod laid across the top means 5. How do you show 8? (Answer: one rod across for 5, plus three single rods for 3.)",
  },

  "euclid-elements": {
    inSimpleWords:
      "Euclid wrote a book called the Elements that starts from a few simple rules everyone accepts. From those rules he proves many facts, one after another, each using the ones before. The same book also describes a quick method for finding the biggest number that divides two numbers evenly. That method is still used in computers today.",
    analogy:
      "The book works like a building. The starting rules are the foundation, and each proved fact is a floor resting on those below.",
    whyItMattered:
      "Before Euclid, geometry was a loose pile of results from different people. He organised it in Alexandria around 300 BCE into one connected system. For about two thousand years it was the model for how to argue carefully.",
    whatItUnlocks: [
      "platonic-solids",
      "prime-numbers",
      "eratosthenes-earth",
      "cartesian-coordinates",
      "non-euclidean-geometry",
    ],
    commonConfusion:
      "People think Euclid discovered all of the facts himself. Much of the content came from earlier mathematicians; his great work was ordering it and proving it.",
    tryIt:
      "Find the biggest number dividing both 48 and 18 using Euclid's method: divide, keep the remainder, repeat. (Answer: 6, since 48 = 2×18 + 12, then 18 = 12 + 6, then 12 = 2×6.)",
  },

  "geometric-series": {
    inSimpleWords:
      "Start with a number and keep multiplying by the same factor to get the next, for example halving each time. Add up all the terms and, when each is smaller than the last, the total can settle on a fixed value even if the list never ends. Euclid summed a finite list of such terms. Archimedes, around 250 BCE, summed an endless one.",
    analogy:
      "Fill a glass by pouring half of what is missing each time. The glass never overflows, and it gets closer and closer to full.",
    whyItMattered:
      "Greeks needed to add pieces that kept shrinking, for example when Archimedes found an area by cutting it into ever smaller triangles. This gave a clear answer to Zeno's puzzle about endless halving.",
    whatItUnlocks: [
      "archimedes-sphere-parabola",
      "oresme-graphs",
      "madhava-series",
      "logarithms",
      "e-and-natural-log",
    ],
    commonConfusion:
      "Adding infinitely many numbers does not always give infinity. If the pieces shrink fast enough by a fixed factor, the total is finite.",
    tryIt:
      "What do 1/3 + 1/9 + 1/27 + 1/81 and so on forever add up to? (Answer: 1/2, because each step fills one third of what is still empty and the leftover shrinks to nothing.)",
  },

  "perfect-numbers": {
    inSimpleWords:
      "A perfect number equals the sum of the numbers that divide it, not counting itself. The smallest is 6, because 1 + 2 + 3 = 6. The next is 28, because 1 + 2 + 4 + 7 + 14 = 28. Euclid found a recipe. If a power of 2 minus 1 is a prime, such as 3 or 7, you can build a perfect number from it: 6 = 2×3 and 28 = 4×7.",
    analogy:
      "A perfect number is like a pie whose slices, cut using every fair way of sharing it, add back to exactly the whole pie.",
    whyItMattered:
      "Greek number lovers saw perfect numbers as especially beautiful, and they are very rare. Euclid proved in the Elements that his recipe always works, and Euler later showed that every even perfect number comes from it.",
    whatItUnlocks: [],
    commonConfusion:
      "It seems like perfect numbers should be common. They are very rare, and nobody has ever found an odd one, though nobody has proved there is none.",
    tryIt:
      "Which is perfect, 12 or 28? (Answer: 28, since 1 + 2 + 4 + 7 + 14 = 28, while 12 gives 1 + 2 + 3 + 4 + 6 = 16.)",
  },

  "platonic-solids": {
    inSimpleWords:
      "A Platonic solid is a 3D shape whose faces are all the same flat shape and whose corners all look the same. Only five exist: the tetrahedron, cube, octahedron, dodecahedron and icosahedron. Theaetetus proved this, and Euclid put the full account in the last book of the Elements. The reason is simple, because the angles around a corner must add up to less than a full turn.",
    analogy:
      "It is like trying to tile a ball with identical stickers. Only a handful of sticker shapes will fit together perfectly.",
    whyItMattered:
      "The Greeks wanted to know how many perfectly regular solids were possible. Plato later linked them to the elements of nature, which is why we use his name, but the proof that there are exactly five is from Theaetetus and Euclid.",
    whatItUnlocks: [],
    commonConfusion:
      "People think you could simply invent more regular solids. Counting the angles at a corner shows that no sixth one can ever be built.",
    tryIt:
      "Each corner of a regular hexagon measures 120 degrees. Can three hexagons meet at a corner to make a solid? (Answer: no, because 3×120 = 360, so they lie flat instead of folding up.)",
  },

  "prime-numbers": {
    inSimpleWords:
      "A prime number can only be divided evenly by 1 and itself, such as 2, 3, 5 and 7. Every other whole number breaks down into primes in exactly one way, like 12 = 2×2×3. Euclid proved there are infinitely many primes. Eratosthenes later gave a sieve, a way of crossing out multiples to leave only primes.",
    analogy:
      "Primes are like the basic atoms of numbers. Just as every molecule is built from atoms, every whole number is built from primes.",
    whyItMattered:
      "To understand how whole numbers behave, the Greeks wanted to find their basic parts. Euclid's proof around 300 BCE and Eratosthenes' sieve around 240 BCE gave a way to show primes never run out and to find them.",
    whatItUnlocks: ["perfect-numbers", "chinese-remainder-theorem", "fermat-number-theory"],
    commonConfusion:
      "People often think 1 is a prime. It is not, because if it were, factoring into primes would no longer have a single answer.",
    tryIt:
      "Is 91 prime? (Answer: no, because 91 = 7×13.)",
  },

  "archimedes-pi": {
    inSimpleWords:
      "Archimedes wanted to know how many times a circle's width fits around it. He drew polygons inside and outside a circle and measured their edges. With 96 sides he trapped the answer between about 3.1408 and 3.1429. This was the first careful calculation that came with a proven error range.",
    analogy:
      "It is like finding someone's age by knowing they are older than 30 and younger than 31. You may not know the exact answer, but you know how close you are.",
    whyItMattered:
      "Builders, astronomers and mapmakers needed the ratio of a circle's edge to its width. Archimedes did not guess; he proved bounds, around 250 BCE, in his short work Measurement of a Circle.",
    whatItUnlocks: ["archimedes-sphere-parabola", "liu-hui-pi"],
    commonConfusion:
      "People think pi equals 22/7. That fraction is only a good approximation, and in fact it is the top of Archimedes' range, not the exact value.",
    tryIt:
      "A circle has radius 1, and a six-sided shape inside it has every side equal to 1. Is pi bigger or smaller than 3? (Answer: bigger, since the hexagon's edge is 6 but the circle's edge is 2×pi, and the circle is longer.)",
  },

  "archimedes-sphere-parabola": {
    inSimpleWords:
      "Archimedes found exact answers for round shapes. A sphere has exactly two thirds of the volume of the tightest cylinder around it. A slice of a parabola (the curve a thrown ball follows) has four thirds of the area of the biggest triangle that fits in it. He proved these with the method of exhaustion and, he said, found them first by balancing slices on an imaginary lever.",
    analogy:
      "It is like finding the weight of a fruit by balancing slices of it against slices of a shape whose weight you already know.",
    whyItMattered:
      "Greeks had no formula for round shapes, and they were hard to measure. Archimedes cracked them with patient clever tricks. According to tradition, he asked for a sphere in a cylinder to be carved on his tomb.",
    whatItUnlocks: ["ibn-al-haytham-sums", "cavalieri-indivisibles"],
    commonConfusion:
      "The lever trick was not a proof to Archimedes; he used it to discover answers. He then proved them carefully by exhaustion.",
    tryIt:
      "A can holds 3000 cups of water. A sphere fits snugly inside it. What is the sphere's volume? (Answer: 2000, since the sphere is two thirds of the cylinder.)",
  },

  "eratosthenes-earth": {
    inSimpleWords:
      "Eratosthenes measured the whole Earth using a stick and some shadows. At noon on one day, the sun was straight overhead in the town of Syene. In Alexandria, far to the north, a stick cast a shadow at about one fiftieth of a full circle. So the distance between the towns had to be one fiftieth of the way around the Earth.",
    analogy:
      "It is like seeing that a short arc on a drawn circle is one slice of a pizza. Knowing the slice's size and its length tells you the whole pizza's rim.",
    whyItMattered:
      "Greek scholars knew the Earth was round and wanted to know its size, which mattered for maps and travel. He did this around 240 BCE. How accurate his answer was is debated, because the exact length of his unit is unclear.",
    whatItUnlocks: [],
    commonConfusion:
      "Many believe people before Columbus thought the Earth was flat. Educated Greeks knew it was round and, thanks to Eratosthenes, even had an estimate of its size.",
    tryIt:
      "Two towns are 100 km apart, and the sun's angle differs by one fiftieth of a circle. How long is the way around the Earth? (Answer: 5000 km, using these made-up numbers, since 100×50 = 5000.)",
  },

  "apollonius-conics": {
    inSimpleWords:
      "Apollonius wrote eight books on the curves you get from slicing a cone. He gave the ellipse (a stretched circle), the parabola (a ball's curved path) and the hyperbola (a two-branch curve) their names. He studied their tangent lines and special points called foci. Much later his work helped astronomers and physicists who found these curves in nature.",
    analogy:
      "It is like a field guide to curves. Each entry tells you the shape, what makes it special, and how it relates to its relatives.",
    whyItMattered:
      "Around 200 BCE, Apollonius gathered everything known about these curves into a complete theory. It stayed the standard guide for nearly two thousand years and later gave Kepler and Newton the shapes they needed for planetary orbits.",
    whatItUnlocks: ["projective-geometry"],
    commonConfusion:
      "The curve names sound like random labels. Tradition says they come from Greek words meaning falling short, placed alongside and thrown beyond, which describe how each curve compares to a fixed measure.",
    tryIt:
      "A loop of string goes around two pins and a pencil keeps it tight while drawing. This makes an oval. If both pins move to the same spot, what shape do you draw? (Answer: a circle.)",
  },

  "hipparchus-trig": {
    inSimpleWords:
      "Hipparchus made a table that tells you how long a straight line is when it joins two points on a circle a given angle apart. That line is called a chord. Given an angle in the sky, you could look up a length and work out other angles from it. This turned questions about the heavens into questions about triangles.",
    analogy:
      "It is like a times table, but for triangles. Instead of calculating each time, you look up the answer that someone already worked out.",
    whyItMattered:
      "Astronomers wanted to predict where the sun, moon and stars would be. Hipparchus, around 150 BCE, built tables for this, and his work is known mostly through Ptolemy because his own writings are lost.",
    whatItUnlocks: ["ptolemy-trig"],
    commonConfusion:
      "Chord tables look different from modern sine tables. A chord is the whole straight line across, while the modern tool uses half of it, but the idea is closely related.",
    tryIt:
      "In a circle with radius 5, how long is the chord that cuts off a 60 degree arc? (Answer: 5, because the two radii and the chord form an equal-sided triangle.)",
  },

  "nine-chapters": {
    inSimpleWords:
      "The Nine Chapters is a Chinese book of practical problems and how to solve them. One chapter solves several unknowns at once by laying numbers in a grid and subtracting rows from each other until the answers drop out. That is the same idea we now call Gaussian elimination. The Chinese authors used it about 1800 years before Gauss.",
    analogy:
      "It is like solving a mystery by combining clues. Each clue alone is not enough, but when you cancel the parts they share, one fact at a time stands out.",
    whyItMattered:
      "Officials in Han China needed to share out grain, measure fields and set taxes. The book was compiled by about 50 CE from older material, and no single author is known. It gave them a standard way to solve problems with many unknowns.",
    whatItUnlocks: ["liu-hui-pi", "linear-systems-determinants"],
    commonConfusion:
      "People credit this method only to Gauss, because it carries his name. Chinese mathematicians had it long before him.",
    tryIt:
      "One apple and one pear cost 5 coins together, and the apple costs 1 coin more than the pear. How much is the apple? (Answer: 3 coins, since adding the two facts gives two apples for 6 coins.)",
  },

  "heron-formula": {
    inSimpleWords:
      "Heron's formula gives the area of a triangle when you only know its three side lengths. First find the semi-perimeter, which is half the total of the three sides. Call it s. The area is then the square root of s times (s minus each side), multiplied together. You never need to measure the height.",
    analogy:
      "It is like finding the size of a field by walking around it and counting steps on each side, without ever stepping inside.",
    whyItMattered:
      "Surveyors can measure edges of a field easily but heights are awkward. Heron of Alexandria wrote the formula down around 60 CE in his Metrica, though some credit the discovery to Archimedes.",
    whatItUnlocks: [],
    commonConfusion:
      "It looks like a formula you would have to memorise blindly. It is just a clever way to rearrange the usual half base times height using only the sides.",
    tryIt:
      "A triangle has sides 3, 4 and 5. Here s is 6. What is its area by Heron's formula? (Answer: 6, because the square root of 6×3×2×1 is the square root of 36.)",
  },

  "ptolemy-trig": {
    inSimpleWords:
      "Ptolemy proved a rule about any four-sided shape whose corners sit on a circle. Multiply the two diagonals together, and you get the sum of the two products of opposite sides. From this he built a larger table of chords. He put it in his great astronomy book, the Almagest.",
    analogy:
      "It is like a balance rule for a four-cornered gate in a round fence. If you know some lengths, the rule pins down the others.",
    whyItMattered:
      "Ptolemy wanted a table that could predict the positions of the planets, and for that he needed to calculate chord lengths for almost any angle. The Almagest, from around 150 CE, was the leading astronomy book for over a thousand years.",
    whatItUnlocks: ["aryabhata", "law-of-cosines"],
    commonConfusion:
      "The rule only holds if all four corners lie on one circle. For other four-sided shapes the two sides of the equation will not match.",
    tryIt:
      "A 6 by 8 rectangle fits inside a circle. Both diagonals have the same length d. Find d. (Answer: 10, because d×d = 6×6 + 8×8 = 100.)",
  },

  "diophantus-equations": {
    inSimpleWords:
      "Diophantus looked for solutions to number puzzles where the answers must be whole numbers or fractions. His book, the Arithmetica, lists many problems and clever ways to solve them. Often he found just one answer instead of all the answers. He also began using short symbols for the unknown number, a step toward algebra.",
    analogy:
      "It is like shopping with exact change. You do not want any answer, you want one that you can really pay with coins.",
    whyItMattered:
      "Problems in trade and puzzles about numbers often only make sense with whole-number or fractional answers. Diophantus, working in Alexandria around 250 CE (his dates are uncertain), gave the first large collection of such problems.",
    whatItUnlocks: ["pell-equation", "fermat-number-theory"],
    commonConfusion:
      "These puzzles can look just like the equations in school. The difference is the restriction: only whole numbers or fractions count as answers.",
    tryIt:
      "Find two whole numbers that add to 10 and multiply to 21. (Answer: 3 and 7, since 3 + 7 = 10 and 3×7 = 21.)",
  },

  "liu-hui-pi": {
    inSimpleWords:
      "Liu Hui wrote a commentary on the Nine Chapters in 263 CE. He explained why the book's methods work. He found pi by doubling the sides of a polygon inside a circle, up to 3072 sides, and got about 3.14. He also improved how solid shapes are measured by cutting them into thin slices.",
    analogy:
      "It is like finding the length of a coastline by walking it with shorter and shorter sticks. The more sticks, the closer you get to the true curve.",
    whyItMattered:
      "The Nine Chapters gave rules without reasons. Liu Hui wanted the reasons, and so he brought careful argument to Chinese mathematics. His method is much like what Archimedes used, though he worked it out himself.",
    whatItUnlocks: [],
    commonConfusion:
      "It is tempting to think he only copied Archimedes. The two had no known contact, and Liu Hui built his own method for pi and volumes.",
    tryIt:
      "Start with a 6-sided polygon and double the number of sides four times. How many sides do you end with? (Answer: 96, since 6, 12, 24, 48, 96.)",
  },
};
