# MIGRATION PLAN

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

From the branch at 9b54746 preserve local edits, add schemas before UI, validate content before indexing, then test navigation, retrieval and a standalone build. No production writes or domain changes. Use isolated preview credentials. Check redirects, sitemap, forms, locale pairs, admin exclusion and model fallback. Revert deployment alias to previous artifact and rebuild its knowledge index on regression. No destructive database reversal.
