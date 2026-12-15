# OpenCode Go integration: preserved, internal use only

## Status

The integration works, and it was verified live on 2026-12-11 with `npx tsx scripts/opencode-v2-probe.ts` in CENTRAL-BRAIN. Every check passed:
- **Service:** discovered at `http://127.0.0.1:28894` (OpenCode server 2.5.1, client SDK `@opencode/client` 2.2.5).
- **Models:** 31 `opencode-go/*` models listed; `opencode-go/glm-5.3-flash` available.
- **Real answer:** `{"outcome":"succeeded","reply":"PONG","ms":5293,"cost":0}`. Streaming events were observed: `session.step.first-token`, `text.delta`, `usage.updated`, `execution.succeeded`.
- **Permissions:** deny-all blocked the shell. The last matching permission rule wins.
- **Cleanup:** the 4 probe sessions were removed.

## What was changed

Nothing. These are untouched:
- the adapter (`apps/platform/src/runtimes/opencode-v2.ts`);
- the dev config (`config/opencode-dev.json`);
- `npm run dev:opencode`;
- the licence guards.

## What protects it from misuse

| Guard | Where | Effect |
|---|---|---|
| `licenceOf()` = internal_only | CENTRAL-BRAIN `config.ts` | Applies to opencode-v2, and to any openai-compat endpoint on an opencode.ai host |
| `chooseRoute()` | CENTRAL-BRAIN `core/policy.ts` | Refused for `customer` projects and for scheduled or unattended work |
| `parseConfig({production})` | CENTRAL-BRAIN `config.ts` | Refuses to boot with an internal-only runtime |
| Regression test | CENTRAL-BRAIN `tests/config-examples.test.ts` | `opencode-dev.json` is refused in production |
| `isInternalOnlyHost()` | Jabady `src/concierge/config.ts` | Jabady refuses opencode.ai hosts for its embeddings, and has no OpenCode model path |

## Why it does not answer Jabady's visitors

See ADR-0002:
- the OpenCode terms (internal use only; nothing running while the account holder is logged out);
- CENTRAL-BRAIN's licence guards;
- the founder rule ("OpenCode Go is never used for unattended work").

Written permission from OpenCode, plus a founder decision, would be needed to change this. Code changes alone would not be enough.

## Re-verify

```
cd central-brain-agent-platform
npx tsx scripts/opencode-v2-probe.ts      # needs OpenCode Desktop running and signed in
```
