import type { LucideIcon } from "lucide-react";

export type STATS = {
  label: string;
  value: number;
  icon: LucideIcon;
  color?: string;
  suffix?: string;
};

export type StatusCount = { status: string; count: number };
