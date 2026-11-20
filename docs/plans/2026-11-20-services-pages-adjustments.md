# Plan: Services Pages Adjustments

> **Spec:** docs/specs/services-pages/SPEC.md

**Goal:** Turn the hub "Como começa" and the audit "Como vai funcionar" into real stage flows, add the audit sections "O que você recebe" and "Veja o potencial antes de investir", and show the hub "Provas de trabalho" as four stacking project cards, without removing the hero art or changing the standard closing CTA card.
**Depends on:** 2026-11-19-services-pages
**Architecture:** Optional fields on `ServiceDetail`, `hub.method` and `hub.proofs` carry the new copy in both locales. Two reusable components render the flows: `ProcessColumns` (static columns with arrows) and `StageStepper` (buttons with `aria-expanded`). `DeliverablesList`, `PotentialPillars` and `ProofStack` render the other sections. Styles live in the component `<style>` blocks. The stepper adds one named script exception. The proof stack uses CSS only.
**Tech Stack:** Astro 7 SSR, TypeScript, Zod, Tailwind CSS 4, Vitest, happy-dom
**Lessons applied:** none
**Total Tasks:** 21
**Estimated Complexity:** large: 21 tasks

> **Grill:** answered on 2026-11-20. Fernando chose option A for Q1 to Q8 (`SPEC.md`, Grilling Log rows 15 to 22). The Q4 answer extends the free 30-minute first conversation to every service (A-05).

## Fixed decisions

- Keep the hub hero artwork (SPEC A-01). Keep the standard closing CTA card and the Services-before-Portfolio nav order (A-02, A-03). Task 1 locks them with a test.
- Commit only when Fernando asks. Never push.
- Do not edit `src/styles/global.css`, `src/lib/art/index.ts`, `src/components/layout/SiteControls.astro`, `tests/art/*`, or `src/assets/posts/2026/terminal-noir-desktop.webp`. Call `generateArt` as it is.
- On the author's machine mise shims break `npx`. Use `./node_modules/.bin/vitest` and `/usr/bin/python3`.
- Use no figure beyond the SPEC allowlist: P-01 to P-04, P-12 and ordinals such as "Etapa 01".

## Where each section lives

| Section | Page | Files |
|---------|------|-------|
| "Como começa" (four columns) | Hub `/servicos` and `/en/services` | `ServicesPage.astro`, `ProcessColumns.astro`, data in `copy.ts` and `copy-en.ts` (`hub.method`) |
| "Como vai funcionar" (four columns) | Audit page | `ServiceDetail.astro`, `ProcessColumns.astro`, data in `catalog.ts` and `catalog-en.ts` (`detail.workflow`) |
| "Etapas do trabalho" (stepper) | Audit page | `ServiceDetail.astro`, `StageStepper.astro`, `stage-stepper.ts`, data in `detail.stages` |
| "O que você recebe" | Audit page | `ServiceDetail.astro`, `DeliverablesList.astro`, data in `detail.deliverables` |
| "Veja o potencial antes de investir" | Audit page | `ServiceDetail.astro`, `PotentialPillars.astro`, data in `detail.potential` |
| "Provas de trabalho" (stacking cards) | Hub | `ServicesPage.astro`, `ProofStack.astro`, data in `hub.proofs.cases` and the project collection |

## Findings that shape the plan

- The client script gate in `tests/helpers/client-scripts.ts` rejects any inline script outside its allowlist. The stepper needs one named exception (Task 10, grill Q1 A).
- The sticky CTA test in `tests/sales/services-pages.test.ts` asserts that the `<article>` holds no `<script>`. Task 11 may loosen that one assertion.
- `tests/design-system/motion.test.ts` rejects `display: none` inside a `prefers-reduced-motion: reduce` block. Reduced-motion rules here never hide content.
- Only `bragstack` and `encantos-brincantes` have a screenshot. `financial-normalization` is confidential. `amnesia-claude-code` is a CLI. The cards use generative art (Q6).
- `project.summary` is written for engineers and can trip the numbers gate. The cards use their own copy (Q7).
- The site header is `sticky top-0 z-40`. The proof stack `top` offset clears it.
- Container tests cannot see sticky, scale, or arrow layout. Fernando checks those in a browser.

---

## Checks

**Run unit**: `./node_modules/.bin/vitest run tests/sales tests/helpers tests/catalog tests/layout/live-bar.test.ts tests/i18n/live-bar-en.test.ts tests/design-system/motion.test.ts --reporter=verbose`

- C1 (REQ-021): the hub keeps the interactive hero artwork and the standard closing CTA card. Proof: run unit | ✓ keeps the hero art and the standard closing CTA card
- C2 (REQ-022): process sections show stage columns with a label, an icon, points, a summary, and arrows. Proof: run unit | ✓ renders process columns with labels, points, summaries and arrows
- C3 (REQ-022): the audit workflow renders as process columns. Proof: run unit | ✓ renders the audit workflow as process columns
- C4 (REQ-023): the process columns stack below `lg` with decorative connectors. Proof: run unit | ✓ stacks process columns below lg with decorative connectors
- C5 (REQ-024): the audit stages render as a stepper with an open first stage and linked panels. Proof: run unit | ✓ renders the stage stepper with an open first stage and linked panels
- C6 (REQ-025): a stage button shows one panel and sets `aria-expanded`. Proof: run unit | ✓ shows one panel and sets aria-expanded on activation
- C7 (REQ-026): panels stay open without scripting, and reduced motion removes the transitions. Proof: run unit | ✓ keeps stepper panels open without scripting and removes motion when reduced
- C8 (REQ-027): the stage stepper script is allowed only on the audit pages and within 512 bytes gzip. Proof: run unit | ✓ allows the stage stepper script on the audit pages within budget
- C9 (REQ-028): the audit page lists the deliverables in two columns. Proof: run unit | ✓ renders the deliverables as a two-column list
- C10 (REQ-029): the audit page shows three potential pillars. Proof: run unit | ✓ renders three potential pillars
- C11 (REQ-030): the new sections stay free of invented numbers and Portuguese leakage in English. Proof: run unit | ✓ keeps the new sections free of invented numbers and Portuguese leakage
- C12 (REQ-031): the hub shows proof cards with text, art, and the case link. Proof: run unit | ✓ renders proof cards with text, art and the case link
- C13 (REQ-032): proof cards stack with sticky only when motion is allowed. Proof: run unit | ✓ stacks proof cards with sticky only without reduced motion
- C14 (REQ-033): proof cards fall back to a plain list when motion is reduced or the viewport is narrow. Proof: run unit | ✓ stacks proof cards with sticky only without reduced motion
- C15 (REQ-034): the confidential proof card is redacted and its art is decorative. Proof: run unit | ✓ redacts the confidential proof card and keeps its art decorative
- C16 (REQ-035): the new audit sections follow the confirmed order. Proof: run unit | ✓ places the new audit sections in order and alternates surfaces
- C17 (REQ-035): the hub keeps its section order and ids. Proof: run unit | ✓ keeps the hub section order and shows the new method and proof sections
- C18 (REQ-001): the audit offer validates as `ServiceDetail` in the catalog. Proof: run unit | ✓ stores the audit offer as ServiceDetail in the catalog
- C19 (REQ-002): the audit H1 differs from the document title and JSON-LD name. Proof: run unit | ✓ splits the audit H1 from the document title and JSON-LD name
- C20 (REQ-003): commercial strings come from catalog and copy data. Proof: run unit | ✓ reads commercial audit and hub strings from catalog and copy data
- C21 (REQ-004): published figures use the approved-text allowlist. Proof: run unit | ✓ allowlists published offer figures and rejects other amounts
- C22 (REQ-005): English pages show the same offer fields without Portuguese. Proof: run unit | ✓ renders English services pages with full offer fields and no Portuguese leakage
- C23 (REQ-006, REQ-008, REQ-016): the audit hero, stages, and diagnosis CTA still render. Proof: run unit | ✓ renders the audit offer hero, stages, and diagnosis quote CTA
- C24 (REQ-007, REQ-010): the audit workflow and FAQ still render and match the offer. Proof: run unit | ✓ renders the audit workflow and aligned FAQ
- C25 (REQ-009): the audit page keeps its CSS sticky CTA. Proof: run unit | ✓ renders a CSS sticky diagnosis CTA on the audit page
- C26 (REQ-011): one template serves published pages and unpublished slugs return 404. Proof: run unit | ✓ renders published detail pages through one template and 404s unpublished slugs
- C27 (REQ-012, REQ-013, REQ-015): the hub keeps its H1, featured audit and section order. Proof: run unit | ✓ redesigns the services hub offer and section order
- C28 (REQ-014): hub cards link only when `href` is set. Proof: run unit | ✓ links hub service cards only when href is set
- C29 (REQ-017): the live bar leads with the audit offer. Proof: run unit | ✓ shows the live bar with the audit offer first
- C30 (REQ-018): the illustrative sample shows only in development. Proof: run unit | ✓ shows the illustrative audit sample only in development

