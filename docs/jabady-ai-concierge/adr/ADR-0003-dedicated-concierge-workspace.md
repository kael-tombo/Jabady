# ADR-0003 · A dedicated AI Concierge page

15 December 2026 · Status: implemented locally, not deployed

## Decision
- `/ai-concierge` and `/fr/ai-concierge` are the main place to talk to Jabady AI. `/concierge` redirects there. The corner panel stays for quick help and opens the same conversation on the full page.
- Both use one engine (`useChat.ts`) and one set of message parts (`parts.tsx`).
- Six modes (`src/concierge/modes.ts`) replace the five earlier areas. A mode changes how the assistant approaches a question. It never changes what it may claim, read or do, so there is still one agent, not six.
- There are no accounts. The list of conversations lives in the visitor's browser. Messages stay on the server behind one token per conversation, for at most 90 days.
- A link can fill in a question but never send one. Only a question typed on this site is sent on arrival.
- With `NEXT_PUBLIC_CONCIERGE_ENABLED` off, the same page says that conversation is not open and offers the six topics and the page search.

## User stories and acceptance
| As a | I need to | Accepted when |
|---|---|---|
| visitor | find the Concierge from any page | it is the first menu item on desktop and mobile, in both languages |
| business owner | start from an outcome | "Solve a business problem" asks for the outcome and discusses how to measure it |
| returning visitor | find, rename, keep and delete conversations | each works after a reload, and delete also removes the server copy |
| careful reader | check an answer | sources are listed, answers can be copied or downloaded with the AI warning |
| keyboard or screen-reader user | use everything | no axe-core violations in either theme; a finished answer is announced once |

## Coverage of the brief
| Area | State |
|---|---|
| Phase 1: menu, page, EN/FR, streaming, citations, starters, security controls | Done |
| Phase 2: product and industry discovery, problem discovery, tables, links from product and industry pages | Working through modes and the public catalogue. Product profiles do not yet have audience, roadmap and limits as separate fields |
| Phase 3: outcomes, project briefs, consented handover | Outcome guidance, briefs and handover work. Other deliverables (readiness report, roadmap, comparison) are chat answers, not separate documents |
| Phase 4: Central Brain, approvals, audit | An adapter exists (ADR-0002). No extra agents: none has shown a measured benefit yet |
| Phase 5: voice, uploads, accounts | Not started |
| Public share links | Not built: they would publish private conversations. Copy and download instead |
| Malagasy | Not started. Interface text is in EN/FR pairs |

## What blocks a live conversation in production
1. Postgres with pgvector, set as `DATABASE_URL` and `DATABASE_URL_UNPOOLED`.
2. A model provider key, then `NEXT_PUBLIC_CONCIERGE_ENABLED=true` and a new build.
3. Knowledge import (`npm run concierge:ingest`) into that database.
