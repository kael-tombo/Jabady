# knowledge/jabady

Machine-readable Jabady knowledge with provenance.

| File | What it holds |
| --- | --- |
| `company.json` | Company facts register. Each fact carries a value, an evidence label (VERIFIED, UNVERIFIED, PROPOSED, PLANNED, UNKNOWN) and its sources. UNKNOWN facts have `value: null` |
| `schema/company.schema.json` | JSON Schema for the register. It enforces `null` for UNKNOWN and at least one source otherwise |

## Why services, solutions and industries are not duplicated here

They already exist as typed, tested modules that render the site: `src/content/offers.ts`, `engagements.ts`,
`capabilities.ts`, `solutions.ts`, `industries.ts`, `labs.ts`, `vision.ts`. The concierge builds its corpus from those
modules (`src/concierge/knowledge/corpus.ts`), with a version hash, verification status and access class per document.
A JSON copy would be a second source that could drift from the published site, so the master prompt's suggested
`services/`, `solutions/` and `industries/` folders are deliberately not created.

## Deliberately empty

- `portfolio/` and case studies: none exist. `company.json` records `publishedCaseStudies: 0` as a VERIFIED fact.
  Nothing is fabricated to fill the gap.
- Testimonials: none exist (`publishedTestimonials: 0`).

## Human-readable documents

Documents 01–16 are in `docs/jabady-ai-concierge/business/`.
