# Testing and validation report (2026-12-12)

The policy throughout: no fake models, no imitation of the platform. A check that needs credentials that were not available is marked **NOT VERIFIED**.

## Jabady (`feature/ai-concierge`, commit 99c975e)

| Suite | Result |
|---|---|
| `tsc --noEmit` | Clean |
| ESLint on changed files | Clean |
| Unit tests, excluding the owner's uncommitted `eval.test.ts` | 21 files, 196 passed (12 new in `central-brain.test.ts`) |
| Integration tests (real Postgres and pgvector; real CENTRAL-BRAIN for the platform block) | First run: 37 passed, 1 failed (a bad fixture in my new test, since fixed), 5 skipped. `central-brain.int.test.ts` re-run: 9 passed, 1 skipped. The full suite was not re-run after the fix. |

New unit tests, with no network:
- **Brain selection:** the default is `anthropic`; a `central-brain` that is not fully configured leaves the provider list empty, even with an Anthropic key set.
- **Definitions:** names are accepted by the platform, the read/propose mapping is right, the callback uses the configured origin and never a guessed host, the prompt matches the direct path, `maxRetries` is 0.
- **Signatures:** real HMAC, checked for a valid call, a changed body, a wrong secret, a stale timestamp and missing headers.
- **SSE parser.**

New integration tests (`central-brain.int.test.ts`):
- **Tool callback** (real Postgres, real HMAC):
  - a read tool runs through the policy;
  - an approval tool only creates an approval request, and its card reaches the turn;
  - a replay runs nothing;
  - a flagged turn only reads;
  - unsigned, wrongly signed and stale calls are refused;
  - a call naming another conversation's turn is refused;
  - the endpoint returns 404 when CENTRAL-BRAIN is not the selected brain.
- **Against a running CENTRAL-BRAIN** in Docker, production mode, route `invalid-key`:
  - **Ready, and routes only to commercial models:** passed.
  - **A provider refusal is an honest failure:** passed. The chain was checked from the platform's own records:

    ```
    run.created → attempt.started {runtime: anthropic, model: claude-sonnet-5-5}
    → step.failed / run.failed "Model provider returned 401: … Invalid Anthropic API Key"
    ```

    One attempt, no retry. Jabady emitted `model_failed`, stored no assistant message, and recorded the run as failed with that reason.
  - **Streams a real answer with the routed model and real usage:** **NOT VERIFIED**. No Anthropic key was available. Run with `CENTRAL_BRAIN_TEST_ROUTE=live` once CENTRAL-BRAIN has a real key.

## CENTRAL-BRAIN (`feature/jabady-concierge-brain`, commit 5f1cf0c)

| Check | Result |
|---|---|
| Baseline suite at 2257973, before any change | 30 files passed: 325 passed, 1 skipped |
| `tests/config-examples.test.ts` (new) | 5 passed |
| `tsc --noEmit` | Clean |
| Full suite after the change (re-run 2026-12-12, after disk space was freed, `--maxWorkers=2`) | **31 files passed: 330 passed, 1 skipped.** That is the baseline 325 plus the 5 new config tests, with no regressions. Two earlier attempts had been lost to the full disk (worker crashes, then Postgres "No space left on device"); neither had an assertion failure. |
| OpenCode V2 live probe | ALL CHECKS PASSED (real "PONG" from `opencode-go/glm-5.3-flash`) |
| Docker clean build (`--no-cache`) | Succeeded, 345 MB, no credentials in its layers |
| Docker fail-closed and persistence checks | Passed (see DOCKER_DEPLOYMENT.md) |

The CENTRAL-BRAIN change touches only `Dockerfile`, `docker-compose.yml`, `.env.example`, a new example config and a new test. No platform source file changed, and the full re-run confirms there is no regression.

## To reproduce

```
# CENTRAL-BRAIN (worktree cbp-wt-jabady)
npx vitest run
docker compose --env-file <env> -p cb-jabady-test up -d

# Jabady
npx vitest run --exclude "**/eval.test.ts"
CENTRAL_BRAIN_TEST_URL=… CENTRAL_BRAIN_TEST_API_KEY=… CENTRAL_BRAIN_TEST_SIGNING_SECRET=… \
CENTRAL_BRAIN_TEST_ROUTE=invalid-key|live npm run test:integration
```
