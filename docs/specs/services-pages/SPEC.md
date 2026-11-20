# Spec: Services Pages

**Glossary:** none

## Problem Statement

The `/servicos` hub and `/servicos/auditoria-apps-ia` do not sell the audit offer clearly. Every hub section has the same visual weight. The audit card mixes diagnosis with repair, while the FAQ says repair is sold separately. Only the audit service has a detail page, and that page reads `src/lib/audit/offer.ts` instead of the shared `ServiceDetail` schema. This feature redesigns both pages for conversion, adds a "How it works" workflow, unifies the offer data, and splits the visible H1 from the document title and JSON-LD name.

## Goals

- A visitor can tell what the audit diagnosis is, what it excludes, how the work runs, and how to request it, in one pass through the audit page.
- The hub presents the audit as the anchor offer, links only published detail pages, and uses a problem-led H1 from copy data.
- Audit copy lives in the catalog `ServiceDetail` data. `offer.ts` is no longer a second source of truth.
- The document title and JSON-LD Service name use `service.title`. The visible H1 uses `detail.hero.title`.
- A reusable detail template can render any published service that has `detail` and `href`. This delivery publishes only the audit page.
- Commercial strings (H1, price label, timeline, credit, CTAs) live in data so a later grill confirmation can change them without rewriting components.

## Context

This feature extends `docs/specs/services-hub/`. It does not repeat that feature's shipped requirements: the five-service catalog, `/servicos` and `/en/services` routes, `/servicos/<slug>` with 404 for unpublished slugs, 301 redirects from legacy audit URLs, and `#quote-dialog` in `BaseLayout`. It supersedes services-hub REQ-002 only for hub section composition and visual hierarchy.

Research and reviews already exist:

- `docs/research/services-pages/RESEARCH.md`
- `docs/research/services-pages/COMPARISON.md`
- `docs/research/services-pricing/RESEARCH.md`
- `docs/research/services-pricing/DELIVERY-AND-PRICING.md` (business plan, not an RPI plan)
- `docs/reviews/services-pages-design-review.md`
- `docs/reviews/services-pages-copy-review.md`

### User stories

- As a founder with a fragile AI-built app, I want to understand the diagnosis offer and request it, so I know what I buy before I share access.
- As a visitor comparing services, I want the hub to start from my problem and highlight the audit, so I can reach the right detail page or quote form.
- As Fernando, I want prices, timelines and headlines in data files, so I can confirm or change them after the grill without a layout rewrite.

### Confirmed decisions (grill, 2026-11-19)

Fernando confirmed the decisions below during the grilling pass. Implementation must still read the visible strings from catalog or copy data, not hard-code them in components. Internal tiers, the day rate, and the retainer price stay unpublished.

| ID | Decision | Confirmed value |
|----|----------|-----------------|
| P-01 | Publish a price floor on the audit offer | Visible label: "A partir de R$ 5.900, com o valor exato fechado na primeira conversa, antes de qualquer acesso." Internal tiers (unpublished): P R$ 5.900, M R$ 8.900, G from R$ 12.900. Do not publish the hourly or day rate. |
| P-02 | Publish a typical diagnosis timeline | "Em geral 5 dias úteis" after payment and read-only access, for a one-repo app. Size G is agreed on the call (10–15 business days). |
| P-03 | Diagnosis fee becomes credit toward repair | 100% of the amount paid is credited on the first repair invoice if that repair starts within 60 days of report delivery. It is not a refund. Credit cannot exceed that repair invoice. |
| P-04 | Diagnosis payment | 100% on acceptance, before access. Repair and build work keep the existing 40/60 terms, Pix, card, and 5% Pix discount when paid in full at the start. |
| P-05 | Hub H1 and lead | H1: "App, site ou automação: eu entrego e deixo com você." Lead (from `docs/research/services-pages/HEADLINES.md`, option H1-H2): "Se o sistema já existe e trava, começo pelo diagnóstico. Se ainda precisa ir ao ar, começo pelo escopo. Em todo caso, quem conversa com você é quem escreve o código." Document title stays a service-style phrase, not this H1. English copy must carry the same meaning. This H1 was chosen after Fernando rejected the Lex options and later alternatives; the source is the competitor research in HEADLINES.md. |
| P-06 | Audit H1 and lead | H1: "O app funciona. Isso ainda não diz se ele está seguro." Lead (HEADLINES.md, option H1-A2): "Eu reviso login, dados, chaves, pagamentos e publicação. Você recebe um diagnóstico escrito, uma conversa de apresentação e uma proposta de correção, se quiser seguir." `service.title` stays "Auditoria e correção de apps feitas com IA" for `<title>` and JSON-LD. English copy must carry the same meaning. |
| P-07 | Sample report or case | Production ships a reserved slot only, with no sample. In local development (and staging, using the same rule as `showDrafts`), the slot shows a fictional sample report labeled as illustrative. Do not reuse a site or shop testimonial as audit proof. |
| P-08 | Live bar focus | The live bar is visible and privileges the audit offer. Copy comes from locale data. |
| P-09 | "5 úteis" for sites and shops | That promise applies only to a landing or institutional site with ready content. A shop gets its timeline in the proposal. The live-bar sales line must not promise "5 úteis" for a shop. |
| P-10 | Contact paths | Keep the quote modal and WhatsApp. Do not add a calendar booking path in this delivery. |
| P-11 | Tools named in copy | Lovable, Replit, Cursor, Bolt, v0, and Claude Code, as examples, not a closed list. Generated stacks (for example Supabase, Firebase, Next.js) are examples too. |
| P-12 | Diagnosis scope limits | Accepted default from the delivery plan (not reopened in the grill). The diagnosis does not include penetration testing, a full cloud-cost review, or the repair itself. The report can be taken to someone else. A 45–60 minute walkthrough is included. NDA on request; read-only access; access revoked at the end. |
| P-13 | Retainer price | Accepted default from the delivery plan (not reopened in the grill). Internal estimate from R$ 4.900 per month. Do not publish this number in this delivery. |
| P-14 | Hub hero art | This delivery uses a text-only hero. An audit-themed artwork may return later. **Superseded by A-01 (2026-11-20): the hero artwork is back.** |

English strings must carry the same facts. Copy may be adapted, not left in Portuguese.

### Confirmed decisions (manual adjustments, 2026-11-20)

The first delivery shipped. Fernando then changed the code by hand and asked for a second set of adjustments. The rows below are fixed. No task in the adjustments plan may reverse them.

