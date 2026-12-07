import { sankey, sankeyLeft } from "d3-sankey";
import type { StatusFlow } from "@/types/analytics";

export const WIDTH = 1000;
export const HEIGHT = 440;

const STAGE_RANK: Record<string, number> = {
  applied: 0,
  interview: 1,
  offer: 2,
  rejected: 3,
  "no response": 3,
};

export const NODE_STYLE: Record<string, { label: string; color: string }> = {
  applied: { label: "Applications", color: "#a8a29e" },
  interview: { label: "Interviews", color: "#f59e0b" },
  offer: { label: "Offers", color: "#14b8a6" },
  "rejected-applied": { label: "Rejected", color: "#4e79a7" },
  "no response": { label: "No answer", color: "#ef4444" },
  "rejected-interview": { label: "No offer", color: "#e15759" },
  "rejected-offer": { label: "Offer lost", color: "#eab308" },
};

const targetKey = (f: StatusFlow) =>
  f.target === "rejected" ? `rejected-${f.source}` : f.target;

export function buildSankeyGraph(flows: StatusFlow[]) {
  // drop backward moves (e.g. offer -> applied), which create cycles
  const forwardFlows = flows.filter(
    (f) => (STAGE_RANK[f.target] ?? 0) > (STAGE_RANK[f.source] ?? 0),
  );
  if (forwardFlows.length === 0) return null;

  const ids = [
    ...new Set(forwardFlows.flatMap((f) => [f.source, targetKey(f)])),
  ];

  return sankey<any, any>()
    .nodeId((d: any) => d.id)
    .nodeAlign(sankeyLeft)
    .nodeWidth(16)
    .nodePadding(36)
    .extent([
      [140, 10],
      [WIDTH - 160, HEIGHT - 10],
    ])({
    nodes: ids.map((id) => ({ id })),
    links: forwardFlows.map((f) => ({
      source: f.source,
      target: targetKey(f),
      value: f.value,
    })),
  });
}
