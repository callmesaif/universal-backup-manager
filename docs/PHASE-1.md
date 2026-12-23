# Phase 1 — Foundation and Dashboard

## Agreed product decisions

- Distribution: Windows desktop application + web dashboard.
- WordPress connection modes: dedicated WordPress plugin + direct FTP/SFTP.
- Business model: freemium.
- Initial product focus: WordPress website backup and recovery, with an extensible path to other stacks.

## Delivered foundation

- Monorepo workspace structure.
- Next.js dashboard shell with responsive dark interface.
- Website registration UI for the two planned connection methods.
- Website list, status summary, activity panel, and navigation foundation.
- Electron desktop shell configured with renderer isolation and Node integration disabled.
- Initial product and security documentation.

## Explicit limitations

This phase is a UI and application-structure foundation only:
- Website rows are in-memory demo state and disappear on refresh.
- No authentication or user accounts are wired up.
- No real WordPress plugin pairing or SFTP connection is performed.
- No database or file backup is generated.
- No scheduler, cloud storage, paid billing, or restore functionality exists yet.

## Phase 1 completion criteria

- [x] Repository and monorepo foundation.
- [x] Dashboard interface and responsive layout.
- [x] Add-website interaction for plugin and SFTP paths.
- [x] Desktop shell baseline.
- [x] Security boundaries documented.
- [ ] Install dependencies and run build/typecheck in a local development environment.
- [ ] Validate packaged Windows desktop build.

## Security notes

A backup product handles highly sensitive information: database contents, user records, configuration files and server credentials. The future connection service must use encrypted secret storage, scoped credentials, strict authorization, redacted logs, and explicit confirmation for restore/delete actions. Never transmit or persist credentials in browser local storage or source control.
