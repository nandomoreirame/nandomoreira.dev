# Plan: Services Hub and Quote Dialog

> **Spec:** docs/specs/services-hub/SPEC.md

**Goal:** Unify all 5 services under `/servicos` and `/en/services`, redirect `contrate.*` to the main host, and embed `<dialog id="quote-dialog">` in `BaseLayout.astro`.
**Depends on:** none
**Architecture:** Pure TypeScript routing and catalog modules in `src/lib/sales/` and `src/lib/hire/` back the server-rendered Astro pages under `/servicos` and `/en/services`. `BaseLayout.astro` renders `QuoteDialog.astro` on every human page, while `SiteControls.astro` syncs `data-quote-service` on button clicks within the client JS budget.
**Tech Stack:** Astro 7 SSR, TypeScript, Zod, Tailwind CSS 4, Vitest
**Lessons applied:** L-001, L-002
**Total Tasks:** 8
**Estimated Complexity:** medium: 4-8

---

## Checks

**Run unit**: `npx vitest run tests/sales tests/api/hire-schema.test.ts tests/i18n/routes.test.ts --reporter=verbose`

- C1 (REQ-001, REQ-002): `/servicos` and `/en/services` render the 7 hub sections inside `BaseLayout`. Proof: run unit | ✓ renders /servicos and /en/services with the 7 hub sections
- C2 (REQ-003): `serviceSchema` and `hireSchema` validate the 5 core services in both locales. Proof: run unit | ✓ offers the 5 core services in order with proving cases
- C3 (REQ-004, REQ-007): `/servicos/auditoria-apps-ia` returns 200 and unpublished slugs return 404. Proof: run unit | ✓ serves the AI app audit sub-page and returns 404 for unpublished slugs
- C4 (REQ-005, REQ-006): `salesRouting` returns 301 for `contrate.*` and legacy `/auditoria-apps-ia` paths. Proof: run unit | ✓ redirects contrate hosts and legacy audit paths with 301
- C5 (REQ-008, REQ-009): `BaseLayout` renders `<dialog id="quote-dialog">` and quote CTAs carry `commandfor="quote-dialog"`. Proof: run unit | ✓ renders quote-dialog in BaseLayout and wires quote CTAs
- C6 (REQ-010): `handleHire` processes quote dialog submissions and redirects with `?orcamento=<outcome>#quote-dialog`. Proof: run unit | ✓ redirects quote dialog submissions with orcamento query and hash

---

### Task 1: Add `ai-governance` to `hireSchema` and update the 5-service catalog

