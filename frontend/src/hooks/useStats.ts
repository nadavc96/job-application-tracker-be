import { useMemo } from "react";
import {
  Activity,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Handshake,
} from "lucide-react";
import type { AnalyticsResponse } from "@/types/analytics";
import type { APPLICATION } from "@/types/application";
import type { STATS } from "@/types/stats";

export function useDashboardStats(applications: APPLICATION[]) {
  return useMemo<STATS[]>(() => {
    const count = (status: string) =>
      applications.filter((a) => a.status === status).length;

    return [
      {
        label: "Total Applications",
        value: applications.length,
        icon: Briefcase,
      },
      {
        label: "Active",
        value: applications.length - count("rejected") - count("accepted"),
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
  }, [applications]);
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
