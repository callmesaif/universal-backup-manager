import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import type { ConnectionService } from "./domain/connection-service.js";
import type { InMemoryJobQueue } from "./domain/job-queue.js";
import { requireControlToken } from "./security/control-auth.js";

const pairingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  websiteUrl: z.string().url().max(2048),
});
const completePairingSchema = z.object({
  code: z.string().min(20).max(100),
  websiteUrl: z.string().url().max(2048),
  pluginVersion: z.string().min(1).max(40),
});
const jobSchema = z.object({
  connectionId: z.string().min(1).max(80),
  idempotencyKey: z.string().min(8).max(120).optional(),
});

export async function registerRoutes(
  app: FastifyInstance,
  deps: { controlToken: string; connections: ConnectionService; jobs: InMemoryJobQueue },
) {
  const controlAuth = requireControlToken(deps.controlToken);

  app.get("/health", async () => ({ status: "ok", service: "ubm-api", mode: "foundation-only" }));

  app.get("/v1/connections", { preHandler: controlAuth }, async () => ({
    connections: deps.connections.list(),
  }));

  app.post("/v1/connections/pairing-challenges", { preHandler: controlAuth }, async (request, reply) => {
    const parsed = pairingSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: "validation_error", details: parsed.error.flatten() });
    try {
      return reply.code(201).send({ challenge: deps.connections.createChallenge(parsed.data) });
    } catch (error) {
      return reply.code(400).send({ error: "invalid_website", message: error instanceof Error ? error.message : "Invalid website." });
    }
  });

  // Called by the WordPress connector after an administrator manually enters
  // the one-time pairing code. This endpoint is intentionally rate limited.
  app.post("/v1/connections/wordpress/complete-pairing", {
    config: { rateLimit: { max: 8, timeWindow: "1 minute" } },
  }, async (request, reply) => {
    const parsed = completePairingSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: "validation_error", details: parsed.error.flatten() });
    try {
      return reply.code(201).send(deps.connections.completeWordPressPairing(parsed.data));
    } catch (error) {
      return reply.code(401).send({ error: "pairing_failed", message: error instanceof Error ? error.message : "Pairing failed." });
    }
  });

  app.post("/v1/backup-jobs", { preHandler: controlAuth }, async (request, reply) => {
    const parsed = jobSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: "validation_error", details: parsed.error.flatten() });
    if (!deps.connections.get(parsed.data.connectionId)) {
      return reply.code(404).send({ error: "connection_not_found" });
    }
    const key = parsed.data.idempotencyKey ?? request.headers["idempotency-key"];
    const job = deps.jobs.enqueue(parsed.data.connectionId, Array.isArray(key) ? key[0] : key);
    return reply.code(202).send({ job, note: "Queued in volatile development memory. No backup is executed in this milestone." });
  });

  app.get("/v1/backup-jobs", { preHandler: controlAuth }, async () => ({ jobs: deps.jobs.list() }));

  app.get("/v1/request-id", async () => ({ requestId: randomUUID() }));
}
