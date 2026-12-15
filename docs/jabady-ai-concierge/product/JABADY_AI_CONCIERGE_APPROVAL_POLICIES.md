# 22. Jabady AI Concierge: approval and consent policies

| Field | Value |
|---|---|
| Purpose | What needs consent, what needs approval, and how the backend enforces it |
| Scope | `agent/policy.ts`, `/api/v1/consents`, `/api/v1/approvals/:id`, the brain tool callback |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED in code and integration tests) |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/agent/policy.ts`, `src/app/api/v1/approvals/[id]/route.ts`, `src/app/api/v1/consents/route.ts`, `src/app/api/v1/brain/tool/route.ts` |

## Principle

The model can only ask. The backend decides. Whatever a model outputs, and whichever brain produced it, an effect happens only through these rules.

## Consent (conditional tools)

| Purpose | Tools | Recorded as |
|---|---|---|
| `contact_follow_up` | `save_project_brief`, `create_lead`, `update_lead`, `send_notification` | `ConsentRecord`: purpose, granted, text version, exact wording, locale |
| `booking` | `book_consultation` (with its approval) | same |
| `handoff` | `request_human_handoff` | same |

- **Without consent:** nothing runs, a consent card is shown, and the model is told "NOT EXECUTED".
- **Declined:** the latest record wins, so a later decline revokes consent (integration test "a declined consent does not count as consent").

## Approval (approval tools: `book_consultation`, `cancel_consultation`, `send_email`)

1. **Precheck:** for example, a booking needs a valid slot, and an email needs a lead address.
2. **`ApprovalRequest` created:**
   - `paramsHash` = SHA-256 of canonical parameters;
   - TTL = `CONCIERGE_APPROVAL_TTL_MINUTES` (15);
   - status `pending`;
   - audited as `approval.requested`.
3. **Visitor decision:** `POST /api/v1/approvals/:id`.
   - The conversation must be owned by the bearer token.
   - Rate-limited: 10 per minute.
   - Idempotency key respected.
4. **Execution:**
   - It runs only if the request is pending, unexpired, and its parameters still match the hash.
   - Otherwise the response is 410 (expired), 409 (already decided or tampered) or 404.
   - Outcome is stored: `executed` or `failed`.

A visitor typing "I approve" is not an approval: the prompt says so, and only the endpoint can grant one.

## Restricted turns

When `screenInput` flags the visitor message, only autonomous tools run during that turn. This applies on both brains: on CENTRAL-BRAIN the flag travels in `correlationId` (`:restricted`).

## CENTRAL-BRAIN callbacks

These add HMAC signature checks, turn-to-conversation binding (403 otherwise) and replay safety, then apply exactly the rules above (integration-tested in `central-brain.int.test.ts`).

## Unverified

- Real-world approval UX on mobile: not reviewed.

## Open questions

1. Should approval-class actions also notify the team (for example, a booking confirmation copy)?
2. Is 15 minutes the right approval TTL?

## Related

20, 21, 25, SECURITY_AND_ACCESS_CONTROL.md.
