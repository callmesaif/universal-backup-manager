# UBM API — Phase 2 foundation

The API is a development foundation for secure onboarding and backup-job orchestration.

## Run

1. Copy the repository root `.env.example` to `.env`.
2. Generate a control token and encryption key:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

3. Set `UBM_CONTROL_TOKEN` and `UBM_ENCRYPTION_KEY` in `.env`.
4. Run `npm install` at the repository root, then `npm run dev:api`.

The API binds to `127.0.0.1` by default. Control endpoints require a bearer token:
`Authorization: Bearer <UBM_CONTROL_TOKEN>`.

## Endpoints

- `GET /health` — public liveness endpoint.
- `GET /v1/connections` — list registered connections (control token).
- `POST /v1/connections/pairing-challenges` — create a short-lived, one-use WordPress pairing code (control token).
- `POST /v1/connections/wordpress/complete-pairing` — exchange a one-time code for a site-scoped token (rate limited).
- `POST /v1/backup-jobs` — enqueue a development job (control token).
- `GET /v1/backup-jobs` — list development jobs (control token).

## Important limitations

- Connection and job state currently lives in process memory and is lost on restart.
- No WordPress plugin is shipped in this phase; the pairing completion endpoint is the server-side contract for that connector.
- The queue does not execute database or file backups.
- The AES-256-GCM vault is a tested primitive, not yet connected to persistent storage or a production key manager.
- Before public deployment, add persistent storage, workspace/user authentication, audit logging, durable queue workers, TLS, abuse monitoring and operational key rotation.
