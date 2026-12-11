# 12 · JABADY consultation workflow

| Field | Value |
| --- | --- |
| Purpose | How a consultation (the scoping call) is requested, booked, held and followed up |
| Scope | From request to post-call next step |
| Version | 0.1 |
| Status | Draft. Booking mechanics are implemented (VERIFIED as code). The call's agenda and follow-up are **PROPOSED** |
| Last updated | 2026-12-12 |
| Sources | FAQ ("Do you publish prices?"), `src/concierge/booking/*`, `src/concierge/agent/tools.ts`, `src/concierge/config.ts` (booking), `.env.example` |
| Related | [10](JABADY_CUSTOMER_JOURNEY.md), [11](JABADY_LEAD_QUALIFICATION_FRAMEWORK.md), [14](JABADY_PROPOSAL_WORKFLOW.md) |

## What is published (UNVERIFIED)

- Starter offers are priced after "a 30-minute scoping call and before any work starts".
- Replies to qualified inquiries usually come within two business days.

## How a consultation is requested and booked (VERIFIED: implemented code; live use BLOCKED until configured)

| Step | Behaviour |
| --- | --- |
| 1. Request | Visitor uses the contact form, or asks the concierge |
| 2. Availability | `check_availability` (autonomous): offers open slots from Google Calendar free/busy within working hours, working days and a 14-day horizon, never within 12 hours. With Calendly, it returns the scheduling link |
| 3. Booking | `book_consultation` is an **approval** tool. The model can only create an approval request. Nothing is booked until the visitor approves in the approval dialog. Approvals expire (15 minutes by default) and are bound to the exact parameters |
| 4. Confirmation | Google: an event with a deterministic ID, re-checked against busy time at booking. Calendly: a prefilled link, reported as a handoff, never as a confirmed booking |
| 5. Cancellation | `cancel_consultation` is an approval tool. Calendly bookings are cancelled from the Calendly email |

Configured provider today: `CONCIERGE_BOOKING_PROVIDER=none` locally; production **UNKNOWN**. No Calendly URL or
Google calendar is set in any file this audit could read.

## Scoping call agenda (PROPOSED, not approved)

30 minutes, consistent with the published length:

1. Problem and desired outcome, confirming the brief if one exists (5 min).
2. Current process, systems and data access (10 min).
3. Matching starter offer and its exit point (5 min).
4. Inputs the client must provide, from the offer's "You provide" list (5 min).
5. Next step: price and start date, or a decision not to proceed (5 min).

## After the call (PROPOSED)

- Within the agreed time, send the single price for the starter offer, or a scoped proposal for larger work
  ([14](JABADY_PROPOSAL_WORKFLOW.md)).
- Update the lead status in the admin area (`contacted` → `converted` or `closed`).

## Open questions

1. Which booking provider and calendar are used in production?
2. Who holds the scoping call?
3. The agenda and follow-up above: accept or change?
4. Time zone and hours to offer (`CONCIERGE_BOOKING_TIMEZONE` defaults to UTC).
