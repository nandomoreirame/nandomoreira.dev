# Spec: Services Hub and Quote Dialog

**Glossary:** none

## Problem Statement

The `/servicos` and `/en/services` routes show a legacy landing page and split traffic with `contrate.nandomoreira.dev`. Visitors cannot see all 5 services in one hub, and quote CTAs navigate away instead of opening a modal dialog.

## Goals

- Present the 5 services on `/servicos` and `/en/services`, with AI app audit first.
- Move the AI app audit page to `/servicos/auditoria-apps-ia` and `/en/services/ai-app-audit`, with 301 redirects from legacy URLs.
- Render `<dialog id="quote-dialog">` in `BaseLayout.astro` so every quote CTA opens the quote form in a modal.

## Context

**Lessons applied:** L-001, L-002

The repository serves `/servicos` through `ServicesPage.astro` on the main host and `SalesLandingPage.astro` on `contrate.nandomoreira.dev`. The AI app audit page lives at `/auditoria-apps-ia` and `/en/ai-app-audit`. Quote requests from the sales landing used `SalesContact.astro` posting to `/api/hire`. This feature unifies all services under `/servicos` and `/en/services` on the main host. It retires `SalesLayout.astro` and `SalesLandingPage.astro`, and embeds the quote form in a global modal dialog.

## Verified Claims

The claims below anchor the existing declarations in the repository.

