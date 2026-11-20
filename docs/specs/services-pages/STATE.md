# State: services-pages

- **feature:** services-pages
- **phase:** implement
- **adjustments_phase:** plan-complete
- **started_at:** 2026-11-19
- **spec_path:** docs/specs/services-pages/SPEC.md
- **plan_path:** docs/plans/2026-11-19-services-pages.md
- **adjustments_plan_path:** docs/plans/2026-11-20-services-pages-adjustments.md
- **Implemented by:** codex
- **Tasks:** 10 implemented and committed.
- **Notes:** The grill finished on 2026-11-19. The specification records premises P-01 through P-14.
- **Independent review:** pending.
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
- **Browser:** All four pages rendered at 390 and 1280 px without horizontal overflow or axe violations. The 320 px Paper audit page also passed. The quote dialog preselected `ai-app-audit`.
- **Format:** Changed TypeScript files passed Prettier. The repository-wide check still flags unchanged `tests/art/generate.test.ts`.
- **Repository verification:** `npm run verify` passed. The unit suite passed 4,040 tests. The build suite passed 43 tests.
- **Coverage:** 97.74% of lines. The gate requires 80%.
- **Plan proofs:** C1 through C13 passed on a clean checkout of `16bca58`.
- **Production build:** Four service URLs returned 200 with empty sample slots. Two unpublished detail URLs returned 404.
- **Review attempts:** agy and Grok timed out. OpenCode reported unavailability.

## Adjustments (2026-11-20)

- **Phase note:** `phase` stays `implement` because the first plan is implemented. A `plan-complete` phase would make `validate_plan.py` reject the first plan against the new REQs. `adjustments_phase` tracks the second plan.
- **Adjustments plan:** `docs/plans/2026-11-20-services-pages-adjustments.md`, 21 tasks, final.
- **New requirements:** REQ-021 to REQ-035 (P1, REQ-030 amended for A-05) and REQ-036 (P2). REQ-012 is amended: the hero artwork stays.
- **Fixed manual decisions:** A-05 free 30-minute first conversation for every service (grill Q4 A). A-01 hero artwork restored (commit `b0271ac`). A-02 standard closing CTA card (working tree, uncommitted). A-03 Services before Portfolio in the nav (working tree, uncommitted).
- **Grill:** answered on 2026-11-20. Fernando chose option A for Q1 to Q8. `SPEC.md` Grilling Log rows 15 to 22 hold the answers. Q4 A makes the free 30-minute first conversation apply to every service (decision A-05).
- **Gate:** none. The adjustments plan is ready for `/rpi implement services-pages`.
- **Validators:** `validate_spec.py` OK. `validate_plan.py --planning` OK.
- **Commits:** none for the adjustments docs. Fernando has not asked.
