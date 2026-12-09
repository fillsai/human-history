import { blobPathFor } from "./common.ts";
import type { Book, EraKey, Level } from "./schema.ts";

export type Seed = {
  id: string;
  title: string;
  country: string;
  publisher: string;
  language: string;
  level: Level;
  kind?: Book["kind"];
  topics: string[];
  eraKeys: EraKey[];
  licence: string;
  officialUrl: string;
  /** Single direct URL (assembly "single" unless `type` says otherwise). */
  url?: string;
  parts?: string[];
  type?: "single" | "zip-merge" | "chapters" | "concat";
  priority?: 1 | 2 | 3;
  sourceNote?: string;
  /** If set the book is catalogued but never downloaded. */
  linkOnly?: string;
};

export function mk(s: Seed): Book {
  const parts = s.parts ?? (s.url ? [s.url] : []);
  const type = s.type ?? (parts.length > 1 ? "chapters" : "single");
  return {
    id: s.id,
    title: s.title,
    country: s.country,
    publisher: s.publisher,
    language: s.language,
    level: s.level,
    kind: s.kind ?? "textbook",
    topics: s.topics,
    eraKeys: s.eraKeys,
    licence: s.licence,
    officialUrl: s.officialUrl,
    pdfUrl: s.linkOnly || parts.length === 0 ? null : parts[0]!,
    assembly: s.linkOnly || parts.length === 0 ? null : { type, parts },
    priority: s.priority ?? 2,
    sizeBytes: null,
    sha256: null,
    blobPath: blobPathFor(s.country, s.id),
    status: s.linkOnly ? "link-only" : "pending",
    statusNote: s.linkOnly,
    sourceNote: s.sourceNote,
  };
}

const US = "United States";
const CC = "CC BY 4.0 (OpenStax)";
const OS = "https://openstax.org/subjects/math";

