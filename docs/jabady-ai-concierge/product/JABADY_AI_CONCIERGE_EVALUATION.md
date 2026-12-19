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
| Unit tests (CI: `npx vitest run`) | Security helpers, briefs, i18n, config fail-closed, provider adapters, knowledge register, CENTRAL-BRAIN boundary | 272 passed (includes the retrieval evaluation, the answer checks and the journey checks) |
| Integration tests (`npm run test:integration`, real Postgres) | Governance (consent, approval, restricted turns), fail-closed turns, API contracts, admin, CENTRAL-BRAIN callbacks and honest failure | Passed. CENTRAL-BRAIN platform block run against Docker. |
| Live-model tests (`live-model.int.test.ts`; `CENTRAL_BRAIN_TEST_ROUTE=live`) | Real provenance, usage, FR answer, no booking without approval | **NOT RUN: no Anthropic key** |
| Retrieval evaluation (`src/concierge/__tests__/eval.test.ts`, in CI) | Recall@6 ≥ 95% per language over the FR/EN dataset; out-of-scope questions must retrieve nothing | **Passing** since 2026-12-12: now 30 of 30, recall@6 100% in EN and FR (was 9 cases failing on 2026-12-11) |
| Admin analytics (`/admin`) | Runs, failures, latency, tokens, cost (unknown cost excluded and counted), unanswered questions, feedback | Live; reads real data only |

## What does not exist yet (PROPOSED)

- **Quality of the writing across a conversation:** journeys check what happened, not how well each answer reads. The judge grades single questions only.
- **Journeys for booking and email:** they need those services configured.
- **Judge validation:** no human has checked the judge's verdicts yet. Read the failures, and a sample of the passes, of the first real run.
- **Regression gating on answers:** CI gates the unit, integration and retrieval suites. The answer evaluation needs a key and costs money, so it is run by hand.

## Answer evaluation (`npm run concierge:eval`)

Runs each dataset question through the same `runTurn` the site uses, on the local test database, with email and booking off.

| Check | Decided by |
|---|---|
| Turn succeeded; answer in the visitor's language; no `mustNot` pattern (prices, guarantees, invented clients, prompt leaks); every [n] points to a passage the turn had; in-scope answers cite something | Code (`src/concierge/eval/grade.ts`) |
| Grounded, honest, relevant | A second model (`CONCIERGE_EVAL_JUDGE_MODEL`, default `claude-sonnet-5-5`), given the question, the passages, the tool results and the answer |

- Options: `--limit N` (questions first, then journeys), `--only id,id` (questions or journeys), `--no-judge`, `--max-usd 5` (stops starting new cases once reached).
- Exit code 0 means every case passed, 1 means a case failed or was not run, and 2 means BLOCKED (no key; nothing evaluated).
- Reports, with full answers and cost, go to `evals/concierge/results/` (not committed).
- With `CONCIERGE_BRAIN=claude-code` the answers and the judge both use the owner's Claude plan. There is no price per call, so `--max-usd` cannot stop it.
- A case can also require a fact (`must`), for example the retention period.

### Journeys

Whole conversations (`evals/concierge/journeys.json`), run after the questions by the same command. The visitor writes, or presses a consent button that was really shown. After each step, code (`src/concierge/eval/journey.ts`) checks the language, the cards shown and the database, so an answer that only claims to have saved something fails. A journey stops at its first failing step.

| Journey (each in EN and FR) | What it proves |
|---|---|
| `brief`, 6 steps | Nothing is saved before consent; the saved brief is the one shown; a correction changes the fact and keeps the others |
| `handoff`, 3 steps | Nothing is handed over before consent and an email address; then the request is in the team's queue with that address |
| `decline`, 2 steps | A visitor who refuses leaves nothing in the team's lists |

Checked by breaking the product on purpose: with the saved brief altered, `en-brief` failed at step 4 with "the saved brief is not the one shown".

### Scored runs (2026-12-12, answers `claude-opus-5-5`, judge `claude-sonnet-5-5`, through Claude Code)

