# Plan: Services Pages

> **Spec:** docs/specs/services-pages/SPEC.md

**Goal:** Redesign `/servicos` and `/servicos/auditoria-apps-ia` to sell the diagnosis offer, unify audit copy into `ServiceDetail`, split the H1 from the document title and JSON-LD, and leave a reusable detail template for later service pages.
**Depends on:** none (services-hub is already implemented)
**Architecture:** Zod schemas in `src/lib/sales/catalog-schema.ts` gain optional offer fields. Audit copy moves from `src/lib/audit/offer.ts` onto the audit rows in `catalog.ts` and `catalog-en.ts`. `auditOfferFor` becomes a thin wrapper. `AuditPage.astro` and `ServiceDetail.astro` become one reusable template used by `/servicos/[slug]` and `/en/services/[slug]`. Hub copy stays in `copy.ts` / `copy-en.ts`. Visible figures go through the invented-numbers allowlist. The sticky CTA is CSS only.
**Tech Stack:** Astro 7 SSR, TypeScript, Zod, Tailwind CSS 4, Vitest
**Lessons applied:** none (L-001 and L-002 in `docs/lessons.json` are candidates; still route every visible label through the locale dictionaries and render both locale branches in tests)
**Total Tasks:** 10
**Estimated Complexity:** high: 8-10

---

## Checks

**Run unit**: `./node_modules/.bin/vitest run tests/sales tests/helpers tests/layout/live-bar.test.ts tests/i18n/live-bar-en.test.ts --reporter=verbose`

- C1 (REQ-001): the audit offer validates as `ServiceDetail` on the catalog in both locales, and `auditOfferFor` reads that record. Proof: run unit | ✓ stores the audit offer as ServiceDetail in the catalog
- C2 (REQ-002): the audit page uses `detail.hero.title` as the H1 and `service.title` as the document title and JSON-LD name. Proof: run unit | ✓ splits the audit H1 from the document title and JSON-LD name
- C3 (REQ-003): commercial strings for H1, facts, workflow, stages, and CTAs come from catalog or copy data. Proof: run unit | ✓ reads commercial audit and hub strings from catalog and copy data
- C4 (REQ-004): visible invented-number figures on the hub and audit pages are exact approved texts. Proof: run unit | ✓ allowlists published offer figures and rejects other amounts
- C5 (REQ-005): English hub and audit pages show the same offer fields and do not leak Portuguese. Proof: run unit | ✓ renders English services pages with full offer fields and no Portuguese leakage
- C6 (REQ-006, REQ-008, REQ-016): the audit hero shows facts and a diagnosis CTA that opens `#quote-dialog` with `ai-app-audit`. Proof: run unit | ✓ renders the audit offer hero, stages, and diagnosis quote CTA
- C7 (REQ-007, REQ-010): the audit page shows the data-driven workflow and an FAQ that matches the offer. Proof: run unit | ✓ renders the audit workflow and aligned FAQ
- C8 (REQ-009): the audit page includes a CSS sticky diagnosis CTA and no new client script. Proof: run unit | ✓ renders a CSS sticky diagnosis CTA on the audit page
- C9 (REQ-011): both locale slug routes use one template, and unpublished slugs still return 404. Proof: run unit | ✓ renders published detail pages through one template and 404s unpublished slugs
- C10 (REQ-012, REQ-013, REQ-015): the hub uses the confirmed H1 from P-05, has no shop hero artwork, features a full-width audit offer, and follows the new section order. Proof: run unit | ✓ redesigns the services hub offer and section order
- C11 (REQ-014): hub cards link only when `href` is set and do not look like links otherwise. Proof: run unit | ✓ links hub service cards only when href is set
- C12 (REQ-017): the live bar is visible, leads with the audit offer, and does not promise a five-day shop launch. Proof: run unit | ✓ shows the live bar with the audit offer first
- C13 (REQ-018): the illustrative sample appears only when `showIllustrativeSample` is true, and default page renders omit it. Proof: run unit | ✓ shows the illustrative audit sample only in development

---

### Task 1: Extend `ServiceDetail` for offer fields

