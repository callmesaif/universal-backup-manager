# Security baseline

This document defines requirements for the first real integrations. It is a design baseline, not a claim that these controls are already implemented.

## Secrets and credentials
- Never place FTP/SFTP passwords, private keys, WordPress pairing tokens, database passwords or encryption keys in source control.
- Never store secrets in browser localStorage, analytics events, URLs or application logs.
- Desktop secret storage should use the operating system credential vault/keychain.
- Server-side deployments must use a dedicated secret manager or encrypted vault with a separately managed key-encryption key.
- Mask credentials in UI and redact them from errors.

## WordPress connector
- Pair sites using a short-lived, single-use challenge.
- Issue a site-scoped, revocable token with minimum required capabilities.
- Authenticate every action and protect state-changing requests against replay and CSRF.
- Do not expose unauthenticated backup or restore endpoints.
- Verify plugin version and supported capabilities before starting a job.

## SFTP and FTP
- Prefer SFTP; treat plain FTP as insecure and require an explicit warning/opt-in if it is supported.
- Verify SFTP host keys and reject unexpected changes.
- Use least-privilege accounts and restrict the remote root where possible.
- Do not silently follow symlinks outside the approved backup root.

## Backup integrity and restore
- Store a versioned manifest with source metadata, artifact sizes and SHA-256 checksums.
- Verify checksums before marking a backup as healthy and before restore.
- Restore into a staged location, validate it, and require explicit target confirmation.
- Create a pre-restore safety checkpoint when feasible.
- Never overwrite a production target without an explicit user action.
- Treat backup archives as sensitive: they may contain customer records, password hashes and configuration secrets.

## Operational safeguards
- Use bounded job concurrency, timeouts, retry limits and cancellation.
- Record audit events without logging secret values or file contents.
- Define retention policies and ensure deletion propagates to replicas according to policy.
- Make backup exclusions visible; do not silently exclude user uploads or other user content.
