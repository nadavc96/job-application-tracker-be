import { DonutChart } from "@/components/donut-chart";
import { Navbar } from "@/components/navbar";
import { AnalyticsSankey } from "@/components/snakey-chart";
import { StatsCards } from "@/components/stats-card";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useAnalyticsStats } from "@/hooks/useStats";

export function AnalyticsPage() {
  const { data, loading, error } = useAnalytics();
  const stats = useAnalyticsStats(data);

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
              <div className="flex justify-center">
                <AnalyticsSankey flows={data.flows} />
                <DonutChart statusCounts={data?.statusCount} />
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
