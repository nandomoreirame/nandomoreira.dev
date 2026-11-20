# State: services-pages

- **feature:** services-pages
- **phase:** none
- **adjustments_phase:** done
- **started_at:** 2026-11-19
- **spec_path:** docs/specs/services-pages/SPEC.md
- **plan_path:** docs/plans/2026-11-19-services-pages.md
- **adjustments_plan_path:** docs/plans/2026-11-20-services-pages-adjustments.md
- **proof_cases_phase:** implemented (commit 093b5f8)
- **proof_cases_plan_path:** docs/plans/2026-11-20-services-proof-cases.md
- **Implemented by:** grok (adjustments); codex (original plan)
- **Tasks:** original 10 committed; adjustments 21 implemented.
- **Notes:** The grill finished on 2026-11-19. The specification records premises P-01 through P-14. Adjustments grill answers are in SPEC Grilling Log rows 15 to 22.
- **Independent review:** done (agy). Round 1: 5 findings fixed. Round 2: NONE.
- **Deployment:** pending.

| Task | Change | Commit |
| --- | --- | --- |
| 1 | Offer schema | `6808fd9` |
| 2 | Bilingual audit catalog | `7133c77` |
| 3 | Approved offer figures | `cdc02d9` |
| 4 | Bilingual hub copy | `06459c5` |
| 5 | Shared service detail template | `a6bf4bd` |
| 6 | Services hub redesign | `8cd086e` |
| 7 | Rendered English parity | `6d6ebda` |
| 8 | Preview-only fictional report | `5da1025` |
| 9 | Audit-first live bar | `b1d50fe` |
| 10 | Rendered offer figure regression | `fb597b1` |

- **Follow-up validation:** `17a351d`, `b5c3b82`, `605ac5a`, `91456fc`, `45cc575`, `026660b`.
- **Browser:** Original plan checked at 390 and 1280 px. Adjustments UI check (agent-browser) recorded below; Human check in the plan remains for Fernando.
- **Repository verification (original):** `npm run verify` passed with 4,040 unit tests and 43 build tests.
- **Plan proofs (original):** C1 through C13 passed on a clean checkout of `16bca58`.
- **Review attempts (original):** agy and Grok timed out. OpenCode reported unavailability.

## Adjustments (2026-11-20)

- **Implementer:** grok
- **REVIEW_BASE:** `05283b7`
- **Adaptations:** Task 15 section order and surface alternation landed with Tasks 13 and 14. Task 20 English parity landed with Task 19. Task 1 point order puts the free 30-minute figure first to match the plan test. Quote border classes use `border-s` so they do not collide with the retired list style assertion.
- **Fixed manual decisions:** A-01 hero artwork (`b0271ac`). A-02 closing CTA and A-03 Services-before-Portfolio nav (`ff27cc8`).
- **New requirements:** REQ-021 to REQ-035 (P1) and REQ-036 (P2).

| Task | Change | Commit |
| --- | --- | --- |
| 1 | Characterization helper and CTA lock | `b0b37ba` |
| 2 | ServiceDetail flow schema fields | `8d9dcff` |
| 3 | Hub method icons, points and summaries | `9180932` |
| 4 | Portuguese audit flow catalog data | `0e81464` |
| 5 | English audit flow catalog data | `09049cf` |
| 6 | Receives and potential detail labels | `a103610` |
| 7 | ProcessColumns component | `839871a` |
| 8 | Audit workflow uses ProcessColumns | `da749dc` |
| 9 | StageStepper markup and wiring | `670073a` |
| 10 | Stage stepper script allowlist | `0613e76` |
| 11 | Stage stepper activation behavior | `24a8084` |
| 12 | StageStepper no-JS and reduced-motion CSS | `ca06f91` |
| 13 | Deliverables two-column list | `a1b19a2` |
| 14 | Potential pillars section | `8e5f2c5` |
| 15 | Audit section order and surfaces | with 13/14 |
| 16 | Hub proof case copy | `d498c1a` |
| 17 | ProofStack component | `70944a7` |
| 18 | ProofStack sticky styles | `043d47c` |
| 19 | Hub ProcessColumns and ProofStack wiring | `a9e5641` |
| 20 | English parity and numbers gate | with 19 |
| 21 | Full verify, snapshots and hover regression | `ee731c7` |

- **Repository verification (adjustments):** `npm run verify` passed. Unit suite 4,069 tests. Build suite 43 tests.
- **Plan proofs (adjustments):** C1 through C30 passed. See `docs/reviews/services-pages-adjustments.proofs.md`.
- **Snapshot updates:** pt-BR page snapshots refreshed for Services-before-Portfolio nav order. `tests/layout/site-nav-now.test.ts` updated to match A-03.
- **Hover regression:** StageStepper panels and PotentialPillars cards gained the shared `transition-[border-color]` hover used by other audit surface cards.
- **UI check (adjustments, agent-browser session `ui-nandomoreira-dev`, 2026-11-20):** against `http://127.0.0.1:4321`.

