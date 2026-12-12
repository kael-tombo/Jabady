# 21. Jabady AI Concierge: workflows

| Field | Value |
|---|---|
| Purpose | The end-to-end flows a visitor can go through |
| Scope | Q&A, discovery to brief, lead capture, booking, email, handoff, deletion, retention |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED in code). Post-contact business steps are UNKNOWN (see documents 10, 12, 14). |
| Last updated | 2026-12-12 |
| Sources | `agent/orchestrator.ts`, `agent/policy.ts`, `src/app/api/v1/*`, `booking/*` |

## W1: question and answer
Visitor message → retrieval → model answer with [n] citations → `sources` event.
- When nothing clears the relevance threshold, the assistant says it lacks the information, and the message is marked `unanswered` (visible in admin analytics).

## W2: discovery to preliminary brief
1. The assistant asks at most two questions at a time.
2. It calls `analyze_business_challenge`, `identify_automation_opportunities` and `recommend_solution`.
3. `generate_project_brief` shows a brief card, which is not saved.
4. Saving it (`save_project_brief`) requires `contact_follow_up` consent. Without consent, a consent card appears and nothing is saved. What is saved is the last brief shown, not a version rewritten by the model.
5. A correction shows a new brief, which must be saved again. The latest brief is part of the history the model reads.

## W3: lead capture
`create_lead` (consent `contact_follow_up`) → `Lead`, plus `LeadQualification` (completeness 0..1 and missing fields) → visible in `/admin/leads`, also after the conversation expires → one email to the team is attempted per new lead (`lead.notification` in the audit log). `update_lead` and `retrieve_lead_status` are scoped to this conversation.

## W4: consultation booking
1. `check_availability` returns slots or a link.
2. `book_consultation` creates an `ApprovalRequest` (15-minute TTL, parameters hashed) and shows an approval card.
3. The visitor approves: `POST /api/v1/approvals/:id` (owner token, `Idempotency-Key`).
4. Only then does the booking provider act (Google event, or a Calendly handoff link), recorded in `Booking`.
5. If the approval expired, was already decided or was tampered with, it is refused.

## W5: email recap
`prepare_email` (draft card) → `send_email` (approval) → sent only to this conversation's lead email, after approval.

## W6: human handoff
`request_human_handoff` (consent `handoff`, and an email address to reply to) → conversation `handed_off` → listed in `/admin/handoffs`, longest wait first → an admin marks it handled (`closed`). An email to the team is attempted when email is configured.

## W7: visitor deletion and retention
- `DELETE /api/v1/conversations/:id` (owner token) deletes the conversation and its rows (cascade). A lead the visitor consented to send is kept, unlinked; the widget and the privacy policy say so. If deletion fails, the visitor is told.
- Retention: `GET /api/v1/cron/retention` (Bearer `CRON_SECRET`) purges expired conversations (90 days), expires stale approvals, prunes idempotency keys older than 7 days and deletes expired rate-limit windows.
- **Scheduled** by `vercel.json`: daily at 03:00 UTC, on production deployments. Vercel sends `Authorization: Bearer $CRON_SECRET`; without `CRON_SECRET` set, the job answers 401 and nothing is purged. First scheduled run NOT VERIFIED.

## W8: CENTRAL-BRAIN turn (when `CONCIERGE_BRAIN=central-brain`)
The same flows, with the model loop in CENTRAL-BRAIN and tools called back at `/api/v1/brain/tool` (document 27).

## Unverified

- W4 and W5 with real Google, Calendly and Resend credentials.
- What the team does after W3, W4 and W6 (UNKNOWN; documents 12 and 14).

## Open questions

1. Who owns follow-up after a lead or handoff, and within what delay?

## Related

10–14 (business journey), 20, 22, 24, 35 (runbook).
