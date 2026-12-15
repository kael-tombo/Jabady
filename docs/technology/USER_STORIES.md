# USER STORIES

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

One vertical slice per epic in dependency order. Each row reads “As a persona facing this problem, I need the acceptance behavior”. The outcome is the business objective. Story ID is US plus the matching epic number. Scope is limited to the named outcome. Live publication and external side effects are excluded. Dependencies are the audit, then the relevant reviewed content and routes. All slices inherit the following contract.

Use typed repository data, route components or existing API boundaries. Expose only approved content. Preserve locale, keyboard and small-screen access, surface uncertainty and offer a way back. For each check exercise both success and missing evidence. Done requires passing relevant checks, integrated changes, source review, accessible responsive behavior and logged evidence. Implementation notes and status evidence in root worklog supersede planning status. No release approval implied.

Epic / story | Title | Persona | Problem | Goal and acceptance | Test | Initial status
---|---|---|---|---|---|---
EPIC-001 / US-001|Discovery|architect|avoid losing existing work|restore branch baseline|audit and Vitest|Drafted
EPIC-002 / US-002|Knowledge|editor|protect founder intent|trace aliases to separate records|archive policy review|Drafted
EPIC-003 / US-003|Positioning|buyer|understand the mission|identify origin and operating model|copy review|Drafted
EPIC-004 / US-004|Routes|visitor|avoid dead ends|resolve old anchors and new detail paths|HTTP crawl|Drafted
EPIC-005 / US-005|Models|editor|prevent inconsistent claims|reject malformed edges and stages|schema suite|Drafted
EPIC-006 / US-006|Brand|visitor|recognize Jabady|retain mark and readable contrast|visual review|Planned
EPIC-007 / US-007|Navigation|keyboard user|reach discovery|open and dismiss mobile menu|keyboard walkthrough|Planned
EPIC-008 / US-008|Home|partner|choose a collaboration path|reach contact and research|responsive preview|Planned
EPIC-009 / US-009|Technologies|engineer|find relevant disciplines|filter technology by stage|filter tests|Planned
EPIC-010 / US-010|Industries|operator|evaluate fit|trace a sector to a question|sector link tests|Planned
EPIC-011 / US-011|Products|buyer|judge readiness|distinguish tools from proposals|status tests|Planned
EPIC-012 / US-012|Research|scientist|assess methods|find baseline and open question|program review|Planned
EPIC-013 / US-013|Solutions|buyer|avoid false proof|separate designs from client cases|legacy route checks|Planned
EPIC-014 / US-014|Platforms|integrator|understand authority|bound Central Brain execution|adapter tests|Planned
EPIC-015 / US-015|Relationships|editor|discover adjacent work|resolve inverse links|graph tests|Planned
EPIC-016 / US-016|Concierge|visitor|avoid invented claims|answer with local links or abstain|bilingual fixtures|Planned
EPIC-017 / US-017|Locales|French reader|read translated material|switch equivalent paths|alternate checks|Planned
EPIC-018 / US-018|Search|developer|locate specific work|match accented queries|search tests|Planned
EPIC-019 / US-019|Privacy|owner|keep drafts private|exclude pending documents|retrieval tests|Planned
EPIC-020 / US-020|SEO|publisher|surface canonical pages|publish unique localized URLs|sitemap checks|Planned
EPIC-021 / US-021|Quality|mobile user|access every action|avoid overflow and focus traps|device review|Planned
EPIC-022 / US-022|Migration|operator|switch safely|exercise preview and rollback|staging rehearsal|Planned
EPIC-023 / US-023|Handover|maintainer|extend inventory|follow release checklist|clean checkout rehearsal|Planned

## Implementation checkpoint · 12 December 2026

US-001–005 have discovery and model drafts. US-006–020 have integrated local slices with evidence in IMPLEMENTATION_REPORT. US-021 has automated and partial visual evidence. US-022 has local build and smoke results only. US-023 has handover material pending clean-environment rehearsal. All remain open for the review gates listed in DEFINITION_OF_DONE.
