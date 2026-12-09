import {
  forceCollide,
  forceSimulation,
  forceX,
  type SimulationNodeDatum,
} from "d3-force";

type LabelNode = SimulationNodeDatum & {
  id: string;
  x: number;
  y: number;
  anchorX: number;
};

export function separateLabels(
  anchors: { id: string; x: number }[],
  height = 40,
): Map<string, { x: number; y: number }> {
  const nodes: LabelNode[] = anchors.map((a) => ({
    id: a.id,
    x: a.x,
    y: 0,
    anchorX: a.x,
  }));

  const sim = forceSimulation(nodes)
    .force("x", forceX<LabelNode>((d) => d.anchorX).strength(0.2))
    .force(
      "collide",
      forceCollide<LabelNode>().radius(12).strength(0.9),
    )
    .stop();

  for (let i = 0; i < 120; i++) sim.tick();

  const out = new Map<string, { x: number; y: number }>();
  for (const n of nodes) {
    out.set(n.id, { x: n.x, y: Math.max(-height / 2, Math.min(height / 2, n.y)) });
  }
  return out;
}