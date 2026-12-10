import { useMemo } from "react";
import { sankeyLinkHorizontal } from "d3-sankey";
import { buildSankeyGraph, HEIGHT, NODE_STYLE, WIDTH } from "@/lib/snakey";
import type { StatusFlow } from "@/types/analytics";

const linkPath = sankeyLinkHorizontal();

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
            // strokeOpacity={0.4}
          />
        ))}

        {graph.nodes.map((n: any) => {
          // spacer node: draw it as part of the link band
          if (n.id.startsWith("via:")) {
            const target = n.id.split(">")[1];
            return (
              <rect
                key={n.id}
                x={n.x0}
                y={n.y0}
                width={n.x1 - n.x0}
                height={n.y1 - n.y0}
                fill={NODE_STYLE[target]?.color}
                fillOpacity={0.4}
              />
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
