import "dotenv/config";
import Fastify from "fastify";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { loadConfig } from "./config.js";
import { ConnectionService } from "./domain/connection-service.js";
import { InMemoryJobQueue } from "./domain/job-queue.js";
import { registerRoutes } from "./routes.js";

const config = loadConfig();
const app = Fastify({
  logger: { redact: ["req.headers.authorization", "req.body.password", "req.body.privateKey", "req.body.siteToken"] },
  bodyLimit: 64 * 1024,
  requestTimeout: 15_000,
});

await app.register(helmet, { contentSecurityPolicy: false });
await app.register(rateLimit, { max: 120, timeWindow: "1 minute" });

app.setErrorHandler((error: unknown, request, reply) => {
  request.log.error({ err: error }, "Request failed");
  if (reply.sent) return;
  const statusCode = typeof error === "object" && error !== null && "statusCode" in error
    && typeof error.statusCode === "number" ? error.statusCode : 500;
  const safeStatus = statusCode >= 400 && statusCode < 500 ? statusCode : 500;
  const message = safeStatus < 500 && error instanceof Error
    ? error.message : "An unexpected error occurred.";
  reply.code(safeStatus).send({ error: "request_failed", message });
});

await registerRoutes(app, {
  controlToken: config.UBM_CONTROL_TOKEN,
  connections: new ConnectionService(config.PAIRING_TTL_SECONDS),
  jobs: new InMemoryJobQueue(),
});

await app.listen({ host: config.API_HOST, port: config.API_PORT });
app.log.info(`UBM API listening on http://${config.API_HOST}:${config.API_PORT}`);