**Requirement:** REQ-003
**Files:**
- Modify: `src/lib/hire/schema.ts`
- Modify: `src/lib/sales/service-labels.ts`
- Modify: `src/lib/sales/catalog-schema.ts`
- Modify: `src/lib/sales/i18n.ts`
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/api/hire-schema.test.ts`
- Modify: `tests/sales/catalog.test.ts`
- Modify: `tests/sales/catalog-en.test.ts`
- Modify: `tests/sales/i18n-slugs.test.ts`

**Test changes:** `tests/sales/catalog.test.ts - update expected services from 6 legacy items to 5 core services`, `tests/sales/catalog-en.test.ts - update English catalog assertions to match the 5 core services`, `tests/sales/i18n-slugs.test.ts - update slug map assertions to the 5 core services`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: business-logic-reviewer, type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { SERVICES } from '../../src/lib/hire/schema';
import { SALES_SERVICES, detailSlugs } from '../../src/lib/sales/catalog';
import { SALES_SERVICES_EN } from '../../src/lib/sales/catalog-en';

describe('5-service catalog', () => {
  it('offers the 5 core services in order with proving cases', () => {
    expect(SERVICES).toContain('ai-governance');
    expect(SALES_SERVICES.map(s => s.service)).toEqual([
      'ai-app-audit',
      'web-product',
      'automation',
      'ai-governance',
      'website',
    ]);
    expect(SALES_SERVICES_EN.map(s => s.service)).toEqual([
      'ai-app-audit',
      'web-product',
      'automation',
      'ai-governance',
      'website',
    ]);
    expect(SALES_SERVICES.slice(1).map(s => s.caseSlug)).toEqual([
      'bragstack',
      'financial-normalization',
      'amnesia-claude-code',
      'encantos-brincantes',
    ]);
    expect(detailSlugs('pt-BR')).toEqual(['auditoria-apps-ia']);
    expect(detailSlugs('en')).toEqual(['ai-app-audit']);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: FAIL with "expected [ 'website', ... ] to deeply equal [ 'ai-app-audit', ... ]"

**Step 3: Write minimal implementation**
Add `'ai-governance'` to `SERVICES` in `src/lib/hire/schema.ts` and add its labels in `src/lib/sales/service-labels.ts`. Extend `serviceSchema` in `src/lib/sales/catalog-schema.ts` with optional `caseSlug` and `href` fields. Update `SALES_SLUGS_EN` in `src/lib/sales/i18n.ts` with the 5 service slug pairs. Replace `SALES_SERVICES` in `src/lib/sales/catalog.ts` and `SALES_SERVICES_EN` in `src/lib/sales/catalog-en.ts` with the 5 core services. Set `href` only on `ai-app-audit`. Update `detailSlugs` to return `['auditoria-apps-ia']` in `pt-BR` and `['ai-app-audit']` in `en`.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/catalog.test.ts tests/sales/catalog-en.test.ts tests/sales/i18n-slugs.test.ts tests/api/hire-schema.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 2: Redirect `contrate.*` and legacy `/auditoria-apps-ia` routes to `/servicos`

**Requirement:** REQ-005, REQ-006
**Files:**
- Modify: `src/lib/i18n/routes.ts`
- Modify: `src/lib/sales/host.ts`
- Modify: `tests/sales/host.test.ts`
- Modify: `tests/sales/host-en.test.ts`
- Modify: `tests/i18n/routes.test.ts`

**Test changes:** `tests/sales/host.test.ts - replace subdomain rewrite expectations with 301 redirects to the main host`, `tests/sales/host-en.test.ts - replace English subdomain rewrite expectations with 301 redirects to the main host`, `tests/i18n/routes.test.ts - update audit route pair to /servicos/auditoria-apps-ia and /en/services/ai-app-audit`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: business-logic-reviewer, security-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { salesPath, salesRouting, salesUrl } from '../../src/lib/sales/host';

describe('sales host retirement and audit redirects', () => {
  it('redirects contrate hosts and legacy audit paths with 301', () => {
    expect(salesRouting(new URL('https://contrate.nandomoreira.dev/'))).toEqual({
      redirect: 'https://nandomoreira.dev/servicos',
    });
    expect(salesRouting(new URL('https://contrate.nandomoreira.dev/en'))).toEqual({
      redirect: 'https://nandomoreira.dev/en/services',
    });
    expect(salesRouting(new URL('https://contrate.nandomoreira.dev/site-institucional?envio=ok'))).toEqual({
      redirect: 'https://nandomoreira.dev/servicos?envio=ok',
    });
    expect(salesRouting(new URL('https://nandomoreira.dev/auditoria-apps-ia'))).toEqual({
      redirect: '/servicos/auditoria-apps-ia',
    });
    expect(salesRouting(new URL('https://nandomoreira.dev/en/ai-app-audit'))).toEqual({
      redirect: '/en/services/ai-app-audit',
    });
    expect(salesPath('auditoria-apps-ia', false, 'pt-BR')).toBe('/servicos/auditoria-apps-ia');
    expect(salesUrl('ai-app-audit', false, 'en')).toBe('https://nandomoreira.dev/en/services/ai-app-audit');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/host.test.ts --reporter=verbose`
Expected: FAIL with "expected { rewrite: '/servicos' } to deeply equal { redirect: 'https://nandomoreira.dev/servicos' }"

