import { useMemo } from "react";
import { sankeyLinkHorizontal } from "d3-sankey";
import { buildSankeyGraph, HEIGHT, NODE_STYLE, WIDTH } from "@/lib/snakey";
import type { StatusFlow } from "@/types/analytics";

const linkPath = sankeyLinkHorizontal();

const labelOf = (id: string) => NODE_STYLE[id]?.label ?? id;

const MAIN_STAGES = ["applied", "interview", "offer", "accepted"];

// spacer ids look like "via:<source>><target>"
function viaInfo(viaId: string) {
  const [source, target] = viaId.slice(4).split(">");
  const skipped = MAIN_STAGES.slice(
    MAIN_STAGES.indexOf(source) + 1,
    MAIN_STAGES.indexOf(target),
  );
  return { source, target, skipped };
}

function linkTooltip(l: any): string {
  const ids: string[] = [l.source.id, l.target.id];
  const via = ids.find((id) => id.startsWith("via:"));

  const { source, target, skipped } = via
    ? viaInfo(via)
    : { source: ids[0], target: ids[1], skipped: [] as string[] };

  const note = skipped.length ? ` (skipped ${skipped.join(", ")})` : "";
  return `${labelOf(source)} → ${labelOf(target)}${note}: ${l.value}`;
}

export function AnalyticsSankey({ flows }: { flows: StatusFlow[] }) {
  const graph = useMemo(() => buildSankeyGraph(flows), [flows]);

  if (!graph) {
    return <p className="text-muted-foreground">No status changes yet.</p>;
  }

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="mx-auto h-auto w-full max-w-2xl"
    >
      <defs>
        <clipPath id="sankey-reveal">
          <rect x={0} y={0} height={HEIGHT} width={0}>
            <animate
              attributeName="width"
              from="0"
              to={WIDTH}
              dur="1.5s"
              fill="freeze"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.25 0.1 0.25 1"
            />
          </rect>
        </clipPath>
      </defs>

      <g clipPath="url(#sankey-reveal)">
        {graph.links.map((l: any, i: number) => (
          <path
            key={i}
            d={linkPath(l) ?? undefined}
            fill="none"
            stroke={NODE_STYLE[l.colorKey]?.color}
            strokeWidth={Math.max(1, l.width)}
          >
            <title>{linkTooltip(l)}</title>
          </path>
        ))}

        {graph.nodes.map((n: any) => {
          // spacer node: draw it as part of the link band, with a small label
          if (n.id.startsWith("via:")) {
            const { target, skipped } = viaInfo(n.id);
            return (
              <g key={n.id}>
                <rect
                  x={n.x0}
                  y={n.y0}
                  width={n.x1 - n.x0}
                  height={n.y1 - n.y0}
                  fill={NODE_STYLE[target]?.color}
                  fillOpacity={0.4}
                />
                <text
                  x={n.x1 + 8}
                  y={n.y1 + 16}
                  textAnchor="start"
                  dominantBaseline="middle"
                  fontSize={12}
                  fill="currentColor"
                  fillOpacity={0.8}
                  stroke="var(--background)"
                  strokeWidth={3}
                  paintOrder="stroke"
                >
                  Skipped {skipped.join(", ")} ({n.value})
                </text>
              </g>
            );
          }

          // real node: bar + label
          const style = NODE_STYLE[n.id];
          const isRoot = n.depth === 0;
          return (
            <g key={n.id}>
              <rect
                x={n.x0}
                y={n.y0}
                width={n.x1 - n.x0}
                height={n.y1 - n.y0}
                fill={style?.color}
              />
              <text
                x={isRoot ? n.x0 - 8 : n.x1 + 8}
                y={(n.y0 + n.y1) / 2}
                textAnchor={isRoot ? "end" : "start"}
                dominantBaseline="middle"
                fontSize={14}
                fill="currentColor"
                stroke="var(--background)"
                strokeWidth={3}
                paintOrder="stroke"
              >
                {style?.label ?? n.id} ({n.value})
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
