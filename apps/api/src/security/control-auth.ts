import { timingSafeEqual } from "node:crypto";
import type { FastifyRequest, FastifyReply } from "fastify";

function constantTimeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function requireControlToken(expectedToken: string) {
  return async function controlAuth(request: FastifyRequest, reply: FastifyReply) {
    const header = request.headers.authorization ?? "";
    const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!supplied || !constantTimeEqual(supplied, expectedToken)) {
      return reply.code(401).send({ error: "unauthorized", message: "A valid workspace control token is required." });
    }
  };
}