| Rota | Auth | Renderiza | Erros | Teclado | a11y | Mobile | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/servicos` | n/a | PASS (Como começa, Provas, nav Serviços antes de Portfólio) | PASS (só vite debug) | n/a | PASS (0 violations; incomplete contrast header) | PASS 390 | PASS |
| `/servicos/auditoria-apps-ia` | n/a | PASS (Etapas, O que você recebe, Veja o potencial) | PASS | PASS (click + Tab/Space no StageStepper) | PASS* | PASS 390 | PASS |
| `/en/services` | n/a | PASS (How we get started, Proof of work) | PASS | n/a | PASS (0 violations) | n/a | PASS |
| `/en/services/ai-app-audit` | n/a | PASS (Engagement stages, What you get, See the potential) | PASS | n/a | PASS* | n/a | PASS |

\* axe reportou `color-contrast` serious flutuante em cards de symptoms/assessment e `text-muted-foreground` (padrão do design system / tema noir), mais incomplete em eyebrow `opacity-80` do StageStepper e no header de disponibilidade. Sem violation critical. Tratado como achado fora do escopo do plano (token muted preexistente), não como FAIL do UI check. Human check do plano (sticky proofs, reduced motion, 768 px) ainda é do Fernando.

## Layout fix after the browser check (2026-11-20, A-06)

- **Scope:** direct adjustment approved by Fernando, outside a plan. Not committed.
- **"Como começa":** the stage header uses `border-primary/30 bg-primary/10 text-primary`. Each arrow is its own list item (`ProcessColumns`) or block (`StageStepper`) with `lg:w-12` / `md:w-12`.
- **Audit page:** `<article>` has no `max-w-page`. Every section is full-bleed with the hub container (`mx-auto max-w-page px-lg py-2xl lg:py-3xl`) and alternating `bg-surface`. The illustrative sample sits inside "O que você recebe". The FAQ uses `FaqList`. The page ends with `ClosingCta page="audit"` (quote service `ai-app-audit`). The sticky CTA shows only below `md`.
- **Tests:** new `tests/sales/services-layout.test.ts` (9 tests). Changed: `tests/sales/services-adjustments.test.ts` (`lg:flex-row` instead of `lg:grid-cols-4`), `tests/sales/card-hover.test.ts` (stops before the standard closing CTA card), `tests/catalog/closing-cta.test.ts` (the new `audit` entry is a quote card, like `services`).
- **Verification:** `npm run verify` passed: unit 4,080 tests, build 43 tests, `astro check` 0 errors.

## Scope cards and author photo (2026-11-20, A-08)

- **Scope:** direct adjustment, not committed. The excluded items became icon cards. The "Quem faz o trabalho" section shows the photo on the right.
- **Copy:** the three reason lines (pt and en) are drafts. Lex review pending.

## Proof cases (2026-11-20)

- **Plan:** `docs/plans/2026-11-20-services-proof-cases.md`, 8 tasks, implemented and committed by Fernando (`093b5f8`).
- **Tests:** `tests/sales/proof-cases.test.ts` (9 tests, C1 to C9). Updated for the new slugs: `coverage`, `access-locale`, `cases-en`, `catalog`, `copy`, `main-services` and `sections-proof`. Snapshots refreshed: `home`, `about`, `portfolio`, `lab`, `sales-ProjectShowcase`.
- **Verification:** `npm run verify` on 2026-11-20 at 16:26 passed: unit 4,111 tests, build 43 tests.
- **Route check (localhost:4321):** `/servicos` and `/en/services` link the proof cases in the order `operations-console`, `financial-normalization`, `ai-dev-framework`, `encantos-brincantes`. Both new case pages show the confidentiality notice. `/portfolio/bragstack` and `/lab/amnesia-claude-code` return 200 with the discontinued badge and no outbound link.
- **Copy not in the plan:** the BragStack and Amnesia texts moved to the past tense ("foi descontinuado"). `public/servicos/projetos/bragstack.webp` stays; no page reads it.
- **Requirements:** REQ-037 to REQ-043 (P1). Decisions in SPEC A-07 and Grilling Log rows 23 to 28.
- **Grill:** resolved. Q9, Q10, Q12 and Q13: option A (Fernando). Q11: option A by default (no explicit answer). SPEC Grilling Log rows 29 to 33.

