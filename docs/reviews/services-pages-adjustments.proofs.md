# Proofs: services-pages-adjustments

- **Commit:** a9e5641c37eab34e5a6478dde99e577327ad3441
- **Tree:** dirty (src/components/sales/PotentialPillars.astro, src/components/sales/StageStepper.astro, tests/__snapshots__/about.pt.html, tests/__snapshots__/case-forja.pt.html, tests/__snapshots__/contact.pt.html, tests/__snapshots__/home.pt.html, tests/__snapshots__/lab.pt.html, tests/__snapshots__/mcp.pt.html, tests/__snapshots__/now.pt.html, tests/__snapshots__/portfolio.pt.html, tests/__snapshots__/post-fluxo-rpi.pt.html, tests/__snapshots__/posts.pt.html, tests/__snapshots__/privacy.pt.html, tests/__snapshots__/setup.pt.html, tests/layout/site-nav-now.test.ts)
- **Result:** FAIL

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
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada@ 2ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada@example 1ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada @example.com 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects     0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 91234-5678 4ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects +55 11 91234-5678 9 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 11 9123a-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 55119123456789 0ms
 ✓ tests/sales/services-adjustments-css.test.ts > stepper styles > keeps stepper panels open without scripting and removes motion when reduced 8ms
 ✓ tests/sales/services-adjustments-css.test.ts > proof stack styles > stacks proof cards with sticky only without reduced motion 2ms
 ✓ tests/catalog/catalog-page.test.ts > /projetos > permanently redirects to the portfolio listing 6ms
 ✓ tests/sales/approved-offer-texts.test.ts > approved offer texts > allowlists published offer figures and rejects other amounts 5ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/bragstack to the portfolio, with its markdown too 4ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/croonos to the portfolio, with its markdown too 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/mousai to the portfolio, with its markdown too 0ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/portfoliosnap to the portfolio, with its markdown too 0ms
 ✓ tests/catalog/live-host.test.ts > liveHost > drops the protocol, www and the path 2ms
 ✓ tests/catalog/live-host.test.ts > liveHost > keeps any other subdomain 0ms
 ✓ tests/catalog/live-host.test.ts > liveHost > returns undefined for no URL or an invalid one 0ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > ships a 404 page 4ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > keeps the page out of the index 1ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > sends visitors back to the catalogue instead of a dead end 1ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > maps the five services once in both directions 5ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug nope 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug __proto__ 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug constructor 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug toString 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug  0ms
 ✓ tests/helpers/reviewer-leaks.test.ts > reviewerLeaks > names every built file that carries the reviewer 3ms
 ✓ tests/sales/ssr-routes.test.ts > sales routes render on demand > has its own page for /servicos, rendered on the server 3ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > asks salesRouting what to do with each request 3ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > answers a permanent redirect for the old address 1ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > no longer rewrites through next() 1ms
 ✓ tests/sales/stage-stepper.test.ts > stage stepper > shows one panel and sets aria-expanded on activation 19ms

 Test Files  72 passed (72)
      Tests  502 passed (502)
   Start at  14:59:01
   Duration  26.81s (transform 8.72s, setup 0ms, collect 94.50s, tests 23.24s, environment 398ms, prepare 12.50s)

```
