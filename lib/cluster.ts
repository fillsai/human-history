/** Group event indices when pixel spacing falls below threshold. */
export function clusterByPixelSpacing(
  xPositions: number[],
  thresholdPx: number,
): number[][] {
  if (xPositions.length === 0) return [];
  const sorted = xPositions
    .map((x, i) => ({ x, i }))
    .sort((a, b) => a.x - b.x);

  const clusters: number[][] = [[sorted[0].i]];
  for (let k = 1; k < sorted.length; k++) {
    const prev = sorted[k - 1];
    const curr = sorted[k];
    const lastCluster = clusters[clusters.length - 1];
    const lastIdx = lastCluster[lastCluster.length - 1];
    const lastX = xPositions[lastIdx];
    if (Math.abs(curr.x - lastX) < thresholdPx) {
      lastCluster.push(curr.i);
    } else {
      clusters.push([curr.i]);
    }
  }
  return clusters;
}