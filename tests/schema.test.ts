import { describe, expect, it } from "vitest";
import { clusterByPixelSpacing } from "@/lib/cluster";
import { eventSchema } from "@/lib/schema";

describe("schema", () => {
  it("rejects contested exact dates", () => {
    const result = eventSchema.safeParse({
      id: "bad",
      start: 1900,
      dateCertainty: "exact",
      category: "event",
      era: "modern",
      title: "T",
      summary: "S",
      whyItMatters: "W",
      region: "global",
      importance: 3,
      sources: [{ title: "X", url: "https://example.com", kind: "reference" }],
      dispute: "contested",
    });
    expect(result.success).toBe(false);
  });

  it("rejects broken events missing sources", () => {
    const result = eventSchema.safeParse({
      id: "bad",
      start: 1,
      dateCertainty: "exact",
      category: "event",
      era: "modern",
      title: "T",
      summary: "S",
      whyItMatters: "W",
      region: "global",
      importance: 1,
      sources: [],
    });
    expect(result.success).toBe(false);
  });
});

describe("cluster math", () => {
  it("groups close dots and splits far dots at threshold", () => {
    const xs = [10, 14, 40];
    const clusters = clusterByPixelSpacing(xs, 10);
    expect(clusters).toHaveLength(2);
    expect(clusters[0]).toEqual([0, 1]);
    expect(clusters[1]).toEqual([2]);
  });
});