**Step 3: Write minimal implementation**
Update `STATIC_ROUTES` in `src/lib/i18n/routes.ts` to pair `/servicos/auditoria-apps-ia` with `/en/services/ai-app-audit`. Set `SALES_HOST_LIVE = false` in `src/lib/sales/host.ts`. Make `salesPath`, `salesUrl`, and `salesLink` resolve on the main host under `/servicos` and `/en/services`. Update `salesRouting` to return HTTP 301 from `/auditoria-apps-ia` to `/servicos/auditoria-apps-ia` and from `/en/ai-app-audit` to `/en/services/ai-app-audit`. Return HTTP 301 from page requests on `contrate.*` to the main host `/servicos` or `/en/services`. Pass `/api/*`, `/go/*`, `/v.gif`, and static assets through unchanged.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/host.test.ts tests/sales/host-en.test.ts tests/i18n/routes.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 3: Serve AI app audit under `/servicos/[slug]` and `/en/services/[slug]`

**Requirement:** REQ-004, REQ-005, REQ-007
**Files:**
- Modify: `src/components/pages/AuditPage.astro`
- Modify: `src/pages/servicos/[slug].astro`
- Modify: `src/pages/en/services/[slug].astro`
- Modify: `src/pages/auditoria-apps-ia.astro`
- Modify: `src/pages/en/ai-app-audit.astro`
- Modify: `tests/sales/detail-page.test.ts`

**Test changes:** `tests/sales/detail-page.test.ts - test /servicos/auditoria-apps-ia and /en/services/ai-app-audit returning 200 and unpublished slugs returning 404`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, `<dev-dir>/references/guards/accessibility.md`, design-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Detail from '../../src/pages/servicos/[slug].astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';

