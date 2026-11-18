# Proofs: services-hub

- **Commit:** 1536278692e2ad8eac3fec1795b6327ed20e6173
- **Tree:** clean
- **Result:** PASS

| Check | Requirements | Proof | Status |
| --- | --- | --- | --- |
| C1 | REQ-001, REQ-002 | run unit \| ✓ renders /servicos and /en/services with the 7 hub sections | PASS |
| C2 | REQ-003 | run unit \| ✓ offers the 5 core services in order with proving cases | PASS |
| C3 | REQ-004, REQ-007 | run unit \| ✓ serves the AI app audit sub-page and returns 404 for unpublished slugs | PASS |
| C4 | REQ-005, REQ-006 | run unit \| ✓ redirects contrate hosts and legacy audit paths with 301 | PASS |
| C5 | REQ-008, REQ-009 | run unit \| ✓ renders quote-dialog in BaseLayout and wires quote CTAs | PASS |
| C6 | REQ-010 | run unit \| ✓ redirects quote dialog submissions with orcamento query and hash | PASS |

## Runs

### run unit (exit 0)

```text
 ✓ tests/sales/review-copy-en.test.ts > localizes the compact process header 70ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > maps the five services once in both directions 9ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug nope 1ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug __proto__ 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug constructor 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug toString 0ms
 ✓ tests/sales/i18n-slugs.test.ts > English sales slugs > rejects unknown slug  1ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > asks salesRouting what to do with each request 6ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > answers a permanent redirect for the old address 1ms
 ✓ tests/sales/middleware.test.ts > middleware wiring for the retired sales host > no longer rewrites through next() 1ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/encantos-brincantes.webp is a real WebP under 300 KB 4ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/portfoliosnap.webp is a real WebP under 300 KB 1ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/bragstack.webp is a real WebP under 300 KB 1ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/projetos/mousai.webp is a real WebP under 300 KB 0ms
 ✓ tests/sales/assets.test.ts > sales assets > public/servicos/fernando.webp is a real WebP under 300 KB 0ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > redirects contrate hosts and legacy audit paths with 301 12ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > is retired and names the old hosts 2ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > sends the old audit slug on the subdomain to its sub-page, keeping the query 1ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > lets the API, /go, the pixel and assets through on the retired hosts 2ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > redirects the dev and staging stand-ins to their own main host 1ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > never touches the hub, other pages or the backend host 1ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > does not redirect English paths while English is unpublished 0ms
 ✓ tests/sales/host.test.ts > sales host retirement and audit redirects > links stay on the current host 1ms
 ✓ tests/sales/form-en.test.ts > English sales form > returns to English pages while preserving the Portuguese defaults 9ms
 ✓ tests/sales/form-en.test.ts > English sales form > rejects unknown origin https://evil.example 1ms
 ✓ tests/sales/form-en.test.ts > English sales form > rejects unknown origin /en 0ms
 ✓ tests/sales/form-en.test.ts > English sales form > rejects unknown origin __proto__ 0ms
 ✓ tests/sales/form-en.test.ts > English sales form > rejects unknown origin constructor 1ms
 ✓ tests/sales/form-en.test.ts > English sales form > rejects unknown origin nope 0ms
 ✓ tests/sales/form-en.test.ts > English sales form > maps public slugs per locale without enabling unpublished details 1ms
 ✓ tests/sales/form-en.test.ts > English sales form > keeps the automatic briefing in Portuguese 1ms
 ✓ tests/sales/form-en.test.ts > English sales form > redirects validation failures to the English form using the real handler 25ms
 ✓ tests/sales/ssr-routes.test.ts > sales routes render on demand > has its own page for /servicos, rendered on the server 5ms
 ✓ tests/sales/catalog-en.test.ts > English sales catalog > preserves identifiers, icons, order and case links 9ms

 Test Files  35 passed (35)
      Tests  265 passed (265)
   Start at  16:11:12
   Duration  23.31s (transform 10.85s, setup 0ms, collect 90.27s, tests 15.37s, environment 24ms, prepare 8.42s)

```
