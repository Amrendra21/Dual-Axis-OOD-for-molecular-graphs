export type RouteBox = "normal" | "corrupted" | "novel" | "both";

export interface ValScorePoint {
  uid: string;
  split: "id_val" | "corrupt_val" | "novel_scaffold_val" | "novel_dataset_val";
  V: number;
  N: number;
  msp: number;
  energy: number;
  n_heavy: number | null;
}

export interface SplitRoutingStats {
  split: ValScorePoint["split"];
  total: number;
  counts: Record<RouteBox, number>;
  pct: Record<RouteBox, number>;
}

/**
 * Four-box operational routing rule (Paper Eq. 12).
 * - Normal:    V <= tV AND N <= tN
 * - Corrupted: V >  tV AND N <= tN
 * - Novel:     V <= tV AND N >  tN
 * - Both:      V >  tV AND N >  tN
 */
export function routePoint(V: number, N: number, tV: number, tN: number): RouteBox {
  const highV = V > tV;
  const highN = N > tN;
  if (!highV && !highN) return "normal";
  if (highV && !highN) return "corrupted";
  if (!highV && highN) return "novel";
  return "both";
}

export function computeRoutingBySplit(
  points: ValScorePoint[],
  tV: number,
  tN: number
): SplitRoutingStats[] {
  const order: ValScorePoint["split"][] = [
    "id_val",
    "corrupt_val",
    "novel_scaffold_val",
    "novel_dataset_val",
  ];
  return order.map((split) => {
    const sub = points.filter((p) => p.split === split);
    const counts: Record<RouteBox, number> = {
      normal: 0,
      corrupted: 0,
      novel: 0,
      both: 0,
    };
    for (const p of sub) {
      counts[routePoint(p.V, p.N, tV, tN)]++;
    }
    const total = sub.length;
    const pct = (c: number) => (total === 0 ? 0 : (c / total) * 100);
    return {
      split,
      total,
      counts,
      pct: {
        normal: pct(counts.normal),
        corrupted: pct(counts.corrupted),
        novel: pct(counts.novel),
        both: pct(counts.both),
      },
    };
  });
}

export const PAPER_THRESHOLDS = {
  tV: 0.1068,
  tN: 23.7428,
} as const;