describe('service detail sub-pages', () => {
  it('serves the AI app audit sub-page and returns 404 for unpublished slugs', async () => {
    const container = await AstroContainer.create();
    const ptOk = await container.renderToResponse(Detail, {
      params: { slug: 'auditoria-apps-ia' },
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
    });
    expect(ptOk.status).toBe(200);
    const ptHtml = await ptOk.text();
    expect(ptHtml).toContain('Auditoria e correção de apps feitas com IA');
    expect(ptHtml).toContain('href="/servicos"');

    const enOk = await container.renderToResponse(EnDetail, {
      params: { slug: 'ai-app-audit' },
      request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
    });
    expect(enOk.status).toBe(200);

    const ptMissing = await container.renderToResponse(Detail, {
      params: { slug: 'site-institucional' },
      request: new Request('https://nandomoreira.dev/servicos/site-institucional'),
    });
    expect(ptMissing.status).toBe(404);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/detail-page.test.ts --reporter=verbose`
Expected: FAIL with "expected 404 to be 200"

**Step 3: Write minimal implementation**
Add a breadcrumb link to `routeFor('/servicos', locale)` and a `serviceLd` JSON-LD script in `src/components/pages/AuditPage.astro`. Update `src/pages/servicos/[slug].astro` to render `<AuditPage />` for `auditoria-apps-ia`. Return HTTP 404 for any other slug. Update `src/pages/en/services/[slug].astro` to render `<AuditPage locale="en" />` for `ai-app-audit`. Return HTTP 404 for any other English slug. Update `src/pages/auditoria-apps-ia.astro` and `src/pages/en/ai-app-audit.astro` to return HTTP 301 to the new sub-page paths.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/detail-page.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 4: Support quote dialog submissions and `?orcamento=` redirects in `/api/hire`

**Requirement:** REQ-010
**Files:**
- Modify: `src/lib/sales/form.ts`
- Modify: `src/lib/hire/form.ts`
- Modify: `src/lib/hire/handler.ts`
- Modify: `src/emails/thank-you.tsx`
- Modify: `tests/sales/form.test.ts`
- Modify: `tests/sales/form-en.test.ts`
- Modify: `tests/emails/thank-you.test.ts`

**Test changes:** `tests/sales/form.test.ts - update expected redirect locations to use ?orcamento=<outcome>#quote-dialog on main-site paths`, `tests/sales/form-en.test.ts - update English form redirect expectations to ?orcamento=<outcome>#quote-dialog`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: business-logic-reviewer, security-reviewer, type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { handleHire } from '../../src/lib/hire/handler';
import { quoteOriginOf } from '../../src/lib/sales/form';

describe('quote dialog form handling', () => {
  it('redirects quote dialog submissions with orcamento query and hash', async () => {
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=/portfolio'))).toBe('/portfolio');
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=//evil.com'))).toBe('/servicos');

    const response = await handleHire(
      new Request('https://nandomoreira.dev/api/hire?modal=orcamento&origem=/servicos/auditoria-apps-ia', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          nome: 'Ada',
          contato: '11 91234-5678',
          servico: 'ai-app-audit',
          mensagem: '',
        }).toString(),
      }),
      {
        store: { save: async () => 'doc-1', markNotified: async () => undefined },
        notifier: { send: async () => undefined },
        limiter: { check: () => true, size: () => 0 },
        now: () => new Date('2026-11-18T12:00:00Z'),
      },
    );
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/servicos/auditoria-apps-ia?orcamento=ok#quote-dialog');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/form.test.ts --reporter=verbose`
Expected: FAIL with "quoteOriginOf is not a function"

**Step 3: Write minimal implementation**
Add `quoteOriginOf(url: URL, en: boolean = EN_PUBLISHED)` in `src/lib/sales/form.ts`. Accept `modal=orcamento` or legacy sales origin tokens. Require `origem` to start with a single `/` and fall back to `/servicos` or `/en/services`. Add `quoteRedirect(outcome: FormOutcome, base = '/servicos')` in `src/lib/hire/form.ts` returning HTTP 303 with `?orcamento=${outcome}#quote-dialog`. Update `handleHire` in `src/lib/hire/handler.ts` to call `quoteRedirect` when `quoteOriginOf` returns a path. Update `src/emails/thank-you.tsx` footer copy to `nandomoreira.dev/servicos`.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/form.test.ts tests/sales/form-en.test.ts tests/emails/thank-you.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 5: Create `QuoteDialog.astro`, mount in `BaseLayout.astro`, and wire CTAs

**Requirement:** REQ-008, REQ-009
**Files:**
- Create: `src/components/sales/QuoteDialog.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/components/layout/SiteControls.astro`
- Modify: `src/components/sales/SalesCta.astro`
- Modify: `src/components/catalog/ClosingCta.astro`
- Modify: `src/components/pages/AuditPage.astro`
- Create: `tests/sales/quote-dialog.test.ts`
- Modify: `tests/catalog/closing-cta.test.ts`

**Test changes:** `tests/catalog/closing-cta.test.ts - update portfolio and sobre closing CTA assertions to expect quote-dialog button alongside or replacing direct navigation`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, `<dev-dir>/references/guards/accessibility.md`, design-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import HomePage from '../../src/components/pages/HomePage.astro';
import AuditPage from '../../src/components/pages/AuditPage.astro';

describe('global QuoteDialog and CTA triggers', () => {
  it('renders quote-dialog in BaseLayout and wires quote CTAs', async () => {
    const container = await AstroContainer.create();
    const homeHtml = await container.renderToString(HomePage, {
      request: new Request('https://nandomoreira.dev/'),
    });
    expect(homeHtml).toContain('id="quote-dialog"');
    expect(homeHtml).toContain('command="show-modal"');
    expect(homeHtml).toContain('commandfor="quote-dialog"');

    const reopenedHtml = await container.renderToString(AuditPage, {
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia?orcamento=ok'),
    });
    expect(reopenedHtml).toMatch(/<dialog[^>]*id="quote-dialog"[^>]*open/);
    expect(reopenedHtml).toContain('data-quote-service="ai-app-audit"');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/quote-dialog.test.ts --reporter=verbose`
Expected: FAIL with "expected ... to contain 'id=\"quote-dialog\"'"

**Step 3: Write minimal implementation**
Create `src/components/sales/QuoteDialog.astro` with `<dialog id="quote-dialog">` and the quote form fields from `SalesContact.astro`. Read `Astro.url.searchParams.get('orcamento')` to auto-open the dialog with `salesOutcomeMessage`. Post the form to `/api/hire?modal=orcamento&origem=${encodeURIComponent(currentPath)}`. Mount `<QuoteDialog locale={locale} currentPath={switcherHumanPath} />` in `src/layouts/BaseLayout.astro` when `view !== 'ai'`. Add a delegated click listener in `src/components/layout/SiteControls.astro` that reads `data-quote-service` and selects that value in `#vendas-servico`. Update `SalesCta.astro`, `AuditPage.astro`, and `ClosingCta.astro` to open `quote-dialog` via `command="show-modal" commandfor="quote-dialog"`.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/quote-dialog.test.ts tests/catalog/closing-cta.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 6: Restructure `ServicesPage.astro` and hub copy in `pt-BR` and `en`

**Requirement:** REQ-001, REQ-002
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `src/lib/sales/ui.ts`
- Modify: `src/components/pages/ServicesPage.astro`
- Modify: `src/pages/servicos/index.astro`
- Modify: `src/pages/en/services/index.astro`
- Modify: `tests/sales/main-services.test.ts`
- Modify: `tests/sales/copy.test.ts`
- Modify: `tests/sales/copy-en.test.ts`

**Test changes:** `tests/sales/main-services.test.ts - replace 11-section small-business landing assertions with the 7 hub sections and quote-dialog triggers`, `tests/sales/copy.test.ts - update copy structure assertions for the new services hub`, `tests/sales/copy-en.test.ts - update English copy assertions for the new services hub`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, `<dev-dir>/references/guards/accessibility.md`, design-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/pages/servicos/index.astro';
import EnglishServices from '../../src/pages/en/services/index.astro';
import { ptLeftovers } from '../helpers/pt-leftovers';

describe('Services hub page', () => {
  it('renders /servicos and /en/services with the 7 hub sections', async () => {
    const container = await AstroContainer.create();
    const ptHtml = await container.renderToString(Services, {
      request: new Request('https://nandomoreira.dev/servicos'),
    });
    const order = [
      'hero-title',
      'destaque-auditoria-title',
      'servicos-title',
      'metodo-title',
      'provas-title',
      'duvidas-title',
      'orcamento-heading',
    ];
    const positions = order.map(id => ptHtml.indexOf(`id="${id}"`));
    expect(positions.every(p => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(ptHtml).toContain('href="/servicos/auditoria-apps-ia"');
    expect(ptHtml).toContain('commandfor="quote-dialog"');
    expect(ptHtml).toContain('/portfolio/bragstack');
    expect(ptHtml).toContain('/portfolio/financial-normalization');
    expect(ptHtml).toContain('/lab/amnesia-claude-code');
    expect(ptHtml).toContain('/portfolio/encantos-brincantes');

    const enHtml = await container.renderToString(EnglishServices, {
      request: new Request('https://nandomoreira.dev/en/services'),
    });
    expect(enHtml).toContain('href="/en/services/ai-app-audit"');
    expect(ptLeftovers(enHtml)).toEqual([]);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/main-services.test.ts --reporter=verbose`
Expected: FAIL with "expected false to be true" (missing `destaque-auditoria-title` and `metodo-title`)

**Step 3: Write minimal implementation**
Update `src/lib/sales/copy.ts`, `src/lib/sales/copy-en.ts`, and `src/lib/sales/ui.ts` with the 7-section services hub copy. Update `src/components/pages/ServicesPage.astro` to render the 7 sections in order inside `BaseLayout.astro`. Use `command="show-modal" commandfor="quote-dialog"` on quote buttons and link the featured audit card to `/servicos/auditoria-apps-ia`. Update `src/pages/servicos/index.astro` and `src/pages/en/services/index.astro` to render `<ServicesPage />` unconditionally.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/main-services.test.ts tests/sales/copy.test.ts tests/sales/copy-en.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 7: Update `LiveBar`, home `Services`, sitemap, OG pages, and search indexes, and remove dead subdomain files

**Requirement:** REQ-011
**Files:**
- Modify: `src/components/layout/LiveBar.astro`
- Modify: `src/components/home/Services.astro`
- Modify: `src/lib/aeo/sitemap.ts`
- Modify: `src/lib/og/pages.ts`
- Modify: `src/pages/search.json.ts`
- Modify: `src/pages/en/search.json.ts`
- Modify: `src/layouts/SalesLayout.astro`
- Modify: `src/components/pages/SalesLandingPage.astro`
- Modify: `src/components/pages/SalesDetailPage.astro`
- Modify: `tests/layout/live-bar.test.ts`
- Modify: `tests/i18n/live-bar-en.test.ts`
- Modify: `tests/sales/entry-links.test.ts`
- Modify: `tests/sales/seo-entries.test.ts`
- Modify: `tests/sales/search-services.test.ts`

**Test changes:** `tests/layout/live-bar.test.ts - expect /servicos and /servicos/auditoria-apps-ia in LiveBar`, `tests/i18n/live-bar-en.test.ts - expect /en/services and /en/services/ai-app-audit in English LiveBar`, `tests/sales/entry-links.test.ts - expect /servicos/auditoria-apps-ia and /en/services/ai-app-audit on home Services`, `tests/sales/seo-entries.test.ts - expect /servicos and /servicos/auditoria-apps-ia in sitemap and OG pages`, `tests/sales/search-services.test.ts - expect main-host /servicos/auditoria-apps-ia in search index`

The retired sales layout and landing tests are replaced by hub route coverage.

- **Test changes:** `tests/sales/landing-page.test.ts`, `tests/sales/layout.test.ts`, `tests/sales/layout-en.test.ts`, `tests/sales/pages-en.test.ts` cover removed entry points. Use `tests/sales/main-services.test.ts`, `tests/sales/detail-page.test.ts`, and `tests/sales/host.test.ts` for their replacements.
- **Test changes:** Deleted `tests/sales/floating-actions.test.ts` with `FloatingActions.astro` (hub uses BaseLayout corner stack). `tests/search/palette-markup.test.ts` had sales-layout assertions. Test the controls and palette on the hub in `tests/sales/main-services.test.ts`.
- **Test changes:** `tests/sales/review-copy-en.test.ts` had a legacy detail link assertion. Test the localized case link and audit destination in `tests/sales/main-services.test.ts`.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { sitemapEntries } from '../../src/lib/aeo/sitemap';
import { ogPages } from '../../src/lib/og/pages';

describe('updated service URLs across sitemap, OG and search', () => {
  it('lists /servicos and /servicos/auditoria-apps-ia on the main host', async () => {
    const paths = sitemapEntries({ projects: [], enLive: true }).map(e => e.path);
    expect(paths).toContain('/servicos');
    expect(paths).toContain('/servicos/auditoria-apps-ia');
    expect(paths).toContain('/en/services');
    expect(paths).toContain('/en/services/ai-app-audit');
    expect(paths).not.toContain('/auditoria-apps-ia');
    expect(paths).not.toContain('/servicos/site-institucional');

    const keys = (await ogPages()).map(p => p.key);
    expect(keys).toContain('servicos');
    expect(keys).toContain('servicos/auditoria-apps-ia');
    expect(keys).not.toContain('auditoria-apps-ia');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/sales/seo-entries.test.ts --reporter=verbose`
Expected: FAIL with "expected [ '/', ... ] to contain '/servicos/auditoria-apps-ia'"

**Step 3: Write minimal implementation**
Update `LiveBar.astro` and `src/components/home/Services.astro` to use `routeFor('/servicos', locale)` and `routeFor('/servicos/auditoria-apps-ia', locale)`. Update `src/lib/aeo/sitemap.ts` to include `/servicos/auditoria-apps-ia` instead of `/auditoria-apps-ia` and omit legacy sales detail paths. Update `src/lib/og/pages.ts` to generate OG cards for `/servicos/auditoria-apps-ia` and `/en/services/ai-app-audit` instead of `/auditoria-apps-ia`, `/en/ai-app-audit`, and legacy `detailSlugs`. Update `src/pages/search.json.ts` and `src/pages/en/search.json.ts` to index the 5 services with their main-host URLs (`/servicos/auditoria-apps-ia` or `/servicos#servico-<slug>`). Clean up any remaining references to `SalesLayout.astro`, `SalesLandingPage.astro`, and `SalesDetailPage.astro` and update their tests in `tests/sales/`.

**Step 4: Run test to verify it passes**
Run: `npx vitest run tests/sales/seo-entries.test.ts tests/sales/entry-links.test.ts tests/sales/search-services.test.ts tests/layout/live-bar.test.ts tests/i18n/live-bar-en.test.ts --reporter=verbose`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`

---

### Task 8: Update snapshots, build gates, and run full verification

**Requirement:** REQ-012
**Files:**
- Modify: `tests/design-system/no-client-js.build-test.ts`
- Modify: `tests/art/site-controls.test.ts`
- Modify: `tests/__snapshots__/home-services.pt.html`
- Modify: `tests/__snapshots__/home.pt.html`
- Modify: `tests/__snapshots__/about.pt.html`
- Modify: `tests/__snapshots__/contact.pt.html`
- Modify: `tests/__snapshots__/portfolio.pt.html`
- Modify: `tests/__snapshots__/lab.pt.html`
- Modify: `tests/__snapshots__/mcp.pt.html`
- Modify: `tests/__snapshots__/now.pt.html`
- Modify: `tests/__snapshots__/posts.pt.html`
- Modify: `tests/__snapshots__/privacy.pt.html`
- Modify: `tests/__snapshots__/setup.pt.html`
- Modify: `tests/__snapshots__/case-forja.pt.html`
- Modify: `tests/__snapshots__/post-fluxo-rpi.pt.html`

**Test changes:** `tests/design-system/no-client-js.build-test.ts - replace /servicos/site-institucional with /servicos/auditoria-apps-ia in SSR_ROUTES`, `tests/art/site-controls.test.ts - check BaseLayout only since SalesLayout is retired`

**Team:**
- Track: infra
- Implementer: infra-engineer (skills: dev)
- Reviewers: security-reviewer, consequences-reviewer

**Step 1: Write the failing test**
```ts
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('build gate route list', () => {
  it('checks /servicos/auditoria-apps-ia in SSR_ROUTES', () => {
    const source = readFileSync('tests/design-system/no-client-js.build-test.ts', 'utf8');
    expect(source).toContain("'/servicos/auditoria-apps-ia'");
    expect(source).not.toContain("'/servicos/site-institucional'");
  });
});
```

**Step 2: Run test to verify it fails**
Run: `npx vitest run tests/art/site-controls.test.ts --reporter=verbose`
Expected: FAIL with "expected ... to contain '/servicos/auditoria-apps-ia'"

**Step 3: Write minimal implementation**
Replace `'/servicos/site-institucional'` with `'/servicos/auditoria-apps-ia'` in `tests/design-system/no-client-js.build-test.ts`. Update `tests/art/site-controls.test.ts` to assert on `BaseLayout.astro` for the new `SSR_ROUTES` entry. Refresh the HTML snapshots with `npx vitest run -u`. Run `npm run verify` to confirm all gates pass.

**Step 4: Run test to verify it passes**
Run: `npm run verify`
Expected: PASS

**Step 5: Commit**
Run: `/git commit`