| ID | Decision | Confirmed value |
|----|----------|-----------------|
| A-01 | Hub hero artwork stays | Fernando restored `HeroArt` in commit `b0271ac`. The hub hero shows the interactive artwork again (`data-parallax-root`, `data-hero-art`, `data-parallax`). This supersedes P-14 and the "no hero artwork" clause of REQ-012. |
| A-02 | Hub closing CTA uses the standard card | The hub ends with `<ClosingCta page="services" />` inside the `max-w-page` container, the same card as the other pages (`src/components/catalog/ClosingCta.astro`, `src/lib/catalog/closing-cta.ts`). These changes are in the working tree and not yet committed. No adjustment task changes them. |
| A-03 | Navigation order | Services comes before Portfolio in `SiteNav.astro`. This is a manual change in the working tree. No adjustment task changes it. |
| A-04 | Design references for the adjustments | (1) Avex Vibe to Production: horizontal "ETAPA 01/02/03" cards with an icon, joined by arrows. The active card is dark and opens a detail panel with a description and a two-column deliverables list. (2) Avex AI Compass: four "Etapa 01..04" columns, each with a colored header, an icon, bulleted points with icons, a summary quote at the foot of the card, and arrows between columns. Also its "O que você recebe" two-column list and its "Veja o potencial antes de investir" section with three pillars. (3) Barbara Annitza, new site, section Projetos (`https://www.barbaraannitza.com/#projetos`): a dark rounded card with the text on the left (pills, title, description, white pill button "Ver case ↗") and the art on the right inside a colored rounded panel. The cards stack on scroll with `position: sticky`, and the card behind is slightly smaller and offset. There is no numbering and no side-border highlight. Fernando discarded the old `versao-anterior#cases` reference. |
| A-05 | Free 30-minute first conversation for every service | Fernando chose grill Q4 option A on 2026-11-20. Every service offers a first conversation of 30 minutes at no cost, not only the audit. The hub first stage says "30 minutos, sem custo" (English: "30 minutes, at no cost"). This extends the 30-minute conversation of P-12 and the audit workflow to the whole catalog. No price or other figure is added. |
| A-06 | Layout fix after the browser check (direct adjustment, 2026-11-20) | Fernando approved a direct fix, outside a plan. The "Como começa" stage header uses a subtle amber tint (`border-primary/30 bg-primary/10 text-primary`). Each arrow has its own column in `ProcessColumns` and `StageStepper`. The audit page drops the `max-w-page` wrapper on `<article>`: each section is full-bleed with the hub container, the FAQ reuses `FaqList`, the page ends with the standard `ClosingCta` (page `audit`, quote service `ai-app-audit`), and the sticky CTA shows only below `md`. Tests: `tests/sales/services-layout.test.ts`. |
| A-07 | Proof cases (grill, 2026-11-20) | BragStack and Amnesia are discontinued. The four proof cases are `financial-normalization`, the operations console (Play Manager, Liquid AI, confidential), the AI development framework (Liquid AI, confidential) and `encantos-brincantes`. See Grilling Log rows 23 to 28. |
| A-08 | Audit scope cards and author photo (direct adjustment, 2026-11-20) | Fernando asked for both after the browser check. "O que o diagnóstico não inclui" shows one card per item (icon, "Fora do escopo" tag, title, one line with the reason and what to do instead), from `detail.excluded` as `{ icon, title, text }`. The reason lines are drafts for Lex to review. "Quem faz o trabalho" shows the existing photo `/servicos/fernando.webp` on the right in a two-column grid from `md`, stacked on mobile, with the `about.photoAlt` text. Covered by `tests/sales/services-layout.test.ts`. |

Where the current sections live: the hub "Como começa" section is `hub.method` in `src/lib/sales/copy.ts` and `copy-en.ts`, rendered by `src/components/pages/ServicesPage.astro` (section `aria-labelledby="metodo-title"`). The hub "Provas de trabalho" section is `hub.proofs`, rendered by the same file (section `aria-labelledby="provas-title"`). The audit page is `src/components/sales/ServiceDetail.astro`, fed by the audit row in `src/lib/sales/catalog.ts` and `catalog-en.ts`.

## Verified Claims

| Claim | Source (file:line) | Verified |
|-------|--------------------|----------|
| `detailSchema` requires `hero.title`, a 4-item `anatomy`, and a `comparison` object | `src/lib/sales/catalog-schema.ts:6` | yes |
| `serviceSchema` has optional `detail`, `caseSlug`, and `href` | `src/lib/sales/catalog-schema.ts:21` | yes |
| The audit catalog row has `href: '/servicos/auditoria-apps-ia'` and no `detail` | `src/lib/sales/catalog.ts:11` | yes |
| `detailSlugs` returns slugs of services that have `href` | `src/lib/sales/catalog.ts:98` | yes |
| `SHOW_DETAIL_LINKS` is `false` (legacy `ServiceBlocks` only) | `src/lib/sales/catalog.ts:104` | yes |
| `detailFor` returns a service only when `found.detail` is set | `src/lib/sales/catalog.ts:106` | yes |
| `AuditPage` reads `auditOfferFor`, not `detailFor` | `src/components/pages/AuditPage.astro:14` | yes |
| `AuditPage` uses the same `title` for `<title>`, JSON-LD `name`, and `<h1>` | `src/components/pages/AuditPage.astro:27` | yes |
| `/servicos/[slug]` and `/en/services/[slug]` always render `AuditPage` | `src/pages/servicos/[slug].astro:2` | yes |
| `AI_APP_AUDIT_PT` has `title` plus `detail.hero.lead` and `cta`, and no `hero.title` or `comparison` | `src/lib/audit/offer.ts:6` | yes |
| The FAQ says repair is contracted after the report | `src/lib/audit/offer.ts:106` | yes |
| Hub document title uses `hub.title`; visible H1 uses `hub.hero.title` | `src/components/pages/ServicesPage.astro:33` | yes |
| Hub section order is hero (with `HeroArt`), featured audit, other services, method, proof, testimonials, FAQ, quote CTA | `src/components/pages/ServicesPage.astro:34` | yes |
| Hub "more services" cards add a detail link only when `service.href` is set | `src/components/pages/ServicesPage.astro:84` | yes |
| Hub copy currently uses a method-led H1 | `src/lib/sales/copy.ts:306` | yes |
| `ServiceDetail.astro` already renders `detail.hero.title` as `<h1>` and `service.title` in a breadcrumb | `src/components/sales/ServiceDetail.astro:25` | yes |
| Current detail-page tests forbid a breadcrumb on the audit route | `tests/sales/detail-page.test.ts:18` | yes |
| Visible `R$` figures fail unless they match exact approved texts | `tests/helpers/invented-numbers.ts:28` | yes |
| `TITLE_SEPARATOR` is `' // '` | `src/lib/seo/meta.ts:10` | yes |
| Career start year used in audit copy is 2011 | `src/lib/format/career-years.ts:7` | yes |
| Payment terms already in code: 40% deposit / 60% on delivery, Pix or card, 5% Pix discount when paid in full at the start | `src/lib/sales/payment.ts:8` | yes |
| The live bar is currently hidden (`LIVE_BAR_VISIBLE = false`) and lists availability, a sites/shops line, then the audit | `src/components/layout/LiveBar.astro:14` | yes |
| The current sites/shops live-bar line promises "5 úteis" for site and shop | `src/lib/i18n/messages/pt-BR.ts:214` | yes |
| Draft-only content uses `showDrafts`: true when `env.DEV && env.MODE === 'development'`, or when `env.MODE === 'staging'`; Vitest `MODE=test` stays off | `src/lib/content/posts.ts:29` | yes |

## Requirements

### P1 (MVP)

