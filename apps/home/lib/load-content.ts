import eventsData from "@/content/events.json";
import contextsData from "@/content/contexts.json";
import {
  contextsFileSchema,
  eventsFileSchema,
  type ContextSlice,
  type TimelineEvent,
} from "./schema";

const parsedEvents = eventsFileSchema.parse(eventsData);
const parsedContexts = contextsFileSchema.parse(contextsData);

export const timelineEvents: TimelineEvent[] = parsedEvents.events;
export const contextSlices: ContextSlice[] = parsedContexts.contexts;