export type ConnectionKind = "wordpress-plugin" | "sftp" | "ftp";

export type WebsiteConnectionStatus = "connected" | "needs_setup" | "error";

export interface WebsiteConnection {
  id: string;
  name: string;
  hostname: string;
  kind: ConnectionKind;
  status: WebsiteConnectionStatus;
  createdAt: string;
  lastVerifiedAt?: string;
}

export type BackupStatus = "queued" | "running" | "completed" | "failed";

export interface BackupRecord {
  id: string;
  websiteId: string;
  status: BackupStatus;
  createdAt: string;
  completedAt?: string;
  sizeBytes?: number;
  checksum?: string;
}

export interface BackupManifest {
  schemaVersion: 1;
  backupId: string;
  createdAt: string;
  source: {
    hostname: string;
    platform: "wordpress" | "generic";
    platformVersion?: string;
    phpVersion?: string;
    databaseEngine?: "mysql" | "mariadb" | "postgresql";
    databaseVersion?: string;
    tablePrefix?: string;
  };
  artifacts: Array<{
    kind: "database" | "files";
    path: string;
    sizeBytes: number;
    sha256: string;
  }>;
}