1. **[REQ-001]** WHEN the sales catalog loads THEN the system SHALL validate the audit offer as a `ServiceDetail` on that service in both locales, and SHALL use that record as the only source for the audit page.
2. **[REQ-002]** WHEN the audit detail page renders THEN the system SHALL use `detail.hero.title` as the visible H1 and SHALL use `service.title` as the document title and as the JSON-LD Service `name`.
3. **[REQ-003]** WHEN a commercial string for H1, price, timeline, credit, stage labels, workflow steps, or CTA changes in catalog or copy data THEN the system SHALL show the new string without a component rewrite.
4. **[REQ-004]** WHEN a services page shows a figure that matches the invented-numbers patterns THEN the system SHALL show only exact strings listed in the approved-text allowlist, including any published offer labels.
5. **[REQ-005]** WHEN a visitor opens the English hub or audit page THEN the system SHALL show the same offer fields in English and SHALL not leak Portuguese copy.
6. **[REQ-006]** WHEN a visitor opens `/servicos/auditoria-apps-ia` or `/en/services/ai-app-audit` THEN the system SHALL show an offer hero with the confirmed H1 and lead from P-06, offer facts from data, and the diagnosis CTA label from data.
7. **[REQ-007]** WHEN a visitor reads the audit detail page THEN the system SHALL show a "How it works" section whose steps come from the service detail data.
8. **[REQ-008]** WHEN a visitor reads the audit offer THEN the system SHALL see three stages (diagnosis, repair, retainer) and SHALL see what the diagnosis excludes, all from data, with repair sold separately.
9. **[REQ-009]** WHEN the audit page is viewed on a narrow viewport THEN the system SHALL show a sticky diagnosis CTA implemented with CSS and without new client JavaScript.
10. **[REQ-010]** WHEN a visitor reads the audit FAQ THEN the system SHALL see answers that match the offer, including that repair is separate, that credit follows P-03, and that access is read-only.
11. **[REQ-011]** WHEN a published service has `href` and `detail` THEN the system SHALL render its detail page through one reusable template, and SHALL keep 404 for slugs without `href`.
12. **[REQ-012]** WHEN a visitor opens `/servicos` or `/en/services` THEN the system SHALL show the confirmed hub H1 and lead from copy data (P-05) and SHALL show the interactive hero artwork restored by A-01 (amended 2026-11-20; the first delivery removed it).
13. **[REQ-013]** WHEN a visitor views the hub THEN the system SHALL see the audit as a full-width offer with diagnosis CTA, a link to the audit detail page, and offer facts from data.
14. **[REQ-014]** WHEN a hub service has `href` THEN the system SHALL link that card or its detail label to the detail page, and WHEN a hub service has no `href` THEN the system SHALL not present the card as a link.
15. **[REQ-015]** WHEN a visitor reads the hub THEN the system SHALL see sections in this order: hero, featured audit, other services, how it starts, proof, testimonials, FAQ, quote CTA.
16. **[REQ-016]** WHEN a visitor activates an audit diagnosis CTA THEN the system SHALL open `#quote-dialog` with `ai-app-audit` preselected, and WHEN a visitor activates a quote CTA for another service THEN the system SHALL keep that service's quote verb from copy data.

17. **[REQ-017]** WHEN the live bar renders THEN the system SHALL show it, SHALL lead with the audit offer from locale data, and SHALL NOT promise a five-business-day shop launch.
18. **[REQ-018]** WHEN `showIllustrativeSample(env)` is true THEN the system SHALL show a fictional sample report in the reserved slot, labeled as illustrative, and WHEN it is false THEN the system SHALL keep the reserved slot and SHALL NOT render that sample.

`showIllustrativeSample` SHALL use the same rule as `showDrafts` in `src/lib/content/posts.ts`: true only when `env.DEV` is true and `env.MODE` is `'development'`, or when `env.MODE` is `'staging'`. It SHALL be false in production and in Vitest (`MODE=test`) unless a test stubs the env.

### P2 (Should Have)

19. **[REQ-019]** WHEN adjacent marketing sections render on the hub or audit page THEN the system SHALL alternate surface backgrounds so the page rhythm is not flat.

### P3 (Nice to Have)

20. **[REQ-020]** WHEN Fernando later publishes another of the five services THEN the system SHALL fill that service's `detail` and `href` and SHALL serve it through the same template.

### P1 (Adjustments, 2026-11-20)

21. **[REQ-021]** WHEN any adjustment changes the services hub THEN the system SHALL keep the interactive hero artwork in the hero section (A-01) and SHALL keep the standard `ClosingCta` services card inside the page container (A-02).
22. **[REQ-022]** WHEN a visitor reads a process section (the hub "Como começa" and the audit "Como vai funcionar") THEN the system SHALL show an ordered list of stage columns, each with a stage label such as "Etapa 01", an icon, a title, bulleted points, a summary quote, and an arrow connector to the next stage, all from locale data.
23. **[REQ-023]** WHEN the viewport is narrower than the `lg` breakpoint THEN the system SHALL stack the process stages in one column with downward connectors and SHALL keep every stage text visible, and the connectors SHALL be decorative (`aria-hidden`).
24. **[REQ-024]** WHEN a visitor opens the audit page THEN the system SHALL show the work stages as a row of stage buttons with a stage label, an icon and a title, joined by arrows, with the first stage open and a detail panel that shows a description and a two-column deliverables list, all from `detail.stages` data.
25. **[REQ-025]** WHEN a visitor activates a stage button with a click, Enter or Space THEN the system SHALL set `aria-expanded="true"` on that button, SHALL show only its panel (linked by `aria-controls`), and SHALL set `aria-expanded="false"` on the other buttons.
26. **[REQ-026]** WHEN scripting is off THEN the system SHALL show every stage panel, and WHEN `prefers-reduced-motion: reduce` is set THEN the system SHALL switch panels with no transition and no animation.
27. **[REQ-027]** WHEN the audit page loads THEN the system SHALL carry at most one new inline script, marked `data-stage-stepper` and within 512 bytes gzip, and SHALL ship no new client script on the hub.
28. **[REQ-028]** WHEN a visitor reads the audit page THEN the system SHALL show a "O que você recebe" section whose deliverables come from `detail.deliverables`, as a bulleted list in two columns from the `md` breakpoint and in one column below it.
29. **[REQ-029]** WHEN a visitor reads the audit page THEN the system SHALL show a "Veja o potencial antes de investir" section with a title, a lead and three pillars, each with an icon, a title and a short text from `detail.potential`.
30. **[REQ-030]** WHEN the new sections render in Portuguese or English THEN the system SHALL read every visible string from catalog or copy data, SHALL show the same fields in both locales with no Portuguese leakage, SHALL show only figures that the invented-numbers allowlist or the confirmed decisions P-01 to P-04, P-12 and A-05 permit, and SHALL state in the first stage of the hub "Como começa" that the first conversation takes 30 minutes at no cost (A-05).
31. **[REQ-031]** WHEN a visitor reads the hub "Provas de trabalho" section THEN the system SHALL show four project cards, one per service `caseSlug`, each with the text on the left (pills, title, description, and a white pill link "Ver case ↗" to the case page) and an art panel on the right, with no numbering and no side-border highlight.
32. **[REQ-032]** WHEN the viewport is at least the `md` breakpoint and `prefers-reduced-motion` is not `reduce` THEN the system SHALL make each proof card `position: sticky` with a staggered `top` offset below the sticky header so the cards stack on scroll, and the cards behind the active card SHALL scale slightly down and shift.
33. **[REQ-033]** WHEN the viewport is narrower than `md`, or `prefers-reduced-motion: reduce` is set, THEN the system SHALL show the proof cards as a normal-flow vertical list with no `position: sticky` and no scale.
34. **[REQ-034]** WHEN a proof case is confidential THEN the system SHALL show a "Confidencial" pill with a lock icon, SHALL show the redacted project title, and SHALL NOT show the client name or confidential metrics, and the card art SHALL come from `generateArt` with the project's own slug, block and motif and SHALL be hidden from assistive technology.
35. **[REQ-035]** WHEN the hub or audit page renders THEN the system SHALL keep the section order of REQ-015 and the existing section ids (`metodo-title`, `provas-title`), and SHALL place the new audit sections after "Etapas do trabalho" in this order: stages, "O que você recebe", "Veja o potencial antes de investir", exclusions.