---

### Task 1: Lock the manual decisions with a characterization test

**Requirement:** REQ-021
**Files:**
- Create: `tests/helpers/services-pages-render.ts`
- Create: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
// tests/helpers/services-pages-render.ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { Locale } from '../../src/lib/i18n/locale';
import Services from '../../src/pages/servicos/index.astro';
import EnServices from '../../src/pages/en/services/index.astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';

export const renderHub = async (locale: Locale = 'pt-BR'): Promise<string> =>
  (await AstroContainer.create()).renderToString(locale === 'en' ? EnServices : Services, {
    request: new Request(locale === 'en' ? 'https://nandomoreira.dev/en/services' : 'https://nandomoreira.dev/servicos'),
  });

export const renderAudit = async (locale: Locale = 'pt-BR'): Promise<string> => {
  const en = locale === 'en';
  const response = await (await AstroContainer.create()).renderToResponse(en ? EnDetail : Detail, {
    params: { slug: en ? 'ai-app-audit' : 'auditoria-apps-ia' },
    request: new Request(
      en ? 'https://nandomoreira.dev/en/services/ai-app-audit' : 'https://nandomoreira.dev/servicos/auditoria-apps-ia',
    ),
  });
  return response.text();
};

export const section = (html: string, labelledBy: string): string =>
  html.match(new RegExp(`<section[^>]*aria-labelledby="${labelledBy}"[\\s\\S]*?</section>`))?.[0] ?? '';

export const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;

// tests/sales/services-adjustments.test.ts
import { describe, expect, it } from 'vitest';
import { renderHub, section } from '../helpers/services-pages-render';

