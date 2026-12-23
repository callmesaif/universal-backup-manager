# Architecture

## Phase 1 workspace

```
apps/
  web/       Next.js dashboard
  desktop/   Electron desktop shell
packages/
  shared/    Reserved for shared types and validators
  ui/        Reserved for shared components
wordpress-plugin/ Reserved for the site connector
docs/        Product and security documentation
```

## Intended runtime separation

- The web dashboard is the account and workspace interface.
- The desktop app will own local filesystem access, local backup destinations, and secure OS integration.
- The backend API will authorize users, manage site metadata and issue short-lived connection pairing challenges.
- The WordPress plugin will authenticate using a revocable site-specific credential and should expose only explicitly authorized backup operations.
- FTP/SFTP connections will be brokered by a trusted backend/desktop service; credentials must not be exposed to browser JavaScript or logged.

## Backup format direction

A complete WordPress backup should be represented as a manifest plus separately verifiable database and file artifacts. The manifest should record site URL, WordPress version, PHP version, database engine/version, table prefix, selected file roots, artifact sizes, checksums, creation time, and backup tool version. Exclude transient caches by default; never silently exclude user content.

## Restore safety

Restores must be staged and validated before replacing production content. Require an explicit target confirmation, preserve a pre-restore safety point where possible, and check domain/path differences, database prefix, PHP/plugin compatibility, and archive integrity.