### P2 (Adjustments, 2026-11-20)

36. **[REQ-036]** WHEN the new sections render next to each other THEN the system SHALL alternate surface backgrounds as in REQ-019.

### P1 (Proof cases, 2026-11-20)

37. **[REQ-037]** WHEN a visitor reads the hub "Provas de trabalho" section in Portuguese or English THEN the system SHALL show exactly four proof cards in the order of the services they prove (REQ-038): `operations-console`, `financial-normalization`, `ai-dev-framework`, `encantos-brincantes`, and SHALL NOT show `bragstack` or `amnesia-claude-code`.
38. **[REQ-038]** WHEN services data names a proving case (hub proof cases, `salesCopy().projects`, the catalog `caseSlug` in both locales, the profile `services` in both locales, or the `ServiceCards` icon map) THEN the system SHALL use `operations-console` for "Produtos web", SHALL use `ai-dev-framework` for "Governança de IA", and SHALL NOT reference `bragstack` or `amnesia-claude-code`.
39. **[REQ-039]** WHEN the portfolio or lab lists or the case pages of `bragstack` and `amnesia-claude-code` render THEN the system SHALL mark both projects with `discontinued: true`, SHALL show the "Descontinuado" badge, SHALL show no live or repository link, and SHALL keep both case URLs answering 200.
40. **[REQ-040]** WHEN the case pages of `operations-console` and `ai-dev-framework` render in Portuguese or English THEN the system SHALL render each as a confidential case in the `professional` block (`confidential: true`, no `liveUrl`, no `repoUrl`, generated art), SHALL show the confidential notice, and SHALL read its text only from facts recorded in Fernando's CV or vault.
41. **[REQ-041]** WHEN the `ai-dev-framework` case or its proof card renders THEN the system SHALL NOT show a percentage or a target figure from the framework README, and SHALL describe the results without numbers.
42. **[REQ-042]** WHEN the `financial-normalization` case or its proof card renders THEN the system SHALL say "entregue em produção" in Portuguese and "delivered to production" in English, and SHALL NOT say that the service is in production at Liquid AI now.
43. **[REQ-043]** WHEN the new proof and case copy renders in English THEN the system SHALL show the same fields as in Portuguese with no Portuguese leakage, and the visible text SHALL pass the invented-numbers gate.

## Edge Cases

- **Invented numbers.** Publishing P-01 inserts `R$` into visible HTML. Tests must allow only the exact approved offer strings, plus the existing payment answers. A typo or a second amount fails the gate. Figures inside the illustrative sample must not reach production HTML and must not appear in default Vitest page renders (`MODE=test`).
- **Illustrative sample.** In production the reserved slot is empty. In development the fictional sample is visible and labeled as illustrative (pt-BR and English). A later real case may replace this path; do not treat a shop testimonial as audit proof.
- **Card affordance.** Services without `href` must not use hover or focus styles that imply the whole card is clickable.
- **Breadcrumb.** The reusable template must not add a breadcrumb or "Back to services" link on the audit page. Current tests forbid that trail.
- **Sticky CTA and motion.** The sticky bar must not cover the last content or the quote dialog. Honor `prefers-reduced-motion`. Minimum control size stays 44px. Do not add a third contact path.
- **`SHOW_DETAIL_LINKS`.** Do not turn this flag on to fix the hub. The hub already links through `href`. The flag only affects legacy `ServiceBlocks`.
- **`comparison` today.** `detailSchema` requires `comparison`, but the audit offer has none. The schema must allow a missing comparison, or the audit must provide one in data.
- **Concurrency** - none: no read-then-write state.
- **Redelivery** - none: no external events.

- **Client script gate (adjustments).** `tests/helpers/client-scripts.ts` rejects any inline script outside its allowlist (`script outside the allowlist`). The stage stepper with `aria-expanded` buttons needs a script, so it gets a seventh named exception with its own budget (grill Q1 A, 2026-11-20).
- **No-JS stepper.** With `@media (scripting: none)` the panels stay open and the buttons do nothing. Without that rule a visitor with scripting off sees only the first stage.
- **Reduced-motion tests.** `tests/design-system/motion.test.ts` rejects `display: none` inside a `prefers-reduced-motion: reduce` block. Reduced-motion rules for the new components set transitions to `none` and sticky to `static`. They never hide content.
- **Sticky stack under the header.** The site header is `sticky top-0 z-40` (`SiteHeader.astro`). The proof card `top` offset must clear it, and the stack must not trap a short viewport: a card taller than the viewport stops sticking.
- **Proof cards and confidentiality.** `financial-normalization` is confidential and has no live URL or screenshot. The card shows the redacted title, the "Confidencial" pill, a hand-written description with no client name and no figure, and generative art. `amnesia-claude-code` is a CLI with no screenshot. Only `bragstack` and `encantos-brincantes` have a screenshot in `public/servicos/projetos/`.
- **Proof description text.** `project.summary` is written for engineers and can carry figures that trip the invented-numbers gate. The cards use hand-written descriptions from hub copy data.
- **Generative art parallax.** `generateArt` markup carries `art-layer` groups. A card may carry `data-art` so the existing pointer script moves the layers. That adds no script.
- **Process columns at `md`.** Four columns with arrows do not fit at 768 px. The columns stack below `lg`.
- **Stage count.** `detail.stages` has three items today. The stepper must render 2 to 5 stages without a layout change.

## Architecture Decisions

1. **One catalog source** - Chose to extend `detailSchema` and move `AI_APP_AUDIT_PT` / `AI_APP_AUDIT_EN` onto the audit rows in `catalog.ts` and `catalog-en.ts`, over keeping `src/lib/audit/offer.ts` as a parallel tree, because two sources already contradict each other. `auditOfferFor` may remain as a thin wrapper so home `Services.astro` does not break in the same change. ADR: none. Suggest an ADR only if Fernando wants the "catalog as offer source" rule recorded outside this spec.
2. **Optional comparison and new offer fields** - Chose to make `comparison` optional and to add optional `workflow`, `offerFacts`, `excluded`, `stages`, and `sampleReportHref`, over forcing a fake comparison table, because the audit offer has no comparison today and the new sections must be data-driven.
3. **H1 versus document title** - Chose `service.title` for `<title>` and JSON-LD and `detail.hero.title` for the H1, over a third title field, because `ServiceDetail.astro` already splits those two fields and `AuditPage` is what collapsed them.
4. **Reuse one detail template** - Chose to render `[slug].astro` through one template (evolve `AuditPage` and/or `ServiceDetail.astro`), over leaving a special-case audit page, so later services can ship without a new page type. Keep the audit route contracts from services-hub.
5. **Sticky CTA with CSS only** - Chose `position: sticky` (or equivalent CSS) over new client JS, because the site-controls gzip budget is already tight.
6. **Other four detail pages deferred** - Chose to ship the reusable template and the audit page only, over writing the other four detail pages now, because Fernando confirmed this in the grill (P-14). This remains P3 (REQ-020).
8. **Illustrative sample is dev-only** - Chose a `showIllustrativeSample(env)` helper that follows `showDrafts`, over shipping a fictional report in production or gating it only with a data href, because Fernando wants the sample in local dev and a reserved empty slot in production. ADR: none.
9. **Live bar leads with the audit** - Chose to show the live bar and put the audit offer first, over leaving `LIVE_BAR_VISIBLE = false`, because Fernando confirmed the bar should highlight the audit (P-08). The sites line must follow P-09. ADR: none.
10. **Requirement IDs after the grill** - REQ-017 is now the live bar and REQ-018 is the illustrative sample (both P1). Section rhythm moved to REQ-019 (P2). REQ-020 is unchanged. This keeps IDs ascending in document order.
7. **No Figma in this delivery** - Chose to implement against the existing design system and Lina's wireframes, over a Figma pass, as already agreed with Fernando.

