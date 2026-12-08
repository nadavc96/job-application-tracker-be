import {
  getActiveStatusCount,
  getTotalApplications,
} from "../repositories/application-repo";
import {
  getReachedStatusCount,
  getUserFlow,
} from "../repositories/status-history-repo";
import { AnalyticsResponse } from "../types/analytic-response";

export async function getAnalytics(userID: string): Promise<AnalyticsResponse> {
  const [total, interview, offer, flows, statusCount] = await Promise.all([
    getTotalApplications(userID),
    getReachedStatusCount(userID, ["interview", "offer"]),
    getReachedStatusCount(userID, ["offer"]),
    getUserFlow(userID),
    getActiveStatusCount(userID),
  ]);

  const leftApplied = flows
    .filter((f) => f.source === "applied")
    .reduce((sum, f) => sum + f.value, 0);
  const noResponse = total - leftApplied;

  return {
    total,
    rates: {
      interview: total === 0 ? 0 : interview / total,
      offer: total === 0 ? 0 : offer / total,
    },
    flows:
      noResponse > 0
        ? [
            ...flows,
            { source: "applied", target: "no response", value: noResponse },
          ]
        : flows,
    statusCount,
  };
}
