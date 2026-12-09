import { describe, expect, it } from "vitest";
import { TOPICS, TOPIC_BY_ID } from "@/content";
import { ancestors, dependentsOf, descendants, learnableNow, nextStep, topicState } from "@/lib/chain";

describe("chain helpers", () => {
  const byId = TOPIC_BY_ID;
  const dependents = dependentsOf(TOPICS);

  it("ancestors reach back to counting for a deep topic and never include the topic itself", () => {
    const up = ancestors("fermat-last-theorem", byId);
    expect(up.has("tally-counting")).toBe(true);
    expect(up.has("fermat-last-theorem")).toBe(false);
    for (const id of up) expect(byId[id].year).toBeLessThanOrEqual(byId["fermat-last-theorem"].year);
  });

  it("descendants are the mirror image of ancestors", () => {
    const down = descendants("tally-counting", dependents);
    expect(down.size).toBeGreaterThan(100);
    for (const id of down) expect(ancestors(id, byId).has("tally-counting")).toBe(true);
    expect(descendants("poincare-conjecture", dependents).size).toBe(0);
  });

  it("topic state and learnable-now follow completion", () => {
    expect(topicState(byId["tally-counting"], {})).toBe("ready");
    expect(topicState(byId["arithmetic-basics"], {})).toBe("locked");
    expect(topicState(byId["arithmetic-basics"], { "tally-counting": 1 })).toBe("ready");
    const planned = TOPICS.find((t) => t.status === "planned"); // none left once every topic is authored
    if (planned) expect(topicState(planned, {})).toBe("planned");
    expect(learnableNow(byId["tally-counting"], { "tally-counting": 1 })).toBe(false);
    expect(TOPICS.filter((t) => learnableNow(t, {})).map((t) => t.id)).toEqual(["tally-counting"]);
  });

  it("nextStep walks the lessons in historical order", () => {
    const lessons = TOPICS.filter((t) => t.status === "available");
    expect(nextStep(lessons, {})?.id).toBe("tally-counting");
    const done: Record<string, number> = { "tally-counting": 1 };
    const firstReady = lessons.find((t) => !done[t.id] && t.prerequisites.every((p) => done[p]));
    expect(nextStep(lessons, done)?.id).toBe(firstReady!.id);
    expect(nextStep(lessons, done)?.id).toBe("body-counting-number-words");
    for (const t of lessons) done[t.id] = 1;
    expect(nextStep(lessons, done)).toBeUndefined();
  });
});
