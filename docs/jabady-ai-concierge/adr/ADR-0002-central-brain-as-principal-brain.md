# ADR-0002: CENTRAL-BRAIN as the concierge's principal brain, on a commercial route

- Status: ACCEPTED (owner decision "Go with A′", 2026-12-12)
- Amends: ADR-0001 (option A stays as the default, `CONCIERGE_BRAIN=anthropic`)
- Repositories: Jabady (`feature/ai-concierge`), CENTRAL-BRAIN (`feature/jabady-concierge-brain`)

## Context

The owner asked for CENTRAL-BRAIN to become the principal brain of the Jabady AI Concierge, with OpenCode Go kept as the working integration ("these models are functioning smoothly").

The Phase 1 audit (CENTRAL_BRAIN_AUDIT.md) confirmed that OpenCode Go works through CENTRAL-BRAIN's OpenCode V2 adapter. It also found three independent reasons why OpenCode Go cannot answer website visitors:

1. **OpenCode's terms**, quoted in CENTRAL-BRAIN ADR-001: use is limited to "your own internal use, and not on behalf of or for the benefit of any third party". The terms also prohibit processes that run while the account holder is not logged in.
2. **CENTRAL-BRAIN's own code.**
   - `licenceOf()` marks opencode-v2 internal-only.
   - `chooseRoute()` refuses internal-only runtimes for `customer` projects and for scheduled work.
   - `parseConfig()` refuses them when NODE_ENV=production.
3. **CENTRAL-BRAIN's founder rule** (AGENTS.md): "OpenCode Go is never used for unattended work."

## Options considered

- **A′: CENTRAL-BRAIN is the brain, on a commercial route.** Jabady is a `customer` project. OpenCode Go stays for internal, attended work.
- **B′: keep ADR-0001 option A.** Jabady calls Anthropic directly, and CENTRAL-BRAIN handles only asynchronous work.
- **C′: OpenCode Go serves visitors.** This needs the founder rule changed and the terms risk accepted.

## Decision

**A′.**

### Every visitor turn is one CENTRAL-BRAIN run
- Each turn runs the `jabady-concierge-turn` workflow at a pinned version.
- The run belongs to a `customer` project, which the platform routes only to commercially licensed runtimes. Today that is Anthropic, through CENTRAL-BRAIN's existing openai-compat runtime (`config/anthropic-only.example.json`).

### Who owns what
- **CENTRAL-BRAIN** owns model access, routing, the tool loop, budgets, retries and the run audit trail.
- **Jabady** owns:
  - the UI and FR/EN;
  - knowledge and retrieval, passed in each turn;
  - the tools, called back over signed HTTP through Jabady's own policy;
  - leads, briefs, consent, approvals and handoff;
  - the conversation record.

### One brain, no fallback
- `CONCIERGE_BRAIN` selects either `anthropic` (ADR-0001, the default) or `central-brain`.
- If the selected brain is not configured, the concierge says it is unavailable. It never substitutes the other brain.

### OpenCode Go is preserved, not used here
- The OpenCode V2 adapter, its licence guards and its live probe are unchanged.
- Jabady also refuses opencode.ai hosts in code (`isInternalOnlyHost`).

## Consequences

### Positive
- One place for model access and its audit.
- Jabady holds no model key when it runs on CENTRAL-BRAIN.
- The licence guards stay intact: nothing is registered as "internal" to get around them.

### Negative
- **Latency:** worker polling (`CB_POLL_MS`, default 1 s), plus event polling (0.5 s), plus text flushed in chunks of at least 250 ms. The direct path streams token by token.
- **No retry after streaming:** a retry would repeat text that was already streamed, so the agent runs with `maxRetries: 0`.
- **Another service to run:** CENTRAL-BRAIN must be hosted where Vercel can reach it over HTTPS, and it must reach Jabady's callback URL.

### Open
- **Hosting:** CENTRAL-BRAIN is not deployed anywhere public. Vercel cannot reach a local container.
- **Real inference on the commercial route:** NOT VERIFIED, because no Anthropic key was available. The provider's real refusal path is verified.

## Amendment 1 (2026-12-12): OpenCode Go for the owner's own local testing

Owner decision: use OpenCode Go for local testing now, and test the Anthropic route before launch.

- CENTRAL-BRAIN holds a second project, `jabady-concierge-dev` (usageClass `internal`), separate from the `customer` project. The decision for visitors is unchanged: they are never served by OpenCode Go.
- `CENTRAL_BRAIN_INTERNAL_DEV=true` selects it. Jabady refuses the setting in a production build, on Vercel, and with a CENTRAL-BRAIN that is not on this machine. While it is on, the chat answers only requests addressed to localhost.
- CENTRAL-BRAIN's own guards are unchanged: no OpenCode Go in production, for `customer` projects, or for scheduled work.
- OpenCode's free models are the last route of this local setup, for when the Go allowance is spent (owner decision, 2026-12-12). They share one daily allowance and are never rotated to get around it. Their providers may keep prompts: no client data.
- Attended use only: no scheduled or unattended tests on this route.
- That the owner's own testing is internal use under OpenCode's terms is the owner's reading, not a confirmation from OpenCode.

## Amendment 2 (2026-12-12): Claude Code for the owner's own local testing

Owner decision: use a free model or Claude Code as the brain. The free models' daily allowance was spent, so Claude Code.

- `CONCIERGE_BRAIN=claude-code` runs each turn as one `claude -p` process, signed in as the owner, and bypasses CENTRAL-BRAIN. The decision for visitors is unchanged.
- Jabady refuses it in a production build and on Vercel, and answers only requests addressed to localhost. A personal sign-in must not serve visitors.
- The process has no shell, file or web access, no user or project settings, and none of Jabady's environment variables. It reaches only Jabady's tools, through the same policy, limits and consent rules as the other brains.
- It uses the same model and effort as the Anthropic route by default. It does not prove that route: US-10 stays open.
- Turns count against the owner's Claude plan. Their cost is recorded as unknown, not zero.

## Implementation record

| Item | Where |
|---|---|
| Brain selection and config | Jabady `src/concierge/config.ts` (`CONCIERGE_BRAIN`, `centralBrain`) |
| Adapter (supported operations only) | Jabady `src/concierge/brain/client.ts` |
| Provider | Jabady `src/concierge/llm/central-brain.ts` |
| Claude Code provider (local testing) | Jabady `src/concierge/llm/claude-code.ts` |
| Signed tool callback | Jabady `src/app/api/v1/brain/tool/route.ts` |
| Registration | Jabady `scripts/concierge/brain-sync.ts` |
| No default fake config; commercial example; readiness health check | CENTRAL-BRAIN commit 5f1cf0c |
| Jabady integration | Jabady commit 99c975e |
