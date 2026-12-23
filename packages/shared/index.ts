export type ConnectionMethod = "wordpress-plugin" | "sftp";
export type SiteConnectionStatus = "pending" | "connected" | "error";
export type PlanTier = "free" | "premium";

export interface WebsiteSummary {
  id: string;
  name: string;
  url: string;
  method: ConnectionMethod;
  status: SiteConnectionStatus;
  createdAt: string;
}
