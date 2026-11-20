# Proofs: services-pages-adjustments

- **Commit:** 08d91964476c804b485581a45dfcf54ac4043409
- **Tree:** clean
- **Result:** PASS

| Check | Requirements | Proof | Status |
| --- | --- | --- | --- |
| C1 | REQ-021 | run unit \| ✓ keeps the hero art and the standard closing CTA card | PASS |
| C2 | REQ-022 | run unit \| ✓ renders process columns with labels, points, summaries and arrows | PASS |
| C3 | REQ-022 | run unit \| ✓ renders the audit workflow as process columns | PASS |
| C4 | REQ-023 | run unit \| ✓ stacks process columns below lg with decorative connectors | PASS |
| C5 | REQ-024 | run unit \| ✓ renders the stage stepper with an open first stage and linked panels | PASS |
| C6 | REQ-025 | run unit \| ✓ shows one panel and sets aria-expanded on activation | PASS |
| C7 | REQ-026 | run unit \| ✓ keeps stepper panels open without scripting and removes motion when reduced | PASS |
| C8 | REQ-027 | run unit \| ✓ allows the stage stepper script on the audit pages within budget | PASS |
| C9 | REQ-028 | run unit \| ✓ renders the deliverables as a two-column list | PASS |
| C10 | REQ-029 | run unit \| ✓ renders three potential pillars | PASS |
| C11 | REQ-030 | run unit \| ✓ keeps the new sections free of invented numbers and Portuguese leakage | PASS |
| C12 | REQ-031 | run unit \| ✓ renders proof cards with text, art and the case link | PASS |
| C13 | REQ-032 | run unit \| ✓ stacks proof cards with sticky only without reduced motion | PASS |
| C14 | REQ-033 | run unit \| ✓ stacks proof cards with sticky only without reduced motion | PASS |
| C15 | REQ-034 | run unit \| ✓ redacts the confidential proof card and keeps its art decorative | PASS |
| C16 | REQ-035 | run unit \| ✓ places the new audit sections in order and alternates surfaces | PASS |
| C17 | REQ-035 | run unit \| ✓ keeps the hub section order and shows the new method and proof sections | PASS |
| C18 | REQ-001 | run unit \| ✓ stores the audit offer as ServiceDetail in the catalog | PASS |
| C19 | REQ-002 | run unit \| ✓ splits the audit H1 from the document title and JSON-LD name | PASS |
| C20 | REQ-003 | run unit \| ✓ reads commercial audit and hub strings from catalog and copy data | PASS |
| C21 | REQ-004 | run unit \| ✓ allowlists published offer figures and rejects other amounts | PASS |
| C22 | REQ-005 | run unit \| ✓ renders English services pages with full offer fields and no Portuguese leakage | PASS |
| C23 | REQ-006, REQ-008, REQ-016 | run unit \| ✓ renders the audit offer hero, stages, and diagnosis quote CTA | PASS |
| C24 | REQ-007, REQ-010 | run unit \| ✓ renders the audit workflow and aligned FAQ | PASS |
| C25 | REQ-009 | run unit \| ✓ renders a CSS sticky diagnosis CTA on the audit page | PASS |
| C26 | REQ-011 | run unit \| ✓ renders published detail pages through one template and 404s unpublished slugs | PASS |
| C27 | REQ-012, REQ-013, REQ-015 | run unit \| ✓ redesigns the services hub offer and section order | PASS |
| C28 | REQ-014 | run unit \| ✓ links hub service cards only when href is set | PASS |
| C29 | REQ-017 | run unit \| ✓ shows the live bar with the audit offer first | PASS |
| C30 | REQ-018 | run unit \| ✓ shows the illustrative audit sample only in development | PASS |

## Runs

### run unit (exit 0)

```text
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/fernando.webp is a real WebP under 300 KB 3ms
 ✓ tests/sales/services-adjustments-css.test.ts > stepper styles > keeps stepper panels open without scripting and removes motion when reduced 8ms
 ✓ tests/sales/services-adjustments-css.test.ts > stepper styles > ties the active stage look to aria-expanded instead of the first index 2ms
 ✓ tests/sales/services-adjustments-css.test.ts > proof stack styles > stacks proof cards with sticky only without reduced motion 2ms
 ✓ tests/sales/services-adjustments-css.test.ts > proof stack styles > keeps proof cards on theme surface tokens without 11px micro labels 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/bragstack to the portfolio, with its markdown too 11ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/croonos to the portfolio, with its markdown too 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/mousai to the portfolio, with its markdown too 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/portfoliosnap to the portfolio, with its markdown too 1ms
 ✓ tests/sales/proof.test.ts > TESTIMONIALS > keeps the two real testimonials word for word 7ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > lists only client work, each with a real image 6ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > ships no image for a work that left the gallery 1ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > links nothing: the gallery is a sample, not a list of live sites 0ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > has a full-size image for the lightbox of each work 1ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > never shows a template, a theme or a personal project as client work 1ms
 ✓ tests/sales/proof.test.ts > MORE_WORK > carries no year and no invented figure 2ms
 ✓ tests/sales/proof.test.ts > SERVICES_QUOTE > is a verbatim excerpt of a real testimonial, with its author 1ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptLeftovers > finds Portuguese words in visible text 4ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptLeftovers > ignores tags, attributes, scripts, styles and code 1ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptLeftovers > ignores the allowlisted proper names 0ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptLeftovers > detects sales detail labels as Portuguese 0ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptLeftovers > passes clean English 1ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptMarkerCount > counts repeated markers, not distinct types (REQ-009) 1ms
 ✓ tests/helpers/pt-leftovers.test.ts > ptMarkerCount > still ignores allowlisted names and non-visible text 0ms
 ✓ tests/helpers/reviewer-leaks.test.ts > reviewerLeaks > names every built file that carries the reviewer 3ms
 ✓ tests/catalog/catalog-page.test.ts > /projetos > permanently redirects to the portfolio listing 4ms
 ✓ tests/catalog/live-host.test.ts > liveHost > drops the protocol, www and the path 3ms
 ✓ tests/catalog/live-host.test.ts > liveHost > keeps any other subdomain 1ms
 ✓ tests/catalog/live-host.test.ts > liveHost > returns undefined for no URL or an invalid one 2ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > asks salesRouting what to do with each request 3ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > answers a permanent redirect for the old address 1ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > no longer rewrites through next() 1ms
 ✓ tests/sales/ssr-routes.test.ts > sales routes render on demand > has its own page for /servicos, rendered on the server 4ms
 ✓ tests/sales/stage-stepper.test.ts > stage stepper > shows one panel and sets aria-expanded on activation 19ms

 Test Files  72 passed (72)
      Tests  504 passed (504)
   Start at  15:18:50
   Duration  37.03s (transform 11.94s, setup 0ms, collect 136.17s, tests 30.48s, environment 423ms, prepare 16.28s)

```
