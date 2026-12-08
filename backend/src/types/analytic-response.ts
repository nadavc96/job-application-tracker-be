import type { StatusFlow } from "./status-flow";

export type StatusCount = { status: string; count: number };

export type AnalyticsResponse = {
  total: number;
  rates: { interview: number; offer: number };
  flows: StatusFlow[];
  statusCount: StatusCount[];
};
