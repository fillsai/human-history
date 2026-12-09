import { z } from "zod";

export const categorySchema = z.enum([
  "evolution",
  "invention",
  "discovery",
  "institution",
  "event",
  "daily-life",
]);

export const eraSchema = z.enum([
  "deep-time",
  "prehistory",
  "early-states",
  "classical",
  "postclassical",
  "early-modern",
  "modern",
  "contemporary",
]);

export const regionSchema = z.enum([
  "africa",
  "asia",
  "americas",
  "europe",
  "middle-east",
  "oceania",
  "global",
]);

export const dateCertaintySchema = z.enum(["exact", "circa", "range"]);

export const sourceKindSchema = z.enum([
  "primary",
  "authoritative",
  "reference",
]);

export const sourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().url(),
  kind: sourceKindSchema,
});

export const imageSchema = z.object({
  src: z.string().startsWith("/images/"),
  alt: z.string().min(1),
  credit: z.string().min(1),
  sourceUrl: z.string().url().optional(),
  focalPoint: z.string().optional(),
  generated: z.boolean().optional(),
});

export const metricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const quoteSchema = z.object({
  text: z.string().min(1),
  attribution: z.string().min(1),
});

export const eventSchema = z
  .object({
    id: z.string().min(1),
    start: z.number().int(),
    end: z.number().int().optional(),
    dateCertainty: dateCertaintySchema,
    category: categorySchema,
    era: eraSchema,
    title: z.string().min(1),
    summary: z.string().min(1),
    whyItMatters: z.string().min(1),
    region: regionSchema,
    importance: z.number().int().min(1).max(5),
    sources: z.array(sourceSchema).min(1),
    dispute: z.string().optional(),
    image: imageSchema,
    featured: z.boolean().default(false),
    metrics: z.array(metricSchema).optional(),
    quote: quoteSchema.optional(),
    detail: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    if (val.end !== undefined && val.end < val.start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "end must be >= start",
        path: ["end"],
      });
    }
    if (val.dispute && val.dateCertainty === "exact") {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "contested dates cannot be exact",
        path: ["dateCertainty"],
      });
    }
    if (val.dateCertainty === "range" && val.end === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "range certainty requires end",
        path: ["end"],
      });
    }
  });

export const eventsFileSchema = z.object({
  events: z.array(eventSchema),
});

export const contextSliceSchema = z.object({
  id: z.string().min(1),
  start: z.number().int(),
  end: z.number().int(),
  population: z.string().min(1),
  climate: z.string().min(1),
  africa: z.string().min(1),
  asia: z.string().min(1),
  americas: z.string().min(1),
  europe: z.string().min(1),
  middleEast: z.string().min(1),
  oceania: z.string().min(1),
});

export const contextsFileSchema = z.object({
  contexts: z.array(contextSliceSchema),
});

export type TimelineEvent = z.infer<typeof eventSchema>;
export type ContextSlice = z.infer<typeof contextSliceSchema>;
export type EventImage = z.infer<typeof imageSchema>;
export type EventCategory = z.infer<typeof categorySchema>;
export type EventEra = z.infer<typeof eraSchema>;