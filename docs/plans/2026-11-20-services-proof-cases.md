# Plan: Services Proof Cases

> **Spec:** docs/specs/services-pages/SPEC.md

**Goal:** Replace the discontinued BragStack and Amnesia in every services reference with two confidential Liquid AI cases (the operations console and the AI development framework), fix the `financial-normalization` wording, and mark BragStack and Amnesia as discontinued in the portfolio.
**Depends on:** 2026-11-20-services-pages-adjustments
**Architecture:** Content only. Two new confidential case files per locale in the `professional` block, in the pattern of `financial-normalization`. The services data (hub proof cases, catalog `caseSlug`, profile `services`, `ServiceCards` icons, `salesCopy().projects`) points at the new slugs. BragStack and Amnesia keep their case pages with `discontinued: true`. No component changes.
**Tech Stack:** Astro 7 SSR, TypeScript, Zod, Vitest
**Lessons applied:** none
**Total Tasks:** 8
**Estimated Complexity:** small: 8 tasks

> **Grill:** Fernando decided the four cases and the rules on 2026-11-20 (`SPEC.md`, Grilling Log rows 23 to 28). Fernando also answered Q9 to Q13 on 2026-11-20 (`SPEC.md`, Grilling Log rows 29 to 33). All answers are option A. Q11 had no explicit answer, so option A applies by default. Each task names the answers it follows in a `**Grill:**` line.

## Fixed decisions

- The four proof cases, in the order of the services they prove: `operations-console` (Produtos web), `financial-normalization` (IA, dados e automação), `ai-dev-framework` (Governança de IA), `encantos-brincantes` (Sites e lojas).
- Write case text only from facts in `~/hub/career/src/CV-fde-Fernando-Moreira-20261114.md`, `~/hub/career/LINKEDIN.md`, `~/hub/career/apply-answers.md`, `~/hub/career/freelance-profiles.md`, `~/hub/career/brag/2026-Q2-brag-gestao.html` and `~/hub/brain/clients/liquid/`.
- Use no number from the framework README (`~/hub/brain/clients/liquid/claude-code-framework/README.md`): its percentages are goals, not measurements.
- Keep the hero art (A-01), the standard closing CTA cards (A-02) and the layout fix (A-06). Do not edit `src/styles/global.css`, `src/lib/art/index.ts`, `src/components/layout/SiteControls.astro`, `tests/art/*` or `src/assets/posts/2026/terminal-noir-desktop.webp`.
- Commit only when Fernando asks. Never push.
- On the author's machine mise shims break `npm` and `npx`. Use `./node_modules/.bin/vitest` and put `~/.local/share/mise/installs/node/22.22.3/bin` first on `PATH` for `npm run verify`.

## Where each reference lives

| Reference | Files |
|-----------|-------|
| Hub proof cards | `src/lib/sales/copy.ts`, `src/lib/sales/copy-en.ts` (`hub.proofs.cases`) |
| Sales showcase list | `src/lib/sales/copy.ts`, `src/lib/sales/copy-en.ts` (`projects`) |
| Service `caseSlug` | `src/lib/sales/catalog.ts`, `src/lib/sales/catalog-en.ts` |
| Home services | `src/content/profile/profile.md`, `src/content/profile-en/profile.md`, `src/components/ui/ServiceCards.astro` |
| Case pages | `src/content/projects/*.md`, `src/content/projects-en/*.md` |

## Findings that shape the plan

- `tests/i18n/coverage.test.ts` pins 28 translated cases. The two new cases make 30.
- `tests/i18n/cases-en.test.ts` lists the confidential batch (`CONFIDENTIAL_BATCH`) and checks that no `clientName` leaks in English. The new cases join that list.
- `ServiceCards.astro` calls `assertServicesHaveCases`, so every profile `caseSlug` must exist as a project.
- `salesCopy().projects` feeds `ProjectShowcase.astro`, which no page renders today. Only tests read it.
- Fixtures in `tests/aeo/*`, `tests/ai-view/pages.test.ts` and `tests/i18n/home-components-en.test.ts` use `bragstack` only as a sample project shape. They stay.

---

## Checks

**Run unit**: `./node_modules/.bin/vitest run tests/sales tests/catalog tests/i18n tests/content tests/layout/live-bar.test.ts tests/design-system/motion.test.ts --reporter=verbose`

