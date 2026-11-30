import { getTotalApplications } from "../repositories/application-repo";
import {
  getReachedStatusCount,
  getUserFlow,
} from "../repositories/status-history-repo";
import { AnalyticsResponse } from "../types/analytic-response";

export async function getAnalytics(userID: string): Promise<AnalyticsResponse> {
  const [total, interview, offer, flows] = await Promise.all([
    getTotalApplications(userID),
    getReachedStatusCount(userID, ["interview", "offer"]),
    getReachedStatusCount(userID, ["offer"]),
    getUserFlow(userID),
  ]);

  return {
    total,
    rates: {
      interview: total === 0 ? 0 : interview / total,
      offer: total === 0 ? 0 : offer / total,
    },
    flows,
  };
}
