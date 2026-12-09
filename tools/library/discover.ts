/**
 * Builds tools/library/catalog.json from:
 *   - hand-curated seeds (sources.ts)
 *   - NCERT (India): textbook ZIPs + Exemplar chapter lists scraped from ncert.nic.in
 *   - OpenStax (US) - official PDF URLs
 *   - PEP and other Chinese books mirrored in github.com/TapXWorld/ChinaTextbook (git tree via `gh api`)
 *   - Soviet/Russian Mir Publishers maths titles on archive.org (metadata API picks the PDF)
 *   - Siyavula (South Africa), Avoin matematiikka (Finland), JICA primary workbooks (Japan)
 * Existing fetch state (status, sha256, size, blob) is preserved by id.
 *
 * Usage: bun run discover.ts [--offline]
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CACHE_DIR, UA, ensureDir, loadCatalog, saveCatalog, sleep } from "./common.ts";
import type { Book, EraKey, Level } from "./schema.ts";
import { mk, seeds, type Seed } from "./sources.ts";

const offline = process.argv.includes("--offline");
const out: Seed[] = [...seeds];

async function getText(url: string): Promise<string> {
  // curl uses the macOS trust store (ncert.nic.in serves an incomplete cert chain that Bun's fetch rejects)
  const p = Bun.spawnSync(["curl", "-sSL", "--fail", "--max-time", "60", "-A", UA, url]);
  if (p.exitCode !== 0) throw new Error(`${url} -> curl exit ${p.exitCode}: ${p.stderr.toString().trim()}`);
  return p.stdout.toString();
}

// ---------------------------------------------------------------- NCERT
function ncert() {
  const base = "https://ncert.nic.in/textbook/pdf/";
  const official = "https://ncert.nic.in/textbook.php";
  const lic = "NCERT copyright; free to download for educational use (ncert.nic.in)";
  type Row = [id: string, title: string, level: Level, file: string, topics: string[], era: EraKey[], prio?: 1 | 2 | 3];
  const rows: Row[] = [
    ["ncert-class1-joyful-mathematics", "Joyful Mathematics, Class 1", "primary", "aejm1dd.zip", ["numbers", "shapes", "patterns"], ["arithmetic"]],
    ["ncert-class2-joyful-mathematics", "Joyful Mathematics, Class 2", "primary", "bejm1dd.zip", ["numbers", "addition and subtraction", "shapes"], ["arithmetic"]],
    ["ncert-class3-math-mela", "Maths Mela (Mathematics), Class 3", "primary", "cemm1dd.zip", ["numbers", "multiplication", "measurement"], ["arithmetic", "geometry"]],
    ["ncert-class4-math-magic", "Mathematics, Class 4", "primary", "demm1dd.zip", ["numbers", "fractions", "geometry"], ["arithmetic", "geometry"]],
    ["ncert-class5-math-magic", "Math-Magic, Class 5", "primary", "eemm1dd.zip", ["numbers", "fractions", "area", "data"], ["arithmetic", "geometry"]],
    ["ncert-class6-ganita-prakash", "Ganita Prakash, Class 6", "lower-secondary", "fegp1dd.zip", ["integers", "fractions", "algebra basics", "geometry"], ["arithmetic", "algebra", "geometry"], 1],
    ["ncert-class7-ganita-prakash-1", "Ganita Prakash Part 1, Class 7", "lower-secondary", "gegp1dd.zip", ["integers", "fractions", "algebraic expressions"], ["arithmetic", "algebra"], 1],
    ["ncert-class7-ganita-prakash-2", "Ganita Prakash Part 2, Class 7", "lower-secondary", "gegp2dd.zip", ["geometry", "data handling"], ["geometry", "statistics"], 1],
    ["ncert-class7-mathematics-2006", "Mathematics, Class 7 (2006 series)", "lower-secondary", "gemh1dd.zip", ["integers", "triangles", "algebra", "symmetry"], ["arithmetic", "algebra", "geometry"], 3],
    ["ncert-class8-ganita-prakash-1", "Ganita Prakash Part 1, Class 8", "lower-secondary", "hegp1dd.zip", ["rational numbers", "linear equations", "algebra"], ["arithmetic", "algebra"], 1],
    ["ncert-class8-ganita-prakash-2", "Ganita Prakash Part 2, Class 8", "lower-secondary", "hegp2dd.zip", ["geometry", "mensuration", "data"], ["geometry", "statistics"], 1],
    ["ncert-class8-mathematics-2006", "Mathematics, Class 8 (2006 series)", "lower-secondary", "hemh1dd.zip", ["rational numbers", "quadrilaterals", "factorisation"], ["algebra", "geometry"], 3],
    ["ncert-class9-mathematics", "Mathematics, Class 9", "upper-secondary", "iemh1dd.zip", ["number systems", "polynomials", "coordinate geometry", "Euclid", "probability"], ["algebra", "geometry", "probability"], 1],
    ["ncert-class10-mathematics", "Mathematics, Class 10", "upper-secondary", "jemh1dd.zip", ["real numbers", "quadratics", "trigonometry", "circles", "statistics"], ["algebra", "geometry", "trigonometry", "probability"], 1],
    ["ncert-class11-mathematics", "Mathematics, Class 11", "upper-secondary", "kemh1dd.zip", ["sets", "functions", "trigonometry", "complex numbers", "conics", "limits", "permutations"], ["algebra", "trigonometry", "calculus", "discrete"], 1],
    ["ncert-class12-mathematics-1", "Mathematics Part I, Class 12", "upper-secondary", "lemh1dd.zip", ["relations", "inverse trigonometry", "matrices", "determinants", "differentiation"], ["algebra", "linear-algebra", "calculus"], 1],
    ["ncert-class12-mathematics-2", "Mathematics Part II, Class 12", "upper-secondary", "lemh2dd.zip", ["integrals", "differential equations", "vectors", "3D geometry", "probability"], ["calculus", "differential-equations", "probability", "geometry"], 1],
  ];
  for (const [id, title, level, file, topics, era, prio] of rows) {
    out.push({
      id, title, country: "India", publisher: "NCERT (National Council of Educational Research and Training)", language: "en",
      level, topics, eraKeys: era, licence: lic, officialUrl: official, url: base + file, type: "zip-merge", priority: prio ?? 2,
      sourceNote: "Official NCERT ZIP of chapter PDFs; merged into one PDF by fetch.ts",
    });
  }
}

async function ncertExemplar() {
  const html = offline ? "" : await getText("https://ncert.nic.in/exemplar-problems.php");
  const re = /pdf\/publication\/exemplarproblem\/(class[IVX]+)\/[Mm]athematics\/([a-z0-9]+\.pdf)/g;
  const by = new Map<string, Set<string>>();
  for (const m of html.matchAll(re)) {
    const k = m[1]!;
    if (!by.has(k)) by.set(k, new Set());
    by.get(k)!.add(m[0]!);
  }
  const clsNum: Record<string, number> = { classVI: 6, classVII: 7, classVIII: 8, classIX: 9, classX: 10, classXI: 11, classXII: 12 };
  for (const [k, set] of by) {
    const n = clsNum[k];
    if (!n) continue;
    const parts = [...set].sort().map((p) => `https://ncert.nic.in/${p}`);
    const jee = n >= 11;
    out.push({
      id: `ncert-exemplar-class${n}-mathematics`, title: `NCERT Exemplar Problems: Mathematics, Class ${n}`,
      country: "India", publisher: "NCERT", language: "en", level: jee ? "olympiad-jee" : n >= 9 ? "upper-secondary" : "lower-secondary",
      kind: "exemplar", topics: ["higher-order problems", "MCQ", "proofs"], eraKeys: jee ? ["algebra", "calculus", "trigonometry", "geometry"] : ["algebra", "geometry"],
      licence: "NCERT copyright; free to download for educational use", officialUrl: "https://ncert.nic.in/exemplar-problems.php",
      parts, type: "chapters", priority: jee ? 1 : 2,
      sourceNote: jee ? "Standard JEE/board foundation problem set (classes 11-12)" : undefined,
    });
  }
}

// ---------------------------------------------------------------- OpenStax
function openstax() {
  const A = "https://assets.openstax.org/oscms-prodcms/media/documents/";
  const lic = "CC BY 4.0 (OpenStax, Rice University)";
  type Row = [slug: string, file: string, title: string, level: Level, topics: string[], era: EraKey[], lang?: string, prio?: 1 | 2 | 3];
  const rows: Row[] = [
    ["prealgebra-2e", "prealgebra-2e_-_WEB.pdf", "Prealgebra 2e", "lower-secondary", ["whole numbers", "fractions", "decimals", "ratios", "intro algebra"], ["arithmetic", "algebra"], "en", 1],
    ["elementary-algebra-2e", "elementary-algebra-2e_-_WEB.pdf", "Elementary Algebra 2e", "lower-secondary", ["linear equations", "polynomials", "factoring", "quadratics"], ["algebra"], "en", 1],
    ["algebra-1", "algebra-1_-_WEB.pdf", "Algebra 1", "lower-secondary", ["functions", "linear equations", "exponents", "quadratics"], ["algebra"]],
    ["intermediate-algebra-2e", "intermediate-algebra-2e_-_WEB.pdf", "Intermediate Algebra 2e", "upper-secondary", ["functions", "systems", "radicals", "logarithms", "conics"], ["algebra"], "en", 1],
    ["college-algebra-2e", "college-algebra-2e_-_WEB.pdf", "College Algebra 2e", "upper-secondary", ["functions", "polynomials", "exponential and log", "sequences"], ["algebra"], "en", 1],
    ["college-algebra-corequisite-2e", "college-algebra-corequisite-support-2e_-_WEB.pdf", "College Algebra with Corequisite Support 2e", "upper-secondary", ["algebra review", "functions"], ["algebra"], "en", 3],
    ["algebra-and-trigonometry-2e", "algebra-and-trigonometry-2e_-_WEB.pdf", "Algebra and Trigonometry 2e", "upper-secondary", ["functions", "trigonometry", "analytic geometry", "sequences"], ["algebra", "trigonometry"], "en", 1],
    ["precalculus-2e", "precalculus-2e_-_WEB.pdf", "Precalculus 2e", "upper-secondary", ["functions", "trigonometry", "vectors", "conics", "limits intro"], ["algebra", "trigonometry", "calculus"], "en", 1],
    ["calculus-volume-1", "calculus-volume-1_-_WEB.pdf", "Calculus Volume 1", "undergrad", ["limits", "derivatives", "integration"], ["calculus"], "en", 1],
    ["calculus-volume-2", "calculus-volume-2_-_WEB.pdf", "Calculus Volume 2", "undergrad", ["integration techniques", "sequences and series", "parametric curves", "differential equations"], ["calculus", "analysis", "differential-equations"], "en", 1],
    ["calculus-volume-3", "calculus-volume-3_-_WEB.pdf", "Calculus Volume 3", "undergrad", ["multivariable calculus", "vector calculus"], ["calculus"], "en", 1],
    ["statistics", "high-school-statistics_-_WEB.pdf", "Statistics (High School)", "upper-secondary", ["descriptive statistics", "probability", "inference"], ["statistics", "probability"]],
    ["introductory-statistics-2e", "introductory-statistics-2e_-_WEB.pdf", "Introductory Statistics 2e", "undergrad", ["distributions", "hypothesis tests", "regression"], ["statistics", "probability"]],
    ["introductory-business-statistics-2e", "introductory-business-statistics-2e_-_WEB.pdf", "Introductory Business Statistics 2e", "undergrad", ["descriptive statistics", "inference", "regression"], ["statistics"], "en", 3],
    ["contemporary-mathematics", "contemporary-mathematics_-_WEB.pdf", "Contemporary Mathematics", "undergrad", ["logic", "sets", "number theory", "graph theory", "voting"], ["logic", "discrete", "number-theory"]],
    ["principles-data-science", "Principles-of-Data-Science-WEB.pdf", "Principles of Data Science", "undergrad", ["data", "probability", "regression", "machine learning"], ["statistics", "probability"], "en", 3],
    ["calculo-volumen-1", "Calculo_volumen_1_-_WEB_vGHB4xK.pdf", "Cálculo Volumen 1", "undergrad", ["límites", "derivadas", "integración"], ["calculus"], "es", 3],
    ["calculo-volumen-2", "Calculo_volumen_2_-_WEB_8JoonWk.pdf", "Cálculo Volumen 2", "undergrad", ["integración", "series", "ecuaciones diferenciales"], ["calculus", "analysis"], "es", 3],
    ["calculo-volumen-3", "Calculo_volumen_3_-_WEB_lnXeWrT.pdf", "Cálculo Volumen 3", "undergrad", ["cálculo multivariable"], ["calculus"], "es", 3],
    ["precalculo-2ed", "Precalculo_2ed-WEB_R2h7jtX.pdf", "Precálculo 2ed", "upper-secondary", ["funciones", "trigonometría"], ["algebra", "trigonometry"], "es", 3],
    ["introduccion-estadistica", "Introduccion_al_la_estadistica_-_WEB.pdf", "Introducción a la estadística", "undergrad", ["estadística descriptiva", "inferencia"], ["statistics"], "es", 3],
  ];
  for (const [slug, file, title, level, topics, era, lang, prio] of rows) {
    out.push({
      id: `openstax-${slug}`, title: `${title} (OpenStax)`, country: "United States", publisher: "OpenStax, Rice University",
      language: lang ?? "en", level, topics, eraKeys: era, licence: lic, officialUrl: (lang ?? "en") === "en" ? `https://openstax.org/details/books/${slug}` : "https://openstax.org/subjects/math",
      url: A + file, priority: prio ?? 2,
      sourceNote: "Official OpenStax high-resolution PDF (assets.openstax.org)",
    });
  }
}

// ---------------------------------------------------------------- Siyavula
function siyavula() {
  const B = "https://www.siyavula.com/downloads/books/maths/";
  const lic = "CC BY-ND 3.0 (branded, DBE-endorsed Everything Maths)";
  const rows: [string, string, Level, 1 | 2 | 3][] = [
    ["gr7a", "Gr7A_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr7b", "Gr7B_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr8a", "Gr8A_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr8b", "Gr8B_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr9a", "Gr9A_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr9b", "Gr9B_Mathematics_Learner_Eng.pdf", "lower-secondary", 3],
    ["gr10", "Gr10_Mathematics_Learner_Eng_v11.pdf", "upper-secondary", 2],
    ["gr11", "Gr11_Mathematics_Learner_Eng.pdf", "upper-secondary", 2],
    ["gr12", "Gr12_Mathematics_Learner_Eng.pdf", "upper-secondary", 2],
  ];
  for (const [g, f, level, prio] of rows) {
    const label = g.replace("gr", "Grade ").toUpperCase().replace("GRADE ", "Grade ");
    out.push({
      id: `siyavula-everything-maths-${g}`, title: `Everything Maths ${label} (Learner's book, CAPS)`, country: "South Africa",
      publisher: "Siyavula Education / Department of Basic Education", language: "en", level,
      topics: level === "upper-secondary" ? ["functions", "calculus", "trigonometry", "Euclidean geometry", "probability", "finance"] : ["numbers", "algebra", "geometry", "data"],
      eraKeys: level === "upper-secondary" ? ["algebra", "trigonometry", "calculus", "geometry", "probability"] : ["arithmetic", "algebra", "geometry"],
      licence: lic, officialUrl: "https://www.siyavula.com/read", url: B + f, priority: prio,
    });
  }
}

// ---------------------------------------------------------------- Finland
function finland() {
  const base = "https://github.com/avoinoppikirja/nettisivu/raw/master/tiedostot/ylakoulu/matematiikka/";
  for (const g of [7, 8, 9]) {
    for (const o of [1, 2, 3]) {
      out.push({
        id: `avoin-matematiikka-${g}lk-osio${o}`, title: `Avoin matematiikka ${g}. luokka, osio ${o}`, country: "Finland",
        publisher: "Marika Toivola & Tiina Härkönen (Avoin oppikirja)", language: "fi", level: "lower-secondary",
        topics: ["lukujen laskutoimitukset", "yhtälöt", "geometria"], eraKeys: ["arithmetic", "algebra", "geometry"],
        licence: "CC BY 3.0", officialUrl: "https://avoinoppikirja.fi/", url: `${base}avoin_matematiikka_${g}lk_osio${o}.pdf`,
      });
    }
  }
  out.push({
    id: "avoin-matematiikka-tilastoja-ja-todennakoisyyksia", title: "Avoin matematiikka: Tilastoja ja todennäköisyyksiä", country: "Finland",
    publisher: "Marika Toivola & Tiina Härkönen (Avoin oppikirja)", language: "fi", level: "lower-secondary",
    topics: ["tilastot", "todennäköisyys"], eraKeys: ["statistics", "probability"],
    licence: "CC BY 3.0", officialUrl: "https://avoinoppikirja.fi/", url: `${base}avoin_matematiikka_til_ja_tod_taitettu.pdf`,
  });
}

// ---------------------------------------------------------------- JICA (Japan)
async function jica() {
  if (offline) return;
  const page = "https://www.jica.go.jp/english/activities/issues/education/materials/math/other/english.html";
  const html = await getText(page);
  const links = [...new Set([...html.matchAll(/href="(\/english\/[^"]+\/afieldfile\/[^"]+\.pdf)"/g)].map((m) => "https://www.jica.go.jp" + m[1]!))];
  for (const g of [1, 2, 3]) {
    const mine = links.filter((u) => new RegExp(`_g${g}(_|\\.)`).test(u));
    const find = (re: RegExp) => mine.filter((u) => re.test(u.split("/").pop()!));
    const wb = [...find(/^fc_/), ...find(/^tc_/), ...find(/^WB_/).sort(), ...find(/^entire_/)];
    const ab = find(/^AB_/);
    const common = {
      country: "Japan", publisher: "JICA (Japan International Cooperation Agency)", language: "en", level: "primary" as Level,
      kind: "workbook" as const, topics: ["arithmetic", "shapes", "measurement"], eraKeys: ["arithmetic", "geometry"] as EraKey[],
      licence: "Non-profit use only; reproduction prohibited (JICA)", officialUrl: page, priority: 3 as const,
    };
    if (wb.length) out.push({ ...common, id: `jica-primary-math-grade${g}-workbook`, title: `JICA Standard Learning Material: Primary Mathematics Grade ${g} Workbook`, parts: wb, type: "chapters" });
    if (ab.length) out.push({ ...common, id: `jica-primary-math-grade${g}-answers`, title: `JICA Standard Learning Material: Primary Mathematics Grade ${g} Answer Book`, url: ab[0]! });
  }
}

// ---------------------------------------------------------------- China (PEP via TapXWorld mirror)
const CN_NUM: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
async function chinaTree(): Promise<{ path: string; size: number }[]> {
  const cache = join(CACHE_DIR, "tapx-tree.json");
  ensureDir(CACHE_DIR);
  if (existsSync(cache)) return JSON.parse(readFileSync(cache, "utf8"));
  if (offline) return [];
  let json: any;
  try {
    const p = Bun.spawnSync(["gh", "api", "-X", "GET", "repos/TapXWorld/ChinaTextbook/git/trees/master?recursive=1"]);
    json = JSON.parse(p.stdout.toString());
  } catch {
    const r = await fetch("https://api.github.com/repos/TapXWorld/ChinaTextbook/git/trees/master?recursive=1", { headers: { "user-agent": UA } });
    json = await r.json();
  }
  const files = (json.tree ?? []).filter((t: any) => t.type === "blob").map((t: any) => ({ path: t.path as string, size: t.size as number }));
  writeFileSync(cache, JSON.stringify(files));
  return files;
}

async function china() {
  const files = await chinaTree();
  const raw = (p: string) => "https://raw.githubusercontent.com/TapXWorld/ChinaTextbook/master/" + encodeURI(p);
  // group split files: "<name>.pdf" | "<name>.pdf.N" | "<name>.pdf_merge_folder/<name>.pdf.N"
  const groups = new Map<string, { path: string; n: number }[]>();
  for (const f of files) {
    const m = f.path.match(/^(.*?\.pdf)(?:_merge_folder\/[^/]+\.pdf)?(?:\.(\d+))?$/);
    if (!m) continue;
    const key = m[1]!;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push({ path: f.path, n: m[2] ? Number(m[2]) : 0 });
  }
  const mirrorNote =
    "Official publisher: People's Education Press (PEP). Official portal (basic.smartedu.cn) blocks scripted downloads, so the file is taken from the community mirror github.com/TapXWorld/ChinaTextbook, which archives the official PDFs.";
  const lic = "PEP/Ministry of Education copyright; free for pupils nationally; mirrored for personal study";
  const used = new Set<string>();
  for (const [key, parts] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) {
    parts.sort((a, b) => a.n - b.n);
    const urls = parts.map((p) => raw(p.path));
    const type = urls.length > 1 ? ("concat" as const) : ("single" as const);
    let id = "";
    let title = "";
    let level: Level = "primary";
    let prio: 1 | 2 | 3 = 2;
    let publisher = "People's Education Press (人民教育出版社)";
    let topics: string[] = [];
    let era: EraKey[] = ["arithmetic"];
    let m: RegExpMatchArray | null;
    if ((m = key.match(/^小学\/数学\/人教版\/.*数学([一二三四五六])年级([上下])册\.pdf$/))) {
      const g = CN_NUM[m[1]!]!, s = m[2] === "上" ? 1 : 2;
      id = `pep-primary-grade${g}-vol${s}`; title = `PEP Mathematics Grade ${g} Vol. ${s} (人教版 数学${m[1]}年级${m[2]}册)`;
      level = "primary"; prio = 3; topics = ["numbers", "operations", "shapes", "measurement"]; era = g >= 5 ? ["arithmetic", "geometry"] : ["arithmetic"];
    } else if ((m = key.match(/^初中\/数学\/人教版-人民教育出版社\/[^/]+\/.*数学([七八九])年级([上下])册\.pdf$/))) {
      const g = CN_NUM[m[1]!]!, s = m[2] === "上" ? 1 : 2;
      id = `pep-junior-grade${g}-vol${s}`; title = `PEP Mathematics Grade ${g} Vol. ${s} (人教版 数学${m[1]}年级${m[2]}册)`;
      level = "lower-secondary"; prio = 2; topics = ["algebra", "geometry", "functions", "statistics"]; era = ["algebra", "geometry"];
    } else if ((m = key.match(/^高中\/数学\/人教版（([AB])版）[^/]*\/.*数学（[AB]版）(必修|选择性必修) 第([一二三四])册\.pdf$/))) {
      const v = m[1]!.toLowerCase(), sel = m[2] === "选择性必修", n = "一二三四".indexOf(m[3]!) + 1;
      id = `pep-senior-${v}-${sel ? "elective" : "compulsory"}-${n}`;
      title = `PEP Senior Mathematics (${m[1]} edition) ${sel ? "Selective-Compulsory" : "Compulsory"} Vol. ${n} (人教版 数学${m[1]}版 ${m[2]}第${m[3]}册)`;
      level = "upper-secondary"; prio = v === "a" ? 1 : 2;
      topics = sel ? ["vectors in space", "sequences", "derivatives", "conics", "probability"] : ["sets", "functions", "trigonometry", "vectors", "complex numbers", "solid geometry"];
      era = sel ? ["calculus", "algebra", "geometry", "probability"] : ["algebra", "trigonometry", "geometry"];
    } else if (key === "大学/线性代数/同济大学《线性代数》（第五版）教材电子版.pdf") {
      id = "tongji-linear-algebra-5e"; title = "Linear Algebra, 5th ed. (同济大学 线性代数 第五版)"; publisher = "Tongji University / Higher Education Press (高等教育出版社)";
      level = "undergrad"; topics = ["determinants", "matrices", "vector spaces", "eigenvalues", "quadratic forms"]; era = ["linear-algebra"]; prio = 2;
    } else if (key === "大学/高等数学/同济大学高等数学第七版/高等数学 第7版 上册 同济大学.pdf") {
      id = "tongji-advanced-math-7e-vol1"; title = "Advanced Mathematics (Calculus) 7th ed., Vol. 1 (同济大学 高等数学 第七版 上册)"; publisher = "Tongji University / Higher Education Press (高等教育出版社)";
      level = "undergrad"; topics = ["limits", "derivatives", "integrals", "differential equations"]; era = ["calculus", "analysis", "differential-equations"]; prio = 2;
    } else if (key === "大学/高等数学/同济大学高等数学第七版/同济高 等数学 第七版下册.pdf") {
      id = "tongji-advanced-math-7e-vol2"; title = "Advanced Mathematics (Calculus) 7th ed., Vol. 2 (同济大学 高等数学 第七版 下册)"; publisher = "Tongji University / Higher Education Press (高等教育出版社)";
      level = "undergrad"; topics = ["vector algebra", "multivariable calculus", "series"]; era = ["calculus", "analysis"]; prio = 2;
    } else if (key === "大学/概率论/概率论与数理统计(浙大四版).pdf") {
      id = "zju-probability-statistics-4e"; title = "Probability and Mathematical Statistics, 4th ed. (浙江大学 概率论与数理统计 第四版)"; publisher = "Zhejiang University / Higher Education Press (高等教育出版社)";
      level = "undergrad"; topics = ["random variables", "distributions", "estimation", "hypothesis testing"]; era = ["probability", "statistics"]; prio = 2;
    } else continue;
    if (used.has(id)) continue;
    used.add(id);
    out.push({
      id, title, country: "China", publisher, language: "zh", level, topics, eraKeys: era,
      licence: lic, officialUrl: id.startsWith("pep-") ? "https://www.pep.com.cn/" : "https://www.hep.com.cn/",
      parts: urls, type, priority: prio, sourceNote: mirrorNote,
    });
  }
}

// ---------------------------------------------------------------- Russia / USSR (Mir Publishers on archive.org)
const MIR_INCLUDE = /(mathematic|calculus|algebra|geometr|number|trigonom|analysis|equation|inequalit|probabilit|topolog|fibonacci|euler|complex|linear|combinator|induction|logic|function|series|limit|prime|fraction|vector|matri|integral|problems in|continued|plane|solid|pascal|compasses|proof)/i;
const MIR_EXCLUDE = /(physic|mechanic|electr|chemi|plasma|quantum|soil|machine|engineering|semiconductor|kovalevskaya|steklov|oscillation|bifurcation|flow|numerical analytic|theoretical|molecule|radiation|warfare|programming|hindi|tamil|telugu|kannada|bengali|marathi|malayalam|gujarati|nepali|urdu|assamese|descriptive|stress|thermo|optic|semantic|elementary mathematics for engineers)/i;

async function mir() {
  if (offline) return;
  const q = encodeURIComponent("collection:mir-titles AND subject:mathematics");
  const r = await fetch(`https://archive.org/advancedsearch.php?q=${q}&fl%5B%5D=identifier&fl%5B%5D=title&rows=400&output=json`, { headers: { "user-agent": UA } });
  const docs: { identifier: string; title: string }[] = (await r.json()).response.docs;
  const want = docs
    .filter((d) => /^[\x20-\x7e]+$/.test(d.title) && MIR_INCLUDE.test(d.title) && !MIR_EXCLUDE.test(d.title))
    .slice(0, 80);
  const MAX_BYTES = 30 * 1024 * 1024;
  const picked: { id: string; title: string; file: string; size: number }[] = [];
  let i = 0;
  const worker = async () => {
    while (i < want.length) {
      const d = want[i++]!;
      try {
        const meta: any = await (await fetch(`https://archive.org/metadata/${d.identifier}`, { headers: { "user-agent": UA } })).json();
        const pdfs = (meta.files ?? []).filter((f: any) => /\.pdf$/i.test(f.name) && !/_text\.pdf$|_bw\.pdf$/i.test(f.name) && f.source === "original");
        pdfs.sort((a: any, b: any) => Number(a.size) - Number(b.size));
        const f = pdfs.find((x: any) => Number(x.size) <= MAX_BYTES) ?? null;
        if (f) picked.push({ id: d.identifier, title: d.title, file: f.name, size: Number(f.size) });
      } catch {
        /* skip item */
      }
      await sleep(250);
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  picked.sort((a, b) => a.id.localeCompare(b.id));
  const adv = /(analysis|calculus|complex|topology|groups|linear algebra|integral|analytic|number theory|multiple|higher mathematics|equations of|functions)/i;
  for (const p of picked.slice(0, 45)) {
    const advanced = adv.test(p.title);
    const little = /little mathematics|pocket mathematical|popular lectures|science for everyone|challenging|problems/i.test(p.title);
    const slug = p.id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
    out.push({
      id: `mir-${slug}`, title: `${p.title} (Mir Publishers / Soviet)`, country: "Russia", publisher: "Mir Publishers, Moscow / Soviet authors", language: "en",
      level: little ? "olympiad-jee" : advanced ? "undergrad" : "upper-secondary", kind: little ? "problems" : "textbook",
      topics: [p.title], eraKeys: guessEra(p.title),
      licence: "Soviet-era translation; scan hosted by Internet Archive (rights status uncertain; personal study only)",
      officialUrl: `https://archive.org/details/${p.id}`, url: `https://archive.org/download/${p.id}/${encodeURIComponent(p.file)}`,
      priority: little ? 1 : 3, sourceNote: "Internet Archive scan of a Mir Publishers (Moscow) title",
    });
  }
}

