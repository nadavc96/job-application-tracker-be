import { api } from "@/lib/api/axios-client";
import type { AnalyticsResponse } from "@/types/analytics";

export async function getAnalytics(): Promise<AnalyticsResponse> {
  const response = await api({
    method: "get",
    url: "/api/analytics",
  });

  return response.data;
}
