# Security requirements

1. Credentials must never be committed to Git or emitted to application logs.
2. Browser storage must not be used for FTP/SFTP passwords, database passwords, or long-lived site tokens.
3. Use OS-backed credential encryption for the desktop app (for example, a system keychain integration); use a server-side secret vault for web-managed credentials.
4. Require TLS for remote service communication and verify SSH host keys for SFTP.
5. Use least-privilege accounts and revocable per-site pairing tokens.
6. Validate and constrain remote paths; defend against path traversal and symlink escape during archive creation/extraction.
7. Limit archive size, file count, execution time, and concurrent jobs.
8. Create checksums and verify archives before marking a backup successful.
9. Restore must be explicit, auditable, and protected by a pre-restore checkpoint.
10. Redact secrets and personal data from diagnostic reports.
11. Do not send production backups to analytics or telemetry.
12. Implement retention deletion as a controlled, auditable operation; protect immutable/off-site copies where configured.