/** Hand-curated books with known official/author-hosted URLs. */
export const seeds: Seed[] = [
  // ---------- United States: university open texts ----------
  {
    id: "guichard-calculus", title: "Calculus (Early Transcendentals)", country: US,
    publisher: "David Guichard / Whitman College", language: "en", level: "undergrad",
    topics: ["limits", "derivatives", "integrals", "series", "vector calculus"], eraKeys: ["calculus", "analysis"],
    licence: "CC BY-NC-SA 3.0", officialUrl: "https://www.whitman.edu/mathematics/calculus_online/",
    url: "https://www.whitman.edu/mathematics/calculus/calculus.pdf", priority: 1,
  },
  {
    id: "guichard-combinatorics-graph-theory", title: "An Introduction to Combinatorics and Graph Theory", country: US,
    publisher: "David Guichard / Whitman College", language: "en", level: "undergrad",
    topics: ["counting", "graph theory", "Ramsey theory"], eraKeys: ["discrete"],
    licence: "CC BY-NC-SA 4.0", officialUrl: "https://www.whitman.edu/mathematics/cgt_online/book/",
    url: "https://www.whitman.edu/mathematics/cgt_online/cgt.pdf",
  },
  {
    id: "stitz-zeager-precalculus", title: "Precalculus", country: US,
    publisher: "Carl Stitz & Jeff Zeager / Lakeland CC", language: "en", level: "upper-secondary",
    topics: ["functions", "polynomials", "exponentials", "trigonometry", "conics"], eraKeys: ["algebra", "trigonometry"],
    licence: "CC BY-NC-SA 3.0", officialUrl: "https://www.stitz-zeager.com/",
    url: "https://www.stitz-zeager.com/szprecalculus07042013.pdf",
  },
  {
    id: "stitz-zeager-college-algebra", title: "College Algebra", country: US,
    publisher: "Carl Stitz & Jeff Zeager / Lakeland CC", language: "en", level: "upper-secondary",
    topics: ["linear and quadratic functions", "polynomials", "rational functions", "logarithms"], eraKeys: ["algebra"],
    licence: "CC BY-NC-SA 3.0", officialUrl: "https://www.stitz-zeager.com/",
    url: "https://www.stitz-zeager.com/szca07042013.pdf",
  },
  {
    id: "stitz-zeager-trigonometry", title: "Trigonometry (Stitz-Zeager)", country: US,
    publisher: "Carl Stitz & Jeff Zeager / Lakeland CC", language: "en", level: "upper-secondary",
    topics: ["trigonometric functions", "identities", "polar coordinates"], eraKeys: ["trigonometry", "geometry"],
    licence: "CC BY-NC-SA 3.0", officialUrl: "https://www.stitz-zeager.com/",
    url: "https://www.stitz-zeager.com/szct07042013.pdf",
  },
  {
    id: "lebl-basic-analysis-1", title: "Basic Analysis I: Introduction to Real Analysis, Vol. 1", country: US,
    publisher: "Jiří Lebl", language: "en", level: "undergrad",
    topics: ["real numbers", "sequences", "continuity", "derivatives", "Riemann integral"], eraKeys: ["analysis"],
    licence: "CC BY-NC-SA 4.0", officialUrl: "https://www.jirka.org/ra/", url: "https://www.jirka.org/ra/realanal.pdf", priority: 1,
  },
  {
    id: "lebl-basic-analysis-2", title: "Basic Analysis II: Introduction to Real Analysis, Vol. 2", country: US,
    publisher: "Jiří Lebl", language: "en", level: "undergrad",
    topics: ["metric spaces", "several-variable calculus", "Fourier series"], eraKeys: ["analysis"],
    licence: "CC BY-NC-SA 4.0", officialUrl: "https://www.jirka.org/ra/", url: "https://www.jirka.org/ra/realanal2.pdf",
  },
  {
    id: "lebl-differential-equations", title: "Notes on Diffy Qs: Differential Equations for Engineers", country: US,
    publisher: "Jiří Lebl", language: "en", level: "undergrad",
    topics: ["ODE", "Laplace transforms", "Fourier series", "PDE"], eraKeys: ["differential-equations", "calculus"],
    licence: "CC BY-SA 4.0", officialUrl: "https://www.jirka.org/diffyqs/", url: "https://www.jirka.org/diffyqs/diffyqs.pdf",
  },
  {
    id: "hefferon-linear-algebra", title: "Linear Algebra", country: US,
    publisher: "Jim Hefferon / Saint Michael's College", language: "en", level: "undergrad",
    topics: ["linear systems", "vector spaces", "maps", "determinants", "similarity"], eraKeys: ["linear-algebra"],
    licence: "CC BY-SA 2.5 or GFDL", officialUrl: "https://hefferon.net/linearalgebra/",
    url: "https://jheffero.w3.uvm.edu/linearalgebra/book.pdf", priority: 1,
  },
  {
    id: "hammack-book-of-proof", title: "Book of Proof (3rd ed.)", country: US,
    publisher: "Richard Hammack / Virginia Commonwealth University", language: "en", level: "undergrad",
    topics: ["logic", "sets", "proof techniques", "relations", "cardinality"], eraKeys: ["logic", "discrete"],
    licence: "CC BY-ND 4.0", officialUrl: "https://www.people.vcu.edu/~rhammack/BookOfProof/",
    url: "https://www.people.vcu.edu/~rhammack/BookOfProof/Main.pdf", priority: 1,
    linkOnly: "Download failed: www.people.vcu.edu TLS handshake rejected from this machine (https://www.people.vcu.edu/~rhammack/BookOfProof/Main.pdf).",
  },
  {
    id: "grinstead-snell-probability", title: "Introduction to Probability", country: US,
    publisher: "Charles Grinstead & J. Laurie Snell / Dartmouth", language: "en", level: "undergrad",
    topics: ["discrete probability", "Markov chains", "random walks"], eraKeys: ["probability"],
    licence: "GNU FDL", officialUrl: "https://math.dartmouth.edu/~prob/prob/prob.pdf", url: "https://math.dartmouth.edu/~prob/prob/prob.pdf", priority: 1,
  },
  {
    id: "treil-linear-algebra-done-wrong", title: "Linear Algebra Done Wrong", country: US,
    publisher: "Sergei Treil / Brown University", language: "en", level: "undergrad",
    topics: ["vector spaces", "spectral theory", "inner products", "Jordan form"], eraKeys: ["linear-algebra"],
    licence: "Free for personal/educational use (author-hosted)", officialUrl: "https://www.math.brown.edu/streil/papers/LADW/LADW.html",
    url: "https://www.math.brown.edu/streil/papers/LADW/LADW_2017-09-04.pdf",
  },
  {
    id: "axler-ladr-4e", title: "Linear Algebra Done Right (4th ed.)", country: US,
    publisher: "Sheldon Axler / Springer (open access)", language: "en", level: "undergrad",
    topics: ["vector spaces", "operators", "eigenvalues", "inner products", "spectral theorem"], eraKeys: ["linear-algebra"],
    licence: "CC BY-NC 4.0 (open access edition)", officialUrl: "https://linear.axler.net/", url: "https://linear.axler.net/LADR4e.pdf", priority: 1,
  },
  {
    id: "hatcher-algebraic-topology", title: "Algebraic Topology", country: US,
    publisher: "Allen Hatcher / Cornell", language: "en", level: "grad",
    topics: ["fundamental group", "homology", "cohomology", "homotopy"], eraKeys: ["topology"],
    licence: "Author-hosted, free for personal use", officialUrl: "https://pi.math.cornell.edu/~hatcher/AT/ATpage.html",
    url: "https://pi.math.cornell.edu/~hatcher/AT/AT.pdf", priority: 1,
  },
  {
    id: "hatcher-vector-bundles-k-theory", title: "Vector Bundles and K-Theory", country: US,
    publisher: "Allen Hatcher / Cornell", language: "en", level: "grad",
    topics: ["vector bundles", "K-theory", "characteristic classes"], eraKeys: ["topology"],
    licence: "Author-hosted, free for personal use", officialUrl: "https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html",
    url: "https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf",
  },
  {
    id: "hatcher-point-set-topology-notes", title: "Notes on Introductory Point-Set Topology", country: US,
    publisher: "Allen Hatcher / Cornell", language: "en", level: "undergrad",
    topics: ["topological spaces", "continuity", "compactness", "connectedness", "quotients"], eraKeys: ["topology"],
    licence: "Author-hosted, free for personal use", officialUrl: "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
    url: "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
  },
  {
    id: "open-logic-project", title: "Open Logic Project (complete)", country: US,
    publisher: "Open Logic Project (Awodey, Bruckner, Button, Zach et al.)", language: "en", level: "undergrad",
    topics: ["propositional logic", "first-order logic", "computability", "incompleteness", "set theory"], eraKeys: ["logic"],
    licence: "CC BY 4.0", officialUrl: "https://openlogicproject.org/", url: "https://builds.openlogicproject.org/open-logic-complete.pdf",
  },
  {
    id: "mit-mathematics-for-computer-science", title: "Mathematics for Computer Science", country: US,
    publisher: "Lehman, Leighton, Meyer / MIT", language: "en", level: "undergrad",
    topics: ["proofs", "induction", "number theory", "graph theory", "probability"], eraKeys: ["discrete", "logic", "number-theory", "probability"],
    licence: "CC BY-SA 3.0", officialUrl: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    url: "https://courses.csail.mit.edu/6.042/spring18/mcs.pdf", priority: 1,
  },
  {
    id: "ucdavis-linear-algebra", title: "Linear Algebra (Cherney, Denton, Thomas, Waldron)", country: US,
    publisher: "UC Davis", language: "en", level: "undergrad",
    topics: ["linear systems", "vector spaces", "eigenvectors", "diagonalisation"], eraKeys: ["linear-algebra"],
    licence: "CC BY-NC-SA", officialUrl: "https://www.math.ucdavis.edu/~linear/", url: "https://www.math.ucdavis.edu/~linear/linear-guest.pdf",
  },
  {
    id: "shoup-computational-number-theory", title: "A Computational Introduction to Number Theory and Algebra (2nd ed.)", country: US,
    publisher: "Victor Shoup / NYU", language: "en", level: "undergrad",
    topics: ["congruences", "finite fields", "primality", "cryptography basics"], eraKeys: ["number-theory", "abstract-algebra"],
    licence: "CC BY-NC-ND (author-hosted)", officialUrl: "https://shoup.net/ntb/", url: "https://shoup.net/ntb/ntb-v2.pdf",
  },
  {
    id: "stein-elementary-number-theory", title: "Elementary Number Theory: Primes, Congruences, and Secrets", country: US,
    publisher: "William Stein", language: "en", level: "undergrad",
    topics: ["primes", "congruences", "quadratic reciprocity", "cryptography", "elliptic curves"], eraKeys: ["number-theory"],
    licence: "CC BY-SA 3.0 (author-hosted)", officialUrl: "https://wstein.org/ent/", url: "https://wstein.org/ent/ent.pdf", priority: 1,
  },
  {
    id: "clark-elementary-number-theory", title: "Elementary Number Theory (UGA lecture notes)", country: US,
    publisher: "Pete L. Clark / University of Georgia", language: "en", level: "undergrad",
    topics: ["divisibility", "congruences", "quadratic forms", "arithmetic functions"], eraKeys: ["number-theory"],
    licence: "Author-hosted lecture notes", officialUrl: "https://alpha.math.uga.edu/~pete/",
    url: "https://alpha.math.uga.edu/~pete/4400FULL.pdf",
    linkOnly: "Download failed: alpha.math.uga.edu connection timed out (https://alpha.math.uga.edu/~pete/4400FULL.pdf); retry later.",
  },
  {
    id: "downey-think-stats-2", title: "Think Stats (2nd ed.)", country: US,
    publisher: "Allen B. Downey / Green Tea Press", language: "en", level: "undergrad",
    topics: ["exploratory statistics", "distributions", "hypothesis testing", "regression"], eraKeys: ["statistics", "probability"],
    licence: "CC BY-NC 3.0", officialUrl: "https://greenteapress.com/wp/think-stats-2e/", url: "https://greenteapress.com/thinkstats2/thinkstats2.pdf",
  },
  {
    id: "leinster-basic-category-theory", title: "Basic Category Theory", country: "United Kingdom",
    publisher: "Tom Leinster / Cambridge University Press (arXiv)", language: "en", level: "grad",
    topics: ["categories", "functors", "adjunctions", "limits", "monads"], eraKeys: ["category-theory", "abstract-algebra"],
    licence: "arXiv, author-approved free distribution", officialUrl: "https://arxiv.org/abs/1612.09375", url: "https://arxiv.org/pdf/1612.09375",
  },
  {
    id: "riehl-category-theory-in-context", title: "Category Theory in Context", country: US,
    publisher: "Emily Riehl / Dover (author-hosted)", language: "en", level: "grad",
    topics: ["categories", "universal properties", "Yoneda lemma", "adjunctions"], eraKeys: ["category-theory"],
    licence: "Free author copy (Dover, CC BY-NC-SA)", officialUrl: "https://emilyriehl.github.io/files/context.pdf",
    url: "https://emilyriehl.github.io/files/context.pdf",
  },
  {
    id: "chen-napkin", title: "An Infinitely Large Napkin", country: US,
    publisher: "Evan Chen", language: "en", level: "undergrad",
    topics: ["abstract algebra", "topology", "complex analysis", "algebraic geometry", "set theory", "category theory"],
    eraKeys: ["abstract-algebra", "topology", "complex-analysis", "algebraic-geometry", "category-theory", "logic"],
    licence: "Author-hosted, free (CC BY-NC-SA 4.0)", officialUrl: "https://web.evanchen.cc/napkin.html",
    url: "https://venhance.github.io/napkin/Napkin.pdf", priority: 1,
  },
  {
    id: "beck-complex-variables", title: "A First Course in Complex Analysis", country: US,
    publisher: "Matthias Beck, Gerald Marchesi, Dennis Pixton, Lucas Sabalka / SFSU", language: "en", level: "undergrad",
    topics: ["analytic functions", "Cauchy integral theorem", "residues"], eraKeys: ["complex-analysis", "analysis"],
    licence: "CC BY-NC-SA 3.0", officialUrl: "https://math.sfsu.edu/beck/complex.html", url: "https://math.sfsu.edu/beck/papers/complexorange.pdf",
    linkOnly: "Download blocked: math.sfsu.edu returns HTTP 403 to scripted clients (https://math.sfsu.edu/beck/papers/complexorange.pdf).",
  },
  {
    id: "trench-real-analysis", title: "Introduction to Real Analysis", country: US,
    publisher: "William F. Trench / Trinity University", language: "en", level: "undergrad",
    topics: ["real numbers", "differential calculus", "integration", "series", "metric spaces"], eraKeys: ["analysis"],
    licence: "Free (Trinity Digital Commons, CC BY-NC-SA)", officialUrl: "https://digitalcommons.trinity.edu/mono/7/",
    url: "https://digitalcommons.trinity.edu/cgi/viewcontent.cgi?article=1006&context=mono",
    linkOnly: "Download blocked: Trinity Digital Commons returns HTTP 403 to scripted clients.",
  },
  {
    id: "morris-topology-without-tears", title: "Topology Without Tears", country: "Australia",
    publisher: "Sidney A. Morris / University of New England & Federation University", language: "en", level: "undergrad",
    topics: ["metric spaces", "topological spaces", "compactness", "connectedness"], eraKeys: ["topology"],
    licence: "Free author copy (non-commercial)", officialUrl: "https://www.topologywithouttears.net/",
    url: "https://www.topologywithouttears.net/topbook.pdf",
    linkOnly: "Download failed: topbook.pdf returns 404 (file moved); see the official page for the current edition.",
  },
  {
    id: "judson-abstract-algebra", title: "Abstract Algebra: Theory and Applications", country: US,
    publisher: "Thomas W. Judson / Stephen F. Austin State University", language: "en", level: "undergrad",
    topics: ["groups", "rings", "fields", "Galois theory", "coding theory"], eraKeys: ["abstract-algebra"],
    licence: "GFDL 1.2", officialUrl: "http://abstract.ups.edu/", url: "http://abstract.ups.edu/download/aata-20240803.pdf", priority: 1,
    linkOnly: "Download failed: abstract.ups.edu (now abstract.pugetsound.edu) did not resolve/serve a PDF from this network; official page is the source.",
  },
  {
    id: "beezer-first-course-linear-algebra", title: "A First Course in Linear Algebra", country: US,
    publisher: "Robert A. Beezer / University of Puget Sound", language: "en", level: "undergrad",
    topics: ["systems", "vector spaces", "determinants", "eigenvalues", "linear transformations"], eraKeys: ["linear-algebra"],
    licence: "GFDL 1.2", officialUrl: "https://linear.pugetsound.edu/", url: "https://linear.pugetsound.edu/download/fcla-3.50-tablet.pdf",
  },
  {
    id: "selinger-linear-algebra", title: "Linear Algebra (Dalhousie lecture notes)", country: "Canada",
    publisher: "Peter Selinger / Dalhousie University", language: "en", level: "undergrad",
    topics: ["linear systems", "vector spaces", "eigenvalues", "orthogonality"], eraKeys: ["linear-algebra"],
    licence: "Free (author-hosted notes)", officialUrl: "https://www.mathstat.dal.ca/~selinger/linear-algebra/",
    url: "https://www.mathstat.dal.ca/~selinger/linear-algebra/downloads/LinearAlgebra.pdf",
  },
  {
    id: "deisenroth-mathematics-for-machine-learning", title: "Mathematics for Machine Learning", country: "United Kingdom",
    publisher: "Deisenroth, Faisal, Ong / Imperial College & Cambridge University Press", language: "en", level: "undergrad",
    topics: ["linear algebra", "analytic geometry", "matrix decompositions", "vector calculus", "probability", "optimisation"],
    eraKeys: ["linear-algebra", "calculus", "probability", "statistics"],
    licence: "Free PDF for personal use (CUP)", officialUrl: "https://mml-book.github.io/", url: "https://mml-book.github.io/book/mml-book.pdf",
  },
  {
    id: "teschl-odes-dynamical-systems", title: "Ordinary Differential Equations and Dynamical Systems", country: "Austria",
    publisher: "Gerald Teschl / University of Vienna", language: "en", level: "grad",
    topics: ["ODE", "dynamical systems", "stability", "Sturm-Liouville"], eraKeys: ["differential-equations", "analysis"],
    licence: "Author-hosted, free for personal use", officialUrl: "https://www.mat.univie.ac.at/~gerald/ftp/book-ode/",
    url: "https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf",
  },
  {
    id: "teschl-mathematical-methods-quantum-mechanics", title: "Mathematical Methods in Quantum Mechanics (with Applications to Schrödinger Operators)", country: "Austria",
    publisher: "Gerald Teschl / University of Vienna", language: "en", level: "grad",
    topics: ["Hilbert spaces", "self-adjoint operators", "spectral theory", "Schrödinger operators"], eraKeys: ["analysis"],
    licence: "Author-hosted, free for personal use", officialUrl: "https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/",
    url: "https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf",
  },
  {
    id: "exo7-algebre-1", title: "Cours de mathématiques: Algèbre 1", country: "France",
    publisher: "Exo7 (Arnaud Bodin et al., Université de Lille)", language: "fr", level: "undergrad",
    topics: ["logique", "ensembles", "arithmétique", "polynômes", "groupes", "matrices"], eraKeys: ["algebra", "logic", "number-theory", "linear-algebra"],
    licence: "CC BY-NC-SA 4.0", officialUrl: "http://exo7.emath.fr/cours.html", url: "https://exo7.emath.fr/cours/livre-algebre-1.pdf",
  },
  {
    id: "exo7-analyse-1", title: "Cours de mathématiques: Analyse 1", country: "France",
    publisher: "Exo7 (Arnaud Bodin et al., Université de Lille)", language: "fr", level: "undergrad",
    topics: ["réels", "suites", "limites", "continuité", "dérivées", "intégrales"], eraKeys: ["analysis", "calculus"],
    licence: "CC BY-NC-SA 4.0", officialUrl: "http://exo7.emath.fr/cours.html", url: "https://exo7.emath.fr/cours/livre-analyse-1.pdf",
  },
  // ---------- Milne course notes (Canada/UK/US: University of Michigan) ----------
  ...(
    [
      ["GT", "Group Theory", ["groups", "Sylow theorems", "solvable groups"], ["abstract-algebra"]],
      ["FT", "Fields and Galois Theory", ["field extensions", "Galois groups"], ["abstract-algebra"]],
      ["AG", "Algebraic Geometry", ["varieties", "schemes"], ["algebraic-geometry"]],
      ["ANT", "Algebraic Number Theory", ["number fields", "ideal class group", "ramification"], ["number-theory", "abstract-algebra"]],
      ["CFT", "Class Field Theory", ["class field theory", "adeles"], ["number-theory"]],
      ["MF", "Modular Functions and Modular Forms", ["modular forms", "elliptic curves"], ["number-theory", "complex-analysis"]],
      ["AV", "Abelian Varieties", ["abelian varieties", "Jacobians"], ["algebraic-geometry"]],
      ["LEC", "Elliptic Curves", ["elliptic curves", "group law"], ["number-theory", "algebraic-geometry"]],
      ["CM", "Complex Multiplication", ["CM elliptic curves"], ["number-theory"]],
      ["LAG", "Linear Algebraic Groups", ["algebraic groups", "Lie algebras"], ["algebraic-geometry", "abstract-algebra"]],
      ["RG", "Reductive Groups", ["reductive groups", "root data"], ["abstract-algebra"]],
    ] as const
  ).map(
    ([code, name, topics, era]): Seed => ({
      id: `milne-${code.toLowerCase()}`, title: `${name} (J. S. Milne course notes)`, country: US,
      publisher: "James S. Milne", language: "en", level: "grad",
      topics: [...topics], eraKeys: [...era],
      licence: "Author-hosted, free for personal use", officialUrl: "https://www.jmilne.org/math/CourseNotes/",
      url: `https://www.jmilne.org/math/CourseNotes/${code}.pdf`,
    }),
  ),

  // ---------- India: IIT / IISc open notes ----------
  {
    id: "iitb-balachandran-real-analysis", title: "Real Mathematical Analysis (lecture notes)", country: "India",
    publisher: "Niranjan Balachandran, IIT Bombay", language: "en", level: "undergrad",
    topics: ["real line", "sequences", "metric spaces", "Riemann integration", "uniform convergence"], eraKeys: ["analysis"],
    licence: "Author-hosted lecture notes", officialUrl: "https://www.math.iitb.ac.in/~niranj/",
    url: "https://www.math.iitb.ac.in/~niranj/Real_Mathematical_Analysis.pdf", priority: 1,
  },
  // ---------- Brazil (OBMEP, Ministry of Education programme) ----------
  ...[1, 2, 3, 4, 5, 6].map((n): Seed => ({
    id: `obmep-pic-apostila-${n}`, title: `OBMEP PIC Apostila ${n} (Olimpíada Brasileira de Matemática das Escolas Públicas)`,
    country: "Brazil", publisher: "OBMEP / IMPA / Ministério da Educação", language: "pt", level: "olympiad-jee", kind: "problems",
    topics: ["olympiad problems", "number theory", "combinatorics", "geometry"], eraKeys: ["number-theory", "geometry", "discrete"],
    licence: "Free public programme material (OBMEP)", officialUrl: "https://www.obmep.org.br/material.htm",
    url: `https://www.obmep.org.br/docs/apostila${n}.pdf`,
  })),
  // ---------- Singapore ----------
  {
    id: "moe-sg-secondary-maths-syllabus-g2-g3", title: "Secondary Mathematics Syllabuses G2 & G3 (Sec 1-4)", country: "Singapore",
    publisher: "Ministry of Education Singapore", language: "en", level: "lower-secondary", kind: "syllabus",
    topics: ["number and algebra", "geometry and measurement", "statistics and probability"], eraKeys: ["arithmetic", "algebra", "geometry", "statistics"],
    licence: "Personal / non-commercial educational use (MOE)", officialUrl: "https://www.moe.gov.sg/secondary/courses/mathematics",
    url: "https://www.moe.gov.sg/media/files/secondary/fsbb/syllabus/2020%20G2%20and%20G3%20Mathematics%20Syllabuses.pdf", priority: 3,
  },
  {
    id: "singapore-textbooks-link-only", title: "Singapore MOE-approved textbooks (Marshall Cavendish / Shing Lee)", country: "Singapore",
    publisher: "Ministry of Education Singapore / commercial publishers", language: "en", level: "primary",
    topics: ["Singapore Math", "bar models"], eraKeys: ["arithmetic"], licence: "Commercial; not freely distributed",
    officialUrl: "https://www.moe.gov.sg/primary/curriculum/syllabus", linkOnly: "No free official PDF: MOE publishes syllabuses only; approved textbooks are sold by commercial publishers.",
  },
  // ---------- Japan / Korea / others (catalogued, not downloadable) ----------
  {
    id: "japan-mext-textbooks-link-only", title: "Japanese MEXT-authorised mathematics textbooks (Tokyo Shoseki 新しい算数 / 新しい数学)", country: "Japan",
    publisher: "Tokyo Shoseki (MEXT-authorised)", language: "ja", level: "primary",
    topics: ["arithmetic", "geometry", "algebra"], eraKeys: ["arithmetic", "geometry", "algebra"],
    licence: "Commercial; free to students in Japan but not published as free PDFs", officialUrl: "https://www.mext.go.jp/a_menu/shotou/kyoukasho/gaiyou/04060901/",
    linkOnly: "Japan distributes textbooks free in print to pupils; no official free PDF. English editions are sold (Tokyo Shoseki e-books). JICA workbooks are catalogued separately.",
  },
  {
    id: "korea-ebs-textbooks-link-only", title: "Korean national curriculum mathematics textbooks (Ministry of Education / KICE)", country: "South Korea",
    publisher: "Ministry of Education Korea", language: "ko", level: "upper-secondary",
    topics: ["curriculum"], eraKeys: ["algebra", "calculus"], licence: "Government curriculum; textbooks via private publishers",
    officialUrl: "https://www.moe.go.kr/", linkOnly: "Textbooks are published by authorised commercial publishers; only the 2022 curriculum document is public (not a textbook).",
  },
  {
    id: "china-smartedu-link-only", title: "National Smart Education Platform (国家中小学智慧教育平台) mathematics textbooks", country: "China",
    publisher: "Ministry of Education of China / People's Education Press", language: "zh", level: "primary",
    topics: ["PEP primary and secondary mathematics"], eraKeys: ["arithmetic", "geometry", "algebra"], licence: "Free to the public; login/token required for file download",
    officialUrl: "https://basic.smartedu.cn/tchMaterial", linkOnly: "Official portal serves PDFs only behind an authenticated viewer (403 to scripts). The PEP books themselves are downloaded from the community mirror listed under china-pep-* entries.",
  },
  {
    id: "engageny-eureka-link-only", title: "EngageNY / Eureka Math (NYSED), all grades, archive.org mirror", country: US,
    publisher: "New York State Education Department", language: "en", level: "primary",
    topics: ["K-12 modules"], eraKeys: ["arithmetic", "algebra", "geometry"], licence: "CC BY-NC-SA 3.0 US",
    officialUrl: "https://www.nysed.gov/curriculum-instruction/engageny", linkOnly: "Distributed as many per-module ZIPs of lesson PDFs (e.g. Grade 8 modules 29-73 MB each); catalogued as link-only. Source: https://archive.org/details/engageny-mathematics",
  },
  {
    id: "kenya-kicd-link-only", title: "Kenya KICD secondary mathematics student books", country: "Kenya",
    publisher: "Kenya Institute of Curriculum Development / Kenya Literature Bureau", language: "en", level: "upper-secondary",
    topics: ["Form 1-4 mathematics"], eraKeys: ["algebra", "geometry"], licence: "Commercial publisher (KLB)",
    officialUrl: "https://kicd.ac.ke/books/", linkOnly: "KICD lists the books but exposes no free PDF download.",
  },
];
