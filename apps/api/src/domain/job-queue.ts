import { randomUUID } from "node:crypto";

export type BackupJob = {
  id: string;
  connectionId: string;
  status: "queued" | "running" | "completed" | "failed";
  createdAt: string;
  idempotencyKey?: string;
};

export class InMemoryJobQueue {
  private readonly jobs = new Map<string, BackupJob>();
  private readonly idempotency = new Map<string, string>();

  enqueue(connectionId: string, idempotencyKey?: string): BackupJob {
    if (idempotencyKey) {
      const existingId = this.idempotency.get(`${connectionId}:${idempotencyKey}`);
      const existing = existingId ? this.jobs.get(existingId) : undefined;
      if (existing) return existing;
    }
    const job: BackupJob = {
      id: randomUUID(), connectionId, status: "queued",
      createdAt: new Date().toISOString(), idempotencyKey,
    };
    this.jobs.set(job.id, job);
    if (idempotencyKey) this.idempotency.set(`${connectionId}:${idempotencyKey}`, job.id);
    return job;
  }

  list(connectionId?: string) {
    return [...this.jobs.values()].filter(job => !connectionId || job.connectionId === connectionId);
  }
}
