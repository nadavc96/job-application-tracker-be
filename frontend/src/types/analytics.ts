export type StatusFlow = { source: string; target: string; value: number };

export type AnalyticsResponse = {
  total: number;
  rates: { interview: number; offer: number };
  flows: StatusFlow[];
};