- C1 (REQ-042): the financial service says it was delivered to production in both locales. Proof: run unit | ✓ says the financial service was delivered to production
- C2 (REQ-040): the operations console renders as a confidential case in both locales. Proof: run unit | ✓ renders the operations console as a confidential case in both locales
- C3 (REQ-040): the AI framework renders as a confidential case in both locales. Proof: run unit | ✓ renders the AI framework as a confidential case in both locales
- C4 (REQ-041): the AI framework case shows no README target as a number. Proof: run unit | ✓ keeps README targets out of the AI framework case
- C5 (REQ-037): the hub shows the four new proof cases in service order. Proof: run unit | ✓ shows the four proof cases in service order on the hub
- C6 (REQ-043): the new proof copy has English parity and passes the numbers gate. Proof: run unit | ✓ keeps the new proof copy bilingual and free of invented numbers
- C7 (REQ-038): the catalog points each service at its new proving case. Proof: run unit | ✓ points the catalog services at the new proving cases
- C8 (REQ-038): profile services, service card icons and the sales showcase drop BragStack and Amnesia. Proof: run unit | ✓ drops BragStack and Amnesia from every services reference
- C9 (REQ-039): BragStack and Amnesia are discontinued and keep their case pages. Proof: run unit | ✓ marks BragStack and Amnesia as discontinued with live case pages
- C10 (REQ-021): the hub keeps the interactive hero artwork and the standard closing CTA card. Proof: run unit | ✓ keeps the hero art and the standard closing CTA card
- C11 (REQ-022): process sections show stage columns with a label, an icon, points, a summary, and arrows. Proof: run unit | ✓ renders process columns with labels, points, summaries and arrows
- C12 (REQ-023): the process columns stack below `lg` with decorative connectors. Proof: run unit | ✓ stacks process columns below lg with decorative connectors
- C13 (REQ-024): the audit stages render as a stepper with an open first stage and linked panels. Proof: run unit | ✓ renders the stage stepper with an open first stage and linked panels
- C14 (REQ-025): a stage button shows one panel and sets `aria-expanded`. Proof: run unit | ✓ shows one panel and sets aria-expanded on activation
- C15 (REQ-026): panels stay open without scripting, and reduced motion removes the transitions. Proof: run unit | ✓ keeps stepper panels open without scripting and removes motion when reduced
- C16 (REQ-027): the stage stepper script is allowed only on the audit pages and within 512 bytes gzip. Proof: run unit | ✓ allows the stage stepper script on the audit pages within budget
- C17 (REQ-028): the audit page lists the deliverables in two columns. Proof: run unit | ✓ renders the deliverables as a two-column list
- C18 (REQ-029): the audit page shows three potential pillars. Proof: run unit | ✓ renders three potential pillars
- C19 (REQ-030): the new sections stay free of invented numbers and Portuguese leakage in English. Proof: run unit | ✓ keeps the new sections free of invented numbers and Portuguese leakage
- C20 (REQ-031): the hub shows proof cards with text, art, and the case link. Proof: run unit | ✓ renders proof cards with text, art and the case link
- C21 (REQ-032): proof cards stack with sticky only when motion is allowed. Proof: run unit | ✓ stacks proof cards with sticky only without reduced motion
- C22 (REQ-033): proof cards fall back to a plain list when motion is reduced or the viewport is narrow. Proof: run unit | ✓ stacks proof cards with sticky only without reduced motion
- C23 (REQ-034): the confidential proof card is redacted and its art is decorative. Proof: run unit | ✓ redacts the confidential proof card and keeps its art decorative
- C24 (REQ-035): the new audit sections follow the confirmed order. Proof: run unit | ✓ places the new audit sections in order and alternates surfaces
- C25 (REQ-001): the audit offer validates as `ServiceDetail` in the catalog. Proof: run unit | ✓ stores the audit offer as ServiceDetail in the catalog
- C26 (REQ-002): the audit H1 differs from the document title and JSON-LD name. Proof: run unit | ✓ splits the audit H1 from the document title and JSON-LD name
- C27 (REQ-003): commercial strings come from catalog and copy data. Proof: run unit | ✓ reads commercial audit and hub strings from catalog and copy data
- C28 (REQ-004): published figures use the approved-text allowlist. Proof: run unit | ✓ allowlists published offer figures and rejects other amounts
- C29 (REQ-005): English pages show the same offer fields without Portuguese. Proof: run unit | ✓ renders English services pages with full offer fields and no Portuguese leakage
- C30 (REQ-006, REQ-008, REQ-016): the audit hero, stages, and diagnosis CTA still render. Proof: run unit | ✓ renders the audit offer hero, stages, and diagnosis quote CTA
- C31 (REQ-007, REQ-010): the audit workflow and FAQ still render and match the offer. Proof: run unit | ✓ renders the audit workflow and aligned FAQ
- C32 (REQ-009): the audit page keeps its CSS sticky CTA. Proof: run unit | ✓ renders a CSS sticky diagnosis CTA on the audit page
- C33 (REQ-011): one template serves published pages and unpublished slugs return 404. Proof: run unit | ✓ renders published detail pages through one template and 404s unpublished slugs
- C34 (REQ-012, REQ-013, REQ-015): the hub keeps its H1, featured audit and section order. Proof: run unit | ✓ redesigns the services hub offer and section order
- C35 (REQ-014): hub cards link only when `href` is set. Proof: run unit | ✓ links hub service cards only when href is set
- C36 (REQ-017): the live bar leads with the audit offer. Proof: run unit | ✓ shows the live bar with the audit offer first
- C37 (REQ-018): the illustrative sample shows only in development. Proof: run unit | ✓ shows the illustrative audit sample only in development

