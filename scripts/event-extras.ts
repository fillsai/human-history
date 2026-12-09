import type { TimelineEvent } from "../lib/schema";

export type NewEvent = Omit<
  TimelineEvent,
  "image" | "featured" | "metrics" | "quote" | "detail"
>;

export type Enrichment = {
  /** Wikimedia Commons search query used by scripts/fetch-media.ts */
  q: string;
  featured?: boolean;
  alt?: string;
  metrics?: { label: string; value: string }[];
  quote?: { text: string; attribution: string };
  detail?: string;
  /** Overrides era for events whose era label was refined. */
  era?: TimelineEvent["era"];
};

const src = (title: string, url: string, kind: "primary" | "authoritative" | "reference" = "reference") => ({
  title,
  url,
  kind,
});

export const newEvents: NewEvent[] = [
  {
    id: "gobekli-tepe",
    start: -9500,
    end: -8000,
    dateCertainty: "circa",
    category: "institution",
    era: "prehistory",
    title: "Göbekli Tepe raises the first monuments",
    summary:
      "Hunter-gatherers carved and erected enormous T-shaped pillars in southeastern Anatolia.",
    whyItMatters:
      "Monumental ritual architecture appears before farming, upending the idea that cities and temples followed agriculture.",
    region: "middle-east",
    importance: 5,
    sources: [src("UNESCO — Göbekli Tepe", "https://whc.unesco.org/en/list/1572/", "authoritative")],
  },
  {
    id: "stonehenge",
    start: -3000,
    end: -2000,
    dateCertainty: "circa",
    category: "institution",
    era: "early-states",
    title: "Stonehenge takes its form",
    summary:
      "Neolithic communities raised sarsen trilithons and hauled bluestones across Britain to align with the solstices.",
    whyItMatters:
      "A shared ceremonial landscape shows how organised labour and astronomy united dispersed societies without writing.",
    region: "europe",
    importance: 4,
    sources: [src("UNESCO — Stonehenge, Avebury", "https://whc.unesco.org/en/list/373/", "authoritative")],
  },
  {
    id: "hammurabi-code",
    start: -1754,
    dateCertainty: "circa",
    category: "institution",
    era: "early-states",
    title: "Hammurabi publishes his law code",
    summary:
      "The king of Babylon had 282 laws inscribed on a basalt stele and displayed for his subjects.",
    whyItMatters:
      "Public, written law made justice something that could be read and argued rather than only decreed.",
    region: "middle-east",
    importance: 5,
    sources: [src("Louvre — Law code of Hammurabi", "https://collections.louvre.fr/en/ark:/53355/cl010174436", "authoritative")],
  },
  {
    id: "parthenon",
    start: -447,
    end: -432,
    dateCertainty: "range",
    category: "institution",
    era: "classical",
    title: "The Parthenon crowns the Acropolis",
    summary:
      "Athens built a marble temple to Athena at the height of its democracy and naval power.",
    whyItMatters:
      "Its proportions and sculpture set a template for Western architecture and civic symbolism.",
    region: "europe",
    importance: 5,
    sources: [src("UNESCO — Acropolis, Athens", "https://whc.unesco.org/en/list/404/", "authoritative")],
  },
  {
    id: "silk-road",
    start: -130,
    end: 1450,
    dateCertainty: "range",
    category: "event",
    era: "classical",
    title: "The Silk Roads link Eurasia",
    summary:
      "Caravans and ships carried silk, spices, faiths, and diseases between China, Central Asia, India, and the Mediterranean.",
    whyItMatters:
      "Exchange networks, not isolated empires, moved technology and ideas across continents for fifteen centuries.",
    region: "asia",
    importance: 5,
    sources: [src("UNESCO — Silk Roads", "https://en.unesco.org/silkroad/", "authoritative")],
  },
  {
    id: "mongol-empire",
    start: 1206,
    end: 1368,
    dateCertainty: "range",
    category: "event",
    era: "postclassical",
    title: "The Mongol Empire spans Eurasia",
    summary:
      "Genghis Khan united the steppe tribes, and his heirs ruled from Korea to Eastern Europe.",
    whyItMatters:
      "The largest contiguous land empire reopened trade routes and spread technologies, but at a devastating human cost.",
    region: "asia",
    importance: 5,
    sources: [src("Britannica — Mongol empire", "https://www.britannica.com/place/Mongol-empire")],
  },
  {
    id: "angkor-wat",
    start: 1113,
    end: 1150,
    dateCertainty: "circa",
    category: "institution",
    era: "postclassical",
    title: "Angkor Wat rises in the Khmer Empire",
    summary:
      "Suryavarman II commissioned a temple-mountain surrounded by a moat, at the heart of a vast hydraulic city.",
    whyItMatters:
      "Angkor shows how water engineering sustained one of the largest pre-industrial urban regions on Earth.",
    region: "asia",
    importance: 5,
    sources: [src("UNESCO — Angkor", "https://whc.unesco.org/en/list/668/", "authoritative")],
  },
  {
    id: "mansa-musa",
    start: 1324,
    dateCertainty: "circa",
    category: "event",
    era: "postclassical",
    title: "Mansa Musa's pilgrimage to Mecca",
    summary:
      "The ruler of Mali travelled to Mecca with a vast caravan and distributed so much gold that prices in Cairo reportedly fell.",
    whyItMatters:
      "The journey placed West Africa's wealth and scholarship on the map of the medieval world.",
    region: "africa",
    importance: 4,
    sources: [src("Britannica — Mansa Musa", "https://www.britannica.com/biography/Mansa-Musa-I")],
  },
  {
    id: "black-death",
    start: 1347,
    end: 1351,
    dateCertainty: "range",
    category: "event",
    era: "postclassical",
    title: "The Black Death sweeps Afro-Eurasia",
    summary:
      "Plague carried along trade routes killed a large share of the population in Europe, the Middle East, and beyond.",
    whyItMatters:
      "Labour scarcity, religious upheaval, and public-health innovation reshaped societies for generations.",
    region: "global",
    importance: 5,
    sources: [src("Britannica — Black Death", "https://www.britannica.com/event/Black-Death")],
  },
  {
    id: "moai-rapa-nui",
    start: 1250,
    end: 1500,
    dateCertainty: "range",
    category: "daily-life",
    era: "postclassical",
    title: "Rapa Nui carves the moai",
    summary:
      "Islanders at the edge of the Polynesian world carved and moved hundreds of monolithic ancestor statues.",
    whyItMatters:
      "A small isolated community organised extraordinary monument-building, and its story is a lesson in resource and resilience.",
    region: "oceania",
    importance: 4,
    sources: [src("UNESCO — Rapa Nui National Park", "https://whc.unesco.org/en/list/715/", "authoritative")],
  },
  {
    id: "machu-picchu",
    start: 1450,
    dateCertainty: "circa",
    category: "institution",
    era: "early-modern",
    title: "Machu Picchu built for Inca rulers",
    summary:
      "Inca engineers fitted dry-stone terraces and temples onto a ridge high in the Andes.",
    whyItMatters:
      "The Inca state integrated mountains, roads, and agriculture without the wheel or written script.",
    region: "americas",
    importance: 5,
    sources: [src("UNESCO — Machu Picchu", "https://whc.unesco.org/en/list/274/", "authoritative")],
  },
  {
    id: "taj-mahal",
    start: 1632,
    end: 1653,
    dateCertainty: "range",
    category: "institution",
    era: "early-modern",
    title: "The Taj Mahal is built",
    summary:
      "Shah Jahan commissioned a white-marble mausoleum for Mumtaz Mahal that fused Persian, Islamic, and Indian design.",
    whyItMatters:
      "It stands as a peak of Mughal craft and a global icon of architecture as memory.",
    region: "asia",
    importance: 4,
    sources: [src("UNESCO — Taj Mahal", "https://whc.unesco.org/en/list/252/", "authoritative")],
  },
  {
    id: "rosetta-stone",
    start: 1799,
    dateCertainty: "exact",
    category: "discovery",
    era: "modern",
    title: "The Rosetta Stone is found",
    summary:
      "French soldiers in Egypt unearthed a decree carved in hieroglyphs, Demotic, and Greek.",
    whyItMatters:
      "It gave Champollion the key to reading hieroglyphs and reopened three thousand years of Egyptian voices.",
    region: "africa",
    importance: 4,
    sources: [src("British Museum — Rosetta Stone", "https://www.britishmuseum.org/collection/object/Y_EA24", "authoritative")],
  },
  {
    id: "french-revolution",
    start: 1789,
    end: 1799,
    dateCertainty: "range",
    category: "event",
    era: "modern",
    title: "The French Revolution",
    summary:
      "The storming of the Bastille opened a decade that abolished feudal privilege and redefined citizenship.",
    whyItMatters:
      "Ideas of rights, nation, and popular sovereignty spread far beyond France and still frame modern politics.",
    region: "europe",
    importance: 5,
    sources: [src("Britannica — French Revolution", "https://www.britannica.com/event/French-Revolution")],
  },
  {
    id: "electric-light",
    start: 1879,
    dateCertainty: "exact",
    category: "invention",
    era: "modern",
    title: "Edison's practical electric light",
    summary:
      "A carbon-filament lamp and a system of generation and distribution made electric lighting commercially viable.",
    whyItMatters:
      "Electric light extended the working day and launched the networked power grid.",
    region: "americas",
    importance: 4,
    sources: [src("US National Park Service — Edison", "https://www.nps.gov/edis/", "authoritative")],
  },
  {
    id: "special-relativity",
    start: 1905,
    dateCertainty: "exact",
    category: "discovery",
    era: "modern",
    title: "Einstein's miracle year",
    summary:
      "Four papers in 1905 introduced special relativity, mass-energy equivalence, and explained the photoelectric effect.",
    whyItMatters:
      "They rewrote the physics of space, time, and energy, leading to quantum technology and nuclear power.",
    region: "europe",
    importance: 5,
    sources: [src("Nobel Prize — Albert Einstein", "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/", "authoritative")],
  },
  {
    id: "march-on-washington",
    start: 1963,
    dateCertainty: "exact",
    category: "event",
    era: "contemporary",
    title: "March on Washington",
    summary:
      "About 250,000 people gathered at the Lincoln Memorial for jobs and freedom, where Martin Luther King Jr. spoke.",
    whyItMatters:
      "A mass, nonviolent demonstration helped carry the US Civil Rights Act and inspired movements worldwide.",
    region: "americas",
    importance: 5,
    sources: [src("Stanford King Institute — March on Washington", "https://kinginstitute.stanford.edu/", "authoritative")],
  },
  {
    id: "smallpox-eradication",
    start: 1980,
    dateCertainty: "exact",
    category: "discovery",
    era: "contemporary",
    title: "Smallpox declared eradicated",
    summary:
      "After a global vaccination campaign, the World Health Assembly announced the end of smallpox.",
    whyItMatters:
      "It remains the only human disease deliberately eradicated, proof of what coordinated science and diplomacy can do.",
    region: "global",
    importance: 5,
    sources: [src("WHO — Smallpox", "https://www.who.int/health-topics/smallpox", "authoritative")],
  },
  {
    id: "iphone",
    start: 2007,
    dateCertainty: "exact",
    category: "invention",
    era: "contemporary",
    title: "The iPhone puts the internet in a pocket",
    summary:
      "A multitouch screen, a real browser, and an app ecosystem defined the modern smartphone.",
    whyItMatters:
      "Billions of people gained a camera, map, and library in one device, reshaping communication and daily life.",
    region: "americas",
    importance: 4,
    sources: [src("Apple Newsroom — iPhone introduction", "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/", "primary")],
  },
];

