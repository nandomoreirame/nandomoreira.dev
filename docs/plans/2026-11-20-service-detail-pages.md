# Plan: Service Detail Pages

> **Spec:** docs/specs/service-detail-pages/SPEC.md

**Goal:** Publish detail pages for Sistemas web, IA, dados e automação, Governança de IA and Sites, blogs e lojas virtuais, in pt-BR and English, through the existing `ServiceDetail` template, with per-service headings, proof cases, closing card, SEO, JSON-LD and AEO entries.
**Depends on:** 2026-11-20-services-proof-cases
**Architecture:** Data first. `detailSchema` gains optional `labels` and `proofs`; `anatomy` and `addons` become optional. `ServiceDetail.astro` reads headings from `detail.labels`, renders `HeroArt` and a proof section built by a shared `proof-cards.ts`. Each service gets a `ClosingCta` key. Routes, sitemap, Open Graph, stepper allowlist and machine indexes derive from `detailSlugs`. The four content tasks fill `detail` and `href` in both catalogs.
**Tech Stack:** Astro 7 SSR, TypeScript, Zod, Tailwind 4, Vitest (AstroContainer)
**Lessons applied:** none
**Total Tasks:** 16
**Estimated Complexity:** medium: 16 tasks

> **Grill:** Fernando answered G1 to G8 on 2026-11-20, all option A (`SPEC.md`, Grilling Log). Tasks that depend on an answer name it in a `**Grill:**` line. G1 A means Task 5 also adds the hero art to the audit page, which has none today. G8 A means Tasks 8 to 11 can land in any order, but the release waits for Lex's copy review of all four pages.

## Fixed decisions

- Keep A-01, A-02, A-05, A-06, A-07 and A-08 of the parent spec. Do not edit `src/styles/global.css` `.art-layer`, `src/lib/art/index.ts`, `src/components/layout/SiteControls.astro`, `tests/art/*` or `src/assets/posts/2026/terminal-noir-desktop.webp`.
- Write copy only from the sources in SPEC "Context". Add no figure. Mark each new copy block with `// Draft copy, pending Lex review (D-01)`.
- Confidential cases (`operations-console`, `financial-normalization`, `ai-dev-framework`, `data-insights-platform`) show only their published, redacted text.
- Commit only when Fernando asks. Never push.
- On the author's machine mise shims break `npm` and `npx`. Use `./node_modules/.bin/vitest` and put `~/.local/share/mise/installs/node/22.22.3/bin` first on `PATH` for `npm run verify`.
- About 15 tests fail before this plan (navigation order, full-page pt snapshots, closing-card margins). They are not regressions of this plan. Record the failing list before Task 1 and compare at the end.

## Suggested order

Tasks 1 to 7 prepare the template (no visible change on the four services yet). Tasks 8 to 11 publish one service each, in hub order. Tasks 12 to 15 cover hub links, SEO, JSON-LD and AEO. Task 16 is the final regression pass. Tasks 8 to 11 are independent of each other.

---

## Checks

**Run unit**: `./node_modules/.bin/vitest run tests/sales tests/aeo tests/i18n tests/helpers --reporter=verbose`

