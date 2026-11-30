import type { StatusFlow } from "./status-flow";
export type AnalyticsResponse = {
  total: number;
  rates: { interview: number; offer: number };
  flows: StatusFlow[];
};
