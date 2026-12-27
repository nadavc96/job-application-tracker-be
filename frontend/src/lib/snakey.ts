import { sankey, sankeyLeft } from "d3-sankey";
import type { StatusFlow } from "@/types/analytics";
import { STATUS_COLORS } from "@/lib/status-colors";

export const WIDTH = 1000;
export const HEIGHT = 440;

const STAGE_RANK: Record<string, number> = {
  applied: 0,
  interview: 1,
  offer: 2,
  accepted: 3,
  rejected: 3,
  "no response": 3,
};

export const NODE_STYLE: Record<string, { label: string; color: string }> = {
  applied: { label: "Applications", color: STATUS_COLORS.applied },
  interview: { label: "Interviews", color: STATUS_COLORS.interview },
  offer: { label: "Offers", color: STATUS_COLORS.offer },
  accepted: { label: "Accepted", color: STATUS_COLORS.accepted },
  "rejected-applied": { label: "Rejected", color: STATUS_COLORS.rejected },
  "no response": { label: "No answer", color: STATUS_COLORS["no response"] },
  "rejected-interview": { label: "No offer", color: STATUS_COLORS.rejected },
  "rejected-offer": { label: "Offer lost", color: STATUS_COLORS.rejected },
};

const targetKey = (f: StatusFlow) =>
  f.target === "rejected" ? `rejected-${f.source}` : f.target;

export function buildSankeyGraph(flows: StatusFlow[]) {
  // drop backward moves (e.g. offer -> applied), which create cycles
  const forwardFlows = flows.filter(
    (f) => (STAGE_RANK[f.target] ?? 0) > (STAGE_RANK[f.source] ?? 0),
  );
  if (forwardFlows.length === 0) return null;

  const isTerminal = (f: StatusFlow) =>
    f.target === "rejected" || f.target === "no response";

  // links that skip a stage get an invisible spacer node in between
  const links = forwardFlows.flatMap((f) => {
    const skips =
      !isTerminal(f) && STAGE_RANK[f.target] - STAGE_RANK[f.source] > 1;

    if (!skips) {
      return [
        {
          source: f.source,
          target: targetKey(f),
          value: f.value,
          colorKey: targetKey(f),
        },
      ];
    }

    const via = `via:${f.source}>${f.target}`;
    return [
      { source: f.source, target: via, value: f.value, colorKey: f.target },
      { source: via, target: f.target, value: f.value, colorKey: f.target },
    ];
  });

  const ids = [...new Set(links.flatMap((l) => [l.source, l.target]))];

  return sankey<any, any>()
    .nodeId((d: any) => d.id)
    .nodeAlign(sankeyLeft)
    .nodeSort(
      (a: any, b: any) => +(b.id === "accepted") - +(a.id === "accepted"),
    ) // <- new
    .nodeWidth(16)
    .nodePadding(36)
    .extent([
      [140, 10],
      [WIDTH - 160, HEIGHT - 10],
    ])({
    nodes: ids.map((id) => ({ id })),
    links,
  });
}