---

### Task 1: Say that the financial service was delivered to production

**Requirement:** REQ-042
**Files:**
- Modify: `src/content/projects/financial-normalization.md`
- Modify: `src/content/projects-en/financial-normalization.md`
- Create: `tests/sales/proof-cases.test.ts`

**Test changes:** none

**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: test-reviewer, copy-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { describe, expect, it } from 'vitest';
import { getProject } from '../../src/lib/content';

describe('financial-normalization wording', () => {
  it('says the financial service was delivered to production', async () => {
    const pt = (await getProject('financial-normalization'))!;
    const en = (await getProject('financial-normalization', 'en'))!;
    expect(pt.outcome).toMatch(/entregue em produção/i);
    expect(pt.outcome).not.toMatch(/em produção na Liquid AI/i);
    expect(en.outcome).toMatch(/delivered to production/i);
    expect(en.outcome).not.toMatch(/in production at Liquid AI/i);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL on `entregue em produção`: the outcome still says "Em produção na Liquid AI".

**Step 3: Write minimal implementation**
In the pt-BR `outcome`, change "Em produção na Liquid AI, sobre as bases de mais de 20 incorporadoras." to "Entregue em produção na esteira da Liquid AI, sobre as bases de mais de 20 incorporadoras."
In the English `outcome`, change "In production at Liquid AI, over the datasets of more than 20 real estate developers." to "Delivered to production in the Liquid AI pipeline, over the datasets of more than 20 real estate developers."
Keep every other sentence and figure. The figures are confirmed in the CV.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ says the financial service was delivered to production`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 2: Add the operations console as a confidential case

**Requirement:** REQ-040
**Files:**
- Create: `src/content/projects/operations-console.md`
- Create: `src/content/projects-en/operations-console.md`
- Modify: `tests/sales/proof-cases.test.ts`
- Modify: `tests/i18n/coverage.test.ts`
- Modify: `tests/i18n/cases-en.test.ts`

**Test changes:** `tests/i18n/coverage.test.ts` - add `operations-console` to `CASES` and change the count from 28 to 29. `tests/i18n/cases-en.test.ts` - add `operations-console` to `BATCHES` and to `CONFIDENTIAL_BATCH`.

**Grill:** Q9, Q10, Q13
**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: test-reviewer, copy-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import CasePage from '../../src/components/pages/CasePage.astro';
import { collectionOfBlock } from '../../src/lib/catalog/groups';
import { messagesFor } from '../../src/lib/i18n/messages';
import { ptLeftovers } from '../helpers/pt-leftovers';

const renderCase = async (slug: string, locale: 'pt-BR' | 'en') => {
  const project = (await getProject(slug, locale))!;
  const collection = collectionOfBlock(project.block);
  const prefix = locale === 'en' ? '/en' : '';
  const html = await (await AstroContainer.create()).renderToString(CasePage, {
    props: { project, collection, locale },
    request: new Request(`https://nandomoreira.dev${prefix}/${collection}/${slug}`),
  });
  return { project, html };
};

describe('operations console case', () => {
  it('renders the operations console as a confidential case in both locales', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const { project, html } = await renderCase('operations-console', locale);
      expect(project.confidential).toBe(true);
      expect(project.block).toBe('professional');
      expect(project.liveUrl ?? null).toBeNull();
      expect(project.repoUrl ?? null).toBeNull();
      expect(html).toContain(messagesFor(locale).catalog.confidentialNotice);
      expect(html).toContain('data-art');
      if (locale === 'en') expect(ptLeftovers(`<p>${project.summary} ${project.outcome}</p>`)).toEqual([]);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because `getProject('operations-console')` returns undefined.

**Step 3: Write minimal implementation**
Create `src/content/projects/operations-console.md` in the pattern of `financial-normalization.md`:
- `slug: operations-console`, `title: Painel de operação de bases` (Q9 A), `block: professional`, `art: panels`, `featured: false`, `confidential: true`, `repoUrl: null`, `liveUrl: null`, `date: "2026-04-01"` (Q13 A).
- `tech`: React, Hono, Firebase, Gemini, TypeScript.
- `summary`: "Produto interno da Liquid AI que virou a fonte da verdade da operação: fase, responsável, prazo e saúde de cada base de cliente ficam num só lugar, para o time e para a liderança. Interface em React 19, API em Hono, acesso por papel com Firebase e insights gerados pelo Gemini."
- `problem`: "O acompanhamento das bases de cada cliente ficava no Jira, sem uma visão por base: o time e a liderança não viam num só lugar em que fase cada base estava, quem cuidava dela e se o prazo corria risco."
- `decisions`: "Construí (Q10 A) a interface em React 19 e a API em Hono, com controle de acesso por papel no Firebase. Cada etapa tem prazo, e o painel classifica cada base em no prazo, em risco ou atrasada. A extração e a pré-normalização partem da própria interface, e o Gemini gera insights sobre a fila de processamento."
- `outcome`: "Entregue em produção na Liquid AI como a fonte da verdade da carteira de clientes, com o histórico de cada etapa. Com ele começou a migração que tira o acompanhamento do Jira. O código não é público."
Create `src/content/projects-en/operations-console.md` with `translationOf: operations-console`, title "Data operations console", and an English translation of each field. Keep the facts. Add no number.
Every fact comes from the CV, `LINKEDIN.md`, `apply-answers.md`, `freelance-profiles.md` or the 2026-Q2 brag. Name no client of Liquid AI.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ renders the operations console as a confidential case in both locales`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 3: Add the AI development framework as a confidential case

**Requirement:** REQ-040, REQ-041
**Files:**
- Create: `src/content/projects/ai-dev-framework.md`
- Create: `src/content/projects-en/ai-dev-framework.md`
- Modify: `tests/sales/proof-cases.test.ts`
- Modify: `tests/i18n/coverage.test.ts`
- Modify: `tests/i18n/cases-en.test.ts`

**Test changes:** `tests/i18n/coverage.test.ts` - add `ai-dev-framework` to `CASES` and change the count from 29 to 30. `tests/i18n/cases-en.test.ts` - add `ai-dev-framework` to `BATCHES` and to `CONFIDENTIAL_BATCH`.

**Grill:** Q9, Q13
**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: test-reviewer, copy-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { visibleText } from '../helpers/invented-numbers';

describe('AI development framework case', () => {
  it('renders the AI framework as a confidential case in both locales', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const { project, html } = await renderCase('ai-dev-framework', locale);
      expect(project.confidential).toBe(true);
      expect(project.block).toBe('professional');
      expect(project.liveUrl ?? null).toBeNull();
      expect(project.repoUrl ?? null).toBeNull();
      expect(html).toContain(messagesFor(locale).catalog.confidentialNotice);
      if (locale === 'en') expect(ptLeftovers(`<p>${project.summary} ${project.outcome}</p>`)).toEqual([]);
    }
  });

  it('keeps README targets out of the AI framework case', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const { project, html } = await renderCase('ai-dev-framework', locale);
      const text = `${project.summary} ${project.problem} ${project.decisions} ${project.outcome} ${visibleText(html)}`;
      expect(text).not.toMatch(/\d+\s*%/);
      expect(text).not.toMatch(/[≥≤]/);
      expect(text).not.toMatch(/-\s?\d{2}\s?%/);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because `getProject('ai-dev-framework')` returns undefined.

**Step 3: Write minimal implementation**
Create `src/content/projects/ai-dev-framework.md` in the pattern of `financial-normalization.md`:
- `slug: ai-dev-framework`, `title: Framework de desenvolvimento com IA` (Q9 A), `block: professional`, `art: terminal`, `featured: false`, `confidential: true`, `repoUrl: null`, `liveUrl: null`, `date: "2026-01-29"` (Q13 A).
- `tech`: Claude Code, MCP, TDD.
- `summary`: "Framework interno da Liquid AI sobre o Claude Code, com teste antes do código e portões de lint, tipos, testes e build. Três modelos têm papéis separados: um implementa, outro revisa e o orquestrador valida e versiona."
- `problem`: "Um time que usa agentes de código sem um padrão comum entrega rápido, mas sem controle: cada pessoa usa de um jeito, e nada impede uma entrega sem teste ou uma ação sem consentimento."
- `decisions`: "TDD obrigatório e portões de lint, tipos, testes e build antes de cada entrega. Agentes especializados, automações reutilizáveis, hooks de bloqueio e memória persistente em camadas. Regras invioláveis de segurança, de consentimento humano e de proibição de versionamento autônomo por agente."
- `outcome`: "Sustentou a entrega de software da Liquid AI, com integrações MCP e um servidor próprio de memória compartilhada entre agentes. Os resultados ficam sem número, porque as metas do projeto não foram medidas. O código não é público."
Create `src/content/projects-en/ai-dev-framework.md` with `translationOf: ai-dev-framework`, title "AI development framework", and an English translation of each field.
Use no percentage and no README target (-50%, -90%, ≥80%, ≥95%). Every fact comes from the CV or `LINKEDIN.md`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ keeps README targets out of the AI framework case`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 4: Show the four new proof cases on the hub

**Requirement:** REQ-037, REQ-043
**Files:**
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/proof-cases.test.ts`
- Modify: `tests/sales/main-services.test.ts`
- Modify: `tests/sales/copy.test.ts`

**Test changes:** `tests/sales/main-services.test.ts` lines 35 to 52 - expect `/portfolio/operations-console` and `/portfolio/ai-dev-framework` instead of `/portfolio/bragstack` and `/lab/amnesia-claude-code`. `tests/sales/copy.test.ts` line 105 - replace the old slugs in the expected list.

**Grill:** Q9
**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { renderHub, section } from '../helpers/services-pages-render';

const hubCases = async (locale: 'pt-BR' | 'en') => {
  const html = await renderHub(locale);
  const proofs = section(html, 'provas-title');
  return [...proofs.matchAll(/<a[^>]*data-proof-link[^>]*href="([^"]+)"|<a[^>]*href="([^"]+)"[^>]*data-proof-link/g)].map(
    match => (match[1] ?? match[2])!.split('/').pop(),
  );
};

const ORDER = ['operations-console', 'financial-normalization', 'ai-dev-framework', 'encantos-brincantes'];

describe('hub proof cases', () => {
  it('shows the four proof cases in service order on the hub', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      expect(await hubCases(locale)).toEqual(ORDER);
    }
  });

  it('keeps the new proof copy bilingual and free of invented numbers', async () => {
    const proofs = section(await renderHub('en'), 'provas-title');
    expect(ptLeftovers(proofs)).toEqual([]);
    expect(inventedNumbersIn(visibleText(proofs))).toEqual([]);
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because the hub still links `bragstack` and `amnesia-claude-code`.

**Step 3: Write minimal implementation**
In `hub.proofs.cases` of both copy files, use this order and text (Q7 A wording, Lex reviews):
- `operations-console`: tag "Produto web" / "Web product"; text "Painel interno que virou a fonte da verdade da operação de bases de clientes." / "Internal console that became the source of truth for client data operations."
- `financial-normalization`: keep the tag and text.
- `ai-dev-framework`: tag "Governança de IA" / "AI governance"; text "Fluxo de desenvolvimento com IA, com teste antes do código e portões de qualidade." / "AI-assisted development flow with tests first and quality gates."
- `encantos-brincantes`: keep the tag and text.
Remove the `bragstack` and `amnesia-claude-code` entries. Use no figure.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ shows the four proof cases in service order on the hub`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 5: Point the catalog services at the new proving cases

**Requirement:** REQ-038
**Files:**
- Modify: `src/lib/sales/catalog.ts`
- Modify: `src/lib/sales/catalog-en.ts`
- Modify: `tests/sales/proof-cases.test.ts`
- Modify: `tests/sales/catalog.test.ts`

**Test changes:** `tests/sales/catalog.test.ts` lines 17 to 19 - replace `bragstack` with `operations-console` and `amnesia-claude-code` with `ai-dev-framework` in the expected `caseSlug` list.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { servicesFor } from '../../src/lib/sales/catalog';

describe('catalog proving cases', () => {
  it('points the catalog services at the new proving cases', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const slugs = servicesFor(locale).map(service => service.caseSlug).filter(Boolean);
      expect(slugs).toEqual(['operations-console', 'financial-normalization', 'ai-dev-framework', 'encantos-brincantes']);
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because `produtos-web` still has `caseSlug: 'bragstack'`.

**Step 3: Write minimal implementation**
In both catalog files, set `caseSlug: 'operations-console'` on the web products service and `caseSlug: 'ai-dev-framework'` on the AI governance service. Change nothing else.
If `servicesFor` does not expose `caseSlug`, read it from `SALES_SERVICES` and `SALES_SERVICES_EN` in the test instead.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ points the catalog services at the new proving cases`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 6: Drop BragStack and Amnesia from the profile, the service cards and the sales showcase

**Requirement:** REQ-038
**Files:**
- Modify: `src/content/profile/profile.md`
- Modify: `src/content/profile-en/profile.md`
- Modify: `src/components/ui/ServiceCards.astro`
- Modify: `src/lib/sales/copy.ts`
- Modify: `src/lib/sales/copy-en.ts`
- Modify: `tests/sales/proof-cases.test.ts`
- Modify: `tests/sales/sections-proof.test.ts`
- Modify: `tests/sales/assets.test.ts`

**Test changes:** `tests/sales/sections-proof.test.ts` line 19 and `tests/sales/assets.test.ts` line 7 - remove `bragstack` from the expected showcase slugs and screenshot paths. Snapshots under `tests/__snapshots__/` that render the home services (`home.pt.html`, `about.pt.html`, `sales-landing.pt.html`, `sales-ProjectShowcase.pt.html`, `home-collection-portfolio.pt.html`) change only because the case links change; regenerate them and list them in the task commit.

**Grill:** Q11
**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: design, dev)
- Reviewers: type-safety-reviewer, test-reviewer, accessibility guard

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
import { readFileSync } from 'node:fs';

const SOURCES = [
  'src/content/profile/profile.md',
  'src/content/profile-en/profile.md',
  'src/components/ui/ServiceCards.astro',
  'src/lib/sales/copy.ts',
  'src/lib/sales/copy-en.ts',
  'src/lib/sales/catalog.ts',
  'src/lib/sales/catalog-en.ts',
];

describe('services references', () => {
  it('drops BragStack and Amnesia from every services reference', () => {
    for (const path of SOURCES) {
      const source = readFileSync(path, 'utf8');
      expect(source, path).not.toMatch(/\bbragstack\b|amnesia-claude-code/);
    }
    const profile = readFileSync('src/content/profile/profile.md', 'utf8');
    expect(profile).toContain('caseSlug: operations-console');
    expect(profile).toContain('caseSlug: ai-dev-framework');
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because the profile still has `caseSlug: bragstack`.

**Step 3: Write minimal implementation**
- In both profile files, set the "Produto de ponta a ponta" service `caseSlug` to `operations-console` and the "Padrão de engenharia com IA" service `caseSlug` to `ai-dev-framework`.
- In `ServiceCards.astro`, key `SERVICE_ICONS` by `operations-console` (`lucide:layers`) and `ai-dev-framework` (`lucide:terminal`). Keep `financial-normalization`.
- In both copy files, remove the `bragstack` entry from `projects`. Keep `portfoliosnap` and `mousai` (Q11 A).
- Delete `public/servicos/projetos/bragstack.webp` only if no other code reads it. Search first with `rg bragstack.webp`.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ drops BragStack and Amnesia from every services reference`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 7: Mark BragStack and Amnesia as discontinued

**Requirement:** REQ-039
**Files:**
- Modify: `src/content/projects/bragstack.md`
- Modify: `src/content/projects/amnesia-claude-code.md`
- Modify: `tests/sales/proof-cases.test.ts`

**Test changes:** Snapshots that render the portfolio or lab lists (`portfolio.pt.html`, `lab.pt.html`, `home.pt.html`) change only because of the discontinued badge and the featured flag; regenerate them and list them in the task commit.

**Grill:** Q12
**Team:**
- Track: content
- Implementer: frontend-engineer (skills: dev, write)
- Reviewers: test-reviewer, copy-reviewer

**Step 1: Write the failing test**
Add this test to `tests/sales/proof-cases.test.ts`. Add any missing imports.
```ts
describe('discontinued cases', () => {
  it('marks BragStack and Amnesia as discontinued with live case pages', async () => {
    for (const slug of ['bragstack', 'amnesia-claude-code']) {
      for (const locale of ['pt-BR', 'en'] as const) {
        const { project, html } = await renderCase(slug, locale);
        expect(project.discontinued).toBe(true);
        expect(html).toContain(messagesFor(locale).catalog.discontinued);
        expect(html).not.toContain('bragstack.app"');
        expect(html).not.toContain('github.com/nandomoreirame/amnesia-claude-code"');
      }
    }
  });
});
```

**Step 2: Run test to verify it fails**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: FAIL because `project.discontinued` is false.

**Step 3: Write minimal implementation**
In both pt-BR project files add `discontinued: true`, set `liveUrl: null` and `repoUrl: null`, and set `featured: false` (Q12 A, the `abracce` pattern). The English files inherit the flags through `translationOf`; change them only if the schema needs it.
Keep both case pages. Do not delete any file.

**Step 4: Run test to verify it passes**
Run: `./node_modules/.bin/vitest run tests/sales/proof-cases.test.ts --reporter=verbose`
Expected: PASS with `✓ marks BragStack and Amnesia as discontinued with live case pages`.

**Step 5: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---
### Task 8: Run the regression gate

**Requirement:** REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014, REQ-015, REQ-016, REQ-017, REQ-018, REQ-021, REQ-022, REQ-023, REQ-024, REQ-025, REQ-026, REQ-027, REQ-028, REQ-029, REQ-030, REQ-031, REQ-032, REQ-033, REQ-034, REQ-035, REQ-043
**Files:**
- Modify: `docs/specs/services-pages/STATE.md`

**Test changes:** Name every snapshot or test file that fails only because a case link, a badge or the featured flag changed, with the reason. Change no other test. On 2026-11-20 `npm run verify` passed in full (4080 unit tests, 43 build tests), so any other failure is new.

**Team:**
- Track: frontend
- Implementer: frontend-engineer (skills: dev)
- Reviewers: test-reviewer, type-safety-reviewer

**Step 1: Define the verification**

Run: `npm run verify`
Expected: The type check, the unit suite, the build and the build tests pass. Every check in `## Checks` passes.

**Step 2: Make the change**
Run the full gate. Fix every new failure at its cause.
- Keep the REQ-001 to REQ-036 tests green. Do not loosen them.
- Regenerate only the snapshots named under Test changes in Tasks 6 and 7.
- Update `STATE.md` with the proof-cases status, the open grill questions, and the gate result.
- Do not push.

**Step 3: Run the verification**
Run: `npm run verify`
Expected: PASS. Then Fernando does the Human check below.

**Step 4: Commit**
Run: `/git commit` (only when Fernando asks for a commit)

---

## Human check (after Task 8)

1. Open `/servicos`. Check that "Provas de trabalho" shows the four cases in order, two of them with the "Confidencial" pill.
2. Open each new case page from its card. Check the confidential notice and that no client name of Liquid AI appears.
3. Open `/portfolio/bragstack` and `/lab/amnesia-claude-code`. Check the "Descontinuado" badge and that no link remains.
4. Open the home page. Check that the services block links the new cases.
5. Repeat on `/en/services` and the English case pages.