11. **Two reusable components for the flow (adjustments)** - Chose `ProcessColumns.astro` (static, four columns, AI Compass style) for "Como começa" and "Como vai funcionar", and `StageStepper.astro` (interactive, Vibe to Production style) for "Etapas do trabalho", over one component for both, because the two references solve different problems: a short sequence versus staged scope with deliverables. ADR: none.
12. **Optional schema fields, not a new tree (adjustments)** - Chose to extend `workflow` and `stages` items with optional `icon`, `points`, `summary` and `deliverables`, and to add optional `deliverables` and `potential` on `detail`, over a second data file, because REQ-001 keeps the catalog as the only offer source. Hub steps extend `hub.method.steps` in the same way.
13. **Proof stack in CSS (adjustments)** - Chose `position: sticky` plus `animation-timeline: view()` inside `@supports`, over a scroll listener, because the client-script gate has no room for a scroll script. Browsers without `animation-timeline` keep the sticky stack without the scale.
14. **Component-scoped styles (adjustments)** - Chose `<style>` blocks in the new components, over edits to `src/styles/global.css`, because Gil's parallax work lives in that file and `ServiceDetail.astro` already uses a scoped `<style>`.
15. **Generative art for proof cards (adjustments)** - Chose `generateArt` over screenshots, because two of the four cases have no screenshot and one is confidential. Fernando confirmed this in grill Q6 A (2026-11-20).

## Grilling Log

Decisions surfaced and resolved during the grilling pass (pre-build stress test, `/rpi grill`), on 2026-11-19 (rows 1 to 14) and 2026-11-20 (rows 15 to 22).

| # | Decision | Origin | Resolution | Rationale |
|---|----------|--------|------------|-----------|
| 1 | Whether to publish a diagnosis price | P-01, Lex review | Publish a floor: "A partir de R$ 5.900, com o valor exato fechado na primeira conversa, antes de qualquer acesso." Internal P/M/G tiers stay unpublished. | Fernando chose to publish "a partir de". |
| 2 | The published floor amount | P-01 child | R$ 5.900 | Fernando confirmed the recommended floor. |
| 3 | Whether to publish a typical diagnosis timeline | P-02 | Publish "em geral 5 dias úteis" after payment and access, for a one-repo app. Size G is agreed on the call. | Fernando chose option A. |
| 4 | Whether the diagnosis fee becomes credit toward repair | P-03 | Yes: 100% of the amount paid is credited on the first repair invoice if repair starts within 60 days. It is not a refund. | Fernando chose option A. |
| 5 | How the diagnosis is paid | P-04 | 100% on acceptance, before access. Repair and build work keep the existing 40/60 terms. | Fernando chose option A. |
| 6 | Hub H1 | P-05, Lex review, then HEADLINES.md | "App, site ou automação: eu entrego e deixo com você." Lead from HEADLINES.md H1-H2: "Se o sistema já existe e trava, começo pelo diagnóstico. Se ainda precisa ir ao ar, começo pelo escopo. Em todo caso, quem conversa com você é quem escreve o código." | Fernando rejected the three Lex hub options, two later alternatives, and the first HEADLINES round, then chose this line from the competitor research in HEADLINES.md. |
| 7 | Audit H1 | P-06, Lex review, then HEADLINES.md | "O app funciona. Isso ainda não diz se ele está seguro." Lead from HEADLINES.md H1-A2: "Eu reviso login, dados, chaves, pagamentos e publicação. Você recebe um diagnóstico escrito, uma conversa de apresentação e uma proposta de correção, se quiser seguir." | Same path as #6: rejected Lex and later options, then chose the contrast line from HEADLINES.md. |
| 8 | Sample report or case in the first release | P-07, Lina review | Production: reserved slot only, no sample. Development (and staging, same rule as `showDrafts`): fictional sample labeled as illustrative. | Fernando split the choice: ship without a sample, show the example while developing. |
| 9 | What the live bar highlights | P-08 | The live bar is visible and privileges the audit offer. | Fernando chose option A. |
| 10 | The "5 úteis" promise for sites and shops | P-09 | Keep it only for a landing or institutional site with ready content. A shop gets its timeline in the proposal. | Fernando chose option A. |
| 11 | Contact paths | P-10, Lina review | Keep the quote modal and WhatsApp. No calendar booking path in this delivery. | Fernando chose option A. |
| 12 | Hub hero artwork | P-14, Lina review | Text-only hero in this delivery. An audit-themed artwork may return later. | Fernando chose option C. |
| 12b | Hub hero artwork, revisited | A-01 | Superseded: Fernando restored the interactive artwork by hand on 2026-11-20. | He did not want the artwork removed. |
| 13 | Tools named in the audit copy | P-11 | Lovable, Replit, Cursor, Bolt, v0, and Claude Code, as examples, not a closed list. | Fernando chose the broader list. |
| 14 | Whether the other four detail pages ship now | P-14, REQ-020 | No. This delivery ships the reusable template and the audit page only. | Fernando chose to defer them. |
| 15 | How the stage stepper opens and closes | Q1 (grill, 2026-11-20) | Option A: buttons with `aria-expanded` plus one small inline script. It is the seventh named exception (`data-stage-stepper`, 512 B gzip, audit routes only). | Fernando chose option A. He asked for a real button with `aria-expanded`. |
| 16 | Where each new section lives | Q2 (grill, 2026-11-20) | Option A: the hub gets "Como começa" as four columns and the proof stack. The audit page gets the workflow columns, the stage stepper, "O que você recebe" and "Veja o potencial". | Fernando chose option A. Only the audit has real deliverables. |
| 17 | Detail of "Correção" and "Acompanhamento" | Q3 (grill, 2026-11-20) | Option A: qualitative only. The only number is the 60 days of P-03. | Fernando chose option A. No sprint length is confirmed. |
| 18 | Claim about the first conversation in the hub steps | Q4 (grill, 2026-11-20) | Option A: every service says "30 minutos, sem custo" (English: "30 minutes, at no cost"). See A-05. | Fernando chose option A and so overrode the recommended "sem compromisso". The free 30-minute conversation now covers all services, not only the audit. |
| 19 | Stepper open rule | Q5 (grill, 2026-11-20) | Option A: one stage is always open, the first by default. A second click on the open stage keeps it open. | Fernando chose option A. |
| 20 | Art in the proof cards | Q6 (grill, 2026-11-20) | Option A: `generateArt` for all four cards. | Fernando chose option A. |
| 21 | Proof card text | Q7 (grill, 2026-11-20) | Option A: new hand-written one-line descriptions and pills in hub copy data. Lex reviews them. | Fernando chose option A. |
| 22 | The three "Veja o potencial" pillars | Q8 (grill, 2026-11-20) | Option A: audit pillars from P-01 to P-04 and P-12 (free conversation, price and deadline before access, credit toward repair). | Fernando chose option A. |
| 23 | The four proof cases | A-07 (Fernando, 2026-11-20) | `financial-normalization`, operations console (Play Manager), AI development framework, `encantos-brincantes`. | BragStack and Amnesia are discontinued. Each case proves one service. |
| 24 | BragStack and Amnesia in the portfolio | A-07 | Both become `discontinued: true` and leave every services reference (copy, catalog `caseSlug`, profile, `ServiceCards`). | Fernando chose to mark them discontinued everywhere. |
| 25 | `financial-normalization` outcome wording | A-07 | Replace "em produção na Liquid AI" with "entregue em produção" (English: "delivered to production"). | The Liquid AI contract ended in 09/2026. |
| 26 | Numbers in the AI framework case | A-07 | Use no README target as a number (for example -50% time, -90% bugs, ≥80% coverage, ≥95% plan adherence). | The README states goals, not measurements. |
| 27 | Source of the Play Manager facts | A-07 | Use only facts from the CV, `LINKEDIN.md`, `apply-answers.md`, `freelance-profiles.md` or the vault. | No invented claims. |
| 28 | Case pages for the two new cases | A-07 | Each gets a confidential case page in `projects` and `projects-en`, in the pattern of `financial-normalization`. | The proof card needs a case to link to. |
| 29 | Public title and slug of the two new cases | Q9 (grill, 2026-11-20) | Option A: "Painel de operação de bases" (`operations-console`) and "Framework de desenvolvimento com IA" (`ai-dev-framework`). | Fernando chose option A. |
| 30 | Authorship wording for the operations console | Q10 (grill, 2026-11-20) | Option A: "Construí". | Fernando chose option A. It is true for every source. |
| 31 | Paused products in `salesCopy().projects` | Q11 (grill, 2026-11-20) | Option A: remove only `bragstack`; `portfoliosnap` and `mousai` stay. | Default, no explicit answer. Fernando skipped the question, so the recommended option applies. |
| 32 | Links and highlight on the discontinued cases | Q12 (grill, 2026-11-20) | Option A: `liveUrl: null`, `repoUrl: null` and `featured: false`, as `abracce`. | Fernando chose option A. |
| 33 | Case dates | Q13 (grill, 2026-11-20) | Option A: `ai-dev-framework` uses `2026-01-29`; `operations-console` uses `2026-04-01`. | Fernando chose option A. |

