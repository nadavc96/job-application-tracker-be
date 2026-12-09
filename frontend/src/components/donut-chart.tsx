import type { StatusCount } from "@/types/analytics";
import { PieChart, Pie, Tooltip, Legend, Label } from "recharts";

interface DonutChartProps {
  statusCounts: StatusCount[];
}

const COLORS = [
  "#4f46e5",
  "#06b6d4",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
];

export function DonutChart({ statusCounts }: DonutChartProps) {
  if (statusCounts.length === 0) {
    return <p className="text-muted-foreground">No active applications yet.</p>;
  }
  const data = statusCounts.map((s, i) => ({
    ...s,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <div className="mx-auto w-full max-w-md">
      <PieChart
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          aspectRatio: 1,
        }}
      >
        <Pie
          data={data}
          dataKey="count"
          nameKey="status"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          stroke="none"
        >
          <Label value="Active Applications" position="center" />
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
