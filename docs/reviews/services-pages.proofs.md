# Proofs: services-pages

- **Commit:** 16bca5811423783ed68dc9f0ea93454eccd8f7e4
- **Tree:** clean
- **Result:** PASS

| Check | Requirements | Proof | Status |
| --- | --- | --- | --- |
| C1 | REQ-001 | run unit \| ✓ stores the audit offer as ServiceDetail in the catalog | PASS |
| C2 | REQ-002 | run unit \| ✓ splits the audit H1 from the document title and JSON-LD name | PASS |
| C3 | REQ-003 | run unit \| ✓ reads commercial audit and hub strings from catalog and copy data | PASS |
| C4 | REQ-004 | run unit \| ✓ allowlists published offer figures and rejects other amounts | PASS |
| C5 | REQ-005 | run unit \| ✓ renders English services pages with full offer fields and no Portuguese leakage | PASS |
| C6 | REQ-006, REQ-008, REQ-016 | run unit \| ✓ renders the audit offer hero, stages, and diagnosis quote CTA | PASS |
| C7 | REQ-007, REQ-010 | run unit \| ✓ renders the audit workflow and aligned FAQ | PASS |
| C8 | REQ-009 | run unit \| ✓ renders a CSS sticky diagnosis CTA on the audit page | PASS |
| C9 | REQ-011 | run unit \| ✓ renders published detail pages through one template and 404s unpublished slugs | PASS |
| C10 | REQ-012, REQ-013, REQ-015 | run unit \| ✓ redesigns the services hub offer and section order | PASS |
| C11 | REQ-014 | run unit \| ✓ links hub service cards only when href is set | PASS |
| C12 | REQ-017 | run unit \| ✓ shows the live bar with the audit offer first | PASS |
| C13 | REQ-018 | run unit \| ✓ shows the illustrative audit sample only in development | PASS |

## Runs

### run unit (exit 0)

```text
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug constructor 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug toString 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug  0ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/encantos-brincantes.webp is a real WebP under 300 KB 3ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/portfoliosnap.webp is a real WebP under 300 KB 1ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/bragstack.webp is a real WebP under 300 KB 1ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/mousai.webp is a real WebP under 300 KB 0ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/fernando.webp is a real WebP under 300 KB 0ms
 ✓ tests/sales/contact.test.ts > isEmailContact > accepts "ada@exemplo.com" 3ms
 ✓ tests/sales/contact.test.ts > isEmailContact > accepts "  ada@exemplo.com.br  " 0ms
 ✓ tests/sales/contact.test.ts > isEmailContact > rejects "11 91234-5678" 0ms
 ✓ tests/sales/contact.test.ts > isEmailContact > rejects "ada@" 0ms
 ✓ tests/sales/contact.test.ts > isEmailContact > rejects "ada exemplo.com" 0ms
 ✓ tests/sales/contact.test.ts > isEmailContact > rejects "" 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts ada@example.com 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts   ada@example.com   0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts 11 91234-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts (11) 91234-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts +55 11 91234-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts 1132345678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > accepts 5511912345678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects  0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects me chama 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada@ 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada@example 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects ada @example.com 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects     0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 91234-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects +55 11 91234-5678 9 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 11 9123a-5678 0ms
 ✓ tests/sales/contact.test.ts > isReachableContact > rejects 55119123456789 0ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > asks salesRouting what to do with each request 3ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > answers a permanent redirect for the old address 0ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > no longer rewrites through next() 0ms

 Test Files  41 passed (41)
      Tests  290 passed (290)
   Start at  20:11:14
   Duration  15.94s (transform 2.81s, setup 0ms, collect 18.69s, tests 4.81s, environment 9ms, prepare 2.44s)

```