/** Era label refinements for post-1945 events. */
export const eraOverrides: Record<string, TimelineEvent["era"]> = {
  "ww2-end": "contemporary",
  "india-independence": "contemporary",
  "dna-structure": "contemporary",
};

export const enrich: Record<string, Enrichment> = {
  sahelanthropus: {
    q: "Sahelanthropus tchadensis Toumai skull cast",
    featured: false,
    metrics: [
      { label: "Age", value: "≈ 7 million years" },
      { label: "Brain size", value: "≈ 360 cm³" },
      { label: "Found in", value: "Chad, 2001" },
    ],
  },
  orrorin: {
    q: "Orrorin tugenensis femur Tugen Hills",
    metrics: [
      { label: "Age", value: "≈ 6 million years" },
      { label: "Found in", value: "Tugen Hills, Kenya" },
    ],
  },
  ardipithecus: {
    q: "Ardipithecus ramidus Ardi skeleton reconstruction",
    metrics: [
      { label: "Age", value: "4.4 million years" },
      { label: "Height", value: "≈ 120 cm" },
      { label: "Weight", value: "≈ 50 kg" },
    ],
  },
  "australopithecus-afarensis": {
    q: "Lucy Australopithecus afarensis skeleton",
    featured: true,
    metrics: [
      { label: "Lucy discovered", value: "1974, Hadar, Ethiopia" },
      { label: "Height", value: "≈ 1.1 m" },
      { label: "Brain size", value: "≈ 400 cm³" },
    ],
    detail:
      "Lucy's pelvis and knee joints show an animal that walked upright, while her long arms and small brain still look ape-like. The Laetoli trackway, 3.66 million years old, preserves the footprints of at least two individuals walking side by side across volcanic ash.",
  },
  "earliest-stone-tools": {
    q: "Oldowan chopper stone tool",
    featured: true,
    metrics: [
      { label: "Lomekwi tools", value: "≈ 3.3 million years" },
      { label: "Oldowan tools", value: "≈ 2.6 million years" },
      { label: "Region", value: "East Africa" },
    ],
    detail:
      "Early toolmakers struck flakes from cobbles to cut meat and crack bones. The Oldowan tradition lasted for around a million years with almost no change, then gave way to the symmetrical Acheulean hand axe.",
  },
  "homo-erectus": {
    q: "Homo erectus skull Turkana Boy",
    featured: true,
    metrics: [
      { label: "Brain size", value: "≈ 900 cm³" },
      { label: "Range", value: "Africa to Java and China" },
      { label: "Tool tradition", value: "Acheulean hand axes" },
    ],
    detail:
      "Homo erectus had body proportions much like ours, long legs for efficient walking, and a brain twice the size of Lucy's. Fossils from Dmanisi in Georgia to Java show it was the first hominin to settle widely beyond Africa.",
  },
  "control-of-fire": {
    q: "campfire flames night",
    featured: true,
    alt: "Early hearth evidence",
    metrics: [
      { label: "Earliest widely accepted traces", value: "≈ 1 million years" },
      { label: "Site", value: "Wonderwerk Cave, South Africa" },
    ],
    detail:
      "Cooking made calories and nutrients easier to absorb, supporting bigger brains and smaller guts. Fire also pushed back darkness, extended the social day, and became a tool to reshape landscapes.",
  },
  neanderthals: {
    q: "Homo neanderthalensis La Chapelle-aux-Saints skull",
    metrics: [
      { label: "Brain size", value: "≈ 1,450 cm³" },
      { label: "DNA in non-African people today", value: "≈ 1–2%" },
    ],
  },
  denisovans: {
    q: "Denisova Cave Altai",
    metrics: [
      { label: "First fossil", value: "Finger bone, 2008" },
      { label: "Site", value: "Denisova Cave, Siberia" },
    ],
  },
  "homo-sapiens-origin": {
    q: "Jebel Irhoud skull Homo sapiens",
    metrics: [
      { label: "Jebel Irhoud", value: "≈ 315,000 years" },
      { label: "Brain size", value: "≈ 1,350 cm³" },
    ],
  },
  "cave-art-chauvet": {
    q: "Chauvet Cave lions painting",
    featured: true,
    metrics: [
      { label: "Chauvet paintings", value: "≈ 36,000 years old" },
      { label: "Images", value: "Over 1,000 figures" },
    ],
    detail:
      "In Chauvet, artists used charcoal and ochre and shaded the walls to give animals motion and depth. Cave art appears across Europe, Africa, and Indonesia, a sign that symbolic life was a global human trait.",
  },
  "agriculture-levant": {
    q: "Einkorn wheat domesticated Fertile Crescent",
    metrics: [{ label: "Crops", value: "Wheat, barley, lentils, peas" }],
  },
  "agriculture-china": { q: "Hemudu rice neolithic China" },
  "agriculture-mesoamerica": {
    q: "Teosinte maize comparison",
    metrics: [{ label: "Ancestor", value: "Teosinte" }],
  },
  jericho: {
    q: "Tell es-Sultan Jericho tower",
    metrics: [
      { label: "Stone tower height", value: "≈ 8.5 m" },
      { label: "Era", value: "Pre-Pottery Neolithic A" },
    ],
  },
  "gobekli-tepe": {
    q: "Göbekli Tepe pillars Enclosure D",
    featured: true,
    metrics: [
      { label: "Built", value: "≈ 9500 BCE" },
      { label: "Pillar height", value: "Up to ≈ 5.5 m" },
      { label: "Site", value: "Şanlıurfa, Türkiye" },
    ],
    detail:
      "Carved with foxes, boars, snakes, and abstract signs, the pillars stand in circular enclosures. Builders were hunter-gatherers, so the site suggests ritual gathering could have preceded farming.",
  },
  "sumer-writing": {
    q: "Cuneiform tablet Uruk proto-cuneiform",
    featured: true,
    metrics: [
      { label: "Earliest tablets", value: "≈ 3400 BCE, Uruk" },
      { label: "Known tablets", value: "Over 500,000" },
    ],
    detail:
      "Writing began as clay tokens and accounting marks for grain and livestock. Within centuries, scribes recorded laws, letters, and the Epic of Gilgamesh.",
  },
  "great-pyramids": {
    q: "Giza pyramid complex",
    featured: true,
    metrics: [
      { label: "Original height", value: "146.6 m" },
      { label: "Stone blocks", value: "≈ 2.3 million" },
      { label: "Built", value: "≈ 2560 BCE" },
    ],
    detail:
      "The Great Pyramid was the tallest human-made structure for nearly four thousand years. Workers' towns and bakeries discovered nearby show a paid, organised workforce, not the myth of mass slavery.",
  },
  "indus-valley": {
    q: "Mohenjo-daro Great Bath",
    metrics: [
      { label: "Brick ratio", value: "4 : 2 : 1" },
      { label: "Cities", value: "Harappa, Mohenjo-daro, Dholavira" },
    ],
  },
  "oracle-bone-script": {
    q: "oracle bones Shang dynasty inscribed",
    metrics: [{ label: "Pieces found", value: "Over 150,000" }],
  },
  stonehenge: {
    q: "Stonehenge sunset",
    metrics: [
      { label: "Bluestone journey", value: "≈ 240 km from Wales" },
      { label: "Phase", value: "Sarsens ≈ 2500 BCE" },
    ],
  },
  "hammurabi-code": {
    q: "Code of Hammurabi stele Louvre",
    featured: true,
    metrics: [
      { label: "Laws", value: "282" },
      { label: "Stele height", value: "≈ 2.25 m" },
      { label: "Language", value: "Akkadian cuneiform" },
    ],
    quote: {
      text: "That the strong may not oppress the weak.",
      attribution: "Code of Hammurabi, prologue",
    },
    detail:
      "The stele pairs a relief of Hammurabi before the sun god Shamash with columns of case law. Penalties depended on rank, a reminder that ancient justice was written but not equal.",
  },
  "alphabet-phoenician": {
    q: "Phoenician alphabet inscription Byblos",
    metrics: [{ label: "Letters", value: "22 consonants" }],
  },
  olympics: { q: "Ancient Olympia stadium" },
  buddha: {
    q: "Mahabodhi Temple Bodh Gaya",
    quote: {
      text: "Hatred does not cease by hatred, but only by love; this is the eternal rule.",
      attribution: "Dhammapada, verse 5",
    },
  },
  parthenon: {
    q: "Parthenon Acropolis Athens",
    featured: true,
    metrics: [
      { label: "Built", value: "447–432 BCE" },
      { label: "Outer columns", value: "46" },
      { label: "Architects", value: "Iktinos and Kallikrates" },
    ],
    detail:
      "The Parthenon's columns lean subtly and its steps curve upward to correct optical illusions. Its sculpture, led by Phidias, celebrated Athena and the city that claimed her.",
  },
  "qin-unification": {
    q: "Terracotta Army Xi'an pit 1",
    featured: true,
    metrics: [
      { label: "Warriors found", value: "Over 8,000" },
      { label: "Unified", value: "221 BCE" },
    ],
    detail:
      "Qin Shi Huang standardised script, weights, measures, and axle widths across his new empire. The buried army guarding his tomb shows the scale of a state that could mobilise artisans by the thousands.",
  },
  "roman-republic-empire": {
    q: "Roman Forum",
    featured: true,
    metrics: [
      { label: "Paved roads", value: "≈ 80,000 km" },
      { label: "Empire begins", value: "27 BCE" },
    ],
    detail:
      "Augustus kept the forms of the Republic while concentrating power. Law, roads, aqueducts, and a common currency bound tens of millions of people around the Mediterranean.",
  },
  "silk-road": {
    q: "camel caravan Silk Road",
    metrics: [
      { label: "Route length", value: "≈ 6,400 km" },
      { label: "Opened", value: "Zhang Qian missions, 138 BCE" },
    ],
  },
  "mayan-classic": {
    q: "Tikal Temple IV",
    metrics: [{ label: "Tikal Temple IV", value: "≈ 70 m tall" }],
  },
  "islamic-golden-age": {
    q: "Islamic astrolabe",
    featured: true,
    metrics: [
      { label: "House of Wisdom", value: "≈ 830, Baghdad" },
      { label: "Legacy", value: "Algebra, optics, medicine" },
    ],
    detail:
      "Scholars translated Greek, Persian, and Sanskrit works, then extended them. Al-Khwarizmi's book gave us the word algebra, and Ibn al-Haytham pioneered experimental optics.",
  },
  "viking-expansion": {
    q: "Viking longship Oseberg",
    metrics: [{ label: "Reached North America", value: "≈ 1000 CE" }],
  },
  "great-zimbabwe": {
    q: "Great Zimbabwe Great Enclosure",
    metrics: [{ label: "Wall height", value: "Up to ≈ 11 m" }],
  },
  "polynesian-voyaging": { q: "Hōkūle'a voyaging canoe" },
  "mongol-empire": {
    q: "Genghis Khan statue Mongolia",
    metrics: [{ label: "Peak extent", value: "≈ 24 million km²" }],
  },
  "angkor-wat": {
    q: "Angkor Wat sunrise",
    featured: true,
    metrics: [
      { label: "Built", value: "Early 12th century" },
      { label: "Temple area", value: "≈ 162 hectares" },
      { label: "Builder", value: "Suryavarman II" },
    ],
    detail:
      "Angkor Wat is oriented to the west and its galleries depict Hindu epics in miles of bas-relief. The temple sat inside a city whose reservoirs and canals watered rice fields year-round.",
  },
  "mansa-musa": {
    q: "Mansa Musa Catalan Atlas",
    metrics: [{ label: "Pilgrimage", value: "1324 CE" }],
  },
  "black-death": {
    q: "Triumph of Death Bruegel",
    featured: true,
    metrics: [
      { label: "Years", value: "1347–1351" },
      { label: "Europe's population lost", value: "≈ 30–50%" },
    ],
    detail:
      "The plague reached the Black Sea in 1346 and entered Mediterranean ports the following year. Cities introduced quarantine, a word from the Venetian quaranta giorni, to slow its spread.",
  },
  "moai-rapa-nui": {
    q: "Moai Rano Raraku",
    metrics: [
      { label: "Statues", value: "≈ 900" },
      { label: "Average height", value: "≈ 4 m" },
    ],
  },
  "gutenberg-press": {
    q: "Gutenberg Bible page",
    featured: true,
    metrics: [
      { label: "Bible printed", value: "≈ 1455" },
      { label: "Copies", value: "≈ 180" },
      { label: "Pages", value: "1,286" },
    ],
    detail:
      "Gutenberg combined a screw press, oil-based ink, and a hand mould for reusable metal type. Within fifty years, millions of printed books circulated across Europe.",
  },
  "columbus-1492": {
    q: "Christopher Columbus landing 1492 painting",
    metrics: [{ label: "Landfall", value: "12 October 1492" }],
  },
  "machu-picchu": {
    q: "Machu Picchu Huayna Picchu",
    featured: true,
    metrics: [
      { label: "Elevation", value: "2,430 m" },
      { label: "Built", value: "≈ 1450 CE" },
      { label: "Builders", value: "Inca Empire" },
    ],
    detail:
      "Granite blocks are cut so precisely that mortar was unnecessary, and the stonework survives earthquakes. The terraces drain rain while holding thin mountain soil.",
  },
  "scientific-revolution": {
    q: "Principia Mathematica Newton 1687 title page",
    featured: true,
    metrics: [
      { label: "De revolutionibus", value: "1543" },
      { label: "Principia", value: "1687" },
    ],
    quote: {
      text: "If I have seen further it is by standing on the shoulders of Giants.",
      attribution: "Isaac Newton, letter to Robert Hooke, 1675",
    },
    detail:
      "Copernicus placed the Sun at the centre, Galileo trained a telescope on Jupiter, and Newton unified the heavens and the Earth under one law of gravitation.",
  },
  "atlantic-slavery": {
    q: "Slave ship Brookes diagram",
    metrics: [
      { label: "People embarked", value: "≈ 12.5 million" },
      { label: "Years", value: "1526–1867" },
    ],
  },
  "taj-mahal": {
    q: "Taj Mahal Agra",
    metrics: [
      { label: "Built", value: "1632–1653" },
      { label: "Height", value: "≈ 73 m" },
    ],
  },
  "industrial-revolution": {
    q: "Coalbrookdale by Night",
    featured: true,
    metrics: [
      { label: "Period", value: "≈ 1760–1840" },
      { label: "Key engines", value: "Watt steam engine, 1769" },
    ],
    detail:
      "Steam power freed factories from rivers, and coal-fired railways collapsed distances. Cities swelled, wages and pollution rose, and the climate began the shift humans are still living through.",
  },
  "haitian-revolution": {
    q: "Toussaint Louverture portrait",
    metrics: [{ label: "Independence", value: "1 January 1804" }],
  },
  "french-revolution": {
    q: "Storming of the Bastille Houel painting",
    metrics: [{ label: "Bastille stormed", value: "14 July 1789" }],
  },
  "rosetta-stone": {
    q: "Rosetta Stone British Museum",
    metrics: [
      { label: "Scripts", value: "Hieroglyphic, Demotic, Greek" },
      { label: "Deciphered", value: "1822, Champollion" },
    ],
  },
  telegraph: {
    q: "Morse telegraph key",
    metrics: [
      { label: "First public line", value: "Washington–Baltimore, ≈ 64 km" },
      { label: "First message", value: "24 May 1844" },
    ],
    quote: { text: "What hath God wrought.", attribution: "Samuel Morse, 1844" },
  },
  "darwin-origin": {
    q: "Charles Darwin portrait 1880",
    featured: true,
    metrics: [
      { label: "Published", value: "24 November 1859" },
      { label: "First print run", value: "1,250 copies" },
    ],
    quote: {
      text: "There is grandeur in this view of life.",
      attribution: "Charles Darwin, On the Origin of Species",
    },
    detail:
      "Darwin spent twenty years gathering evidence from barnacles, finches, and pigeons before publishing. The first edition sold out on its first day.",
  },
  "meiji-restoration": { q: "Emperor Meiji" },
  "electric-light": {
    q: "Edison light bulb carbon filament",
    metrics: [{ label: "First long test", value: "≈ 13.5 hours, Oct 1879" }],
  },
  "wright-flight": {
    q: "Wright Flyer first flight 1903",
    featured: true,
    metrics: [
      { label: "Flight date", value: "17 December 1903" },
      { label: "Longest flight that day", value: "59 seconds" },
      { label: "First flight", value: "12 seconds, 37 m" },
    ],
    detail:
      "Four short flights took place in a strong wind on the dunes at Kitty Hawk. The brothers had built their own wind tunnel and engine to solve the control problem.",
  },
  "special-relativity": {
    q: "Albert Einstein 1905 patent office Bern",
    metrics: [{ label: "Papers in 1905", value: "4" }],
  },
  ww1: {
    q: "Western Front trench soldiers 1916",
    metrics: [
      { label: "Years", value: "1914–1918" },
      { label: "Military deaths", value: "≈ 9–10 million" },
    ],
  },
  penicillin: {
    q: "Alexander Fleming penicillin culture plate",
    metrics: [{ label: "Discovered", value: "September 1928" }],
    quote: {
      text: "One sometimes finds what one is not looking for.",
      attribution: "Alexander Fleming",
    },
  },
  "ww2-end": {
    q: "Signing of the Japanese Instrument of Surrender USS Missouri",
    metrics: [
      { label: "Deaths", value: "≈ 70–85 million" },
      { label: "UN founded", value: "24 October 1945" },
    ],
  },
  "india-independence": {
    q: "Jawaharlal Nehru 1947",
    metrics: [
      { label: "Date", value: "15 August 1947" },
      { label: "People displaced", value: "≈ 10–20 million" },
    ],
    quote: {
      text: "At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.",
      attribution: "Jawaharlal Nehru, 14 August 1947",
    },
  },
  "dna-structure": {
    q: "DNA double helix model Watson Crick",
    featured: true,
    metrics: [
      { label: "Published", value: "25 April 1953, Nature" },
      { label: "Helix diameter", value: "≈ 2 nm" },
      { label: "Turn length", value: "3.4 nm" },
    ],
    quote: {
      text: "It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism.",
      attribution: "Watson and Crick, Nature, 1953",
    },
    detail:
      "Rosalind Franklin's Photo 51, taken by her student Raymond Gosling, gave the decisive X-ray evidence of a helix. The model explained how genetic information is copied.",
  },
  "apollo-11": {
    q: "Buzz Aldrin Apollo 11 lunar surface",
    featured: true,
    metrics: [
      { label: "Landing", value: "20 July 1969" },
      { label: "Time on surface", value: "21 h 36 min" },
      { label: "Samples returned", value: "≈ 21.5 kg" },
      { label: "Distance to Moon", value: "≈ 384,400 km" },
    ],
    quote: {
      text: "That's one small step for man, one giant leap for mankind.",
      attribution: "Neil Armstrong, 20 July 1969",
    },
    detail:
      "Apollo 11 used a computer with about 4 KB of RAM. Armstrong flew the lunar module manually past a boulder field, landing with seconds of fuel to spare.",
  },
  "internet-arpanet": {
    q: "ARPANET",
    metrics: [
      { label: "First message", value: "29 October 1969" },
      { label: "TCP/IP adopted", value: "1 January 1983" },
    ],
  },
  "march-on-washington": {
    q: "March on Washington 1963 Lincoln Memorial",
    metrics: [
      { label: "Date", value: "28 August 1963" },
      { label: "Participants", value: "≈ 250,000" },
    ],
    quote: { text: "I have a dream.", attribution: "Martin Luther King Jr., 28 August 1963" },
  },
  "fall-berlin-wall": {
    q: "Berlin Wall fall 1989 Brandenburg Gate",
    metrics: [
      { label: "Date", value: "9 November 1989" },
      { label: "Wall length around West Berlin", value: "155 km" },
    ],
  },
  "smallpox-eradication": {
    q: "Smallpox vaccination campaign WHO",
    metrics: [
      { label: "Declared eradicated", value: "8 May 1980" },
      { label: "Last natural case", value: "1977, Somalia" },
    ],
  },
  "world-wide-web": {
    q: "Tim Berners-Lee CERN NeXT computer first web server",
    featured: true,
    metrics: [
      { label: "Proposal", value: "March 1989" },
      { label: "Public", value: "6 August 1991" },
    ],
    quote: { text: "This is for everyone.", attribution: "Tim Berners-Lee, London 2012 Olympics" },
    detail:
      "Berners-Lee proposed a system of linked documents at CERN. CERN released the web's code into the public domain in 1993, so no licence ever stood in the way.",
  },
  "human-genome": {
    q: "Human Genome Project chromosome ideogram",
    featured: true,
    metrics: [
      { label: "Base pairs", value: "≈ 3.1 billion" },
      { label: "Genes", value: "≈ 20,000" },
      { label: "Cost", value: "≈ US$2.7 billion" },
    ],
    detail:
      "Two competing efforts, public and private, mapped the genome in just over a decade. Sequencing now costs about the price of a phone.",
  },
  iphone: {
    q: "iPhone first generation 2007",
    metrics: [
      { label: "Unveiled", value: "9 January 2007" },
      { label: "On sale", value: "29 June 2007" },
    ],
    quote: {
      text: "Every once in a while, a revolutionary product comes along that changes everything.",
      attribution: "Steve Jobs, 9 January 2007",
    },
  },
  "paris-climate": {
    q: "Paris Agreement signing COP21",
    metrics: [
      { label: "Adopted", value: "12 December 2015" },
      { label: "Parties", value: "196" },
    ],
  },
  "covid-pandemic": {
    q: "COVID-19 vaccine vial",
    metrics: [
      { label: "First vaccine authorised", value: "December 2020" },
      { label: "Pandemic declared", value: "11 March 2020" },
    ],
  },
};
