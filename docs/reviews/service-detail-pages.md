# Review: service-detail-pages

- **Round:** 2026-11-20
- **Open findings:** 1
- **State:** awaiting fix
- **Implemented by:** codex
- **Independent review:** done (grok)

> File rewritten whole on every `/rpi review`. A finding only disappears from here
> because it stopped existing in the code: whoever fixes it does not mark it resolved.

<!-- findings:begin -->

| Severity | File:line | Issue | Suggested fix |
|----------|-----------|-------|---------------|
| Critical | (gate) | Full unit verification: four failures reproduced at the starting revision. | fix before anything else |

<!-- findings:end -->

## Checks

<!-- checks:begin -->

| Check | Test | Holds |
|-------|------|-------|
| C1 | ✓ publishes the four new detail pages in both locales | yes |
| C2 | ✓ renders the detail sections in order | yes |
| C3 | ✓ reads offer headings from detail labels | yes |
| C4 | ✓ shows the hero art on every detail page | yes |
| C5 | ✓ renders the proof section from detail proofs | yes |
| C6 | ✓ starts every workflow with the free 30-minute conversation | yes |
| C7 | ✓ preselects the page service on every quote CTA | yes |
| C8 | ✓ gives each service its own closing card | yes |
| C9 | ✓ keeps prices and deadlines off the new pages | yes |
| C10 | ✓ keeps the new pages bilingual without Portuguese leakage | yes |
| C11 | ✓ links every hub card to its detail page | yes |
| C12 | ✓ allows the stage stepper on every published detail route | yes |
| C13 | ✓ gives each detail page its own head metadata | yes |
| C14 | ✓ lists every detail page in sitemap, route pairs and og pages | yes |
| C15 | ✓ emits Service and FAQPage JSON-LD on detail pages | yes |
| C16 | ✓ lists the detail pages in the machine indexes | yes |
| C17 | ✓ alternates surfaces on the new detail pages | yes |
| C18 | ✓ shows the store testimonial only on the sites page | yes |

<!-- checks:end -->
