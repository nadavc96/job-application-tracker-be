export type APPLICATION = {
  appID: string;
  companyName: string;
  role: string;
  status: string;
  url: string | null;
};

export const STATUSES = [
  "applied",
  "interview",
  "offer",
  "rejected",
  "accepted",
];

export type APPLICATIONPAGE = {
  items: APPLICATION[];
  total: number;
  page: number;
  limit: number;
};
