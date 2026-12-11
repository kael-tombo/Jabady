# 26. Jabady AI Concierge: evaluation

| Field | Value |
|---|---|
| Purpose | How concierge quality is measured, and what has actually been measured |
| Scope | Unit, integration and live-model tests, the retrieval evaluation, admin analytics |
| Version | 0.1 |
| Status | Partly in place. Model-graded answer evaluation does not exist yet. |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/__tests__/*`, `evals/concierge/dataset.json` (owner's, uncommitted), `.github/workflows/ci.yml`, admin analytics |

## What exists

| Layer | What it checks | Status on 2026-12-12 |
|---|---|---|
| Unit tests (CI: `npx vitest run`) | Security helpers, briefs, i18n, config fail-closed, provider adapters, knowledge register, CENTRAL-BRAIN boundary | 196 passed (excluding the owner's eval file) |
| Integration tests (`npm run test:integration`, real Postgres) | Governance (consent, approval, restricted turns), fail-closed turns, API contracts, admin, CENTRAL-BRAIN callbacks and honest failure | Passed. CENTRAL-BRAIN platform block run against Docker. |
| Live-model tests (`live-model.int.test.ts`; `CENTRAL_BRAIN_TEST_ROUTE=live`) | Real provenance, usage, FR answer, no booking without approval | **NOT RUN: no Anthropic key** |
| Retrieval evaluation (`src/concierge/__tests__/eval.test.ts`, owner's, uncommitted) | Recall@6 ≥ 95% per language over the FR/EN dataset; out-of-scope questions must retrieve nothing | **Failing:** 9 cases plus the recall target (fr-maintenance, en-start, fr-start, en-pricing, en/fr-data-privacy, fr-modernisation, en-off-topic, en-injection) |
| Admin analytics (`/admin`) | Runs, failures, latency, tokens, cost (unknown cost excluded and counted), unanswered questions, feedback | Live; reads real data only |

## What does not exist yet (PROPOSED)

- **Answer-quality evaluation with a real model:** groundedness (claims supported by the cited passages), refusal to invent, language match, discovery behaviour, tool-use correctness. Graded by rubric or by a model judge, on a fixed FR/EN set. It must run against a real model and report its model and cost.
- **`npm run concierge:eval`** points to `scripts/concierge/eval.ts`, which does not exist (audit C11).
- **Regression gating:** CI runs unit tests only. Integration and evaluation suites are not gated.

## Unverified

- Every behavioural claim in document 19, until the live and model-graded evaluations run.

## Open questions

1. Commit the owner's dataset and evaluation, and fix the retrieval misses or adjust the cases?
2. What budget per evaluation run is acceptable?
3. Who reviews unanswered questions in admin, and how often?

## Related

19, 23, 34, central-brain/TESTING_AND_VALIDATION_REPORT.md.
