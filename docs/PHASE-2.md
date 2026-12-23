# Phase 2 — API and connection-engine foundation

## Delivered on this branch

- Fastify API workspace at `apps/api`.
- Local-only default bind address (`127.0.0.1:4100`).
- Workspace control-token authentication for dashboard control endpoints.
- Helmet security headers, request body limit, global rate limit and redacted authorization/password fields in logs.
- WordPress pairing challenge contract: short-lived, one-use, host-bound challenge; pairing completion returns a site-scoped token once.
- Site token digests are stored in memory rather than plaintext.
- AES-256-GCM secret-vault primitive with authenticated associated data.
- Backup job enqueue/list contract with per-connection idempotency keys.
- Unit tests for pairing behavior, token handling, vault integrity and queue idempotency.
- CI now type-checks workspaces, runs API tests and builds the web and API workspaces.

## API quick start

Copy `.env.example` to `.env`. Generate a control token and a 32-byte encryption key:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Set the values in `.env`, then:

```bash
npm install
npm run dev:api
```

The control token is sent as `Authorization: Bearer <token>`.

## Explicit scope boundary

This milestone does **not** perform backups or restores. The connection registry and queue are in-memory and are lost when the API restarts. The WordPress plugin is not yet shipped, and SFTP transport/host-key verification is not yet implemented. The secret-vault primitive is not yet connected to durable storage or a production key manager.

## Next engineering requirements

1. Add persistent database migrations and workspace/user ownership.
2. Add durable queue (e.g. Redis/BullMQ) and worker process.
3. Ship WordPress plugin with signed pairing callback, nonce/replay protection, capability checks and revocation.
4. Implement SFTP client with strict host-key verification and credential retrieval from the vault.
5. Add integration tests and end-to-end test environment before enabling real backup operations.