### Proof cases grill (2026-11-20)

Status: **resolved**. All answers are recorded in Grilling Log rows 29 to 33. Q11 had no explicit answer, so the recommended option A applies by default.

| # | Decision | Options | Recommended | Tasks that depend on it | Answer |
|---|----------|---------|-------------|-------------------------|--------|
| Q9 | Public title and slug of the two new cases | A: descriptive titles, "Painel de operação de bases" (`operations-console`) and "Framework de desenvolvimento com IA" (`ai-dev-framework`). B: the internal name "Play Manager" (`play-manager`) and "Liquid Claude Code Framework". C: A for the slug, B for the title. | A | 2, 3, 4, 5 | A (Fernando) |
| Q10 | Authorship wording for the operations console | A: "Construí" (true for every source). B: "Criei" (CV). C: "Co-criei" (2026-Q2 brag). | A | 2 | A (Fernando) |
| Q11 | Paused products in `salesCopy().projects` | A: remove only `bragstack` now; `portfoliosnap` and `mousai` stay (the list feeds `ProjectShowcase`, which no page renders today). B: also remove `portfoliosnap` and `mousai`, paused in `BOARD.md`. | A | 6 | A (default, no explicit answer) |
| Q12 | Links and highlight on the discontinued cases | A: `liveUrl: null`, `repoUrl: null` and `featured: false` (BragStack is featured today), as `abracce`. B: keep the Amnesia repository link, because the code is still public, and keep `featured`. | A | 7 | A (Fernando) |
| Q13 | Case dates | A: `ai-dev-framework` uses `2026-01-29` (vault README date); `operations-console` uses `2026-04-01` (start of the 2026-Q2 brag period). B: Fernando gives both dates. | A | 2, 3 | A (Fernando) |

## Constraints

- Follow CLAUDE.md, including TDD with Vitest, no invented numbers unless allowlisted, and both locales for visible copy. This SPEC uses English WHEN/THEN/SHALL because `validate_spec.py` requires that EARS form.
- Do not implement during planning. Do not commit unless Fernando asks.
- Do not touch uncommitted art/parallax work: `src/lib/art/index.ts`, `src/styles/global.css`, `src/components/layout/SiteControls.astro`, `tests/art/*`, or `src/assets/posts/2026/terminal-noir-desktop.webp`.
- On the author's machine, mise shims break `npx`. Plan commands use `./node_modules/.bin/vitest`.
- Client JS budget stays at `SITE_CONTROLS_BUDGET_BYTES` (2304 gzip). This feature must not add script to `SiteControls.astro` for the sticky bar.
- Existing payment copy in `payment.ts` stays the source for project payment terms. Diagnosis payment (P-04) is a separate offer label in audit data.
- Contrast must remain WCAG AA. Avoid 11px labels.
- A lawyer must still review the contract skeleton before the first paid client. That review is outside this feature.

- Adjustments (2026-11-20): never remove the hub hero artwork (A-01). Never change the standard closing CTA card, the `ClosingCta` services copy, or the Services-before-Portfolio nav order (A-02, A-03).
- Adjustments: no new client script except the one named exception that grill Q1 A approved (`data-stage-stepper`). The exception goes in `tests/helpers/client-scripts.ts` with a byte budget.
- Adjustments: write new component styles in the component `<style>`. Do not edit `src/styles/global.css`, `src/lib/art/index.ts`, `src/components/layout/SiteControls.astro` or `tests/art/*`. Call `generateArt` as is.
- Adjustments: invent no number, price or deadline. Allowed figures: P-01 to P-04, P-12 and A-05 (30 minutes, 45 to 60 minutes, 5 business days, 60 days, the R$ 5.900 floor) and ordinals such as "Etapa 01".
- Adjustments: the copy in "Proposed Copy" is a draft. Fernando or Lex must confirm it before release.

## Out of Scope

| Item | Reason |
|------|--------|
| Writing and publishing detail pages for the other four services | Deferred to REQ-020 / a later feature; this delivery only builds the template and publishes audit |
| Changing quote-dialog submission, hire schema, or host redirects | Already shipped in services-hub |
| Adding Cal.com or another booking path | P-10 keeps modal + WhatsApp |
| Publishing the retainer price or the internal day rate | Internal estimates only (P-13) |
| Shipping the fictional sample report in the production build | P-07 / REQ-018: the sample is dev-only and labeled illustrative |
| Redirecting `/servicos/` (trailing slash) | Known 404, not part of this redesign |
| English-only copy review as a separate pass | P1 still requires English parity (REQ-005), but Lex reviewed Portuguese only |
| ADR files | Not requested; may be suggested after the grill |
| Legal review of the proposal template | Called out in the business plan; not a code task |
| Rewriting the other four service detail pages | Still REQ-020 |
| Per-service stepper content for the four unpublished detail pages | The component accepts the data; the copy waits for REQ-020 |
| Case-page redesign | The cards only link to the existing case pages |
| Scroll-driven motion beyond the proof stack | Not requested |
| Screenshots for the two new confidential cases | Confidential: the cards and pages use generated art only |
| Removing `bragstack` and `amnesia-claude-code` from test fixtures that only model a project shape (`tests/aeo/*`, `tests/ai-view/pages.test.ts`, `tests/i18n/home-components-en.test.ts`) | Fixtures, not services claims |

