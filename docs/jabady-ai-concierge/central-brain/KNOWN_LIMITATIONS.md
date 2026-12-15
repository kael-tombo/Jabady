# Known limitations

| # | Limitation | Impact | Way forward |
|---|---|---|---|
| L1 | Real inference through CENTRAL-BRAIN on the commercial route is **NOT VERIFIED** | No proof of a successful answer on this path yet | Put a real `ANTHROPIC_API_KEY` in CENTRAL-BRAIN's `.env` and run the `live` integration test |
| L2 | CENTRAL-BRAIN has no public deployment | Vercel cannot use it, so production stays on `CONCIERGE_BRAIN=anthropic` | Host it with TLS (DOCKER_DEPLOYMENT.md) |
| L3 | Higher latency than the direct path: worker poll (1 s default), event poll (0.5 s), text flushed in chunks of at least 250 ms | A slower first token; text arrives in bursts | Lower `CB_POLL_MS` for this deployment. A push-based event stream in CENTRAL-BRAIN would remove the polling; that is a platform change, not done. |
| L4 | No retry for a chat turn (`maxRetries: 0`) | A transient provider error ends the turn with an honest failure | By design: a retry would repeat text that already streamed |
| L5 | `generateStructured` is not available per call | Structured output needs a separate registered agent | Register a JSON-output agent when a use case appears |
| L6 | No conversation state in CENTRAL-BRAIN: Jabady sends the history window each turn | Input tokens grow with history (bounded by `CONCIERGE_HISTORY_WINDOW`) | Acceptable |
| L7 | Turn text is also stored in CENTRAL-BRAIN (run input, and `agent.text` for 30 days) | Privacy disclosure needed | Privacy policy item C12; set `CB_TEXT_RETENTION_DAYS` |
| L8 | ~~Prices: the example config had no `prices`~~ Resolved 2026-12-12 (feature/jabady-concierge-brain 5f1d0f8): priced from Anthropic's list, and cost limits fail closed on unknown cost | A deployment config without a model's price defers work under a cost limit until priced | Keep `prices` in step with Anthropic's price list |
| L9 | The model IDs in the example config (`claude-haiku-5-5`, `claude-sonnet-5-5`, `claude-opus-5-5`) are accepted by the config but not yet answered by Anthropic on this route | Check them in the first live test | Part of L1 |
| L10 | ~~The CENTRAL-BRAIN full regression run after the change was owed~~ | Resolved 2026-12-12: 330 passed, 1 skipped | None |
| L11 | OpenCode Go cannot serve visitors | By decision (ADR-0002) | Needs written permission from OpenCode and a founder decision |
| L12 | 15 CENTRAL-BRAIN test files still use the fake runtime (M-84) | Its pass rate overstates proof of real execution | The platform's own backlog |