**Requirement:** REQ-001
**Files:**
- Modify: `src/lib/sales/catalog-schema.ts`
- Modify: `tests/sales/catalog.test.ts`

**Test changes:** `tests/sales/catalog.test.ts - add a schema unit that accepts audit-like detail without comparison and rejects detail without hero.title`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { serviceSchema } from '../../src/lib/sales/catalog-schema';

const base = {
  slug: 'auditoria-apps-ia',
  service: 'ai-app-audit' as const,
  icon: 'lucide:shield-check',
  title: 'Auditoria e correção de apps feitas com IA',
  summary: 'Diagnóstico do app.',
  audience: 'Quem lançou um app com IA.',
  receives: ['Relatório', 'Prioridades', 'Proposta de correção'],
};

const item = { title: 'Título', text: 'Texto', note: 'Nota' };

describe('ServiceDetail offer fields', () => {
  it('stores the audit offer as ServiceDetail in the catalog', () => {
    const parsed = serviceSchema.parse({
      ...base,
      href: '/servicos/auditoria-apps-ia',
      detail: {
        hero: { title: 'H1 de problema', lead: 'Lead', cta: 'Pedir o diagnóstico do meu app' },
        anatomy: [item, item, item, item],
        fit: [
          { title: 'A', text: 'a' },
          { title: 'B', text: 'b' },
          { title: 'C', text: 'c' },
          { title: 'D', text: 'd' },
        ],
        included: [{ title: 'Relatório', text: 'Com evidências.' }],
        addons: [{ title: 'Correção', text: 'Contrato à parte.' }],
        underTheHood: ['Método visível.'],
        faq: [{ question: 'A correção entra?', answer: 'Não. É contratada à parte.' }],
        workflow: [{ title: 'Conversa', text: '30 minutos, sem custo.' }],
        offerFacts: [{ label: 'A partir de', value: 'R$ 5.900' }],
        excluded: ['Teste de invasão', 'Correção do código'],
        stages: [
          { title: 'Diagnóstico', text: 'Relatório e apresentação.' },
          { title: 'Correção', text: 'Só do que for aprovado.' },
          { title: 'Acompanhamento', text: 'Mensal, opcional.' },
        ],
      },
    });
    expect(parsed.detail?.hero.title).toBe('H1 de problema');
    expect(parsed.detail?.comparison).toBeUndefined();
    expect(parsed.detail?.workflow).toHaveLength(1);
    expect(parsed.detail?.stages).toHaveLength(3);
    expect(() =>
      serviceSchema.parse({
        ...base,
        detail: {
          hero: { lead: 'Lead', cta: 'CTA' },
          anatomy: [item, item, item, item],
          fit: [
            { title: 'A', text: 'a' },
            { title: 'B', text: 'b' },
            { title: 'C', text: 'c' },
            { title: 'D', text: 'd' },
          ],
          included: [{ title: 'A', text: 'a' }],
          addons: [{ title: 'A', text: 'a' }],
          underTheHood: ['x'],
          faq: [{ question: 'Q', answer: 'A' }],
        },
      }),
    ).toThrow(z.ZodError);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: FAIL because `detailSchema` still requires `comparison` and does not know `workflow`, `offerFacts`, `excluded`, or `stages`.

**Step 3: Write minimal implementation**
In `src/lib/sales/catalog-schema.ts`, keep `hero.title` required. Make `comparison` optional. Add optional `workflow` (array of `{ title, text }`), `offerFacts` (array of `{ label, value }`), `excluded` (array of strings), `stages` (array of `{ title, text }`), and `sampleReportHref` (string). Do not add audit content to the catalog yet.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: PASS with `✓ stores the audit offer as ServiceDetail in the catalog`

**Step 5: Commit**
Run: `/git commit`

---

### Task 2: Move the audit offer into the catalog

**Requirement:** REQ-001, REQ-002, REQ-003, REQ-005
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `src/lib/audit/offer.ts`
- Modify: `tests/sales/catalog.test.ts`
- Modify: `tests/sales/catalog-en.test.ts`

**Test changes:** `tests/sales/catalog.test.ts and catalog-en.test.ts - assert detailFor returns the audit offer, hero.title differs from service.title, and auditOfferFor reads the catalog`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: business-logic-reviewer, type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { auditOfferFor } from '../../src/lib/audit/offer';
import { SALES_SERVICES, detailFor } from '../../src/lib/sales/catalog';
import { SALES_SERVICES_EN } from '../../src/lib/sales/catalog-en';

describe('audit catalog source', () => {
  it('stores the audit offer as ServiceDetail in the catalog', () => {
    const pt = detailFor('auditoria-apps-ia');
    const en = detailFor('ai-app-audit', 'en');
    expect(pt?.detail).toBeDefined();
    expect(en?.detail).toBeDefined();
    expect(pt?.title).toBe('Auditoria e correção de apps feitas com IA');
    expect(pt?.detail.hero.title).not.toBe(pt?.title);
    expect(en?.detail.hero.title).not.toBe(en?.title);
    expect(pt?.detail.workflow?.length).toBeGreaterThan(0);
    expect(pt?.detail.stages).toHaveLength(3);
    expect(pt?.detail.excluded?.length).toBeGreaterThan(0);
    expect(pt?.detail.offerFacts?.length).toBeGreaterThan(0);
    expect(auditOfferFor('pt-BR').detail).toEqual(pt?.detail);
    expect(auditOfferFor('en').detail).toEqual(en?.detail);
    expect(SALES_SERVICES[0].detail).toBe(pt?.detail);
    expect(SALES_SERVICES_EN[0].detail).toBe(en?.detail);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: FAIL because `detailFor('auditoria-apps-ia')` is undefined (`SALES_SERVICES[0]` has no `detail`).

**Step 3: Write minimal implementation**
Move `AI_APP_AUDIT_PT.detail` and `AI_APP_AUDIT_EN.detail` onto the audit rows in `catalog.ts` and `catalog-en.ts`. Set `detail.hero.title` to the confirmed H1 in P-06 ("O app funciona. Isso ainda não diz se ele está seguro.") and an English equivalent with the same meaning. Set `detail.hero.lead` from the H1-A2 subtitle in `docs/research/services-pages/HEADLINES.md`. Keep `service.title` as the current service-style title. Add `workflow`, `offerFacts`, `excluded`, and `stages` from `docs/research/services-pricing/DELIVERY-AND-PRICING.md` (sections 1.7 and 5) and the confirmed P-01 to P-04, P-11 labels. Put the published price and timeline in `offerFacts`. Name Lovable, Replit, Cursor, Bolt, v0, and Claude Code as examples, not a closed list. Leave any production sample href unset. Rewrite `auditOfferFor` as a wrapper around `detailFor`. Keep exporting `AI_APP_AUDIT_SERVICE`. Do not hard-code these strings in Astro files.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts tests/sales/catalog-en.test.ts --reporter=verbose`
Expected: PASS with `✓ stores the audit offer as ServiceDetail in the catalog`

**Step 5: Commit**
Run: `/git commit`

---

### Task 3: Allowlist published offer figures

**Requirement:** REQ-004
**Files:**
- Modify: `tests/helpers/invented-numbers.ts`
- Create: `src/lib/sales/approved-offer-texts.ts`
- Create: `tests/sales/approved-offer-texts.test.ts`

**Test changes:** `tests/sales/approved-offer-texts.test.ts - prove approved offer labels are stripped and any other R$ amount still fails`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: test-reviewer, type-safety-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { approvedOfferTexts } from '../../src/lib/sales/approved-offer-texts';
import { inventedNumbersIn } from '../helpers/invented-numbers';

describe('approved offer texts', () => {
  it('allowlists published offer figures and rejects other amounts', () => {
    const texts = approvedOfferTexts();
    expect(texts.length).toBeGreaterThan(0);
    const ptFacts = (detailFor('auditoria-apps-ia')?.detail.offerFacts ?? [])
      .map((fact) => `${fact.label} ${fact.value}`)
      .join(' ');
    const enFacts = (detailFor('ai-app-audit', 'en')?.detail.offerFacts ?? [])
      .map((fact) => `${fact.label} ${fact.value}`)
      .join(' ');
    expect(inventedNumbersIn(ptFacts)).toEqual([]);
    expect(inventedNumbersIn(enFacts)).toEqual([]);
    expect(inventedNumbersIn('A partir de R$ 800')).toContain('brl amount');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/approved-offer-texts.test.ts --reporter=verbose`
Expected: FAIL because `approved-offer-texts.ts` does not exist and current `APPROVED_TEXTS` only includes payment answers.

**Step 3: Write minimal implementation**
Add `src/lib/sales/approved-offer-texts.ts` that collects the exact visible strings from audit `offerFacts` (and any other published offer labels) in both locales. Extend `APPROVED_TEXTS` in `tests/helpers/invented-numbers.ts` with those strings. Do not add a second, hand-copied amount. If the grill later removes the published price, the helper should yield no R$ strings and the page should show the fallback sentence from P-01.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/approved-offer-texts.test.ts --reporter=verbose`
Expected: PASS with `✓ allowlists published offer figures and rejects other amounts`

**Step 5: Commit**
Run: `/git commit`

---

### Task 4: Put hub commercial copy in the locale dictionaries

**Requirement:** REQ-003, REQ-005, REQ-012, REQ-016
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/copy.test.ts`
- Modify: `tests/sales/copy-en.test.ts`

**Test changes:** `tests/sales/copy.test.ts and copy-en.test.ts - assert hub H1, how-it-starts steps, featured diagnosis CTA, and other-service quote verbs come from copy data in both locales`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { describe, expect, it } from 'vitest';
import { salesCopy } from '../../src/lib/sales/copy';

describe('services hub copy data', () => {
  it('reads commercial audit and hub strings from catalog and copy data', () => {
    const pt = salesCopy('pt-BR').hub;
    const en = salesCopy('en').hub;
    expect(pt.hero.title).toBe('App, site ou automação: eu entrego e deixo com você.');
    expect(pt.hero.lead).toContain('começo pelo diagnóstico');
    expect(pt.hero.title).not.toBe(en.hero.title);
    expect(pt.featured.cta.toLowerCase()).not.toContain('orçamento');
    expect(pt.services.quote.toLowerCase()).toContain('orçamento');
    expect(pt.method.steps.length).toBeGreaterThan(0);
    expect(en.hero.title).not.toMatch(/[áéíóúãõçÁÉÍÓÚÃÕÇ]/);
    expect(en.featured.cta.toLowerCase()).not.toContain('orçamento');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts --reporter=verbose`
Expected: FAIL because `hub.hero.title` is still the method-led headline, not the confirmed P-05 H1, and `hub.featured.cta` is still "Conhecer a auditoria".

**Step 3: Write minimal implementation**
Update `hub` copy in `copy.ts` and `copy-en.ts` from the confirmed P-05 H1 and lead (HEADLINES.md H1-H2), P-09, and the Lex review for CTA verbs and the "How it starts" steps (conversation, proposal, access, delivery). Keep other-service quote verbs as request-a-quote, not diagnosis. English strings must carry the same meaning, not leftover Portuguese. Update existing copy tests that still expect the old headlines. Do not remove `HeroArt` yet.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts tests/sales/copy-en.test.ts --reporter=verbose`
Expected: PASS with `✓ reads commercial audit and hub strings from catalog and copy data`

**Step 5: Commit**
Run: `/git commit`

---

### Task 5: Render the audit page from the reusable template

**Requirement:** REQ-002, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-016
**Files:**
- Modify: `src/components/pages/AuditPage.astro`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `src/pages/servicos/[slug].astro`
- Modify: `src/pages/en/services/[slug].astro`
- Modify: `tests/sales/detail-page.test.ts`
- Create: `tests/sales/services-pages.test.ts`

**Test changes:** `tests/sales/detail-page.test.ts - keep 200/404/301 contracts and assert the title split; tests/sales/services-pages.test.ts - assert hero facts, stages, workflow, FAQ, sticky CTA, and quote wiring in both locales`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { TITLE_SEPARATOR } from '../../src/lib/seo/meta';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import EnDetail from '../../src/pages/en/services/[slug].astro';
import Detail from '../../src/pages/servicos/[slug].astro';

const render = async (component: typeof Detail, url: string, slug: string) => {
  const response = await (await AstroContainer.create()).renderToResponse(component, {
    params: { slug },
    request: new Request(url),
  });
  return { status: response.status, html: await response.text() };
};

describe('audit detail page offer', () => {
  it('splits the audit H1 from the document title and JSON-LD name', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toContain(`<h1`);
    expect(html).toContain(pt.detail.hero.title);
    expect(html).toContain(`<title>`);
    expect(html).toContain(`${pt.title}${TITLE_SEPARATOR}Fernando Moreira`);
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain(`"name":"${pt.title}"`);
    expect(html).not.toContain('Voltar para serviços');
    expect(html).not.toMatch(/aria-label="Trilha/);
  });

  it('renders the audit offer hero, stages, and diagnosis quote CTA', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    for (const fact of pt.detail.offerFacts ?? []) {
      expect(html).toContain(fact.value);
    }
    for (const stage of pt.detail.stages ?? []) {
      expect(html).toContain(stage.title);
    }
    for (const item of pt.detail.excluded ?? []) {
      expect(html).toContain(item);
    }
    expect(html).toContain(pt.detail.hero.cta);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(html).toMatch(/data-quote-service="ai-app-audit"|quoteService="ai-app-audit"/);
    expect(inventedNumbersIn(visibleText(html))).toEqual([]);
  });

  it('renders the audit workflow and aligned FAQ', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toMatch(/Como vai funcionar|How it works/i);
    for (const step of pt.detail.workflow ?? []) {
      expect(html).toContain(step.title);
    }
    for (const item of pt.detail.faq) {
      expect(html).toContain(item.question);
      expect(html).toContain(item.answer);
    }
  });

  it('renders a CSS sticky diagnosis CTA on the audit page', async () => {
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toMatch(/sticky/);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(html).not.toMatch(/src="\/src\/components\/layout\/SiteControls/);
  });

  it('renders published detail pages through one template and 404s unpublished slugs', async () => {
    const { status: ok } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    const { status: enOk } = await render(EnDetail, 'https://nandomoreira.dev/en/services/ai-app-audit', 'ai-app-audit');
    const { status: missing } = await render(Detail, 'https://nandomoreira.dev/servicos/produtos-web', 'produtos-web');
    expect(ok).toBe(200);
    expect(enOk).toBe(200);
    expect(missing).toBe(404);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts --reporter=verbose`
Expected: FAIL because `AuditPage` still uses one `title` for the H1 and the document title, and it does not render workflow, stages, offer facts, or a sticky CTA.

**Step 3: Write minimal implementation**
Point `[slug].astro` at a reusable template that loads `detailFor(slug, locale)`. Reuse and extend `ServiceDetail.astro` or `AuditPage.astro`, but keep a single component tree for any published service. Use `service.title` in `BaseLayout` and `serviceLd({ name: service.title })`. Use `detail.hero.title` as the only H1. Render offer facts, stages, exclusions, workflow ("Como vai funcionar" / English equivalent from the locale dictionary), and the FAQ. Wire diagnosis CTAs to `#quote-dialog` with `quoteService={service.service}`. Add a sticky CTA with CSS (`sticky`, safe-area padding, 44px minimum height). Do not add a breadcrumb. Do not edit `SiteControls.astro`. Render a reserved sample-report slot (for example `data-sample-report`), but do not fill it with the illustrative sample in this task; Task 8 adds the dev-only content. Prefer existing pieces such as `StepsTimeline`, `FaqList`, and `Button`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts tests/sales/detail-page.test.ts --reporter=verbose`
Expected: PASS with the new proofs and the existing 200/404/301 tests.

**Step 5: Commit**
Run: `/git commit`

---

### Task 6: Redesign the services hub

**Requirement:** REQ-012, REQ-013, REQ-014, REQ-015, REQ-016
**Files:**
- Modify: `src/components/pages/ServicesPage.astro`
- Modify: `tests/sales/services-pages.test.ts`
- Modify: `tests/sales/main-services.test.ts`

**Test changes:** `tests/sales/services-pages.test.ts - assert hub H1, no shop hero art, full-width audit offer, section order, card link rules, and quote verbs; update main-services tests that still expect the old layout`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { servicesFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import Services from '../../src/pages/servicos/index.astro';

const htmlOf = async () => {
  const response = await (await AstroContainer.create()).renderToResponse(Services, {
    request: new Request('https://nandomoreira.dev/servicos'),
  });
  return response.text();
};

describe('services hub redesign', () => {
  it('redesigns the services hub offer and section order', async () => {
    const html = await htmlOf();
    const hub = salesCopy('pt-BR').hub;
    expect(html).toContain(hub.hero.title);
    expect(html).not.toMatch(/HeroArt|hero-art|hero-scenery/i);
    const order = ['hero-title', 'destaque-auditoria-title', 'servicos-title', 'metodo-title', 'provas-title', 'orcamento-heading'].map(
      (id) => html.indexOf(`id="${id}"`),
    );
    expect(order.every((index) => index >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain(hub.featured.cta);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(inventedNumbersIn(visibleText(html))).toEqual([]);
  });

  it('links hub service cards only when href is set', async () => {
    const html = await htmlOf();
    const [audit, ...others] = servicesFor('pt-BR');
    expect(html).toContain(`href="${audit.href}"`);
    for (const service of others) {
      expect(service.href).toBeUndefined();
      expect(html).not.toMatch(new RegExp(`href="/servicos/${service.slug}"`));
    }
    expect(html).not.toMatch(/<a[^>]+id="[^"]*produtos-web/);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts --reporter=verbose`
Expected: FAIL because the hub still renders `HeroArt` and the featured audit is not a full-width offer with diagnosis facts.

**Step 3: Write minimal implementation**
Rewrite `ServicesPage.astro` to the section order in REQ-015. Drop `HeroArt` from this page. Make the audit block full width, with offer facts, the diagnosis CTA (quote dialog, `ai-app-audit`), and the existing detail link. Keep the other four services as non-link cards with the quote CTA and no link hover. Use copy data for all visible strings. Do not flip `SHOW_DETAIL_LINKS`. Update any hub tests that still expect the shop artwork or the old method-led H1.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts tests/sales/main-services.test.ts --reporter=verbose`
Expected: PASS with `✓ redesigns the services hub offer and section order` and `✓ links hub service cards only when href is set`

**Step 5: Commit**
Run: `/git commit`

---

### Task 7: Prove English parity on the rendered pages

**Requirement:** REQ-005
**Files:**
- Modify: `tests/sales/services-pages.test.ts`
- Modify: `tests/sales/components-en.test.ts`
- Modify: `tests/i18n` snapshots that cover services copy, if they fail after the new strings

**Test changes:** `tests/sales/services-pages.test.ts - render /en/services and /en/services/ai-app-audit and assert English fields plus no Portuguese leakage`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import EnServices from '../../src/pages/en/services/index.astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';

describe('services pages i18n', () => {
  it('renders English services pages with full offer fields and no Portuguese leakage', async () => {
    const container = await AstroContainer.create();
    const hubHtml = await (
      await container.renderToResponse(EnServices, {
        request: new Request('https://nandomoreira.dev/en/services'),
      })
    ).text();
    const auditHtml = await (
      await container.renderToResponse(EnDetail, {
        params: { slug: 'ai-app-audit' },
        request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
      })
    ).text();
    const hub = salesCopy('en').hub;
    const audit = detailFor('ai-app-audit', 'en')!;
    expect(hubHtml).toContain(hub.hero.title);
    expect(hubHtml).toContain(hub.featured.cta);
    expect(auditHtml).toContain(audit.detail.hero.title);
    expect(auditHtml).toContain(audit.detail.hero.cta);
    for (const step of audit.detail.workflow ?? []) {
      expect(auditHtml).toContain(step.title);
    }
    expect(`${hubHtml}${auditHtml}`).not.toMatch(/Pedir orçamento|Como vai funcionar|A partir de R\$/);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts --reporter=verbose`
Expected: FAIL if English copy or rendered markup still contains Portuguese offer phrases, or if workflow/CTA strings are missing on the English audit page.

**Step 3: Write minimal implementation**
Fill any missing English fields in `catalog-en.ts` and `copy-en.ts`. Fix markup that hard-codes Portuguese section titles. Update i18n snapshots that cover these pages. Do not mark a snapshot change as success unless the rendered English page also passes this test.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts tests/sales/components-en.test.ts tests/sales/copy-en.test.ts tests/sales/catalog-en.test.ts --reporter=verbose`
Expected: PASS with `✓ renders English services pages with full offer fields and no Portuguese leakage`

**Step 5: Commit**
Run: `/git commit`

---

### Task 8: Show the illustrative sample only in development

**Requirement:** REQ-018
**Files:**
- Create: `src/lib/sales/illustrative-sample.ts`
- Create: `tests/sales/illustrative-sample.test.ts`
- Modify: `src/components/pages/AuditPage.astro`
- Modify: `src/components/pages/ServicesPage.astro`
- Modify: `tests/sales/services-pages.test.ts`

**Test changes:** `tests/sales/illustrative-sample.test.ts - unit-test showIllustrativeSample against development, production, and test env; tests/sales/services-pages.test.ts - default renders omit the sample and keep the reserved slot`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer, type-safety-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { showIllustrativeSample } from '../../src/lib/sales/illustrative-sample';
import Detail from '../../src/pages/servicos/[slug].astro';
import Services from '../../src/pages/servicos/index.astro';

describe('illustrative audit sample', () => {
  it('shows the illustrative audit sample only in development', async () => {
    expect(showIllustrativeSample({ DEV: true, MODE: 'development' })).toBe(true);
    expect(showIllustrativeSample({ DEV: false, MODE: 'production' })).toBe(false);
    expect(showIllustrativeSample({ DEV: true, MODE: 'test' })).toBe(false);
    expect(showIllustrativeSample({ DEV: false, MODE: 'staging' })).toBe(true);

    const container = await AstroContainer.create();
    const audit = await (
      await container.renderToResponse(Detail, {
        params: { slug: 'auditoria-apps-ia' },
        request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
      })
    ).text();
    const hub = await (
      await container.renderToResponse(Services, {
        request: new Request('https://nandomoreira.dev/servicos'),
      })
    ).text();
    expect(audit).toMatch(/data-sample-report/);
    expect(hub).toMatch(/data-sample-report/);
    expect(audit).not.toMatch(/ilustrativo|illustrative/i);
    expect(hub).not.toMatch(/ilustrativo|illustrative/i);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/illustrative-sample.test.ts --reporter=verbose`
Expected: FAIL because `showIllustrativeSample` does not exist and the pages have no reserved sample slot.

**Step 3: Write minimal implementation**
Add `showIllustrativeSample` in `src/lib/sales/illustrative-sample.ts` with the same rule as `showDrafts` in `src/lib/content/posts.ts`: true when `env.DEV && env.MODE === 'development'`, or when `env.MODE === 'staging'`. Use it in the hub featured audit block and on the audit page. Keep a reserved slot (`data-sample-report`) in every environment. Fill the slot with a fictional sample only when the helper is true, and label that sample "ilustrativo" / "illustrative". Do not include unpublished R$ figures or extra percentages in the sample. Default Vitest renders use `MODE=test`, so they must show the empty slot. Add a unit assertion that a development env would include the labeled sample (test the helper and a small render helper, or a prop the page can receive in tests). Do not edit `SiteControls.astro` or `src/styles/global.css`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/illustrative-sample.test.ts tests/sales/services-pages.test.ts --reporter=verbose`
Expected: PASS with `✓ shows the illustrative audit sample only in development`

**Step 5: Commit**
Run: `/git commit`

---

### Task 9: Lead the live bar with the audit offer

**Requirement:** REQ-017
**Files:**
- Modify: `src/components/layout/LiveBar.astro`
- Modify: `src/lib/i18n/messages/pt-BR.ts`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `tests/layout/live-bar.test.ts`
- Modify: `tests/i18n/live-bar-en.test.ts`

**Test changes:** `tests/layout/live-bar.test.ts and tests/i18n/live-bar-en.test.ts - the strip is visible, the audit offer is first, and the sites line no longer promises a shop in five business days`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import LiveBar from '../../src/components/layout/LiveBar.astro';

describe('LiveBar', () => {
  it('shows the live bar with the audit offer first', async () => {
    const html = await (await AstroContainer.create()).renderToString(LiveBar, {
      request: new Request('https://nandomoreira.dev/'),
    });
    expect(html).toContain('data-live-bar');
    expect(html).not.toMatch(/data-live-bar[^>]*\bhidden\b/);
    const auditAt = html.indexOf('/servicos/auditoria-apps-ia');
    const salesAt = html.indexOf('href="/servicos"');
    expect(auditAt).toBeGreaterThan(-1);
    expect(auditAt).toBeLessThan(salesAt === -1 ? html.length : salesAt);
    expect(html).not.toMatch(/loja no ar em 5 úteis|online store live in 5 business days/i);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/layout/live-bar.test.ts --reporter=verbose`
Expected: FAIL because `LIVE_BAR_VISIBLE` is still false and the first sales CTA is the sites/shops line that promises "5 úteis".

**Step 3: Write minimal implementation**
Set the live bar visible. Put the audit item first, using locale data (update `liveBar.audit` so it sells the diagnosis, not "auditoria e correção" as a single package). If a sites line remains, follow P-09: "5 úteis" only for a landing or institutional site with ready content, never for a shop. Keep availability if it still fits. Update `tests/layout/live-bar.test.ts` and `tests/i18n/live-bar-en.test.ts` that currently expect a hidden strip and the old shop promise. Do not edit `src/styles/global.css` or `SiteControls.astro`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/layout/live-bar.test.ts tests/i18n/live-bar-en.test.ts --reporter=verbose`
Expected: PASS with `✓ shows the live bar with the audit offer first`

**Step 5: Commit**
Run: `/git commit`

---

### Task 10: Confirm both pages still pass the invented-numbers gate

**Requirement:** REQ-004
**Files:**
- Modify: `tests/sales/services-pages.test.ts`
- Modify: `tests/sales/main-services.test.ts`

**Test changes:** `tests/sales/services-pages.test.ts - assert inventedNumbersIn(visibleText(html)) is empty for hub and audit in both locales after the redesign`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer

**Step 1: Write the failing test**
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import Services from '../../src/pages/servicos/index.astro';
import EnServices from '../../src/pages/en/services/index.astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';

describe('services pages invented numbers', () => {
  it('allowlists published offer figures and rejects other amounts', async () => {
    const container = await AstroContainer.create();
    const pages = [
      await (await container.renderToResponse(Services, { request: new Request('https://nandomoreira.dev/servicos') })).text(),
      await (await container.renderToResponse(EnServices, { request: new Request('https://nandomoreira.dev/en/services') })).text(),
      await (
        await container.renderToResponse(Detail, {
          params: { slug: 'auditoria-apps-ia' },
          request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
        })
      ).text(),
      await (
        await container.renderToResponse(EnDetail, {
          params: { slug: 'ai-app-audit' },
          request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
        })
      ).text(),
    ];
    for (const html of pages) {
      expect(inventedNumbersIn(visibleText(html))).toEqual([]);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-pages.test.ts --reporter=verbose`
Expected: FAIL if any rendered page shows an R$ amount or percentage that is not in the approved offer or payment texts.

**Step 3: Write minimal implementation**
Remove or move stray figures into approved data labels. Do not invent new amounts in components. If a test fails on "horas úteis" or a percentage, change the copy data, not the gate. Keep payment terms sourced from `payment.ts`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/helpers tests/layout/live-bar.test.ts tests/i18n/live-bar-en.test.ts --reporter=verbose`
Expected: PASS with `✓ allowlists published offer figures and rejects other amounts` and the earlier services-pages, sample, and live-bar proofs still green. Default page renders must not include illustrative-sample figures.

**Step 5: Commit**
Run: `/git commit`
