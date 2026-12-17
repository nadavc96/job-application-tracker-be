import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Handshake,
} from "lucide-react";
import type { AnalyticsResponse } from "@/types/analytics";
// import type { APPLICATION } from "@/types/application";
import type { STATS, StatusCount } from "@/types/stats";
import { getDashboardStats } from "@/lib/api/applications";

export function useDashboardStats() {
  const [counts, setCounts] = useState<StatusCount[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const data = await getDashboardStats();
      setCounts(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const stats = useMemo<STATS[]>(() => {
    const count = (status: string) =>
      counts.find((c) => c.status === status)?.count ?? 0;
    const total = counts.reduce((sum, c) => sum + c.count, 0);

    return [
      {
        label: "Total Applications",
        value: total,
        icon: Briefcase,
      },
      {
        label: "Active",
        value: total - count("rejected") - count("accepted"),
        icon: Activity,
      },
      {
        label: "Interviews",
        value: count("interview"),
        icon: CalendarCheck,
        color: "text-indigo-600",
      },
      {
        label: "Offers",
        value: count("offer"),
        icon: CheckCircle2,
        color: "text-green-600",
      },
    ];
  }, [counts]);

  return { stats, loading, refetch: fetchStats };
}

export function useAnalyticsStats(data: AnalyticsResponse | null) {
  return useMemo<STATS[]>(
    () => [
      {
        label: "Total Applications",
        value: data?.total ?? 0,
        icon: Briefcase,
      },
      {
        label: "Interview Rate",
        value: Math.round((data?.rates.interview ?? 0) * 100),
        suffix: "%",
        icon: CalendarCheck,
        color: "text-indigo-600",
      },
      {
        label: "Offer Rate",
        value: Math.round((data?.rates.offer ?? 0) * 100),
        suffix: "%",
        icon: Handshake,
        color: "text-green-600",
      },
    ],
    [data],
  );
}
