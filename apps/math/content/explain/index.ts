import type { ExplainMap } from "@/lib/schema";
import { COUNTING } from "./counting";
import { RIVERS } from "./rivers";
import { GREECE } from "./greece";
import { TRANSMISSION } from "./transmission";
import { RENAISSANCE } from "./renaissance";
import { CALCULUS } from "./calculus";
import { ENLIGHTENMENT } from "./enlightenment";
import { RIGOR } from "./rigor";
import { MODERN } from "./modern";

/** All plain-language explainers, one file per era. Every topic id must appear exactly once. */
export const EXPLAIN_BY_ERA: Record<string, ExplainMap> = { counting: COUNTING, rivers: RIVERS, greece: GREECE, transmission: TRANSMISSION, renaissance: RENAISSANCE, calculus: CALCULUS, enlightenment: ENLIGHTENMENT, rigor: RIGOR, modern: MODERN };
export const ALL_EXPLAIN: ExplainMap = { ...COUNTING, ...RIVERS, ...GREECE, ...TRANSMISSION, ...RENAISSANCE, ...CALCULUS, ...ENLIGHTENMENT, ...RIGOR, ...MODERN };
