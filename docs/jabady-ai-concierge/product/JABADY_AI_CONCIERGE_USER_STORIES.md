# 38. Jabady AI Concierge: user stories

| Field | Value |
|---|---|
| Purpose | The concierge backlog. Work is picked, built and accepted from here. |
| Scope | The chat widget, its API, and what the team receives from it |
| Version | 0.2 |
| Status | Current. Priorities are PROPOSED, for the owner to confirm. |
| Last updated | 2026-12-12 |
| Sources | Real chat turns, walkthroughs and evaluations of 2026-12-12; documents 17–39 |

**Working rule:** one story at a time, top first. Write its acceptance check, see it fail, build, see it pass, then walk through it as the user.

**Personas:** the **prospect** (may speak French or English, often on a phone), the **JABADY team** (replies to requests from `/admin`), the **owner** (runs and tests the product).

## Definition of Done (every story)

1. Every acceptance criterion is met, with evidence named here.
2. Invalid input, failure and refusal are handled, and nothing is claimed that did not happen.
3. Consent, approval and access rules hold on the server.
4. Types, lint, unit and integration tests pass. A story about answers also passes `concierge:eval` on a real model.
5. The journey was walked through in the running product.
6. Documents, changelog and worklog are updated.

## Register

| ID | Story | Epic | Priority | Status |
|---|---|---|---|---|
| US-01 | Discuss my project | 01 | P0 | Done locally |
| US-02 | Never a dead end | 01 | P0 | Done |
| US-03 | The team hears about my request | 05 | P0 | In progress: works with a test sender; needs a verified domain |
| US-04 | I know why it failed | 09 | P1 | Done |
| US-05 | The chat keeps my place | 07 | P1 | Done |
| US-06 | Trust the answer | 04 | P0 | Done locally |
| US-07 | Leave with a brief | 05 | P0 | Done locally |
| US-08 | Talk to a person | 05 | P0 | Done locally; email as US-03 |
| US-09 | Same quality in French | 01 | P0 | Done locally |
| US-10 | Production brain | 02 | P0 | **Blocked**: needs `ANTHROPIC_API_KEY` |
| US-11 | Understand my own words | 04 | P2 | In progress: works locally with `npm run concierge:local` |
| US-12 | Only offer what works | 05 | P0 | Done locally |
| US-13 | Remember what I said | 01 | P1 | Done locally |
| US-14 | Journeys checked automatically | 10 | P1 | Done locally |
| US-15 | Usable without seeing the screen | 07 | P1 | In progress: no real screen-reader test |
| US-16 | Delete my data | 08 | P0 | Done locally |

"Done locally" means proven with a real model on the owner's machine (`claude-opus-5-5` through Claude Code). US-10 repeats the proof on the route visitors use.

## Stories

### US-01 Discuss my project
**As a** prospect, **I want** to say I have a project and get a useful answer, **so that** I know whether JABADY can help.
- [x] A real model answers, in my language, with at most two questions, and invents no client, price or duration.
- [x] The first words appear within 5 s (PROPOSED target). Evaluation: 1.6 s median, 1.8 s at the 95th percentile. Slower when tools run first: 11 to 16 s, with a label saying what is happening (US-07).

Evidence: evaluation of 09:15 UTC, cases `en-software-project` and `fr-software-project`; hotel and clinic walkthroughs.

### US-02 Never a dead end
**As a** prospect, **I want** another way forward when the AI cannot answer, **so that** my project is not lost.
- [x] Told within about 1 s; up to three matching pages; send to the team with my message filled in; a clear message when I am offline.

Evidence: `agent.int.test.ts` (US-02), `central-brain.test.ts`, browser walkthroughs.

### US-03 The team hears about my request
**As the** JABADY team, **we want** to be told when a visitor sends a request, **so that** we reply in time.
- [x] Every request is stored with consent and listed in `/admin/leads`, also after the conversation expires.
- [x] A notification is attempted once per new lead, from the form or from the conversation, and its real outcome is recorded (`lead.notification`).
- [x] Resend accepts the notification for a request sent from the site (2026-12-12, `lead.notification` with `sent: true`), using Resend's shared test sender.
- [ ] It is sent from a verified JABADY domain. Resend refuses a Gmail sender, and the test sender reaches only the Resend account owner.

Evidence: `agent.int.test.ts` and `api.int.test.ts` (US-03).