## Test Seams

| Seam | What it catches | What it misses |
|------|-----------------|----------------|
| Zod parse of `SALES_SERVICES` and `SALES_SERVICES_EN` | Schema drift, missing audit `detail`, invalid new fields | Rendered typography and layout |
| `detailFor('auditoria-apps-ia')` / `detailFor('ai-app-audit', 'en')` | The audit page source is the catalog | Wrapper leftovers in `offer.ts` if tests skip import graph |
| Astro container render of `/servicos`, `/en/services`, `/servicos/auditoria-apps-ia`, `/en/services/ai-app-audit` | H1, section order, CTAs, FAQ, JSON-LD, sticky markup, locale leakage | Real hover, sticky overlap in a browser, Noir theme contrast |
| `inventedNumbersIn(visibleText(html))` | Unpublished or mistyped R$ and percentages | A confirmed amount that was never added to the allowlist until a test is updated |
| Existing 404 and 301 tests in `tests/sales/detail-page.test.ts` | Route contracts from services-hub still hold | New services published by mistake |
| `showIllustrativeSample(env)` unit tests plus production-like page renders | The sample appears in development stubs and is absent in production and default Vitest | Visual quality of the mock report |
| Live bar render (`tests/layout/live-bar.test.ts` and `tests/i18n/live-bar-en.test.ts`) | The bar is visible, leads with the audit offer, and does not promise a five-day shop launch | Motion of the ticker |
| Astro container render of the hub and audit pages for the new markup (`data-process-columns`, `data-stage-stepper`, `data-proof-stack`, `data-deliverables`, `data-pillar`) | Section content, data wiring, a11y attributes, locale parity, confidential redaction, invented numbers | Real sticky stacking, scale, arrows layout, colors |
| Pure stepper function under `happy-dom` (`src/lib/sales/stage-stepper.ts`) | `aria-expanded` and `hidden` state, keyboard activation | Browser focus ring, motion |
| Source-text tests on the component `<style>` blocks | `position: sticky`, `animation-timeline` inside `@supports`, `scripting: none`, a `prefers-reduced-motion: reduce` block with no `display: none` | Whether the effect looks right |
| `scriptViolations` in `tests/helpers/client-scripts.ts` | The stepper script is the only new script and stays within budget | Behavior of the script |

## Test Strategy

- **Unit:** Zod and catalog helpers assert audit `detail`, title split, approved offer texts, and workflow/stage fields in both locales. Tests read expected strings from the same data modules.
- **Integration:** Astro container tests render the hub and audit pages in both locales and assert section order, CTA wiring, FAQ alignment, document title versus H1, and the invented-numbers gate. Default test renders use `MODE=test`, so the illustrative sample stays out of those HTML snapshots. A separate helper test stubs development and production env values.
- **E2E:** none in this plan. After implementation, a human checks the sticky bar, hover on non-link cards, and Noir contrast in the browser.
- **Adjustments, unit:** Zod and copy tests assert the new optional fields, the hub step fields and the proof case data in both locales.
- **Adjustments, integration:** container tests render the hub and audit pages and assert section markup, a11y attributes, parity, redaction and the invented-numbers gate. A `happy-dom` test drives the stepper function.
- **Proof cases, unit and integration:** content-collection and container tests assert the four proof cards, the `caseSlug` values, the discontinued flag, the confidential case pages, the absence of README targets, and the new `financial-normalization` wording in both locales.
- **Adjustments, human check:** after implementation Fernando checks the stepper, the arrows, and the sticky stack in a browser at 1280, 768 and 390 px, with and without reduced motion. Container tests cannot see sticky or scale.

## Requirement Traceability

| ID | Description | Priority | Status |
|----|-------------|----------|--------|
| REQ-001 | Audit offer lives in catalog `ServiceDetail` in both locales | P1 | Pending |
| REQ-002 | H1 uses `detail.hero.title`; `<title>` and JSON-LD use `service.title` | P1 | Pending |
| REQ-003 | Commercial strings come from catalog or copy data | P1 | Pending |
| REQ-004 | Visible figures use the approved-text allowlist | P1 | Pending |
| REQ-005 | English pages have full field parity and no pt-BR leakage | P1 | Pending |
| REQ-006 | Audit hero shows problem H1, lead, facts, and diagnosis CTA | P1 | Pending |
| REQ-007 | Audit page shows a data-driven "How it works" workflow | P1 | Pending |
| REQ-008 | Three stages and diagnosis exclusions are visible and data-driven | P1 | Pending |
| REQ-009 | Narrow viewports get a CSS sticky diagnosis CTA | P1 | Pending |
| REQ-010 | FAQ matches the offer (repair, credit, access) | P1 | Pending |
| REQ-011 | One reusable detail template; unpublished slugs stay 404 | P1 | Pending |
| REQ-012 | Hub uses a problem-led H1 and no shop hero artwork | P1 | Pending |
| REQ-013 | Hub shows a full-width audit offer with diagnosis CTA and detail link | P1 | Pending |
| REQ-014 | Hub cards link only when `href` is set | P1 | Pending |
| REQ-015 | Hub section order: hero, audit, other services, how it starts, proof, testimonials, FAQ, CTA | P1 | Pending |
| REQ-016 | Audit CTAs open `#quote-dialog` with `ai-app-audit`; other services keep their quote verb | P1 | Pending |
| REQ-017 | Live bar is visible and leads with the audit offer; no five-day shop promise | P1 | Pending |
| REQ-018 | Illustrative sample report renders only when `showIllustrativeSample(env)` is true | P1 | Pending |
| REQ-019 | Adjacent sections alternate surface backgrounds | P2 | Pending |
| REQ-020 | Later publication of the other four detail pages through the same template | P3 | Pending |
| REQ-021 | Hero artwork and standard closing CTA stay | P1 | Pending |
| REQ-022 | Process sections render as stage columns with arrows | P1 | Pending |
| REQ-023 | Process columns stack below `lg` with decorative connectors | P1 | Pending |
| REQ-024 | Audit stages render as a stepper with a detail panel | P1 | Pending |
| REQ-025 | Stage buttons set `aria-expanded` and show one panel | P1 | Pending |
| REQ-026 | No-JS shows all panels; reduced motion has no transition | P1 | Pending |
| REQ-027 | One new named script exception within 512 B gzip | P1 | Pending |
| REQ-028 | "O que você recebe" two-column deliverables | P1 | Pending |
| REQ-029 | "Veja o potencial antes de investir" with three pillars | P1 | Pending |
| REQ-030 | New sections are data-driven, bilingual, and pass the numbers gate | P1 | Pending |
| REQ-031 | Four proof cards, text left and art right | P1 | Pending |
| REQ-032 | Proof cards stack on scroll with sticky and scale | P1 | Pending |
| REQ-033 | Proof cards fall back to a plain list on narrow or reduced-motion | P1 | Pending |
| REQ-034 | Confidential proof card is redacted and uses generative art | P1 | Pending |
| REQ-035 | Section order and ids stay; new audit sections in order | P1 | Pending |
| REQ-036 | New sections alternate surfaces | P2 | Pending |
| REQ-037 | Hub shows the four new proof cases in order | P1 | Pending |
| REQ-038 | Services data uses the new proving cases and drops BragStack and Amnesia | P1 | Pending |
| REQ-039 | BragStack and Amnesia are discontinued in the portfolio and lab | P1 | Pending |
| REQ-040 | Two new confidential case pages in both locales | P1 | Pending |
| REQ-041 | No README targets as numbers in the AI framework case | P1 | Pending |
| REQ-042 | `financial-normalization` says "entregue em produção" | P1 | Pending |
| REQ-043 | New proof and case copy has English parity and passes the numbers gate | P1 | Pending |

