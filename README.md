# Universal Backup Manager

A freemium website backup and recovery platform with a Windows desktop application and web dashboard.

## Product direction

- Desktop + web dashboard
- WordPress connections through both a dedicated WordPress plugin and FTP/SFTP
- Free and Premium plans
- Local backups first, with extensible support for off-site destinations
- Safe, verifiable backup and restore workflows

## Phase 1 — Foundation

Phase 1 establishes the application structure, product experience, authentication foundation, website connection management, and desktop/web integration. It does **not** claim that production backup or restoration is implemented.

### Planned workspace

- `apps/web` — Next.js web dashboard
- `apps/desktop` — Electron desktop application
- `apps/api` — Node.js API
- `packages/ui` — shared UI components
- `packages/shared` — shared types and validation
- `wordpress-plugin` — WordPress connector plugin
- `docs` — architecture, security, and development notes

## Security principles

- Never store FTP/SFTP passwords or WordPress application secrets in plaintext.
- Use least-privilege credentials and encrypted secret storage.
- Do not place credentials, database dumps, customer data, or private backup archives in source control.
- Require explicit user confirmation for destructive restore operations.
- Validate backup integrity and test restores in an isolated environment before production recovery.
- Treat backups as sensitive data and support encryption at rest.

## Status

Project initialized. Phase 1 implementation is in progress.
