# State: service-detail-pages

- **feature:** service-detail-pages
- **phase:** implement
- **started_at:** 2026-11-20
- **spec_path:** docs/specs/service-detail-pages/SPEC.md
- **plan_path:** docs/plans/2026-11-20-service-detail-pages.md
- **parent_spec:** docs/specs/services-pages/SPEC.md
- **Grill:** closed on 2026-11-20. Fernando answered G1 to G8, all option A (SPEC "Grilling Log").
- **Copy:** every block in SPEC "Proposed Copy" is a draft for Lex (D-01).
- **Implementation:** Codex committed all 16 tasks. Grok confirmed the corrections in round 2.
- **Release gate (G8):** publish the four pages together after Lex reviews the draft copy and Fernando checks the exclusion lists (G7).
- **Known baseline:** Three pt-BR snapshot tests and the Giscus loader test fail on starting commit `1ebc5ec`.

## Implementation log

| Task | Commit | Validation |
|---|---|---|
| 1 | `d503a43` | 8 catalog and schema tests passed. |
| 2 | `48de5d2` | 14 focused tests passed. Audit headings rendered in both locales. |
| 3 | `9a4863b` | 15 focused tests passed. Proof cards rendered on the hub. |
| 4 | `424a75b` | 4 focused tests passed. The audit still has no proof section. |
| 5 | `23d4675` | 8 focused tests passed. Art appeared on desktop and was hidden on mobile. |
| 6 | `7c18286` | 19 focused tests passed. The audit kept its closing card. |
| 7 | `ff73672` | The helper tests passed. The allowlist includes the fixture in both locales. |
| 8 | `4c2391d` | 38 focused tests passed for web systems and its routes. |
| 9 | `2cd3501` | 26 focused tests passed for automation and catalog parity. |
| 10 | `09b5e62` | 41 focused tests passed for governance and form origins. |
| 11 | `1f7e836` | 43 focused tests passed. The store testimonial rendered on both localized detail pages. |
| 12 | `08db3a7` | 18 hub and service page tests passed. |
| 13 | `eb14f06` | 24 metadata, sitemap, route and Open Graph tests passed. |
| 14 | `f93ef5f` | 6 tests passed for the Service and FAQPage data. |
| 15 | `3aac5b2` | 200 AEO and service SEO tests passed. |
| 16 | `fdae9db` | 47 focused tests passed for surfaces, navigation and closing cards. |

## Verification

- Astro check reported zero errors.
- The production build generated all ten service detail share images.
- All 43 build tests passed, including the stage stepper budget on each detail route.
- All 74 focused tests passed. The run included all 18 named plan proofs.
- Browser checks covered all ten detail routes at desktop and mobile widths.
- Keyboard checks opened the quote dialog with the route's service selected.
- The browser also exercised the stage stepper and the links to other services.
- Axe reported zero violations after the dialog transition completed.
- Full verification reported 4,169 passing tests and four baseline failures.
- Line coverage reached 98.05 percent against an 80 percent requirement.
- The failures cover the pt-BR home, post listing and post detail snapshots, plus the Giscus loader.
- Formal plan verification stays open while the broader test group fails.
- The four new pages use the entire hero lead in the description meta tag.
- The audit page uses the shared description limit. Its Open Graph description uses the full lead.
- The machine indexes use English titles and summaries. The indexed URLs match the published locale.

## Independent review

- The configured chain tried agy first. It was unavailable.
- Grok reported three findings in round 1. They covered website workflows and quote card accessibility.
- Commit `5572a70` aligned website and governance workflows. It also named the quote sections.
- Three regression tests failed before these fixes and passed with them.
- Grok confirmed the fixes and returned zero code findings in round 2.
- The RPI gate remains open because the full test run still includes the four baseline failures.
