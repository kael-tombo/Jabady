# Security and access control

## Trust boundaries

| Boundary | Control |
|---|---|
| Visitor to Jabady | Origin guard, rate limits, input screening (flagged turns are read-only), message size cap, consent records, approval cards with a TTL (unchanged from the direct path) |
| Jabady to CENTRAL-BRAIN | Project API key (`Authorization: Bearer cbp_…`). CENTRAL-BRAIN stores only its hash. Every `/v1/*` query is scoped to the project. |
| CENTRAL-BRAIN to Jabady (tool calls) | HMAC-SHA256 signature with the project signing secret and a 300 s window. Compared in constant time. |
| Cross-conversation access | The callback's `correlationId` names Jabady's `AgentRun`. Its conversation must equal the `tenant` CENTRAL-BRAIN sends, otherwise 403. |
| Tool replay | One stored result per idempotency key (the `idempotency_keys` table). A repeat returns it and runs nothing. |
| Operator to CENTRAL-BRAIN admin | `CB_ADMIN_KEY` on `/admin/*`. Needed only to create the project. Not set in the running Jabady app. |

## What the model can and cannot do

- It sees only the tools registered for the agent. CENTRAL-BRAIN denies anything else, and Jabady's policy also refuses unknown tools.
- Tools have only two kinds, `read` and `propose`. Consent-gated tools return a consent card until consent is on record. Approval tools only create an approval request; the action runs after the visitor approves in the UI, enforced by Jabady's backend. Integration test: "an approval tool only creates an approval request".
- On a flagged turn (`correlationId` ending `:restricted`), only read tools run.
- The agent has no native runtime capabilities: none is declared, which means `restricted` (only platform tools).

## Secrets

- None is committed. `.env*` is git-ignored in both repositories and listed in CENTRAL-BRAIN's `.dockerignore`.
- The image holds no credentials (layer scan, 2026-12-12).
- The project key and signing secret are shown once, by `brain-sync -- --create-project`, which writes nothing to disk.
- To rotate them: `POST /admin/projects/:id/rotate-key` (the previous key keeps working for a grace window) and `POST /admin/projects/:id/rotate-signing-secret`. Then update Jabady's secret store.
- The public health endpoint never contains secrets or key names. An integration test asserts it never matches `/secret|password|key/i`.

## Licensing as a security property

Internal-only runtimes (OpenCode Go/Zen, Hermes) are refused for the `customer` project by `chooseRoute()`, and at boot in production by `parseConfig()`. The integration does not register Jabady as `internal`.

## Residual risks

- CENTRAL-BRAIN must be exposed over HTTPS for Vercel to reach it. That requires TLS and a proxy in front, which are not configured yet.
- **Turn text in CENTRAL-BRAIN:**
  - The visitor message, history and passages are stored as run input in CENTRAL-BRAIN's Postgres.
  - `agent.text` events are kept for `CB_TEXT_RETENTION_DAYS`, 30 days by default. Jabady keeps conversations for 90 days.
  - Both must appear in the privacy policy before CENTRAL-BRAIN serves production visitors. C12 covers the direct Anthropic brain only.
