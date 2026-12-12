# Jabady canonical business documents (Phase 2)

Documents 01–16 of the master prompt: company foundation, services and solutions, and commercial intelligence.

## How these were written

The only sources are the published site, read from the typed content modules that render it (`src/content/*.ts`,
`src/config/site.ts`, `src/lib/contact-schema.ts`, `src/app/legal/*`), and the concierge code where a document
describes implemented behaviour. Nothing was taken from memory or invented. Where the site is silent, the document says
**UNKNOWN** and lists the question in "Open questions".

## Evidence labels

| Label | Meaning here |
| --- | --- |
| **VERIFIED** | Supported by an approved decision or by code that runs. Very little qualifies yet: no owner has approved these documents |
| **UNVERIFIED** | Published on jabady.vercel.app but not independently confirmed. Most company content is in this state. Several modules carry an explicit "OWNER: confirm" note in the source |
| **PROPOSED** | A recommendation written for these documents. Not approved and not published |
| **PLANNED** | Stated on the site as an intention or later horizon |
| **UNKNOWN** | Not available from any source |

Published site content is labelled UNVERIFIED, not VERIFIED, because publication is not approval. When the owner
reviews a document, they can upgrade the labels and record the approval in its header.

## Status of the set

| # | Document | Status |
| --- | --- | --- |
| 01 | [JABADY_COMPANY_PROFILE](JABADY_COMPANY_PROFILE.md) | Draft for owner review |
| 02 | [JABADY_VISION_2027_2031](JABADY_VISION_2027_2031.md) | Draft; calendar mapping UNKNOWN |
| 03 | [JABADY_POSITIONING_AND_DIFFERENTIATION](JABADY_POSITIONING_AND_DIFFERENTIATION.md) | Draft for owner review |
| 04 | [JABADY_BUSINESS_MODEL](JABADY_BUSINESS_MODEL.md) | Draft; commercial figures UNKNOWN |
| 05 | [JABADY_SERVICE_CATALOG](JABADY_SERVICE_CATALOG.md) | Draft; offers await owner confirmation |
| 06 | [JABADY_SOLUTION_CATALOG](JABADY_SOLUTION_CATALOG.md) | Draft; product list incomplete per the source |
| 07 | [JABADY_INDUSTRY_EXPERTISE](JABADY_INDUSTRY_EXPERTISE.md) | Draft; no demonstrated client experience on record |
| 08 | [JABADY_DELIVERY_METHODOLOGY](JABADY_DELIVERY_METHODOLOGY.md) | Draft for owner review |
| 09 | [JABADY_IDEAL_CUSTOMER_PROFILES](JABADY_IDEAL_CUSTOMER_PROFILES.md) | Draft for owner review |
| 10 | [JABADY_CUSTOMER_JOURNEY](JABADY_CUSTOMER_JOURNEY.md) | Draft; post-contact steps PROPOSED |
| 11 | [JABADY_LEAD_QUALIFICATION_FRAMEWORK](JABADY_LEAD_QUALIFICATION_FRAMEWORK.md) | Describes implemented logic; business approval UNKNOWN |
| 12 | [JABADY_CONSULTATION_WORKFLOW](JABADY_CONSULTATION_WORKFLOW.md) | Draft; mostly PROPOSED |
| 13 | [JABADY_PROJECT_BRIEF_TEMPLATE](JABADY_PROJECT_BRIEF_TEMPLATE.md) | Describes implemented schema |
| 14 | [JABADY_PROPOSAL_WORKFLOW](JABADY_PROPOSAL_WORKFLOW.md) | Draft; mostly UNKNOWN / PROPOSED |
| 15 | [JABADY_OBJECTION_HANDLING](JABADY_OBJECTION_HANDLING.md) | Draft; answers from the published FAQ |
| 16 | [JABADY_COMMERCIAL_POLICIES](JABADY_COMMERCIAL_POLICIES.md) | Draft; prices, terms and guarantees UNKNOWN |

## Not yet in the concierge's knowledge

The concierge retrieves from the content modules (`src/concierge/knowledge/corpus.ts`), not from these documents. These
documents mix UNVERIFIED, PROPOSED and UNKNOWN material. Retrieving them as-is would let PROPOSED text read as fact.
Deciding which approved sections become retrievable belongs to Phase 6 (RAG), after owner review.
