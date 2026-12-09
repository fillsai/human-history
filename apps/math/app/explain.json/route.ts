import { TOPICS } from "@/content";

export const dynamic = "force-static";

/** topic id -> plain-language explainer. Fetched lazily by the map's focus panel so the home page stays light. */
export function GET() {
  return Response.json(Object.fromEntries(TOPICS.map((t) => [t.id, t.explain])));
}
