import { DonutChart } from "@/components/donut-chart";
import { Navbar } from "@/components/navbar";
import { AnalyticsSankey } from "@/components/snakey-chart";
import { StatsCards } from "@/components/stats-card";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useAnalyticsStats } from "@/hooks/useStats";
import type { ChartConfig } from "@/types/analytics";
import { ChartCard } from "@/components/chart-card";

export function AnalyticsPage() {
  const { data, loading, error } = useAnalytics();
  const stats = useAnalyticsStats(data);
  const charts: ChartConfig[] = [
    {
      title: "Application flow",
      className: "lg:col-span-3",
      content: data && <AnalyticsSankey flows={data.flows} />,
    },
    {
      title: "Active applications",
      className: "lg:col-span-2",
      content: data && <DonutChart statusCounts={data.statusCount} />,
    },
  ];
  return (
    <>
      <Navbar />
      <div className="p-15 flex flex-col gap-10">
        {error ? (
          <p className="text-center text-red-500">Failed to load analytics.</p>
        ) : (
          <>
            <div className="flex flex-wrap justify-center gap-20">
              {stats.map((stat) => (
                <StatsCards key={stat.label} stat={stat} loading={loading} />
              ))}
            </div>
            {data && (
              <div className="grid items-start gap-10 lg:grid-cols-5">
                {charts.map((chart) => (
                  <ChartCard
                    key={chart.title}
                    loading={loading}
                    title={chart.title}
                    className={chart.className}
                  >
                    {chart.content}
                  </ChartCard>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