### US-04 I know why it failed
**As the** owner testing on my machine, **I want** the real reason in the chat, **so that** I do not have to read logs.
- [x] Shown only with a local testing brain; visitors never see it.

### US-05 The chat keeps my place
**As a** visitor, **I want** to browse while I chat.
- [x] One conversation per first open; changing page keeps the conversation and any answer in progress.

### US-06 Trust the answer
**As a** visitor, **I want** sources with each answer, **so that** I can check it.
- [x] Each [n] opens the passage it came from; an answer that cites nothing shows no sources.
- [x] The evaluation passes on a real model: 30 of 30. It says how long conversations are kept.

Evidence: document 26.

### US-07 Leave with a brief
**As a** prospect, **I want** my project summarised, **so that** I can share it and the team can prepare.
- [x] It holds only what I said, with unknowns as open questions, and I can correct it.
- [x] The brief saved is exactly the one I saw, and only after I agree.
- [x] I see "Writing your project brief" while I wait.

Evidence: `agent.int.test.ts` (US-07); hotel walkthrough: the saved brief was identical to the one shown.

### US-08 Talk to a person
**As a** visitor, **I want** a person when I ask for one, **so that** I am not stuck with a machine.
- [x] I am asked for consent and an email address; nothing is sent before both.
- [x] The team sees who is waiting, the reason, the summary and how to reply in `/admin/handoffs`, longest wait first, and marks it handled.
- [ ] The team also gets an email (same settings as US-03).

Evidence: `agent.int.test.ts` and `admin.int.test.ts` (US-08); French clinic and English warehouse walkthroughs.

### US-09 Same quality in French
**As a** French-speaking visitor, **I want** answers as good as the English ones.
- [x] All 14 French cases pass on a real model; retrieval finds the right page for each.

### US-10 Production brain (blocked)
**As the** owner, **I want** the Anthropic route proven, **so that** visitors get answers.
- [ ] `concierge:eval` passes with `CONCIERGE_BRAIN=anthropic`; US-07 and US-08 walked through on that route.

### US-11 Understand my own words
**As a** visitor, **I want** to be understood when my words differ from the site's.
- [x] Two plain-language questions that avoid the site's terms, one in English and one in French, were understood through CENTRAL-BRAIN (2026-12-12): the model reworded them when it called its tools.
- [x] On the exploration branch `explore/search-combined`: 219 passages embedded in pgvector by a local model, no regression in the retrieval evaluation, and the right page found for 24 of 27 unseen questions (17 before).
- [ ] Merged, and a place to run the model for the live site. Without one, the longer word list alone finds 20 of 27.

### US-12 Only offer what works
**As a** visitor, **I want** to be offered only what can really be done, **so that** I can rely on it.
- [x] Booking, email and notification tools are offered only when configured. Asked to book, it says it cannot and gives two alternatives.

Evidence: `units.test.ts` (US-12); evaluation cases `en-booking`, `fr-booking`.

### US-13 Remember what I said
**As a** prospect, **I want** it to remember the start of our conversation, **so that** I do not repeat myself.
- [x] The last 40 messages and the latest brief reach the model. It recalled the first of 27 earlier messages.
- [x] "Try again" does not store my message twice.

Evidence: `agent.int.test.ts` (US-07, US-13); live recall test.

### US-14 Journeys checked automatically
**As the** owner, **I want** whole conversations evaluated, **so that** a change cannot silently break one.
- [x] Project → brief → consent → save, and handoff, run by `concierge:eval` with pass or fail per step, in French and English.
- [x] Refusing consent is covered too.
- [x] A step passes on what the database holds, not on what the assistant claims, and a deliberately broken save is caught.

Evidence: `eval-journey.test.ts`; run of 09:47 UTC, 36 of 36 (document 26).

### US-15 Usable without seeing the screen
**As a** visitor using a screen reader, **I want** to hear the answers.
- [x] The whole answer is announced once, when complete, without citation marks.
- [ ] Walked through with a real screen reader.

### US-16 Delete my data
**As a** visitor, **I want** to delete my conversation and know exactly what is removed, **so that** I stay in control.
- [x] The conversation, its answers and its records are deleted; I am told before confirming that a request I sent is kept.
- [x] If deletion fails, I am told and nothing looks deleted.
- [x] A request already sent to the team is kept (owner decision, 2026-12-12).

Evidence: `api.int.test.ts` (erasure); French phone-size walkthrough.

## Related

17 (product spec), 26 (evaluation), 36 (known limitations), 39 (baseline and plan).
