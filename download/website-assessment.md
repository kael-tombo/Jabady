# Jabady Consulting — Deep Website Assessment

**Date:** 2026-09-01
**Scope:** Full-site audit across UI/UX, conversion, content, SEO, performance, technical, and security
**Theme:** Emerald Aurora (#0D3B2E navy + #F5A623 gold + #F8F6F1 cream)

---

## Executive Summary — Top 10 Critical Findings

1. **🔴 Theme drift — cyan #06B6D4 leaking across globals.css (28 references) and CustomCursor.tsx.** The Emerald Aurora migration was incomplete; scrollbars, grid patterns, glow effects, and cursor ring are all cyan instead of gold.

2. **🔴 Critical conversion bug — wizard data is lost in transit.** book-consultation/page.tsx POSTs only {name, email, company, phone, message} to /api/contact, where `message` is a flattened string. The API accepts structured fields (industry, teamSize, budget, timeline, etc.) and stores them in dedicated DB columns — but the wizard never sends them. Every consultation request loses ~10 captured fields.

3. **🔴 Every key page is 'use client' — killing SEO and bundle size.** page.tsx, about, services, blog, case-studies, industries, solutions, resources, book-consultation, contact all carry 'use client'. Server Components + Next 16 streaming are bypassed.

4. **🔴 No loading.tsx, no not-found.tsx at app root.** Only error.tsx exists. A user who hits a 404 gets the default Next 404 with no styling.

5. **🔴 Broken unsubscribe flow.** api/newsletter/unsubscribe redirects to /newsletter?status=unsubscribed — but there's no /newsletter route. Every unsubscribe link in every welcome email → 404. GDPR compliance risk.

6. **🟠 Trust signals are fabricated-looking.** Testimonials name "Sarah Mitchell — CEO, TechScale Solutions" with no LinkedIn URLs, no photos, 5/5 ratings only. Case studies are anonymized. Not a single <img> or next/image on the entire site.

7. **🟠 GET /api/contact exposes total lead count to the world with no auth.** Anyone can scrape your pipeline health.

8. **🟠 11+ unused npm dependencies inflating bundle.** react-hook-form, @hookform/resolvers, zod, react-markdown, @tanstack/react-query, zustand, date-fns, uuid, z-ai-web-dev-sdk, next-themes, sharp.

9. **🟠 CustomCursor is gimmicky AND off-brand.** 161 lines of JS, runs RAF loop on every mouse move, paints cyan ring. For a serious B2B consulting firm, this hurts credibility.

10. **🟡 Inconsistent stats.** Hero says "50+ businesses" and "200+ automations". Case studies page shows caseStudies.length (= 6, not 120). Numbers don't reconcile.

---

## Phase 1: Critical Fixes (launch-blocking)

| # | What | Why | Effort | Impact |
|---|------|-----|--------|--------|
| 1 | Fix wizard → API field mapping. Send structured fields instead of flattening into `message`. | Currently losing 10 captured fields per consultation request | S | Critical — direct revenue impact |
| 2 | Create `/newsletter` page handling `?status=` params. Fix unsubscribe redirect. | Every welcome email's unsubscribe link 404s. GDPR risk. | S | Critical — legal + deliverability |
| 3 | Replace cyan `rgba(6, 182, 212, …)` with gold across globals.css (28 hits) and CustomCursor.tsx | Theme drift visible to any designer | S | Critical — brand integrity |
| 4 | Remove CustomCursor entirely from layout.tsx | Gimmicky, off-brand, burns CPU on every mousemove | S | High — credibility + perf |
| 5 | Remove GET /api/contact handler (or gate behind admin token) | Public lead-count endpoint = information disclosure | S | High — security |
| 6 | Create loading.tsx and not-found.tsx at app root | No loading state, no styled 404 page | S | High — UX |
| 7 | Add per-post OG image via blog/[slug]/opengraph-image.tsx | No per-post social sharing image | M | Medium — social CTR |
| 8 | Fix hardcoded datePublished: '2025-01-01' in case-studies JSON-LD | JSON-LD lying to Google | S | Medium — SEO |
| 9 | Remove 'unsafe-eval' from CSP in next.config.ts | Major XSS mitigation | S | High — security |
| 10 | Standardize service category color gradients to navy→gold | 25 different gradient colors break the brand | M | High — brand consistency |

---

## Phase 2: High-Impact Improvements

| # | What | Why | Effort | Impact |
|---|------|-----|--------|--------|
| 11 | Convert all major pages to Server Components | SEO + perf — first paint is currently blank | L | High — SEO + perf |
| 12 | Remove 11+ unused dependencies | Bundle size + attack surface | S | High — perf + security |
| 13 | Add real headshots for founder + 2 team members | No images anywhere reads as "not real" | M | High — credibility |
| 14 | Replace fabricated testimonials with 2-3 real ones | Current testimonials scream "made up" | M | High — conversion |
| 15 | Add hero-adjacent lead magnet (free PDF guide) | 0 lead magnets above the fold | M | High — conversion |
| 16 | Reduce consultation wizard 4 steps → 2 steps | 4-step drop-off ~40% | M | High — conversion |
| 17 | Migrate SQLite → PostgreSQL | SQLite unsuitable for production | M | High — reliability |
| 18 | Add vitest + tests for API routes | Zero tests for a firm selling "engineering rigor" | L | High — brand + reliability |
| 19 | Replace framer-motion with CSS + Intersection Observer | ~50KB gzipped savings | M | High — perf |
| 20 | Replace anonymous case study clients with named clients | Anonymous clients reduce B2B credibility | M | High — credibility |

---

## Phase 3: Polish & Optimization

| # | What | Why | Effort | Impact |
|---|------|-----|--------|--------|
| 21 | Add structured logging (pino) + wire error.tsx to Sentry | Currently console.error only | M | Medium — ops |
| 22 | Add @next/bundle-analyzer + analyze script | No visibility into bundle composition | S | Medium — perf |
| 23 | Add A/B test on hero CTA copy | Decision-makers need different hooks | L | Medium — conversion |
| 24 | Standardize CTA placements (Header + 1 mid-page + Footer) | 6+ "Book Consultation" CTAs on homepage = fatigue | M | Medium — UX |
| 25 | Add loading.tsx per route with Skeleton components | No skeleton loaders today | S | Medium — UX |
| 26 | Update tsconfig.json: ES2022, noUncheckedIndexedAccess, noUnusedLocals | Stricter type safety | M | Medium — code quality |
| 27 | Add Cloudflare Turnstile on contact + consultation forms | Honeypot only catches naive bots | M | Medium — security |
| 28 | Pre-fill contact form from localStorage wizard data | Progressive profiling reduces friction | S | Medium — conversion |
| 29 | Add SRI integrity hashes to Calendly + Sentry scripts | CDN compromise → XSS prevention | S | Low — security |
| 30 | Add /changelog page documenting site architecture | Differentiator vs McKinsey/BCG | M | Low — brand |

---

## What's Working Well (Preserve These)

1. CSP + HSTS + Permissions-Policy headers — best-in-class security
2. generateStaticParams + dynamicParams = false on dynamic routes — proper SSG
3. Per-page JSON-LD (Organization, Article, FAQPage, BreadcrumbList, ProfilePage)
4. Skip-to-content link + aria-labelledby + aria-current on nav items
5. Honeypot fields on both contact + newsletter forms
6. focus-visible global styles with gold outline
7. Body scroll lock when mobile menu open
8. Cookie consent gate on Plausible (GDPR-compliant)
9. Vercel Analytics (cookieless, GDPR-friendly) + Plausible gated on consent
10. Services modal keyboard navigation (ESC + arrow keys)
11. Comprehensive sitemap.ts with all routes
12. stat-counter class with tabular-nums

---

## Final Verdict

**Currently shippable?** No — items 1, 2, 5 in Phase 1 are launch-blocking.

**Will it compete with top-tier AI consulting firms?** Not yet. Strong technical bones (CSP, SSG, JSON-LD, env-driven config) but the credibility layer is hollow: no real testimonials, no real clients, no real images, fabricated-looking stats.

**Estimated effort to launch-ready:** 2 weeks with one engineer focused on Phase 1 + high-impact Phase 2 items (11, 13, 14, 15, 16).

**The single highest-leverage fix:** Item #1 — the wizard data loss bug. One hour of work, immediate revenue impact.
