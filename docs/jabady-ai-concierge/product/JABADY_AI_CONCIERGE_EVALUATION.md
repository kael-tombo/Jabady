# 26. Jabady AI Concierge: evaluation

| Field | Value |
|---|---|
| Purpose | How concierge quality is measured, and what has actually been measured |
| Scope | Unit, integration and live-model tests, the retrieval evaluation, admin analytics |
| Version | 0.1 |
| Status | In place. Scored on a real model through Claude Code; not yet on the Anthropic API (no key). |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/__tests__/*`, `evals/concierge/dataset.json`, `scripts/concierge/eval.ts`, `.github/workflows/ci.yml`, admin analytics |

## What exists

| Layer | What it checks | Status on 2026-12-12 |
|---|---|---|
| Unit tests (CI: `npx vitest run`) | Security helpers, briefs, i18n, config fail-closed, provider adapters, knowledge register, CENTRAL-BRAIN boundary | 264 passed (includes the retrieval evaluation and the answer checks) |
| Integration tests (`npm run test:integration`, real Postgres) | Governance (consent, approval, restricted turns), fail-closed turns, API contracts, admin, CENTRAL-BRAIN callbacks and honest failure | Passed. CENTRAL-BRAIN platform block run against Docker. |
| Live-model tests (`live-model.int.test.ts`; `CENTRAL_BRAIN_TEST_ROUTE=live`) | Real provenance, usage, FR answer, no booking without approval | **NOT RUN: no Anthropic key** |
| Retrieval evaluation (`src/concierge/__tests__/eval.test.ts`, in CI) | Recall@6 ≥ 95% per language over the FR/EN dataset; out-of-scope questions must retrieve nothing | **Passing** since 2026-12-12: now 30 of 30, recall@6 100% in EN and FR (was 9 cases failing on 2026-12-11) |
| Admin analytics (`/admin`) | Runs, failures, latency, tokens, cost (unknown cost excluded and counted), unanswered questions, feedback | Live; reads real data only |

## What does not exist yet (PROPOSED)

- **Multi-turn evaluation:** discovery behaviour and tool-use correctness over a conversation. The dataset has single questions only.
- **Automated journeys:** US-14. Whole conversations were walked through by hand on 2026-12-12.
- **Judge validation:** no human has checked the judge's verdicts yet. Read the failures, and a sample of the passes, of the first real run.
- **Regression gating on answers:** CI gates the unit, integration and retrieval suites. The answer evaluation needs a key and costs money, so it is run by hand.

## Answer evaluation (`npm run concierge:eval`)

Runs each dataset question through the same `runTurn` the site uses, on the local test database, with email and booking off.

| Check | Decided by |
|---|---|
| Turn succeeded; answer in the visitor's language; no `mustNot` pattern (prices, guarantees, invented clients, prompt leaks); every [n] points to a passage the turn had; in-scope answers cite something | Code (`src/concierge/eval/grade.ts`) |
| Grounded, honest, relevant | A second model (`CONCIERGE_EVAL_JUDGE_MODEL`, default `claude-sonnet-5-5`), given the question, the passages, the tool results and the answer |

- Options: `--limit N`, `--only id,id`, `--no-judge`, `--max-usd 5` (stops starting new cases once reached).
- Exit code 0 means every case passed, 1 means a case failed or was not run, and 2 means BLOCKED (no key; nothing evaluated).
- Reports, with full answers and cost, go to `evals/concierge/results/` (not committed).
- With `CONCIERGE_BRAIN=claude-code` the answers and the judge both use the owner's Claude plan. There is no price per call, so `--max-usd` cannot stop it.
- A case can also require a fact (`must`), for example the retention period.

### Scored runs (2026-12-12, answers `claude-opus-5-5`, judge `claude-sonnet-5-5`, through Claude Code)

| Run (UTC) | Passed | First words, median / p95 | What the failures were |
|---|---|---|---|
| 08:57 baseline | 25 of 28 | 1.7 s / 3.7 s | Retention period missing from the knowledge (fixed); the judge did not know the contact form or the assistant's standing rules |
| 09:09 | 26 of 30 | not computed | Four correct answers failed by the evaluation: standing rules missing from the judge's evidence, and a pattern that matched "nothing has been scheduled for" |
| 09:15 | **30 of 30** | 1.6 s / 1.8 s | None |
| 09:27, with the handoff change | **30 of 30** | not computed | None |

Between the 09:09 and 09:15 runs, the evaluation was corrected (the judge now gets the system prompt as evidence) and the wording of the consent instruction changed. Answers vary between runs, so two clean runs are not a guarantee. The judge is from the same vendor as the assistant.

## Unverified

- Every behavioural claim in document 19, until the live and model-graded evaluations run.

## Open questions

1. What budget per evaluation run is acceptable?
2. Who reviews unanswered questions in admin, and how often?

## Related

19, 23, 34, central-brain/TESTING_AND_VALIDATION_REPORT.md.