- C1 (REQ-101): the four services validate with `detail` and `href` and their routes answer 200 in both locales. Proof: run unit | ✓ publishes the four new detail pages in both locales
- C2 (REQ-102): a new detail page shows its sections in the confirmed order. Proof: run unit | ✓ renders the detail sections in order
- C3 (REQ-103): offer-named headings come from `detail.labels` and the audit keeps its strings. Proof: run unit | ✓ reads offer headings from detail labels
- C4 (REQ-104): every detail page shows the hero art. Proof: run unit | ✓ shows the hero art on every detail page
- C5 (REQ-105): the proof section lists `detail.proofs`, first the `caseSlug`, confidential cases redacted. Proof: run unit | ✓ renders the proof section from detail proofs
- C6 (REQ-106): the workflow starts with the free 30-minute conversation. Proof: run unit | ✓ starts every workflow with the free 30-minute conversation
- C7 (REQ-107): hero, sticky and closing CTAs preselect the page service. Proof: run unit | ✓ preselects the page service on every quote CTA
- C8 (REQ-108): each service has its own quote-only closing card in both locales. Proof: run unit | ✓ gives each service its own closing card
- C9 (REQ-109): new pages show no price, range, rate or deadline. Proof: run unit | ✓ keeps prices and deadlines off the new pages
- C10 (REQ-110): English pages have the same fields and no Portuguese. Proof: run unit | ✓ keeps the new pages bilingual without Portuguese leakage
- C11 (REQ-111): the hub links all five cards. Proof: run unit | ✓ links every hub card to its detail page
- C12 (REQ-112): the stepper script is allowed on every detail route. Proof: run unit | ✓ allows the stage stepper on every published detail route
- C13 (REQ-113): title, description, canonical, hreflang and OG image per page. Proof: run unit | ✓ gives each detail page its own head metadata
- C14 (REQ-114): sitemap, route pairs and OG list include every detail page. Proof: run unit | ✓ lists every detail page in sitemap, route pairs and og pages
- C15 (REQ-115): Service and FAQPage JSON-LD per page. Proof: run unit | ✓ emits Service and FAQPage JSON-LD on detail pages
- C16 (REQ-116): machine indexes list the detail pages. Proof: run unit | ✓ lists the detail pages in the machine indexes
- C17 (REQ-117): sections alternate surfaces. Proof: run unit | ✓ alternates surfaces on the new detail pages
- C18 (REQ-118): the Ateliê testimonial shows only on the sites page. Proof: run unit | ✓ shows the store testimonial only on the sites page

---

### Task 1: Extend the detail schema with labels and proofs

**Requirement:** REQ-103, REQ-105
**Files:**
- Modify: `src/lib/sales/catalog-schema.ts`
- Create: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: data
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { serviceSchema } from '../../src/lib/sales/catalog-schema';

const base = {
  slug: 'x', service: 'website', icon: 'lucide:x', title: 'T', summary: 'S', audience: 'A',
  receives: ['a', 'b', 'c'],
};
const detail = {
  hero: { title: 'H', lead: 'L', cta: 'C' },
  fit: [1, 2, 3, 4].map(n => ({ title: `f${n}`, text: 't' })),
  included: [{ title: 'i', text: 't' }],
  underTheHood: ['u'],
  faq: [{ question: 'q', answer: 'a' }],
};

