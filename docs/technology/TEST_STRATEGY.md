# TEST STRATEGY

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

Release checks and data dependencies are in DEPLOYMENT_GUIDE. npm test covers schema, search, status parity, navigation, contact handlers, security, local retrieval, calculator and editorial contracts. Local HTTP smoke uses scripts/check-ecosystem.mjs against the built server. It checks all sitemap responses, internal paths, language markers, headings, representative private markers, redirect destinations and unknown products. It is not a crawler of authenticated pages or a proof of absence of private data.

Manual scenarios: navigate by keyboard from hero to an industry, use status filters and clear them, compare a free tool with a proposal, switch languages mid-profile and check citation targets, attempt a confidential query, dismiss consent without analytics, and recover from failed contact. Check Escape, focus restoration, zoom, mobile overflow, screen reader announcements, reduced motion and contrast. In staging add real database access isolation, callback replay protection, request quotas, consent, deletion and retention tests. Read actual results in worklog.md.
