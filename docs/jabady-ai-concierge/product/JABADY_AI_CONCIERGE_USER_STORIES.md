# 38. Jabady AI Concierge: user stories

| Field | Value |
|---|---|
| Purpose | The concierge backlog as user stories. Work is picked, built and accepted from here. |
| Scope | The chat widget, its API, and what the team receives from it |
| Version | 0.1 |
| Status | Current. Priorities are PROPOSED, for the owner to confirm. |
| Last updated | 2026-12-12 |
| Sources | Real chat turns and browser walkthroughs on the local stack, 2026-12-12; documents 17–37 |

**Working rule:** one story at a time, top first. Write its acceptance check, see it fail, build, see it pass, then walk through it as the visitor. DONE needs evidence. A story whose answer must come from a model is BLOCKED until a real model has answered.

## Now

### US-01 Discuss my project. DONE locally
As a prospect, I want to say "I have a software engineering project I would like to discuss" and get a useful answer, so that I know whether JABADY can help.
- [x] A real model answers, in my language.
- [x] It asks at most two questions about my project, and invents no client, price or duration.
- [x] The first words appear within 5 s (PROPOSED target): 1.9 s in English, 1.5 s in French. Slower when a tool runs first: 11.5 s for a project brief.
- [x] The question finds the right page, in English and French (`en-software-project`, `fr-software-project`).

Evidence: real turns through the chat API on 2026-12-12, `claude-code` · `claude-opus-5-5`. Asked for similar clients and a price, it said neither is published. Visitors need the Anthropic route (US-10).

### US-02 Never a dead end. DONE
As a prospect, when the AI cannot answer, I want another way forward, so that my project is not lost.
- [x] I am told within about 1 s, not after 60 s.
- [x] I see up to three pages matching my question, or none rather than a random one.
- [x] I can send my request to the team from the chat, with my message already filled in.
- [x] English and French, desktop and phone.

Evidence: `agent.int.test.ts` (US-02), `central-brain.test.ts`, browser walkthrough.

### US-03 The team hears about my request. PARTIAL
As the JABADY team, we want an email when a visitor sends a request from the chat, so that we reply in time.
- [x] The request is stored with the visitor's consent, and listed in /admin/leads.
- [x] The email is attempted, and its real outcome is recorded (audit action `lead.notification`).
- [x] A second, different request is not swallowed as a duplicate.
- [ ] A real email arrives. Needs `RESEND_API_KEY`, `EMAIL_FROM` and `CONTACT_EMAIL_TO`.

### US-04 I know why it failed. DONE
As the owner testing on my machine, I want the real reason and the reopening time in the chat, so that I do not have to read logs.
- [x] Shown only with `CENTRAL_BRAIN_INTERNAL_DEV`; visitors never see it.

### US-05 A chat that does not get in the way. DONE
As a visitor, I want the chat to keep my place while I browse.
- [x] Opening it starts one conversation; changing page keeps the conversation and any answer in progress; text typed early is kept.

## Next (all need a real model)

| Story | As a… I want… so that… | Accepted when |
|---|---|---|
| US-06 Trust the answer | visitor, I want sources with each answer, so that I can check it | Each [n] opens the page it came from; `concierge:eval` passes on a real model |
| US-07 Leave with a brief | prospect, I want my project summarised as a brief, so that I can share it | The brief holds only what I said, with unknowns listed as open questions |
| US-08 Talk to a person | visitor, I want a human when I ask for one | The handoff is recorded and the team is notified |
| US-09 Same quality in French | French-speaking visitor, I want French answers as good as the English ones | The French evaluation cases pass on a real model |

## Before launch

| Story | As a… I want… so that… | Accepted when |
|---|---|---|
| US-10 Production brain | owner, I want the Anthropic route proven, so that visitors get answers | US-01, US-06 and US-09 pass on that route. Needs `ANTHROPIC_API_KEY`. |
| US-11 Understand my own words | visitor, I want to be understood when my words differ from the site's | Embeddings indexed, with no regression in the retrieval evaluation. Needs an embeddings provider (owner decision). |

## Related

17 (product spec), 26 (evaluation), 36 (known limitations).
