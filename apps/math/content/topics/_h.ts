import type { TopicInput } from "@/lib/schema";

/** Raw template tag: write LaTeX without doubling backslashes. Avoid ${...} and backticks inside. */
export const md = String.raw;

export function defineTopic(t: TopicInput): TopicInput {
  return t;
}
