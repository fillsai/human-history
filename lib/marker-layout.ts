import { clusterByPixelSpacing } from "./cluster";
import type { TimelineEvent } from "./schema";
import { yearToX } from "./time-scale";

export type MarkerLayoutItem =
  | {
      type: "single";
      event: TimelineEvent;
      x: number;
      labelX: number;
      labelY: number;
    }
  | {
      type: "cluster";
      events: TimelineEvent[];
      x: number;
      count: number;
      yearStart: number;
      yearEnd: number;
    };

export function layoutMarkers(
  events: TimelineEvent[],
  width: number,
  clusterThreshold = 10,
): MarkerLayoutItem[] {
  const positioned = events.map((event) => ({
    event,
    x: yearToX(event.start, width),
  }));
  const clusters = clusterByPixelSpacing(
    positioned.map((p) => p.x),
    clusterThreshold,
  );

  const items: MarkerLayoutItem[] = [];
  for (const cluster of clusters) {
    if (cluster.length === 1) {
      const p = positioned[cluster[0]];
      items.push({
        type: "single",
        event: p.event,
        x: p.x,
        labelX: p.x,
        labelY: 0,
      });
    } else {
      const clusterEvents = cluster.map((i) => positioned[i].event);
      const xs = cluster.map((i) => positioned[i].x);
      const x = xs.reduce((a, b) => a + b, 0) / xs.length;
      const years = clusterEvents.flatMap((e) => [e.start, e.end ?? e.start]);
      items.push({
        type: "cluster",
        events: clusterEvents,
        x,
        count: clusterEvents.length,
        yearStart: Math.min(...years),
        yearEnd: Math.max(...years),
      });
    }
  }
  return items;
}