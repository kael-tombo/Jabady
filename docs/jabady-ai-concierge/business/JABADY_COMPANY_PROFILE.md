# 01 · JABADY company profile

| Field | Value |
| --- | --- |
| Purpose | One reference for who JABADY is, as far as published sources show |
| Scope | Identity, positioning, mission, vision, business model, target customers, company facts |
| Version | 0.1 |
| Status | Draft for owner review. Not approved |
| Last updated | 2026-12-12 |
| Sources | `src/config/site.ts`, `src/content/company.ts`, `src/content/vision.ts`, `src/content/proof.ts`, `src/content/labs.ts` |
| Related | [02](JABADY_VISION_2027_2031.md), [03](JABADY_POSITIONING_AND_DIFFERENTIATION.md), [04](JABADY_BUSINESS_MODEL.md) |

## Identity

| Fact | Value | Label | Source |
| --- | --- | --- | --- |
| Trading name | JABADY | UNVERIFIED | `site.name` |
| Legal / registered name | Not published; rendered only when `NEXT_PUBLIC_LEGAL_NAME` is set | UNKNOWN | `site.legalName` |
| Tagline | "Engineering the Intelligent Future." | UNVERIFIED | `site.tagline` |
| Headline | "AI systems that run inside real operations." | UNVERIFIED | `site.headline` |
| Entity definition | "JABADY is a technology and intelligence company that designs, builds and operates intelligent systems: enterprise AI, data and decision intelligence, industrial intelligence, intelligent automation and enterprise software engineering. It is extending into edge and physical AI, energy technology, robotics, embedded electronics and quantum technologies." | UNVERIFIED | `site.description` |
| Website | https://jabady.vercel.app (canonical by owner choice) | VERIFIED | `site.url`; owner decision |
| Brand used by the master prompt | "Jabady Consulting" | UNVERIFIED: the site uses "JABADY" and names "JABADY Consulting" as one of four brand pillars, not as the company name | `brandPillars` |
| Headquarters, offices, address | Not published, by policy | UNKNOWN | `site.ts` header |
| Founding date | Not published | UNKNOWN | — |
| Team size, client count, project count, countries | Deliberately absent until verified | UNKNOWN | `site.ts` header |
| Working language | English primary; French planned for the site | UNVERIFIED | FAQ "Do you work internationally?"; `site.plannedLocales` |
| Geography | Works remotely with organizations in any region | UNVERIFIED | FAQ |
| Contact | Contact form (primary); public email only if configured; no phone by policy | UNVERIFIED | `site.contact` |
| Response commitment | "We reply to every qualified inquiry, usually within two business days." | UNVERIFIED | `site.contact.responseCommitment` |
| Funding | "Bootstrapped by design. Services fund the company" | UNVERIFIED | `principles` |

## Mission and vision

- **Purpose (UNVERIFIED):** "Put working intelligence into the operations that run economies, including the places,
  languages and organizations that off-the-shelf AI serves poorly." (`purpose`)
- **Vision (UNVERIFIED):** "Every organization that runs real operations, wherever it is and whatever language it works
  in, has intelligent systems it can trust, own and afford. JABADY intends to be the engineering group that builds them:
  first as a partner, then through products, sector platforms and ventures." (`vision`)
- No separate "mission statement" is published. The purpose above is the closest equivalent. **UNKNOWN** whether
  the owner wants a distinct mission statement.

## Organisation: four brand pillars (UNVERIFIED, `brandPillars`)

| Pillar | Scope as published |
| --- | --- |
| JABADY Consulting | Enterprise advisory, digital transformation, architecture, AI strategy and technology consulting |
| JABADY Intelligence | Enterprise AI, data engineering, machine learning, intelligent automation, decision intelligence, industrial AI |
| JABADY Technology | Software engineering, enterprise integration, platforms, infrastructure, technology operations |
| JABADY Labs | Research, experimentation, prototypes, proprietary IP, future products, frontier areas |

Whether these pillars are legal entities, teams or only brand groupings: **UNKNOWN**.

## Business model in one paragraph

Services (consulting and engineering) fund the company. Recurring problems become reusable software and products.
Labs research creates differentiation. Today JABADY is in Horizon 1, "Engineering partner". (UNVERIFIED:
`principles`, `horizons`.) Details are in [04](JABADY_BUSINESS_MODEL.md).

## Target customers

"Organizations whose results depend on operations: enterprises running complex processes, and industrial sites where
downtime, quality and visibility decide performance." (UNVERIFIED: `positioning.forWho`.) Details are in
[09](JABADY_IDEAL_CUSTOMER_PROFILES.md).

## Evidence of delivery

| Item | State | Source |
| --- | --- | --- |
| Published client case studies | **None.** "JABADY has no published client case studies yet." | `labs.ts` |
| Testimonials | **None.** The list is empty until a client approves a statement in writing | `proof.ts` |
| Engineering demonstrations | 4, each labelled "Illustrative scenario" (reference designs, not client results) | `demonstrations` |
| Products available | 2 free web tools (ROI calculator, maturity assessment) | `products` |
| Other products | The owner has said other products exist, but names and statuses were not supplied | `labs.ts` comment |

## Open questions

1. Legal name, registration country and number, and registered address.
2. Founding date. It is also needed to date the horizons; see [02](JABADY_VISION_2027_2031.md).
3. Founder or leadership names and roles to publish, if any.
4. Is "Jabady Consulting" the preferred company name, or is it "JABADY"?
5. The other JABADY products: names and true statuses.
6. Team size and locations, once the owner is willing to publish them.
