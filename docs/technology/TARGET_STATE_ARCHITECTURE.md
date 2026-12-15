# TARGET STATE ARCHITECTURE

12 December 2026 · Working revision 1 · Owner unassigned · Basis: transformation brief v1 and Jabady 9b54746 unless cited below.

ADR 02 · Retain the App Router, Prisma, existing APIs and consent workflows. Build the public catalog once per revision. Resolve known paths with generateStaticParams, reject unknown IDs, render HTML on the server and pass minimal localized rows to Explorer. Data flows outward from reviewed site files only. The optional assistant uses a separate retrieval adapter. The local guide performs no mutations. No additional service, graph database or login is needed.

The site owns sessions, knowledge, contact details and policies. Project-specific workflows may delegate bounded reasoning to a runtime. Cost accounting, identity, approvals, and execution need independent tests before enabling external actions. Public GETs can cache by locale and release. Never share a cache of authenticated conversations. Configure database, mail, provider and callback credentials only on the server. Refer to next.config.ts and the existing Concierge runbooks.
