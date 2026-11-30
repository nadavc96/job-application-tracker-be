import { getTotalApplications } from "../repositories/application-repo";
import {
  getReachedStatusCount,
  getUserFlow,
} from "../repositories/status-history-repo";
import { AnalyticResponse } from "../types/analytic-response";

export async function getAnalytics(userID: string): Promise<AnalyticResponse> {
  const { totalApps, interview, offer, flows } = await Promise.all([
    getTotalApplications(userID),
    getReachedStatusCount(userID, ["interview", "offer"]),
    getReachedStatusCount(userID, ["offer"]),
    getUserFlow(userID),
  ]);

  return {
    totalApps,
    rates: {
      interviewes: totalApps === 0 ? 0 : totalApps / interview,
      offers: totalApps === 0 ? 0 : totalApps / offer,
    },
    flows,
  };
}