## Proposed Copy (draft, 2026-11-20)

Draft strings for the implementer. Fernando answered the grill on 2026-11-20 (Q1 to Q8, all option A), so the structure is fixed. Lex still reviews the wording. Each string goes in data (`copy.ts`, `copy-en.ts`, `catalog.ts`, `catalog-en.ts`), never in a component. Claims come from the delivery plan sections 1.1, 1.2 and 1.7 and from decisions P-01 to P-04, P-12 and A-05.

### Hub "Como começa" (`hub.method.steps`)

| # | Icon | pt-BR title and points | pt-BR summary |
|---|------|------------------------|---------------|
| 1 | `lucide:message-circle` | **Conversa.** Você conta o que o sistema faz e o que preocupa. / Eu digo se o trabalho cabe e qual caminho faz sentido. / 30 minutos, sem custo, pelo canal que você escolher. | "Você entende o caminho antes de decidir." |
| 2 | `lucide:file-text` | **Proposta.** Escopo, prazo e entregáveis por escrito. / Valor fechado antes de qualquer acesso. / Acordo de confidencialidade, se você pedir. | "Nada começa sem você saber o que vai receber e quanto vai pagar." |
| 3 | `lucide:key-round` | **Acesso.** Só os acessos necessários, depois do aceite. / Leitura primeiro, sempre que o trabalho permitir. / Acessos revogados ao final. | "Você controla o que eu vejo e por quanto tempo." |
| 4 | `lucide:package-check` | **Entrega.** O que foi combinado, com testes e documentação. / Código, domínio e contas no seu nome. / Instruções para quem vier depois. | "Você continua sozinho, comigo ou com outra pessoa." |

English: **Conversation** (You tell me what the system does and what worries you. / I say whether the work fits and which path makes sense. / 30 minutes, at no cost, on the channel you choose.) "You understand the path before you decide." **Proposal** (Scope, deadline and deliverables in writing. / A fixed price before any access. / A confidentiality agreement, if you ask.) "Nothing starts until you know what you get and what you pay." **Access** (Only the access the work needs, after you accept. / Read-only first, whenever the work allows. / Access revoked at the end.) "You control what I see and for how long." **Delivery** (What we agreed, with tests and documentation. / Code, domain and accounts in your name. / Instructions for whoever comes next.) "You carry on alone, with me or with someone else."

### Audit "Como vai funcionar" (`detail.workflow`, four existing steps get `icon`, `points`, `summary`)

| Step | Icon | Points | Summary |
|------|------|--------|---------|
| Primeira conversa | `lucide:message-circle` | 30 minutos, sem custo. / Eu digo se cabe, o porte e o valor. / Escopo e prazo por escrito. | "Você sabe o que entra antes de pagar." |
| Proposta e aceite | `lucide:file-text` | Proposta com prazo e entregáveis. / Pagamento integral do diagnóstico antes do acesso. / Acordo de confidencialidade, se você pedir. | "Nada começa antes do seu aceite." |
| Acesso e revisão | `lucide:scan-search` | Acesso somente de leitura. / Login, dados, chaves, pagamentos e publicação. / Apps feitos em Lovable, Replit, Cursor, Bolt, v0 ou Claude Code. | "Eu só leio. Não altero nada no seu app." |
| Relatório e apresentação | `lucide:clipboard-check` | Relatório escrito, com evidências e prioridades. / Conversa de 45 a 60 minutos. / Acesso revogado ao final. | "O relatório é seu, mesmo que outra pessoa faça a correção." |

### Audit "Etapas do trabalho" (`detail.stages`, three existing stages get `icon` and `deliverables`)

| Stage | Icon | Description | Deliverables (two columns) |
|-------|------|-------------|----------------------------|
| Diagnóstico | `lucide:scan-search` | Antes de corrigir, eu entendo o que foi construído. | Relatório escrito com evidências / Riscos classificados por gravidade / Prioridades pelo impacto no negócio / Apresentação do diagnóstico / Proposta separada de correção / Relatório que você pode levar a outra pessoa |
| Correção (contrato à parte) | `lucide:wrench` | Só entra o que você aprovar. | Correção só dos itens aprovados / Testes que cobrem cada correção / Publicação combinada com você / Volta à versão anterior preparada / Evidências do que mudou / Crédito do diagnóstico, se a correção começar em até 60 dias |
| Acompanhamento (opcional) | `lucide:activity` | Depois que o app está no ar, alguém precisa olhar por ele. | Correção de incidentes / Atualização de dependências / Pequenas evoluções / Relato do que foi feito no período / Oferecido só depois de uma correção |

### Audit "O que você recebe" (`detail.deliverables`, eight items)

Relatório escrito, em linguagem clara. / Achados com evidência: arquivo, trecho e passo para reproduzir. / Gravidade e prioridade pelo impacto no negócio. / Lista do que pode esperar. / Conversa de apresentação de 45 a 60 minutos. / Proposta separada de correção. / Relatório que é seu, para levar a quem você quiser. / Crédito do diagnóstico na correção, em até 60 dias.

### Audit "Veja o potencial antes de investir" (`detail.potential`)

Lead: "O diagnóstico existe para você decidir com informação, antes de contratar qualquer correção."

| Icon | Title | Text |
|------|-------|------|
| `lucide:message-circle` | Conversa sem custo | Em 30 minutos eu digo se o diagnóstico cabe no seu app. |
| `lucide:receipt-text` | Preço e prazo antes do acesso | Valor e prazo vêm por escrito antes de qualquer acesso ao código. |
| `lucide:badge-check` | Crédito na correção | O valor do diagnóstico abate a correção, se ela começar em até 60 dias. |

English: "See the potential before you invest". Lead: "The assessment exists so you decide with information, before you hire any repair." Pillars: "Free conversation: In 30 minutes I tell you whether the assessment fits your app." / "Price and deadline before access: You get the price and deadline in writing before I touch your code." / "Credit toward the repair: The assessment fee comes off the repair if it starts within 60 days."

### Hub "Provas de trabalho" (`hub.proofs.cases`)

| Case | Pills | Description | Link label |
|------|-------|-------------|------------|
| `bragstack` | Produto web | Aplicativo para registrar conquistas profissionais em poucos toques, organizado por IA. | Ver case ↗ |
| `financial-normalization` | IA, dados e automação, Confidencial (lock) | Serviço que prepara bases financeiras de vários clientes, com testes protegendo cada mudança. | Ver case ↗ |
| `amnesia-claude-code` | Governança de IA | Memória persistente e previsível para o Claude Code: o resultado é o mesmo em toda execução. | Ver case ↗ |
| `encantos-brincantes` | Sites e lojas | Vitrine online que levou para a web a venda de recursos lúdicos para educação infantil. | Ver case ↗ |

English link label: "View case ↗". English pills: Web product; AI, data and automation, Confidential; AI governance; Websites and stores.