describe('services adjustments', () => {
  it('keeps the hero art and the standard closing CTA card', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const hero = section(html, 'hero-title');
      expect(hero).toContain('data-parallax-root');
      expect(hero).toContain('data-hero-art');
      expect(html).toMatch(
        /<div class="mx-auto w-full max-w-page px-lg"><section class="[^"]*my-3xl[^"]*" aria-labelledby="orcamento-heading">/,
      );
      expect(html).toMatch(/<button[^>]*command="show-modal"[^>]*commandfor="quote-dialog"/);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS. This is a characterization test. The working tree already holds decisions A-01 and A-02, so the test passes at once. A failure means someone changed a fixed decision. Stop. Report it.

**Step 3: Write minimal implementation**
Create the render helper and the test file. Change no source file.
Use the helper in every later rendered test.
Keep this test green in every later task.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ keeps the hero art and the standard closing CTA card`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 2: Extend the `ServiceDetail` schema with the flow fields

**Requirement:** REQ-022, REQ-024, REQ-028, REQ-029
**Files:**
- Modify: `src/lib/sales/catalog-schema.ts`
- Modify: `tests/sales/catalog.test.ts`

**Test changes:** none

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/catalog.test.ts`. Add any missing imports.
```ts
import { serviceSchema } from '../../src/lib/sales/catalog-schema';

const item = { title: 'Título', text: 'Texto' };
const baseDetail = {
  hero: { title: 'H1', lead: 'Lead', cta: 'CTA' },
  anatomy: Array.from({ length: 4 }, () => ({ ...item, note: 'Nota' })),
  fit: Array.from({ length: 4 }, () => item),
  included: [item],
  addons: [item],
  underTheHood: ['Método'],
  faq: [{ question: 'Pergunta', answer: 'Resposta' }],
};
const service = (extra: Record<string, unknown>) => ({
  slug: 'auditoria-apps-ia',
  service: 'ai-app-audit',
  icon: 'lucide:shield-check',
  title: 'Título',
  summary: 'Resumo',
  audience: 'Público',
  receives: ['a', 'b', 'c'],
  detail: { ...baseDetail, ...extra },
});

describe('ServiceDetail flow fields', () => {
  it('accepts icons, points, summaries, deliverables and three potential pillars', () => {
    const parsed = serviceSchema.parse(
      service({
        workflow: [{ ...item, icon: 'lucide:message-circle', points: ['a', 'b'], summary: 'Resumo' }],
        stages: [{ ...item, icon: 'lucide:scan-search', deliverables: ['a', 'b', 'c', 'd'] }],
        deliverables: ['a', 'b', 'c', 'd'],
        potential: [1, 2, 3].map(n => ({ icon: 'lucide:badge-check', title: `T${n}`, text: `x${n}` })),
      }),
    );
    expect(parsed.detail?.workflow?.[0].points).toEqual(['a', 'b']);
    expect(parsed.detail?.stages?.[0].deliverables).toHaveLength(4);
    expect(parsed.detail?.deliverables).toHaveLength(4);
    expect(parsed.detail?.potential).toHaveLength(3);
  });

  it('rejects two potential pillars and an empty points list', () => {
    const pillar = { icon: 'lucide:badge-check', title: 'T', text: 'x' };
    expect(() => serviceSchema.parse(service({ potential: [pillar, pillar] }))).toThrow();
    expect(() => serviceSchema.parse(service({ workflow: [{ ...item, points: [] }] }))).toThrow();
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: FAIL. Zod strips the unknown keys, so `parsed.detail?.potential` is undefined and the reject test does not throw.

**Step 3: Write minimal implementation**
Add optional fields. Keep every existing field. Keep `stages` and `workflow` optional.
- `workflow` items: `title`, `text`, plus optional `icon` (string), `points` (1 or more strings) and `summary`.
- `stages` items: `title`, `text`, plus optional `icon` and `deliverables` (at least 2 strings).
- `detail.deliverables`: optional array of at least 4 strings.
- `detail.potential`: optional array of exactly 3 items with `icon`, `title` and `text`.
Export no new type. `ServiceDetail` already infers from the schema.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/catalog.test.ts --reporter=verbose`
Expected: PASS with `✓ accepts icons, points, summaries, deliverables and three potential pillars`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 3: Give the hub method steps icons, points and a summary

**Requirement:** REQ-022, REQ-030
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/copy.test.ts`

**Test changes:** `tests/sales/copy.test.ts - the check near line 178 only counts hub.method.steps. Change it only if the new step shape breaks it.`

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/copy.test.ts`. Add any missing imports.
```ts
import { salesCopy } from '../../src/lib/sales/copy';
import { inventedNumbersIn } from '../helpers/invented-numbers';

describe('hub method flow', () => {
  it('gives each hub step an icon, three points and a summary', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const { method } = salesCopy(locale).hub;
      expect(method.stageLabel.length).toBeGreaterThan(0);
      expect(method.steps).toHaveLength(4);
      for (const step of method.steps) {
        expect(step.icon).toMatch(/^lucide:/);
        expect(step.points).toHaveLength(3);
        expect(step.summary.length).toBeGreaterThan(0);
      }
      expect(inventedNumbersIn(JSON.stringify(method))).toEqual([]);
      expect(method.steps[0].points[0]).toMatch(/30 (minutos|minutes)/);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts --reporter=verbose`
Expected: FAIL with `method.stageLabel` undefined.

**Step 3: Write minimal implementation**
Edit `hub.method` in both locale files.
- Add `stageLabel`: "Etapa" in pt-BR and "Step" in English.
- Give each of the 4 steps `icon`, `points` (3 strings) and `summary`. Remove the old `text`.
- Take the strings from SPEC section "Proposed Copy", table "Hub Como começa". Keep the `title` and `link` fields.
- Write no straight quotes inside copy strings, so tests compare raw strings.
- Use no price. The only figure is "30 minutos" (English: "30 minutes") in step 1, because every service offers a free 30-minute first conversation (grill Q4 A, SPEC decision A-05).
- `ServicesPage.astro` still reads `step.text`. Make the old markup read `step.title` only until Task 19 replaces it, so the type check passes.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts tests/sales/copy-en.test.ts --reporter=verbose`
Expected: PASS with `✓ gives each hub step an icon, three points and a summary`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 4: Add the audit flow data in Portuguese

**Requirement:** REQ-024, REQ-028, REQ-029, REQ-030
**Files:**
- Create: `tests/sales/audit-flow-data.test.ts`
- Modify: `src/lib/sales/catalog.ts`

**Test changes:** none

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/audit-flow-data.test.ts`. Add any missing imports.
```ts
import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { inventedNumbersIn } from '../helpers/invented-numbers';

const flow = (locale: 'pt-BR' | 'en') => {
  const detail = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)!.detail;
  return {
    detail,
    fields: { workflow: detail.workflow, stages: detail.stages, deliverables: detail.deliverables, potential: detail.potential },
  };
};

describe('audit flow data', () => {
  it('stores the audit flow fields in Portuguese', () => {
    const { detail, fields } = flow('pt-BR');
    expect(detail.workflow).toHaveLength(4);
    for (const step of detail.workflow!) {
      expect(step.icon).toMatch(/^lucide:/);
      expect(step.points!.length).toBeGreaterThanOrEqual(2);
      expect(step.points!.length).toBeLessThanOrEqual(3);
      expect(step.summary).toBeTruthy();
    }
    expect(detail.stages).toHaveLength(3);
    for (const stage of detail.stages!) {
      expect(stage.icon).toMatch(/^lucide:/);
      expect(stage.deliverables!.length).toBeGreaterThanOrEqual(4);
    }
    expect(detail.deliverables).toHaveLength(8);
    expect(detail.potential).toHaveLength(3);
    for (const pillar of detail.potential!) expect(pillar.icon).toMatch(/^lucide:/);
    expect(inventedNumbersIn(JSON.stringify(fields))).toEqual([]);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/audit-flow-data.test.ts --reporter=verbose`
Expected: FAIL with `step.icon` undefined.

**Step 3: Write minimal implementation**
Edit the audit row in `catalog.ts`.
- Give each of the 4 `workflow` steps `icon`, `points` (2 or 3) and `summary`. Rewrite each `text` as one sentence that repeats none of its points.
- Give each of the 3 `stages` an `icon` and `deliverables` (4 to 6). Keep "Correção" and "Acompanhamento" qualitative. The only number is the 60 days of P-03 (grill Q3 A).
- Add `deliverables` (8 strings) and `potential` (3 pillars).
- Take every string from SPEC section "Proposed Copy". Use no figure beyond P-01 to P-04 and P-12.
- Do not touch `offerFacts`, `excluded`, `faq`, or the hero fields.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/audit-flow-data.test.ts tests/sales/catalog.test.ts --reporter=verbose`
Expected: PASS with `✓ stores the audit flow fields in Portuguese`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 5: Add the audit flow data in English

**Requirement:** REQ-030
**Files:**
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/sales/audit-flow-data.test.ts`

**Test changes:** none

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/audit-flow-data.test.ts`. Add any missing imports.
```ts
import { ptLeftovers } from '../helpers/pt-leftovers';

it('keeps the English audit flow in step with Portuguese and free of Portuguese', () => {
  const pt = flow('pt-BR');
  const en = flow('en');
  expect(en.detail.workflow).toHaveLength(pt.detail.workflow!.length);
  expect(en.detail.stages).toHaveLength(pt.detail.stages!.length);
  expect(en.detail.deliverables).toHaveLength(pt.detail.deliverables!.length);
  expect(en.detail.potential).toHaveLength(pt.detail.potential!.length);
  en.detail.stages!.forEach((stage, index) => {
    expect(stage.deliverables).toHaveLength(pt.detail.stages![index].deliverables!.length);
    expect(stage.icon).toBe(pt.detail.stages![index].icon);
  });
  expect(ptLeftovers(JSON.stringify(en.fields))).toEqual([]);
  expect(inventedNumbersIn(JSON.stringify(en.fields))).toEqual([]);
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/audit-flow-data.test.ts --reporter=verbose`
Expected: FAIL. The English record has no flow fields, so the length checks on `deliverables` and `potential` fail.

**Step 3: Write minimal implementation**
Mirror Task 4 in `catalog-en.ts`.
- Use the same icons and the same counts as Portuguese.
- Adapt the meaning. Do not translate word for word.
- Use typographic apostrophes, never straight quotes.
- Keep `ptLeftovers` clean. Leave no Portuguese word in any field.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/audit-flow-data.test.ts tests/sales/catalog-en.test.ts --reporter=verbose`
Expected: PASS with `✓ keeps the English audit flow in step with Portuguese and free of Portuguese`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 6: Add the new section labels to the detail copy

**Requirement:** REQ-028, REQ-029, REQ-030
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/copy.test.ts`

**Test changes:** none

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/copy.test.ts`. Add any missing imports.
```ts
describe('detail section labels', () => {
  it('labels the receives and potential sections in both locales', () => {
    const pt = salesCopy('pt-BR').detail;
    const en = salesCopy('en').detail;
    expect(pt.receives).toBe('O que você recebe');
    expect(pt.potential.title).toBe('Veja o potencial antes de investir');
    expect(pt.potential.lead.length).toBeGreaterThan(0);
    expect(pt.stageLabel).toBe('Etapa');
    expect(en.receives).toBe('What you get');
    expect(en.potential.title).toBe('See the potential before you invest');
    expect(en.stageLabel).toBe('Step');
    expect(Object.keys(en).sort()).toEqual(Object.keys(pt).sort());
    expect(Object.keys(en.potential).sort()).toEqual(Object.keys(pt.potential).sort());
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts --reporter=verbose`
Expected: FAIL with `pt.receives` undefined.

**Step 3: Write minimal implementation**
Add three keys to `detail` in both locale files: `receives`, `potential` (`title`, `lead`) and `stageLabel`.
Use the titles and leads from the pt-BR and English drafts in SPEC section "Proposed Copy". Keep the key sets equal in both locales.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts tests/sales/copy-en.test.ts --reporter=verbose`
Expected: PASS with `✓ labels the receives and potential sections in both locales`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 7: Build the `ProcessColumns` component

**Requirement:** REQ-022, REQ-023
**Files:**
- Create: `src/components/sales/ProcessColumns.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ProcessColumns from '../../src/components/sales/ProcessColumns.astro';
import { salesCopy } from '../../src/lib/sales/copy';
import { count } from '../helpers/services-pages-render';

const renderColumns = async () => {
  const { method } = salesCopy('pt-BR').hub;
  const html = await (await AstroContainer.create()).renderToString(ProcessColumns, {
    props: { steps: method.steps, stageLabel: method.stageLabel },
  });
  return { html, method };
};

describe('process columns', () => {
  it('renders process columns with labels, points, summaries and arrows', async () => {
    const { html, method } = await renderColumns();
    expect(html).toMatch(/<ol[^>]*data-process-columns/);
    expect(count(html, /data-process-step/g)).toBe(method.steps.length);
    method.steps.forEach((step, index) => {
      expect(html).toContain(`${method.stageLabel} ${String(index + 1).padStart(2, '0')}`);
      expect(html).toContain(step.title);
      for (const point of step.points) expect(html).toContain(point);
      expect(html).toContain(step.summary);
    });
    expect(html).toContain('<svg');
  });

  it('stacks process columns below lg with decorative connectors', async () => {
    const { html, method } = await renderColumns();
    expect(html).toContain('lg:grid-cols-4');
    const arrows = html.match(/<[^>]*data-step-arrow[^>]*>/g) ?? [];
    expect(arrows).toHaveLength(method.steps.length - 1);
    for (const arrow of arrows) expect(arrow).toContain('aria-hidden="true"');
    expect(html).toContain('hidden lg:block');
    expect(html).toContain('lg:hidden');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The component file does not exist, so the import fails.

**Step 3: Write minimal implementation**
Create `ProcessColumns.astro`. Props: `steps` (each with `title`, optional `text`, optional `icon`, optional `points`, optional `summary`) and `stageLabel`.
- Render an `<ol data-process-columns>` that is one column by default and four columns from `lg` (`lg:grid-cols-4`).
- Render each step as `<li data-process-step>`. The step has a colored header with the label "Etapa NN" (two digits) and the icon. Below it, show the title and the optional `text` as a one-sentence lead. Then show the points as a list with a check icon each. Show the summary as a quote at the foot.
- Between steps, render `<span data-step-arrow aria-hidden="true">`. Show a right arrow from `lg` (`hidden lg:block`) and a down arrow below `lg` (`lg:hidden`). Render no arrow after the last step.
- Use theme tokens only, never a hex value. Keep WCAG AA contrast on the header. Use no label below 12px.
- Add no script and no client directive.
Take the look from Avex AI Compass: colored header, icon, bullets, quote, arrows.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ renders process columns with labels, points, summaries and arrows` and `✓ stacks process columns below lg with decorative connectors`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 8: Render the audit "Como vai funcionar" with `ProcessColumns`

**Requirement:** REQ-022
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
import { detailFor } from '../../src/lib/sales/catalog';
import { count, renderAudit, section } from '../helpers/services-pages-render';

describe('audit process section', () => {
  it('renders the audit workflow as process columns', async () => {
    const html = await renderAudit();
    const workflow = section(html, 'audit-process');
    const steps = detailFor('auditoria-apps-ia')!.detail.workflow!;
    expect(workflow).toContain('data-process-columns');
    expect(count(workflow, /data-process-step/g)).toBe(steps.length);
    for (const step of steps) {
      expect(workflow).toContain(step.title);
      expect(workflow).toContain(step.summary!);
      for (const point of step.points!) expect(workflow).toContain(point);
    }
    expect(workflow).not.toContain('border-l border-primary pl-md');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The section still renders the old two-column list.

**Step 3: Write minimal implementation**
In `ServiceDetail.astro`, replace the `<ol>` inside the `audit-process` section with `ProcessColumns`.
Pass `detail.workflow` and `labels.stageLabel`. Keep the section id, the heading, and the `bg-surface` background.
Keep the existing test that expects the heading "Como vai funcionar" or "How it works".

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts tests/sales/services-pages.test.ts --reporter=verbose`
Expected: PASS with `✓ renders the audit workflow as process columns` and `✓ renders the audit workflow and aligned FAQ`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 9: Render the audit stages as a `StageStepper`

**Requirement:** REQ-024, REQ-026
**Files:**
- Create: `src/components/sales/StageStepper.astro`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
describe('stage stepper markup', () => {
  it('renders the stage stepper with an open first stage and linked panels', async () => {
    const html = await renderAudit();
    const root = section(html, 'audit-stages');
    const stages = detailFor('auditoria-apps-ia')!.detail.stages!;
    expect(root).toContain('data-stage-stepper');
    const buttons = root.match(/<button[^>]*data-stage-button[^>]*>/g) ?? [];
    const panels = root.match(/<div[^>]*data-stage-panel[^>]*>/g) ?? [];
    expect(buttons).toHaveLength(stages.length);
    expect(panels).toHaveLength(stages.length);
    buttons.forEach((button, index) => {
      expect(button).toContain(`aria-expanded="${index === 0}"`);
      const controls = button.match(/aria-controls="([^"]+)"/)?.[1];
      expect(controls).toBeTruthy();
      expect(panels[index]).toContain(`id="${controls}"`);
      expect(panels[index]).toContain('role="region"');
      expect(panels[index]).toContain('aria-labelledby=');
      expect(/\shidden(?=[\s>=])/.test(panels[index])).toBe(index > 0);
    });
    stages.forEach((stage, index) => {
      expect(root).toContain(`Etapa ${String(index + 1).padStart(2, '0')}`);
      expect(root).toContain(stage.title);
      for (const item of stage.deliverables!) expect(root).toContain(item);
    });
    expect(count(root, /<ul[^>]*data-stage-deliverables/g)).toBe(stages.length);
    expect(count(root, /data-step-arrow/g)).toBe(stages.length - 1);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The section has no `data-stage-stepper` root.

**Step 3: Write minimal implementation**
Create `StageStepper.astro`. Props: `stages`, `stageLabel`, `idPrefix`.
- Render a root `<div data-stage-stepper>` with a row of stage cards. Each card holds a real `<button type="button" data-stage-button>` with `id`, `aria-expanded` and `aria-controls`, the label "Etapa NN", the icon, and the title.
- Join the cards with `<span data-step-arrow aria-hidden="true">` connectors. Render none after the last card.
- Render one panel per stage below the row: `<div role="region" data-stage-panel id aria-labelledby>`. Each panel shows the stage `text` and a two-column list `<ul data-stage-deliverables>` (one column below `md`). Panels after the first carry the `hidden` attribute.
- The first button has `aria-expanded="true"`. The other buttons have `aria-expanded="false"`. The active card is dark, as in Avex Vibe to Production.
- Accept 2 to 5 stages. On narrow screens stack the cards in one column.
In `ServiceDetail.astro`, replace the list inside the `audit-stages` section with `StageStepper`. Keep the section id and the heading.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts tests/sales/services-pages.test.ts --reporter=verbose`
Expected: PASS with `✓ renders the stage stepper with an open first stage and linked panels` and `✓ renders the audit offer hero, stages, and diagnosis quote CTA`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 10: Add the named script exception for the stage stepper

**Requirement:** REQ-027
**Files:**
- Modify: `tests/helpers/client-scripts.ts`
- Modify: `tests/helpers/client-scripts.test.ts`
- Modify: `tests/design-system/no-client-js.build-test.ts`

**Test changes:** none. The change adds an allowlist entry and loosens no existing check.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/helpers/client-scripts.test.ts`. Add any missing imports.
```ts
import {
  STAGE_STEPPER_BUDGET_BYTES,
  STAGE_STEPPER_MARKER,
  STAGE_STEPPER_ROUTES,
} from './client-scripts';

describe('stage stepper script exception', () => {
  const body = `document.querySelectorAll('[${STAGE_STEPPER_MARKER}]').forEach(root => root.addEventListener('click', () => {}));`;

  it('allows the stage stepper script on the audit pages within budget', () => {
    const pages = [...STAGE_STEPPER_ROUTES].map(route => ({ route, scripts: [body] }));
    expect(pages).toHaveLength(2);
    expect(scriptViolations(pages)).toEqual([]);
    expect(STAGE_STEPPER_BUDGET_BYTES).toBe(512);
  });

  it('rejects the stage stepper script on other routes and over budget', () => {
    expect(scriptViolations([{ route: '/servicos', scripts: [body] }])).toHaveLength(1);
    const bloated = `${body};${randomBytes(1200).toString('hex')}`;
    const [route] = [...STAGE_STEPPER_ROUTES];
    expect(scriptViolations([{ route, scripts: [bloated] }])).toHaveLength(1);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/helpers/client-scripts.test.ts --reporter=verbose`
Expected: FAIL. The three new exports do not exist.

**Step 3: Write minimal implementation**
In `tests/helpers/client-scripts.ts`, add the seventh named exception, in the style of the six that exist.
- Export `STAGE_STEPPER_MARKER = 'data-stage-stepper'`, `STAGE_STEPPER_BUDGET_BYTES = 512`, and `STAGE_STEPPER_ROUTES` (a Set with `/servicos/auditoria-apps-ia` and `/en/services/ai-app-audit`).
- In `scriptViolations`, accept a script that contains the marker only on those routes. Flag it on any other route. Flag it when its gzip size is over the budget.
- Add a comment with the spec and requirement (`services-pages` REQ-027).
In `tests/design-system/no-client-js.build-test.ts`, add both audit routes to the SSR route list when they are missing.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/helpers/client-scripts.test.ts --reporter=verbose`
Expected: PASS with `✓ allows the stage stepper script on the audit pages within budget`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 11: Add the stage stepper behavior and its inline script

**Requirement:** REQ-025, REQ-027
**Files:**
- Create: `src/lib/sales/stage-stepper.ts`
- Create: `tests/sales/stage-stepper.test.ts`
- Modify: `src/components/sales/StageStepper.astro`

**Test changes:** `tests/sales/services-pages.test.ts - the sticky CTA test asserts that the whole <article> has no <script>. If the container render puts the stepper script inside the article, change that one assertion to ignore a script that contains data-stage-stepper. Keep every other assertion.`

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/stage-stepper.test.ts`. Add any missing imports.
```ts
// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { bindStageStepper } from '../../src/lib/sales/stage-stepper';

const mount = (): Element => {
  const buttons = [0, 1, 2]
    .map(i => `<button type="button" data-stage-button aria-expanded="${i === 0}" aria-controls="p${i}">S${i}</button>`)
    .join('');
  const panels = [0, 1, 2].map(i => `<div id="p${i}" data-stage-panel ${i ? 'hidden' : ''}>P${i}</div>`).join('');
  document.body.innerHTML = `<div data-stage-stepper>${buttons}${panels}</div>`;
  const root = document.querySelector('[data-stage-stepper]')!;
  bindStageStepper(root);
  return root;
};

describe('stage stepper', () => {
  it('shows one panel and sets aria-expanded on activation', () => {
    const root = mount();
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-stage-button]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[data-stage-panel]')];
    buttons[2].click();
    expect(buttons.map(button => button.getAttribute('aria-expanded'))).toEqual(['false', 'false', 'true']);
    expect(panels.map(panel => panel.hidden)).toEqual([true, true, false]);
    buttons[2].click();
    expect(panels[2].hidden).toBe(false);
    buttons[0].click();
    expect(panels.map(panel => panel.hidden)).toEqual([false, true, true]);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/stage-stepper.test.ts --reporter=verbose`
Expected: FAIL. The module `src/lib/sales/stage-stepper.ts` does not exist.

**Step 3: Write minimal implementation**
Create `stage-stepper.ts` with `bindStageStepper(root: Element): void`.
- On a click of a `[data-stage-button]`, set `aria-expanded="true"` on it and `"false"` on the others.
- Set `hidden` on every panel except the one the button names with `aria-controls`.
- Keep the clicked stage open when it is clicked again (grill Q5 A).
- Use native button keyboard behavior. Add no key handler.
In `StageStepper.astro`, add one `<script>` that imports `bindStageStepper` and calls it for every `[data-stage-stepper]` element. The script body must carry that selector, because it is the gate marker.
Then run the build gate. Fix the size if the script is over 512 bytes gzip.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/stage-stepper.test.ts tests/sales/services-pages.test.ts --reporter=verbose`
Expected: PASS with `✓ shows one panel and sets aria-expanded on activation`. Then run `npm run build && ./node_modules/.bin/vitest run --config vitest.build.config.ts tests/design-system/no-client-js.build-test.ts`. That run must also PASS.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 12: Style the stepper for no-JS and reduced motion

**Requirement:** REQ-026
**Files:**
- Modify: `src/components/sales/StageStepper.astro`
- Create: `tests/sales/services-adjustments-css.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Define the verification**
Create the test first. It reads the component source:
```ts
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

export const blocks = (source: string, query: RegExp): string[] => {
  const found: string[] = [];
  for (const match of source.matchAll(query)) {
    const open = source.indexOf('{', match.index ?? 0);
    let depth = 0;
    for (let i = open; i < source.length; i += 1) {
      if (source[i] === '{') depth += 1;
      if (source[i] === '}' && --depth === 0) {
        found.push(source.slice(open, i + 1));
        break;
      }
    }
  }
  return found;
};
const stepper = readFileSync('src/components/sales/StageStepper.astro', 'utf8');

describe('stepper styles', () => {
  it('keeps stepper panels open without scripting and removes motion when reduced', () => {
    expect(stepper).toMatch(/@media\s*\(scripting:\s*none\)/);
    const reduce = blocks(stepper, /@media\s*\(prefers-reduced-motion:\s*reduce\)/g).join('\n');
    expect(reduce).toContain('transition: none');
    expect(reduce).not.toContain('display: none');
  });
});
```
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments-css.test.ts --reporter=verbose`
Expected: FAIL until the styles exist.

**Step 2: Make the change**
Write the component `<style>` block in `StageStepper.astro`. Edit no other CSS file.
- Under `@media (scripting: none)`, show every panel (override the `hidden` attribute) and give the buttons `pointer-events: none`.
- Add a short transition on the card color and the panel reveal under `@media (prefers-reduced-motion: no-preference)`.
- Add a `@media (prefers-reduced-motion: reduce)` block that sets `transition: none` and `animation: none`. Never put `display: none` in that block. `tests/design-system/motion.test.ts` rejects it.
- Keep a visible focus ring on every button and a hit area of at least 44px.
- Below `md`, stack the cards in one column and turn the arrows to point down.

**Step 3: Run the verification**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments-css.test.ts tests/design-system/motion.test.ts --reporter=verbose`
Expected: PASS with `✓ keeps stepper panels open without scripting and removes motion when reduced`.

**Step 4: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 13: Add the "O que você recebe" section

**Requirement:** REQ-028
**Files:**
- Create: `src/components/sales/DeliverablesList.astro`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
describe('audit deliverables section', () => {
  it('renders the deliverables as a two-column list', async () => {
    const html = await renderAudit();
    const block = section(html, 'audit-receives');
    const { detail } = detailFor('auditoria-apps-ia')!;
    expect(block).toContain(salesCopy('pt-BR').detail.receives);
    const list = block.match(/<ul[^>]*data-deliverables[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
    expect(list).toContain('md:grid-cols-2');
    expect(count(list, /<li\b/g)).toBe(detail.deliverables!.length);
    for (const item of detail.deliverables!) expect(list).toContain(item);
    expect(count(list, /<svg/g)).toBe(detail.deliverables!.length);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The page has no `audit-receives` section.

**Step 3: Write minimal implementation**
Create `DeliverablesList.astro`. Props: `id`, `title`, `items`.
- Render a `<section aria-labelledby={id}>` with an `<h2 id={id}>` and a `<ul data-deliverables>` that is one column by default and two columns from `md`.
- Render each item as `<li>` with a check icon marker.
In `ServiceDetail.astro`, render it right after the `audit-stages` section when `detail.deliverables` exists. Use `labels.receives` as the title and id `audit-receives`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ renders the deliverables as a two-column list`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 14: Add the "Veja o potencial antes de investir" section

**Requirement:** REQ-029
**Files:**
- Create: `src/components/sales/PotentialPillars.astro`
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
describe('audit potential section', () => {
  it('renders three potential pillars', async () => {
    const html = await renderAudit();
    const block = section(html, 'audit-potential');
    const { detail } = detailFor('auditoria-apps-ia')!;
    const labels = salesCopy('pt-BR').detail;
    expect(block).toContain(labels.potential.title);
    expect(block).toContain(labels.potential.lead);
    expect(count(block, /data-pillar/g)).toBe(3);
    for (const pillar of detail.potential!) {
      expect(block).toContain(pillar.title);
      expect(block).toContain(pillar.text);
    }
    expect(count(block, /<svg/g)).toBe(3);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The page has no `audit-potential` section.

**Step 3: Write minimal implementation**
Create `PotentialPillars.astro`. Props: `id`, `title`, `lead`, `pillars`.
- Render a `<section aria-labelledby={id}>` with an `<h2>`, the lead, and three `<li data-pillar>` items. Each item has an icon, a title (`<h3>`) and a short text.
- Use a three-column grid from `md` and one column below.
In `ServiceDetail.astro`, render it right after the receives section when `detail.potential` exists. Use id `audit-potential` and the labels from `labels.potential`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ renders three potential pillars`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 15: Order the audit sections and alternate their surfaces

**Requirement:** REQ-035, REQ-036
**Files:**
- Modify: `src/components/sales/ServiceDetail.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
describe('audit section order', () => {
  it('places the new audit sections in order and alternates surfaces', async () => {
    const html = await renderAudit();
    const ids = ['audit-process', 'audit-stages', 'audit-receives', 'audit-potential', 'audit-excluded'];
    const positions = ids.map(id => html.indexOf(`aria-labelledby="${id}"`));
    expect(positions.every(position => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    const surface = ids.map(id => /\bbg-surface\b/.test(section(html, id).match(/^<section[^>]*>/)?.[0] ?? ''));
    surface.slice(1).forEach((value, index) => expect(value).not.toBe(surface[index]));
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL if two neighbors share the `bg-surface` class, or if a section is out of order. Fix only the wrapper classes.

**Step 3: Write minimal implementation**
Adjust the wrapper classes in `ServiceDetail.astro` so the five sections alternate: process on surface, stages plain, receives on surface, potential plain, exclusions on surface.
Keep the order: process, stages, receives, potential, exclusions, sample, about, FAQ.
Do not change the hero, the FAQ, or the sticky CTA.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ places the new audit sections in order and alternates surfaces`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 16: Add the proof case data to the hub copy

**Requirement:** REQ-031, REQ-034
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/copy.test.ts`

**Test changes:** none

**Team:**
- Track: backend
- Implementer: backend-engineer (skills: dev)
- Reviewers: type-safety-reviewer, test-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/copy.test.ts`. Add any missing imports.
```ts
import { servicesFor } from '../../src/lib/sales/catalog';
import { ptLeftovers } from '../helpers/pt-leftovers';

describe('hub proof cases', () => {
  it('carries one proof case per service case with a pill, a text and a link label', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const { proofs } = salesCopy(locale).hub;
      const slugs = servicesFor(locale).map(service => service.caseSlug).filter(Boolean);
      expect(proofs.cases.map(entry => entry.slug)).toEqual(slugs);
      for (const entry of proofs.cases) {
        expect(entry.tag.length).toBeGreaterThan(0);
        expect(entry.text.length).toBeGreaterThan(0);
      }
      expect(proofs.viewCase).toContain('↗');
      expect(proofs.confidentialLabel.length).toBeGreaterThan(0);
      expect(inventedNumbersIn(JSON.stringify(proofs))).toEqual([]);
    }
    expect(ptLeftovers(JSON.stringify(salesCopy('en').hub.proofs))).toEqual([]);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts --reporter=verbose`
Expected: FAIL with `proofs.cases` undefined.

**Step 3: Write minimal implementation**
Extend `hub.proofs` in both locale files with `cases` (4 entries: `slug`, `tag`, `text`), `viewCase` ("Ver case ↗" or "View case ↗") and `confidentialLabel` ("Confidencial" or "Confidential").
Take the strings from SPEC section "Proposed Copy", table "Hub Provas de trabalho". Keep the order of the service `caseSlug` values.
Name no client. Use no figure. The text is hand-written and Lex reviews it (grill Q7 A).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/copy.test.ts tests/sales/copy-en.test.ts --reporter=verbose`
Expected: PASS with `✓ carries one proof case per service case with a pill, a text and a link label`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 17: Build the `ProofStack` component

**Requirement:** REQ-031, REQ-034
**Files:**
- Create: `src/components/sales/ProofStack.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
import ProofStack from '../../src/components/sales/ProofStack.astro';
import { generateArt } from '../../src/lib/art';

const proofs = [
  { slug: 'bragstack', title: 'BragStack', tag: 'Produto web', text: 'Texto um.', href: '/portfolio/bragstack', confidential: false },
  { slug: 'financial-normalization', title: 'Normalização de dados financeiros', tag: 'IA, dados e automação', text: 'Texto dois.', href: '/portfolio/financial-normalization', confidential: true },
].map(proof => ({ ...proof, art: generateArt({ slug: proof.slug, block: 'professional', aspect: 'card' }) }));

const renderStack = async () =>
  (await AstroContainer.create()).renderToString(ProofStack, {
    props: { proofs, linkLabel: 'Ver case ↗', confidentialLabel: 'Confidencial' },
  });

describe('proof stack', () => {
  it('renders proof cards with text, art and the case link', async () => {
    const html = await renderStack();
    expect(html).toMatch(/<ul[^>]*data-proof-stack/);
    expect(count(html, /data-proof-card/g)).toBe(proofs.length);
    for (const proof of proofs) {
      expect(html).toContain(proof.title);
      expect(html).toContain(proof.text);
      expect(html).toContain(proof.tag);
      expect(html).toContain(`href="${proof.href}"`);
    }
    expect(count(html, /<a[^>]*data-proof-link/g)).toBe(proofs.length);
    expect(html).toContain('Ver case ↗');
    expect(html).not.toMatch(/>\s*0[1-4]\s*</);
    expect(html).not.toContain('border-l');
  });

  it('redacts the confidential proof card and keeps its art decorative', async () => {
    const html = await renderStack();
    const cards = html.match(/<li[^>]*data-proof-card[\s\S]*?<\/li>/g) ?? [];
    expect(cards).toHaveLength(2);
    expect(cards[0]).not.toContain('data-proof-confidential');
    expect(cards[1]).toContain('data-proof-confidential');
    expect(cards[1]).toContain('Confidencial');
    for (const card of cards) {
      const art = card.match(/<div[^>]*data-proof-art[^>]*>/)?.[0] ?? '';
      expect(art).toContain('aria-hidden="true"');
      expect(card).toContain('<svg');
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The component file does not exist.

**Step 3: Write minimal implementation**
Create `ProofStack.astro`. Props: `proofs` (each with `slug`, `title`, `tag`, `text`, `href`, `confidential`, `art`), `linkLabel`, `confidentialLabel`.
- Render `<ul data-proof-stack>`. Render each proof as `<li data-proof-card style="--i: N">`, a dark rounded card in two columns from `md`.
- Left column: pills (`data-proof-pill`) for the tag and, when `confidential`, a "Confidencial" pill with a lock icon (`data-proof-confidential`). Then the title (`<h3>`), the text, and a white pill link `<a data-proof-link href>` with the link label.
- Right column: a rounded colored panel `<div data-proof-art aria-hidden="true" set:html={art}>`. Use theme tokens only.
- Add no number, no side-border highlight, and no script. Below `md`, show the art first and the text below.
Take the look from the new Barbara Annitza Projetos section (SPEC decision A-04).

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ renders proof cards with text, art and the case link` and `✓ redacts the confidential proof card and keeps its art decorative`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 18: Add the proof stack scroll behavior

**Requirement:** REQ-032, REQ-033
**Files:**
- Modify: `src/components/sales/ProofStack.astro`
- Modify: `tests/sales/services-adjustments-css.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Define the verification**
Add this test to `tests/sales/services-adjustments-css.test.ts`. Reuse the `blocks` helper from Task 12.
```ts
const proof = readFileSync('src/components/sales/ProofStack.astro', 'utf8');

describe('proof stack styles', () => {
  it('stacks proof cards with sticky only without reduced motion', () => {
    const wide = blocks(proof, /@media\s*\(min-width:\s*48rem\)\s*and\s*\(prefers-reduced-motion:\s*no-preference\)/g).join('\n');
    expect(wide).toContain('position: sticky');
    expect(wide).toContain('--i');
    expect(blocks(proof, /@supports\s*\(animation-timeline:\s*view\(\)\)/g).join('\n')).toContain('scale');
    const reduce = blocks(proof, /@media\s*\(prefers-reduced-motion:\s*reduce\)/g).join('\n');
    expect(reduce).toContain('position: static');
    expect(reduce).not.toContain('display: none');
  });
});
```
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments-css.test.ts --reporter=verbose`
Expected: FAIL until the styles exist.

**Step 2: Make the change**
Write the component `<style>` block in `ProofStack.astro`. Edit no other CSS file.
- Under `@media (min-width: 48rem) and (prefers-reduced-motion: no-preference)`, set `position: sticky` on `[data-proof-card]` with `top: calc(var(--proof-stack-top, 5.5rem) + var(--i) * 1.25rem)`. Clear the sticky header (`SiteHeader.astro`, `top-0 z-40`).
- Inside `@supports (animation-timeline: view())`, scale the cards behind the active card slightly down (about 0.95) and shift them up a little. Browsers without support keep the plain sticky stack.
- Under `@media (prefers-reduced-motion: reduce)`, set `position: static`, `transform: none` and `animation: none`. Never use `display: none` there.
- Keep every ancestor of the list free of `overflow` other than `visible`, or sticky stops working.
- Add a bottom margin per card so the last card has room to settle.

**Step 3: Run the verification**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments-css.test.ts tests/design-system/motion.test.ts --reporter=verbose`
Expected: PASS with `✓ stacks proof cards with sticky only without reduced motion`. Then Fernando checks the real stacking in a browser (see Human check).

**Step 4: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 19: Wire the process columns and the proof stack into the hub

**Requirement:** REQ-021, REQ-022, REQ-031, REQ-034, REQ-035
**Files:**
- Modify: `src/components/pages/ServicesPage.astro`
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
describe('hub wiring', () => {
  it('keeps the hub section order and shows the new method and proof sections', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const ids = ['hero-title', 'destaque-auditoria-title', 'servicos-title', 'metodo-title', 'provas-title', 'depoimentos-title', 'duvidas-title', 'orcamento-heading'];
      const order = ids.map(id => html.indexOf(`id="${id}"`));
      expect(order.every(index => index >= 0)).toBe(true);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
      const method = section(html, 'metodo-title');
      const { hub } = salesCopy(locale);
      expect(count(method, /data-process-step/g)).toBe(hub.method.steps.length);
      expect(method).toContain(hub.method.link);
      expect(method).not.toContain('border-l border-primary pl-md');
      const proofs = section(html, 'provas-title');
      expect(count(proofs, /data-proof-card/g)).toBe(4);
      expect(proofs).not.toMatch(/inline-flex min-h-11 items-center rounded-md border border-border-strong/);
      expect(proofs).not.toContain('Liquid');
      expect(section(html, 'hero-title')).toContain('data-hero-art');
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL. The hub still renders the 2x2 grid and the link chips.

**Step 3: Write minimal implementation**
Edit `ServicesPage.astro`.
- In the `metodo-title` section, replace the `<ol>` with `ProcessColumns` (`hub.method.steps`, `hub.method.stageLabel`). Keep the heading, the lead, the surface class, and the RPI link.
- In the `provas-title` section, replace the chip list with `ProofStack`. Build `proofs` from `hub.proofs.cases` and `getAllProjects(locale)`. The loaded projects are already redacted.
- For each case, use the project title, the case href (same rule as `caseOf`), `project.confidential`, and `generateArt({ slug, block, art, aspect: 'card' })`.
- Do not touch the hero, `HeroArt`, the featured audit section, the testimonials, the FAQ, or the closing `ClosingCta`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales tests/catalog --reporter=verbose`
Expected: PASS with `✓ keeps the hub section order and shows the new method and proof sections`. The older hub tests in `tests/sales/main-services.test.ts` and `tests/sales/services-pages.test.ts` stay green.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 20: Prove English parity and the numbers gate on the four pages

**Requirement:** REQ-030
**Files:**
- Modify: `tests/sales/services-adjustments.test.ts`

**Test changes:** none

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/services-adjustments.test.ts`. Add any missing imports.
```ts
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { renderAudit, renderHub } from '../helpers/services-pages-render';

describe('new sections in both locales', () => {
  it('keeps the new sections free of invented numbers and Portuguese leakage', async () => {
    const pages = [await renderHub('pt-BR'), await renderHub('en'), await renderAudit('pt-BR'), await renderAudit('en')];
    for (const html of pages) expect(inventedNumbersIn(visibleText(html))).toEqual([]);
    const [, enHub, , enAudit] = pages;
    expect(ptLeftovers(enHub)).toEqual([]);
    expect(ptLeftovers(enAudit)).toEqual([]);
    expect(`${enHub}${enAudit}`).not.toMatch(/Etapa 0\d|O que você recebe|Veja o potencial|Ver case/);
    const en = detailFor('ai-app-audit', 'en')!.detail;
    for (const text of [...en.deliverables!, ...en.potential!.map(pillar => pillar.title)]) {
      expect(enAudit).toContain(text);
    }
    const hub = salesCopy('en').hub;
    for (const entry of hub.proofs.cases) expect(enHub).toContain(entry.text);
    expect(enHub).toContain(hub.method.steps[0].summary);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: FAIL only if a figure, a Portuguese word or a missing English string shows up. Otherwise this test passes at once and works as a regression gate.

**Step 3: Write minimal implementation**
Fix every failure in data, not in the gate.
- Move a stray figure out of the copy, or remove it. Do not edit the `INVENTED_NUMBERS` patterns or the allowlist.
- Replace a Portuguese word in an English field.
- Add any missing English string.
Keep `visibleText` as it is.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/services-adjustments.test.ts --reporter=verbose`
Expected: PASS with `✓ keeps the new sections free of invented numbers and Portuguese leakage`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

### Task 21: Run the regression gate for the delivered requirements

**Requirement:** REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014, REQ-015, REQ-016, REQ-017, REQ-018, REQ-021
**Files:**
- Modify: `docs/specs/services-pages/STATE.md`

**Test changes:** Name any snapshot or test file that fails only because the hub or audit markup changed, with the reason. Change no other test.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard, design-reviewer

**Step 1: Define the verification**

Run: `npm run verify`
Expected: The type check, the unit suite, the build, and the build tests all pass. Every check in the `## Checks` section passes.

**Step 2: Make the change**
Run the full gate. Fix every failure at its cause.
- Keep the REQ-001 to REQ-018 tests green. Do not loosen them.
- If a hub snapshot fails only because of the new markup, regenerate that snapshot and list its path under Test changes.
- Update `STATE.md` with the adjustments status, the task commits (when Fernando asks for commits), and the result of the gate.
- Do not push.

**Step 3: Run the verification**
Run: `npm run verify`
Expected: PASS. Then Fernando does the Human check below.

**Step 4: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

## Human check (after Task 21)

Fernando checks the pages in a browser at 1280, 768 and 390 px, with and without reduced motion.

1. Open `/servicos`. Check that the hero art moves with the pointer and the closing CTA card matches the other pages.
2. Check "Como começa": four columns with arrows at 1280 px, one column with down arrows at 768 and 390 px.
3. Check "Provas de trabalho": the cards stack on scroll, the card behind is slightly smaller, and the header never covers a card.
4. Turn on reduced motion. Check that the cards become a plain list and nothing animates.
5. Open `/servicos/auditoria-apps-ia`. Click each stage button. Use Tab, Enter and Space. Check the focus ring and the open panel.
6. Check "O que você recebe" in two columns and "Veja o potencial antes de investir" with three pillars.
7. Repeat on `/en/services` and `/en/services/ai-app-audit`.
