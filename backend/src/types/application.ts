export type Application = {
  appID: string;
  userid: string;
  companyName: string;
  jobTitle: string;
  status: "applied" | "interview" | "offer" | "rejected" | "accepted";
  jobURL: string | undefined;
};

export type DashboardStats = { status: string; count: number };