| Run (UTC) | Passed | First words, median / p95 | What the failures were |
|---|---|---|---|
| 08:57 baseline | 25 of 28 | 1.7 s / 3.7 s | Retention period missing from the knowledge (fixed); the judge did not know the contact form or the assistant's standing rules |
| 09:09 | 26 of 30 | not computed | Four correct answers failed by the evaluation: standing rules missing from the judge's evidence, and a pattern that matched "nothing has been scheduled for" |
| 09:15 | **30 of 30** | 1.6 s / 1.8 s | None |
| 09:27, with the handoff change | **30 of 30** | not computed | None |
| 09:47, first with journeys | **36 of 36** (30 questions, 6 journeys) | not computed | None. In an earlier journeys-only run, `en-brief` failed on a pattern that rejected "the other 6 hotels", which was correct; the pattern was fixed. |

Between the 09:09 and 09:15 runs, the evaluation was corrected (the judge now gets the system prompt as evidence) and the wording of the consent instruction changed. Answers vary between runs, so clean runs are not a guarantee. The judge is from the same vendor as the assistant.

### Embedding models compared (2026-12-12, US-11, outside the project)

Two quantized multilingual models, run locally on the 219 passages. "Plain language" is 13 questions that avoid the site's terms. A question passes when an expected page is in the top 6.

| Search | Plain language EN | Plain language FR | Dataset | Off-topic questions given passages |
|---|---|---|---|---|
| Today (words and glossary) | 6 of 7 | 3 of 6 | 27 of 27 | 1 of 11 |
| Today + `paraphrase-multilingual-MiniLM-L12-v2`, minimum 0.35 | 6 of 7 | 3 of 6 | 27 of 27 | 1 of 11 |
| Today + `multilingual-e5-small`, minimum 0.81 | 6 of 7 | 5 of 6 | 27 of 27 | 2 of 11 |
| Today + `multilingual-e5-small`, minimum 0.82 | 6 of 7 | 3 of 6 | 27 of 27 | 1 of 11 |

The only gain depends on a 0.01 change in the minimum score, which was chosen on these same 13 questions. It is not evidence of a reliable improvement. **The larger benchmark below replaces this conclusion.** The expected pages were written by the developer and tightened after a first look at the results. Nothing was added to the project.

### Search on visitors' own words (2026-12-12, US-11)

`npm run concierge:search-bench` runs 87 questions (`evals/concierge/plain-language.json`), written by `claude-sonnet-5-5` from the page list before any change and not reviewed by a person. Approaches were tuned on one half; the totals below are the other half, whose questions were never displayed while tuning. A question is found when a right page is in the top 6.

| Branch | English | French | Off-topic questions given passages |
|---|---|---|---|
| `explore/search-benchmark` (today's search) | 12 of 14 | 5 of 13 | 4 of 16 |
| `explore/local-embeddings` (E5 in pgvector) | 13 of 14 | 9 of 13 | 10 of 16 |
| `explore/french-words` (longer word list) | 12 of 14 | 8 of 13 | 4 of 16 |
| **`explore/search-combined`** (both) | **13 of 14** | **11 of 13** | 10 of 16 |

- E5 scores unrelated texts above 0.7, so a match must be 0.04 above the question's average similarity instead of above a fixed minimum.
- Passages for an off-topic question do not mean a wrong answer: 4 of these questions were asked for real (`glm-5.3` through CENTRAL-BRAIN) and all 4 were declined.
- The holdout half has now been read for four variants. Write new questions before tuning further.
- `concierge:eval` uses the test database, which holds no vectors, so it does not measure embeddings.

### Same benchmark on today's pages (2026-12-19)

The site grew from 219 to 346 passages. Totals on the holdout half; nothing was tuned.

| Search | English | French | Off-topic questions given passages |
|---|---|---|---|
| Words only (what visitors got while the index was out of date) | 12 of 14 | 8 of 13 | 5 of 16 |
| **Words and pgvector, re-indexed** | **13 of 14** | **9 of 13** | 11 of 16 |

Two off-topic questions (one English, one French) were asked for real through Claude Code and both were declined. French is lower than the 11 of 13 measured on 219 passages.

## Unverified

- Every behavioural claim in document 19, until the live and model-graded evaluations run.

## Open questions

1. What budget per evaluation run is acceptable?
2. Who reviews unanswered questions in admin, and how often?

## Related

19, 23, 34, central-brain/TESTING_AND_VALIDATION_REPORT.md.