describe('detail schema', () => {
  it('accepts labels and proofs and no longer needs anatomy or addons', () => {
    const parsed = serviceSchema.parse({
      ...base,
      detail: { ...detail, labels: { included: 'I', excluded: 'E', potentialLead: 'P' }, proofs: ['encantos-brincantes'] },
    });
    expect(parsed.detail?.labels?.included).toBe('I');
    expect(parsed.detail?.proofs).toEqual(['encantos-brincantes']);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: Zod requires `anatomy` and `addons` and strips `labels`.

**Step 3: Write minimal implementation**
In `detailSchema`, make `anatomy` and `addons` `.optional()`. Add `labels: z.object({ included: z.string().min(1), excluded: z.string().min(1), potentialLead: z.string().min(1) }).optional()` and `proofs: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(3).optional()`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts tests/sales/catalog.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 2: Read offer-named headings from detail labels

**Requirement:** REQ-103
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/helpers/services-pages-render.ts`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer, copy-reviewer

**Step 1: Write the failing test**
Add `renderDetail(slug, locale)` to `tests/helpers/services-pages-render.ts`, generalising `renderAudit` (it returns `{ status, html }` and builds the URL from the locale base). Then add:
```ts
import { detailFor } from '../../src/lib/sales/catalog';
import { renderAudit, section } from '../helpers/services-pages-render';

describe('offer headings', () => {
  it('reads offer headings from detail labels', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const audit = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)!;
      expect(audit.detail.labels).toBeDefined();
      const html = await renderAudit(locale);
      expect(section(html, 'assessment')).toContain(audit.detail.labels!.included);
      expect(section(html, 'audit-excluded')).toContain(audit.detail.labels!.excluded);
      expect(section(html, 'audit-potential')).toContain(audit.detail.labels!.potentialLead);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: the audit row has no `labels`.

**Step 3: Write minimal implementation**
Move "O que eu verifico no diagnóstico", "O que o diagnóstico não inclui" and the potential lead from `salesCopy().detail` into `detail.labels` of the audit row in both catalogs, with the same strings. In `salesCopy().detail` keep generic fallbacks: "O que entra na primeira fase", "O que não está incluído", and a neutral potential lead (draft D-01; English the same). `ServiceDetail.astro` reads `detail.labels?.included ?? labels.included`, and the same for the other two.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS, and the audit page snapshot unchanged.

**Step 5: Refactor**
Rename the internal section ids `audit-*` only if no test depends on them; otherwise keep them.

### Task 3: Share the proof-card builder

**Requirement:** REQ-105
**Files:**
- Create: `src/lib/sales/proof-cards.ts`
- Modify: `src/components/pages/ServicesPage.astro`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { proofCardsFor } from '../../src/lib/sales/proof-cards';

describe('proof cards', () => {
  it('builds redacted proof cards in the given order', async () => {
    const cards = await proofCardsFor(['operations-console', 'encantos-brincantes'], 'pt-BR');
    expect(cards.map(card => card.slug)).toEqual(['operations-console', 'encantos-brincantes']);
    expect(cards[0].confidential).toBe(true);
    expect(cards[1].href).toBe('/portfolio/encantos-brincantes');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: module `proof-cards` not found.

**Step 3: Write minimal implementation**
Move the builder from `ServicesPage.astro` (lines 29 to 44) into `proofCardsFor(slugs, locale, overrides?)`, where `overrides` carries the hub `tag` and `text` per slug; without overrides use the project's own tag and summary. The hub calls it with `hub.proofs.cases`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS, hub proof tests unchanged.

**Step 5: Refactor**
None.

### Task 4: Render a proof section on detail pages

**Requirement:** REQ-105, REQ-102
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer, a11y-reviewer

**Grill:** G6

**Step 1: Write the failing test**
Render `ServiceDetail` with a fixture service whose `detail.proofs` is `['operations-console', 'encantos-brincantes']`:
```ts
it('renders the proof section from detail proofs', async () => {
  const html = await renderFixture({ proofs: ['operations-console', 'encantos-brincantes'] });
  const proofs = section(html, 'detail-proofs');
  expect(proofs.match(/data-proof-card/g)).toHaveLength(2);
  expect(proofs).not.toMatch(/bragstack|amnesia-claude-code/);
  expect(proofs).toContain('Confidencial');
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: no section `detail-proofs`.

**Step 3: Write minimal implementation**
When `detail.proofs` is set, render `<section aria-labelledby="detail-proofs">` after the exclusions with heading `labels.proofs` ("Provas de trabalho" / "Proof of work") and `<ProofStack proofs={await proofCardsFor(detail.proofs, locale)} headingLevel={3} …/>`. No section when `proofs` is absent, so the audit page does not change.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 5: Show the hero art on detail pages

**Requirement:** REQ-104
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** `tests/__snapshots__/` audit page snapshots gain the art markup; regenerate only those files and check the diff shows only the hero.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev, design)
- Reviewers: a11y-reviewer, visual-reviewer

**Grill:** G1

**Step 1: Write the failing test**
```ts
it('shows the hero art on every detail page', async () => {
  for (const locale of ['pt-BR', 'en'] as const) {
    const hero = section(await renderAudit(locale), 'detail-title');
    expect(hero).toContain('data-hero-art');
    expect(hero).toContain('data-parallax-root');
  }
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: the detail hero has no art.

**Step 3: Write minimal implementation**
Use the hub hero grid of `ServicesPage.astro`: text column (H1, lead, offer facts, CTA) and `<HeroArt {locale} />` on the right from `lg`, hidden from assistive technology as on the hub. Do not change `HeroArt.astro`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 6: Give each service its own closing card

**Requirement:** REQ-108, REQ-107
**Files:**
- Modify: `src/lib/catalog/closing-cta.ts`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: copy-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { closingCta } from '../../src/lib/catalog/closing-cta';

it('gives each service its own closing card', () => {
  for (const service of ['web-product', 'automation', 'ai-governance', 'website'] as const)
    for (const locale of ['pt-BR', 'en'] as const) {
      const card = closingCta(service, locale);
      expect(card.quoteOnly).toBe(true);
      expect(card.quoteService).toBe(service);
      expect(card.text).toMatch(locale === 'en' ? /30 minutes/ : /30 minutos/);
    }
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: no closing card for `web-product`.

**Step 3: Write minimal implementation**
Add the four keys to `ClosingCtaPage` and draft entries (D-01) in pt and English, in the pattern of `AUDIT_PAGE_CTA`. In `ServiceDetail.astro`, pass `page={isAudit ? 'audit' : service.service}`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/catalog --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 7: Allow the stage stepper on every detail route

**Requirement:** REQ-112
**Files:**
- Modify: `tests/helpers/client-scripts.ts`
- Modify: `tests/helpers/client-scripts.test.ts`

**Test changes:** `STAGE_STEPPER_ROUTES` becomes derived data; the named exception comment points to this spec too.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
it('allows the stage stepper on every published detail route', () => {
  for (const slug of detailSlugs('pt-BR')) expect(STAGE_STEPPER_ROUTES.has(`/servicos/${slug}`)).toBe(true);
  for (const slug of detailSlugs('en')) expect(STAGE_STEPPER_ROUTES.has(`/en/services/${slug}`)).toBe(true);
  expect(STAGE_STEPPER_BUDGET_BYTES).toBe(512);
});
```
Use a fixture catalog with one extra published slug so the test fails before the change.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/helpers/client-scripts.test.ts --reporter=verbose`
Expected: FAIL: the set holds only the audit routes.

**Step 3: Write minimal implementation**
Build `STAGE_STEPPER_ROUTES` from `detailSlugs` and the two sales bases.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/helpers --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 8: Publish Sistemas web

**Requirement:** REQ-101, REQ-102, REQ-106, REQ-109, REQ-110
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** `tests/sales/services-pages.test.ts` uses `sistemas-web` as its 404 example; switch that check to a slug that stays unpublished, or to an unknown slug.

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: copy-reviewer (Lex), test-reviewer

**Grill:** G2, G3, G5, G6, G7

**Step 1: Write the failing test**
A table-driven block, reused by Tasks 9 to 11, with one row per service (`[ptSlug, enSlug, service]`):
```ts
const PAGES = [['sistemas-web', 'web-systems', 'web-product']] as const;

describe.each(PAGES)('%s detail page', (pt, en, service) => {
  it('publishes the four new detail pages in both locales', async () => {
    expect((await renderDetail(pt, 'pt-BR')).status).toBe(200);
    expect((await renderDetail(en, 'en')).status).toBe(200);
  });
  it('renders the detail sections in order', async () => {
    const { html } = await renderDetail(pt, 'pt-BR');
    const order = ['detail-title', 'symptoms', 'assessment', 'audit-process', 'audit-stages', 'audit-receives',
      'audit-potential', 'audit-excluded', 'detail-proofs', 'audit-about', 'audit-faq'];
    const positions = order.map(id => html.indexOf(`aria-labelledby="${id}"`));
    expect(positions.every(p => p > 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
  it('starts every workflow with the free 30-minute conversation', () => {
    expect(detailFor(pt)!.detail.workflow![0].points!.join(' ')).toMatch(/30 minutos, sem custo/);
    expect(detailFor(en, 'en')!.detail.workflow![0].points!.join(' ')).toMatch(/30 minutes, at no cost/);
  });
  it('preselects the page service on every quote CTA', async () => {
    const { html } = await renderDetail(pt, 'pt-BR');
    const ctas = html.match(/<button[^>]*commandfor="quote-dialog"[^>]*>/g) ?? [];
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    for (const cta of ctas) expect(cta).toContain(`data-quote-service="${service}"`);
  });
  it('keeps prices and deadlines off the new pages', async () => {
    for (const [slug, locale] of [[pt, 'pt-BR'], [en, 'en']] as const) {
      const text = visibleText((await renderDetail(slug, locale)).html);
      expect(inventedNumbersIn(text)).toEqual([]);
      expect(text).not.toMatch(/R\$|dias úteis|business days/);
    }
  });
  it('keeps the new pages bilingual without Portuguese leakage', async () => {
    const ptDetail = detailFor(pt)!.detail;
    const enDetail = detailFor(en, 'en')!.detail;
    expect(Object.keys(enDetail).sort()).toEqual(Object.keys(ptDetail).sort());
    expect(ptLeftovers((await renderDetail(en, 'en')).html)).toEqual([]);
  });
});
```
Check the quote attribute name in `Button.astro` before writing the assertion.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: `/servicos/sistemas-web` answers 404.

**Step 3: Write minimal implementation**
Fill `detail` and `href` of `sistemas-web` and `web-systems` from SPEC "Proposed Copy / Sistemas web": hero, `fit` (4), `included` (4), `labels`, `workflow` (4 steps with icon, points, summary; first step "30 minutos, sem custo."), `stages` (3 with deliverables), `deliverables` (8), `potential` (3), `excluded` (3), `proofs` (`operations-console`, `seu-atelie-aqui`), `underTheHood` (reuse the audit facts that are not about the diagnosis), `faq` (4). No `offerFacts`. English carries the same facts. Mark both blocks D-01.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 9: Publish IA, dados e automação

**Requirement:** REQ-101, REQ-102, REQ-106, REQ-109, REQ-110
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: copy-reviewer (Lex), test-reviewer

**Grill:** G2, G3, G6, G7

**Step 1: Write the failing test**
Add `['ia-dados-automacao', 'ai-data-automation', 'automation']` to `PAGES`.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: `/servicos/ia-dados-automacao` answers 404.

**Step 3: Write minimal implementation**
Fill `detail` and `href` from SPEC "Proposed Copy / IA, dados e automação", with `proofs` `financial-normalization`, `data-insights-platform`, `job-radar`. Use only the published case text; no figure from the CV that the case pages do not already show.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 10: Publish Governança de IA

**Requirement:** REQ-101, REQ-102, REQ-106, REQ-109, REQ-110
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: copy-reviewer (Lex), test-reviewer

**Grill:** G2, G3, G6, G7

**Step 1: Write the failing test**
Add `['governanca-ia', 'ai-governance', 'ai-governance']` to `PAGES`.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: `/servicos/governanca-ia` answers 404.

**Step 3: Write minimal implementation**
Fill `detail` and `href` from SPEC "Proposed Copy / Governança de IA", with `proofs` `ai-dev-framework`, `forja`. Keep the README targets of the framework out (parent REQ-041).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 11: Publish Sites, blogs e lojas virtuais with its testimonial

**Requirement:** REQ-101, REQ-102, REQ-106, REQ-109, REQ-110, REQ-118
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `src/lib/sales/catalog-schema.ts`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/service-detail-pages.test.ts`

**Test changes:** none

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: copy-reviewer (Lex), test-reviewer

**Grill:** G2, G3, G5, G6, G7

**Step 1: Write the failing test**
Add `['sites-lojas-virtuais', 'websites-stores', 'website']` to `PAGES`, and:
```ts
it('shows the store testimonial only on the sites page', async () => {
  const sites = (await renderDetail('sites-lojas-virtuais', 'pt-BR')).html;
  expect(section(sites, 'detail-proofs')).toContain('data-testimonial');
  for (const slug of ['sistemas-web', 'ia-dados-automacao', 'governanca-ia'])
    expect((await renderDetail(slug, 'pt-BR')).html).not.toContain('data-testimonial');
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: `/servicos/sites-lojas-virtuais` answers 404.

**Step 3: Write minimal implementation**
Add optional `testimonial: z.string()` (a testimonial slug) to `detailSchema`. Fill `detail` and `href` from SPEC "Proposed Copy / Sites", with `proofs` `encantos-brincantes`, `atelie-eh-pique`, `sudadhara` and `testimonial` pointing at the Ateliê testimonial of `proof.ts`. Render it with `Testimonials.astro` inside the proof section. No "5 úteis" (P-09, G5).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 12: Link every hub card to its detail page

**Requirement:** REQ-111
**Files:**
- Modify: `tests/sales/main-services.test.ts`

**Test changes:** the hub tests that expected only the audit to have a detail link now expect five.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
it('links every hub card to its detail page', async () => {
  for (const locale of ['pt-BR', 'en'] as const) {
    const html = await renderHub(locale);
    for (const service of servicesFor(locale)) expect(html).toContain(`href="${service.href}"`);
  }
});
```
Run it on the commit before Task 8 to see it fail; after Tasks 8 to 11 it passes with no source change.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/main-services.test.ts --reporter=verbose`
Expected: FAIL before Tasks 8 to 11: `service.href` is undefined for four services.

**Step 3: Write minimal implementation**
None beyond Tasks 8 to 11. If the card layout needs it, give the four cards the same `detailLabel` link as today.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 13: Derive routes, sitemap and Open Graph pages from detailSlugs

**Requirement:** REQ-113, REQ-114
**Files:**
- Modify: `src/lib/i18n/routes.ts`
- Modify: `src/lib/aeo/sitemap.ts`
- Modify: `src/lib/og/pages.ts`
- Create: `tests/sales/service-detail-seo.test.ts`

**Test changes:** `tests/aeo/sitemap.test.ts` and the OG tests gain the new paths.

**Team:**
- Track: seo
- Implementer: frontend-engineer (skills: dev)
- Reviewers: seo-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
it('lists every detail page in sitemap, route pairs and og pages', async () => {
  const paths = (await ogPages()).map(page => page.path);
  for (const slug of detailSlugs('pt-BR')) {
    const pair = staticCounterpart(`/servicos/${slug}`);
    expect(pair?.en).toBe(`/en/services/${SALES_SLUGS_EN[slug]}`);
    expect(sitemapEntries({ /* existing fixture */ }).map(e => e.path)).toContain(`/servicos/${slug}`);
    expect(paths).toContain(`/servicos/${slug}`);
  }
});
it('gives each detail page its own head metadata', async () => {
  for (const slug of detailSlugs('pt-BR')) {
    const { html } = await renderDetail(slug, 'pt-BR');
    const service = detailFor(slug)!;
    expect(html).toContain(`<title>${service.title}${TITLE_SEPARATOR}Fernando Moreira</title>`);
    expect(html).toContain(`content="${service.detail.hero.lead}"`);
    expect(html).toContain(`rel="canonical" href="https://nandomoreira.dev/servicos/${slug}"`);
    expect(html).toContain(`hreflang="en" href="https://nandomoreira.dev/en/services/${SALES_SLUGS_EN[slug]}"`);
    expect(html).toContain(`/og/servicos/${slug}.png`);
  }
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-seo.test.ts --reporter=verbose`
Expected: FAIL: the route pairs, sitemap and OG list hold only the audit path.

**Step 3: Write minimal implementation**
Replace the hard-coded audit entries with entries mapped from `detailSlugs('pt-BR')` and `SALES_SLUGS_EN`, keeping the audit first. OG title is `service.title`, kicker "Serviços"/"Services", the same `terminal` motif.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/aeo tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 14: Emit FAQPage JSON-LD on detail pages

**Requirement:** REQ-115
**Files:**
- Modify: `src/components/pages/AuditPage.astro`
- Modify: `src/lib/sales/service-ld.ts`
- Modify: `tests/sales/service-detail-seo.test.ts`

**Test changes:** the audit page snapshot gains one JSON-LD script.

**Team:**
- Track: seo
- Implementer: frontend-engineer (skills: dev)
- Reviewers: seo-reviewer

**Step 1: Write the failing test**
```ts
it('emits Service and FAQPage JSON-LD on detail pages', async () => {
  for (const slug of detailSlugs('pt-BR')) {
    const { html } = await renderDetail(slug, 'pt-BR');
    const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([^<]+)<\/script>/g)].map(m => JSON.parse(m[1]));
    expect(blocks.find(b => b['@type'] === 'Service')?.name).toBe(detailFor(slug)!.title);
    const faq = blocks.find(b => b['@type'] === 'FAQPage');
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(detailFor(slug)!.detail.faq.map(f => f.question));
  }
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-seo.test.ts --reporter=verbose`
Expected: FAIL: no FAQPage block.

**Step 3: Write minimal implementation**
Add `faqLd(faq, locale)` to `service-ld.ts` (`Question` with `acceptedAnswer.text`) and emit it in `AuditPage.astro` with `serialiseJsonLd`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/aeo --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 15: List the detail pages in the machine indexes

**Requirement:** REQ-116
**Files:**
- Modify: `src/lib/aeo/llms-txt.ts`
- Modify: `src/lib/aeo/llms-full-txt.ts`
- Modify: `src/lib/aeo/ai-index.ts`
- Modify: `src/lib/aeo/agents-md.ts`
- Modify: `tests/sales/service-detail-seo.test.ts`

**Test changes:** AEO snapshots or fixtures that pin the full text gain a "Services" block.

**Team:**
- Track: seo
- Implementer: frontend-engineer (skills: dev)
- Reviewers: seo-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
it('lists the detail pages in the machine indexes', () => {
  const site = new URL('https://nandomoreira.dev');
  const outputs = [buildLlmsTxt(input), buildLlmsFullTxt(input), JSON.stringify(buildAiIndex(input)), buildAgentsMd(input)];
  for (const service of servicesFor('pt-BR').filter(s => s.href))
    for (const out of outputs) expect(out).toContain(new URL(service.href!, site).href);
});
```
`input` is the fixture the existing AEO tests use.

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-seo.test.ts --reporter=verbose`
Expected: FAIL: no detail URL in the outputs.

**Step 3: Write minimal implementation**
Add a "Services" section to each builder from `servicesFor(locale)` filtered by `href`: title, summary, absolute URL. Use the builder's locale (English builders read the English catalog).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/aeo tests/sales tests/i18n --reporter=verbose`
Expected: PASS

**Step 5: Refactor**
None.

### Task 16: Alternate surfaces and run the regression pass

**Requirement:** REQ-117, REQ-101, REQ-110
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/service-detail-pages.test.ts`
- Modify: `docs/specs/service-detail-pages/STATE.md`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: visual-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
it('alternates surfaces on the new detail pages', async () => {
  const { html } = await renderDetail('sistemas-web', 'pt-BR');
  const surfaces = [...html.matchAll(/<section[^>]*aria-labelledby="([^"]+)"[^>]*class="([^"]*)"/g)]
    .map(m => m[2].includes('bg-surface'));
  for (let i = 1; i < surfaces.length; i++) expect(surfaces[i]).not.toBe(surfaces[i - 1]);
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/service-detail-pages.test.ts --reporter=verbose`
Expected: FAIL: the new proof section breaks the alternation.

**Step 3: Write minimal implementation**
Set the proof section and "Quem faz o trabalho" surfaces so the sequence alternates. Then run `npm run verify` and compare the failures with the baseline list recorded before Task 1. Update `STATE.md` (phase, verify result, open grill answers).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales --reporter=verbose`
Expected: PASS, and `npm run verify` shows only the baseline failures.

**Step 5: Refactor**
None.
