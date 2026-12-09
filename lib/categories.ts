import type { EventCategory, EventEra } from "./schema";

export const CATEGORY_COLORS: Record<EventCategory, string> = {
  evolution: "#c9b59a",
  invention: "#b8734a",
  discovery: "#8fad9e",
  institution: "#6b7db3",
  event: "#9c4d5c",
  "daily-life": "#d4b483",
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  evolution: "Evolution",
  invention: "Invention",
  discovery: "Discovery",
  institution: "Institution",
  event: "Event",
  "daily-life": "Daily life",
};

export const ERA_LABELS: Record<EventEra, string> = {
  "deep-time": "Deep time",
  prehistory: "Prehistory",
  "early-states": "Early states",
  classical: "Classical",
  postclassical: "Postclassical",
  "early-modern": "Early modern",
  modern: "Modern",
  contemporary: "Contemporary",
};