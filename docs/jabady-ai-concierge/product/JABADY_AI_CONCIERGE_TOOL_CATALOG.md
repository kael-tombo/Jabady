# 20. Jabady AI Concierge: tool catalog

| Field | Value |
|---|---|
| Purpose | Every tool the assistant can call, its execution class and its effect |
| Scope | The 20 tools in `src/concierge/agent/tools.ts` |
| Version | 0.1 |
| Status | Describes the implementation (VERIFIED in code) |
| Last updated | 2026-12-12 |
| Sources | `src/concierge/agent/tools.ts`, `agent/policy.ts`, `brain/definitions.ts` |

## Execution classes

- **autonomous:** reads or computes. Runs directly. CENTRAL-BRAIN kind `read`.
- **conditional:** has an effect. Runs only when the visitor's consent for the named purpose is on record; otherwise it returns a consent card and does nothing. CENTRAL-BRAIN kind `propose`.
- **approval:** sensitive. Never runs from the model. It creates an `ApprovalRequest` bound to the exact parameters, and the action runs only when the visitor approves in the UI. CENTRAL-BRAIN kind `propose`.

## Availability

A turn offers the model only the tools whose integration is configured: `check_availability`, `book_consultation` and `cancel_consultation` need a booking provider; `send_email` needs Resend; `send_notification` needs Resend and `CONTACT_EMAIL_TO`. CENTRAL-BRAIN receives the full list at registration.

## Catalog

| Tool | Class | Consent | Effect |
|---|---|---|---|
| `search_knowledge` | autonomous | | Retrieves verified passages |
| `get_company_profile` | autonomous | | Company profile from site content |
| `get_service_details` | autonomous | | One capability or starter offer |
| `get_solution_details` | autonomous | | One solution |
| `get_verified_case_studies` | autonomous | | Approved case studies (none published) and labelled reference designs |
| `analyze_business_challenge` | autonomous | | Maps a challenge to capabilities, solutions and offers; lists unknowns |
| `identify_automation_opportunities` | autonomous | | Automation categories for a described process |
| `recommend_solution` | autonomous | | Recommended solutions and starter offer |
| `generate_project_brief` | autonomous | | Builds a preliminary brief card (not saved) |
| `save_project_brief` | conditional | contact_follow_up | Saves the last brief shown, exactly as shown. Takes no brief as input. |
| `create_lead` | conditional | contact_follow_up | Creates a `Lead` and `LeadQualification`, and attempts one email to the team per new lead |
| `update_lead` | conditional | contact_follow_up | Updates this conversation's lead |
| `retrieve_lead_status` | autonomous | | Status of this conversation's lead only |
| `check_availability` | autonomous | | Slots (Google Calendar) or a Calendly link |
| `book_consultation` | approval | booking | Approval request; booking happens after approval |
| `cancel_consultation` | approval | | Approval request to cancel a booking from this conversation |
| `prepare_email` | autonomous | | Drafts an email card; sends nothing |
| `send_email` | approval | | Approval request; sends only to the lead's own address |
| `send_notification` | conditional | contact_follow_up | Internal notification about this conversation's lead |
| `request_human_handoff` | conditional | handoff | Hands off with a summary |

## Common guarantees (VERIFIED; integration-tested)

- Input is validated with the tool's zod schema. Invalid input runs nothing and returns the issues to the model.
- Unknown tools are refused. On a flagged turn, non-autonomous tools are refused.
- Every call is audited in `tool_executions`: class, input, output, status, duration.
- On CENTRAL-BRAIN, calls arrive signed. A replay of the same idempotency key runs nothing.

## Unverified

- External effects with real providers (Resend email, Google Calendar, Calendly API) were not exercised: no credentials were set in tests.

## Open questions

1. Where should `send_notification` deliver: email, Slack, or something else? Today it depends on email being configured.

## Related

19, 21, 22, 24, 28 (model-provider contract: tool registration).
