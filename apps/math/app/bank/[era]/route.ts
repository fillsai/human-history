import { bankForEra } from "@/lib/bank";
import { ERA_KEYS, type EraKey } from "@/lib/schema";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ERA_KEYS.map((era) => ({ era }));
}

/** Problem bank for one era. Today fetches only the eras the learner can reach, so no page ships the whole bank. */
export async function GET(_req: Request, { params }: { params: Promise<{ era: string }> }) {
  const { era } = await params;
  if (!(ERA_KEYS as readonly string[]).includes(era)) return new Response("Not found", { status: 404 });
  return Response.json(bankForEra(era as EraKey));
}
