# SECURITY ARCHITECTURE

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

Scope the public build as an untrusted client. Exclude private content even from unlinked pages, initial props, source maps and logs. The only permitted private-to-public transition is independent editorial review per PUBLICATION_POLICY. Never distribute the entire standalone directory as public assets. Inspect generated deployment files, including possible copied environment files. Provision runtime secrets through the deployment environment.

Existing controls are in next.config.ts, src/lib, src/concierge and /api/v1. Keep validation, Turnstile when configured, origin checks, admin session separation, abuse throttles, lead consent and retention. Audit object ownership on each request. Confirm shared rate limits, CSRF protection, least privilege and provider egress in staging. Existing inline script CSP exceptions need nonce or hash design. Never log prompts, credentials or raw errors to analytics. Verify dependency alerts, lockfile integrity, secret scanning and bot protection before enabling production forms.

Check knowledge admission both before retrieval and before external embedding. Rebuild on version mismatch. No similarity score grants access. Use separate database roles for read, administration and migrations. Test revocation with a stale vector and attempted cross-session reads. No compliance certification implied.
