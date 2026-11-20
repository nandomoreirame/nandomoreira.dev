# Proofs: services-pages-adjustments

- **Commit:** b4bc077995c37f706495c72542e1ef64ea54477b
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
 ✓ tests/catalog/live-host.test.ts > liveHost > keeps any other subdomain 0ms
 ✓ tests/catalog/live-host.test.ts > liveHost > returns undefined for no URL or an invalid one 0ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > ships a 404 page 6ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > keeps the page out of the index 1ms
 ✓ tests/catalog/not-found.test.ts > 404 handling > sends visitors back to the catalogue instead of a dead end 0ms
 ✓ tests/sales/labels-outcome.test.ts > SERVICE_LABELS > labels every service in pt-BR 9ms
 ✓ tests/sales/labels-outcome.test.ts > SERVICE_LABELS > offers the options in the schema order 1ms
 ✓ tests/sales/labels-outcome.test.ts > isService > accepts a known service slug 1ms
 ✓ tests/sales/labels-outcome.test.ts > isService > rejects "toString" 1ms
 ✓ tests/sales/labels-outcome.test.ts > isService > rejects "constructor" 0ms
 ✓ tests/sales/labels-outcome.test.ts > isService > rejects "" 0ms
 ✓ tests/sales/labels-outcome.test.ts > isService > rejects undefined 0ms
 ✓ tests/sales/labels-outcome.test.ts > isService > rejects 42 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > maps ok to role status 1ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > maps invalido to role alert 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > maps limite to role alert 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > maps erro to role alert 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > points to WhatsApp when the form fails 1ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > names the contact rule when the form is invalid 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > shows nothing for unknown value "toString" 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > shows nothing for unknown value null 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > shows nothing for unknown value "" 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > shows nothing for unknown value "xyz" 0ms
 ✓ tests/sales/labels-outcome.test.ts > salesOutcomeMessage > shows nothing for unknown value "OK" 0ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > asks salesRouting what to do with each request 2ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > answers a permanent redirect for the old address 0ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > no longer rewrites through next() 0ms
 ✓ tests/sales/ssr-routes.test.ts > sales routes render on demand > has its own page for /servicos, rendered on the server 2ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/bragstack to the portfolio, with its markdown too 4ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/croonos to the portfolio, with its markdown too 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/mousai to the portfolio, with its markdown too 1ms
 ✓ tests/catalog/moved-cases.test.ts > cases moved from the lab to the portfolio > redirects /lab/portfoliosnap to the portfolio, with its markdown too 0ms
 ✓ tests/catalog/catalog-page.test.ts > /projetos > permanently redirects to the portfolio listing 4ms
 ✓ tests/sales/stage-stepper.test.ts > stage stepper > shows one panel and sets aria-expanded on activation 31ms

 Test Files  72 passed (72)
      Tests  502 passed (502)
   Start at  15:02:39
   Duration  26.30s (transform 7.49s, setup 0ms, collect 92.84s, tests 22.19s, environment 526ms, prepare 12.12s)

```