| Claim | Source (file:line) | Verified |
|-------|--------------------|----------|
| export const SALES_HOST = 'contrate.nandomoreira.dev'; | `src/lib/sales/host.ts:5` | yes |
| export const SERVICES = [ | `src/lib/hire/schema.ts:22` | yes |
| export const AI_APP_AUDIT_SERVICE = 'ai-app-audit'; | `src/lib/audit/offer.ts:4` | yes |
| export const STATIC_ROUTES: readonly RoutePair[] = [ | `src/lib/i18n/routes.ts:11` | yes |
| export const SITE_CONTROLS_BUDGET_BYTES = 2304; | `tests/helpers/client-scripts.ts:12` | yes |

## Requirements

### P1 (MVP)

1. **[REQ-001]** WHEN a visitor requests `/servicos` or `/en/services` THEN the system SHALL return HTTP 200 with `ServicesPage.astro` inside `BaseLayout.astro`.
2. **[REQ-002]** WHEN `ServicesPage.astro` renders THEN the system SHALL show hero, featured audit, 4 service cards (without per-card case links), RPI method, proof (shared case links), FAQ, and CTA.
3. **[REQ-003]** WHEN the catalog loads in `pt-BR` or `en` THEN the system SHALL validate the 5 core services with `serviceSchema` and accept `ai-governance` in `hireSchema`.
4. **[REQ-004]** WHEN a visitor requests `/servicos/auditoria-apps-ia` or `/en/services/ai-app-audit` THEN the system SHALL return HTTP 200 with `AuditPage.astro` and a hub breadcrumb.
5. **[REQ-005]** WHEN a visitor requests `/auditoria-apps-ia` or `/en/ai-app-audit` THEN the system SHALL return HTTP 301 to `/servicos/auditoria-apps-ia` or `/en/services/ai-app-audit`.
6. **[REQ-006]** WHEN a page request arrives on `contrate.*` THEN the middleware SHALL return HTTP 301 to the main host `/servicos` or `/en/services`.
7. **[REQ-007]** WHEN a visitor requests `/servicos/<slug>` or `/en/services/<slug>` for an unpublished slug THEN the system SHALL return HTTP 404.
8. **[REQ-008]** WHEN `BaseLayout.astro` renders a human page THEN the system SHALL include `<dialog id="quote-dialog">` with the quote form and WhatsApp link.
9. **[REQ-009]** WHEN a visitor clicks a quote CTA on the site THEN the button SHALL open `quote-dialog` and preselect `data-quote-service`.
10. **[REQ-010]** WHEN a visitor submits the quote form to `POST /api/hire` THEN the handler SHALL validate the contact and return HTTP 303 with `?orcamento=<outcome>#quote-dialog`.

### P2 (Should Have)

11. **[REQ-011]** WHEN `LiveBar`, home `Services`, sitemap, OG pages, and search indexes build THEN the system SHALL use `/servicos` and `/servicos/auditoria-apps-ia` on the main host.
12. **[REQ-012]** WHEN the verification suite runs THEN the system SHALL pass client JS budget, contrast, accessibility, and invented-numbers gates.

## Edge Cases

- **Invalid origin parameter on quote form** - If `origem` is not a safe root-relative path, the handler falls back to `/servicos` or `/en/services`.
- **Empty message on quote form** - If `mensagem` is empty, `salesFormToPayload` sets `brief` to `Interesse: <service label>`.
- **Unpublished detail slug** - Requesting `/servicos/site-institucional` or `/servicos/produtos-web` returns HTTP 404 in this delivery.
- **Keyboard shortcuts while quote dialog is open** - `forwardBareLetter` ignores `INPUT`, `TEXTAREA`, and `SELECT`, so typing in `quote-dialog` never triggers the command palette.
- **Concurrency** - none: no read-then-write on shared mutable state; each quote submission appends a new document in Firestore.
- **Redelivery** - The IP rate limiter (5 per 10 minutes) and single-use Turnstile tokens bound duplicate submissions from user retries.

## Architecture Decisions

1. **Retire the sales subdomain** - Chose 301 redirects from `contrate.*` to `/servicos` over two layouts to unify chrome and SEO. Alternative discarded: keeping `SalesLayout.astro`. ADR: none
2. **Sub-pages under `/servicos/<slug>`** - Chose `/servicos/<slug>` and `/en/services/<slug>` with 301 redirects from `/auditoria-apps-ia` to group all offers under one path. Alternative discarded: root-level service routes. ADR: none
3. **Global `<dialog id="quote-dialog">` in `BaseLayout.astro`** - Chose a native `<dialog>` with `commandfor="quote-dialog"` and `data-quote-service` over `/contato` links to keep the quote form on every page. Alternative discarded: redirecting quote CTAs to `/contato`. ADR: none

## Grilling Log

Decisions surfaced and resolved during the grilling pass (pre-build stress test, `/rpi grill`).

| # | Decision | Origin | Resolution | Rationale |
|---|----------|--------|------------|-----------|
| 1 | Relationship between `/servicos` and `contrate.nandomoreira.dev` | Step 1 | Retire `contrate.nandomoreira.dev` with 301 redirects and concentrate all sales on `/servicos` and `/en/services` | Unifies brand, layout, and SEO on the main domain |
| 2 | Service catalog composition | Step 2 | 5 services (`ai-app-audit` featured + `web-product`, `automation`, `ai-governance`, `website`) | Covers the full senior career profile while keeping AI app audit first |
| 3 | Sub-page URL pattern and first-delivery links | Step 3 | Use `/servicos/<slug>` and `/en/services/<slug>`, 301 redirect `/auditoria-apps-ia`, link only the audit detail page in this delivery | Establishes the clean hierarchy now while deferring the other 4 detail pages |
| 4 | Structure of `/servicos` | Step 4 | Authorial hub structure (Hero + Featured Audit + 4 service cards + RPI/TDD method + Proof/Testimonials + FAQ + CTA). Case links live only in the Proof section (product decision after grill: remove per-card "Ver o trabalho que prova") | Matches the senior engineering identity while staying clear to non-technical buyers |
| 5 | Legacy subdomain code and routes | Step 5 | Redirect `contrate.*` to the main host and remove `SalesLayout.astro` and `SalesLandingPage.astro` | Avoids dead layout code and broken legacy links |
| 6 | Home, About, and LiveBar alignment | Step 6 | Keep the 3 cards on Home and About (`profile.md`), update footer/LiveBar links to `/servicos` and `/servicos/auditoria-apps-ia` | Preserves the verified 3-pillar summary on Home/About while routing traffic to the new hub |
| 7 | Global quote modal dialog | Step 7 (user adjustment) | Render `<dialog id="quote-dialog">` in `BaseLayout.astro` and open it from all quote CTAs across the site, preselecting the service when applicable | Restores the frictionless quote form from `contrate.` across the entire site while keeping `/contato` for general contact |

## Constraints

- Client JavaScript in `SiteControls.astro` must remain within `SITE_CONTROLS_BUDGET_BYTES` (2304 bytes gzip).
- Every visible label must come from the locale dictionaries (`pt-BR` and `en`) with no Portuguese leftovers on English routes (L-001, L-002).
- Rendered HTML must contain no invented numbers outside the allowlisted payment terms (`tests/helpers/invented-numbers.ts`).

## Out of Scope

| Item | Reason |
|------|--------|
| Writing the other 4 service detail sub-pages (`produtos-web`, `ia-dados-automacao`, `governanca-ia`, `sites-lojas-virtuais`) | Deferred to the second delivery after `/servicos` is shipped |
| Changing the 3 service cards in `src/content/profile/profile.md` and `src/content/profile-en/profile.md` | Home and `/sobre` keep the 3-pillar summary |
| Modifying `/contato` and `/en/contact` general contact form fields | `/contato` remains the general contact page for jobs, general messages, and agents |

## Test Seams

The test suite verifies behavior at these public boundaries.

| Seam | What it catches | What it misses |
|------|-----------------|----------------|
| `salesRouting(url)` in `src/lib/sales/host.ts` | 301 redirects from `contrate.*` and legacy paths, plus pass-through for `/api/*`, `/go/*`, and assets | Astro middleware wiring |
| `AstroContainer.renderToString` on `/servicos`, `/en/services`, `/servicos/auditoria-apps-ia`, `/en/services/ai-app-audit` | Section order, 5 services, case links only in the Proof section, `quote-dialog` markup, preselected service attributes, and locale translation completeness | Browser dialog open/close interaction |
| `handleHire(request, deps)` in `src/lib/hire/handler.ts` | Quote form POST validation, `ai-governance` service enum, reachable contact check, and 303 redirect with `?orcamento=<outcome>#quote-dialog` | Live Resend and Firestore network calls |
| `tests/design-system/no-client-js.build-test.ts` | Client JS budget compliance and SSR route HTTP 200 checks on the built server | Visual layout regressions |

## Test Strategy

- **Unit:** Test `salesRouting`, `serviceSchema`, `SALES_SERVICES`, `SALES_SERVICES_EN`, `SERVICE_LABELS`, `hireSchema`, and `quoteOriginOf` with Vitest.
- **Integration:** Render `ServicesPage`, `AuditPage`, `HomePage`, `ClosingCta`, and `QuoteDialog` with `AstroContainer` in `pt-BR` and `en`. Verify DOM structure, `commandfor="quote-dialog"`, `?orcamento=` auto-open state, sitemap, OG pages, and search indexes.
- **E2E / Build Gates:** Run `npm run verify` (typecheck, unit tests, build, client JS budget gate, contrast gate, and invented-numbers gate).

## Requirement Traceability

| ID | Description | Priority | Status |
|----|-------------|----------|--------|
| REQ-001 | Render `/servicos` and `/en/services` in `BaseLayout` with HTTP 200 | P1 | Pending |
| REQ-002 | Render the 7 hub sections on `ServicesPage.astro` in order | P1 | Pending |
| REQ-003 | Validate the 5-service catalog in `pt-BR` and `en` and accept `ai-governance` in `hireSchema` | P1 | Pending |
| REQ-004 | Serve the AI app audit page at `/servicos/auditoria-apps-ia` and `/en/services/ai-app-audit` | P1 | Pending |
| REQ-005 | Redirect `/auditoria-apps-ia` and `/en/ai-app-audit` with HTTP 301 to the new sub-page paths | P1 | Pending |
| REQ-006 | Redirect `contrate.*` requests with HTTP 301 to the main host `/servicos` or `/en/services` | P1 | Pending |
| REQ-007 | Return HTTP 404 for unpublished `/servicos/<slug>` and `/en/services/<slug>` routes | P1 | Pending |
| REQ-008 | Render `<dialog id="quote-dialog">` with the quote form inside `BaseLayout.astro` | P1 | Pending |
| REQ-009 | Open `quote-dialog` from quote CTAs across the site and preselect `data-quote-service` | P1 | Pending |
| REQ-010 | Process quote form submissions in `/api/hire` and redirect with `?orcamento=<outcome>#quote-dialog` | P1 | Pending |
| REQ-011 | Update `LiveBar`, home `Services`, sitemap, OG pages, and search indexes to the new paths | P2 | Pending |
| REQ-012 | Pass client JS budget, contrast, accessibility, and invented-numbers build gates | P2 | Pending |