function guessEra(t: string): EraKey[] {
  const e: EraKey[] = [];
  const add = (k: EraKey) => e.includes(k) || e.push(k);
  if (/number|prime|fibonacci|fraction/i.test(t)) add("number-theory");
  if (/geometr|plane|solid|compass|euler/i.test(t)) add("geometry");
  if (/calculus|analysis|limit|series|integral/i.test(t)) add("analysis");
  if (/complex|analytic functions/i.test(t)) add("complex-analysis");
  if (/linear|matri/i.test(t)) add("linear-algebra");
  if (/probab/i.test(t)) add("probability");
  if (/group/i.test(t)) add("abstract-algebra");
  if (/topolog/i.test(t)) add("topology");
  if (/logic|induction|proof/i.test(t)) add("logic");
  if (/combinat|pascal/i.test(t)) add("discrete");
  if (/equation|algebra|inequalit/i.test(t)) add("algebra");
  if (/differential/i.test(t)) add("differential-equations");
  if (e.length === 0) add("algebra");
  return e;
}

// ---------------------------------------------------------------- run
ncert();
openstax();
siyavula();
finland();
await Promise.allSettled([ncertExemplar(), jica(), china(), mir()]).then((rs) =>
  rs.forEach((r, i) => r.status === "rejected" && console.warn(`discover step ${i} failed:`, r.reason)),
);

// de-duplicate by id (later wins) and merge with prior fetch state
const byId = new Map<string, Book>();
const prior = new Map((loadCatalog()?.books ?? []).map((b) => [b.id, b]));
for (const s of out) {
  const fresh = mk(s);
  const old = prior.get(fresh.id);
  if (old && old.status !== "pending" && JSON.stringify(old.assembly) === JSON.stringify(fresh.assembly)) {
    byId.set(fresh.id, { ...fresh, sizeBytes: old.sizeBytes, sha256: old.sha256, status: old.status, statusNote: old.statusNote ?? fresh.statusNote, contentType: old.contentType, fetchedAt: old.fetchedAt, blob: old.blob });
  } else byId.set(fresh.id, fresh);
}
saveCatalog([...byId.values()]);
console.log(`catalog.json written with ${byId.size} entries`);
