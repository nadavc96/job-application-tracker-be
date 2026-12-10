import type { ReactNode } from "react";

export type StatusFlow = { source: string; target: string; value: number };

export type StatusCount = { status: string; count: number };

export type AnalyticsResponse = {
  total: number;
  rates: { interview: number; offer: number };
  flows: StatusFlow[];
  statusCount: StatusCount[];
};

export type ChartConfig = {
  title: string;
  className: string;
  content: ReactNode;
};
