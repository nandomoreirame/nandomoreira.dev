# State: services-hub

- **feature:** services-hub
- **phase:** implement
- **started_at:** 2026-11-18
- **spec_path:** docs/specs/services-hub/SPEC.md
- **plan_path:** docs/plans/2026-11-18-services-hub.md
- **Tasks:** 8/8 implemented in commits fa617e3 through e3482cd.
- **Validation:** `npm run verify` passed. Astro reported zero errors. Vitest passed 4,015 unit tests and 43 build tests. Prettier passed.
- **Coverage:** 97.67% of lines for `src/lib/**/*.ts`. Tier 2 passed.
- **Proofs:** C1 through C6 passed at 1536278.
- **Browser:** Checked both hub and audit routes in both locales. Enter opens the modal. Escape closes it. Layout fits 390 px.
- **Accessibility:** axe found zero violations after the entry animation. Computed colors passed manual contrast checks on the hub and result banner.
- **Review:** Independent review is pending.
- **Deployment:** Pending.

## Review follow-up

- Restore the existing hero artwork and parallax on desktop.
- Restore the floating actions and top anchor on both hubs.
- Limit the audit card to the existing measure token.
- Keep case links per REQ-002. Removing them requires a product decision.
- Cover the localized case links and palette on the hub.
- Record the retired layout tests and their replacements in Task 7.
