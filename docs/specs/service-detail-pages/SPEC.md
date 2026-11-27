# Spec: Service Detail Pages

**Glossary:** none
**Parent spec:** `docs/specs/services-pages/SPEC.md` (REQ-001 to REQ-043, decisions P-01 to P-14 and A-01 to A-08). This spec numbers its requirements from REQ-101, so the two specs never share an ID.

## Problem Statement

Only one of the five services has a detail page: `/servicos/auditoria-apps-ia`. The other four hub cards (Sistemas web, IA, dados e automação, Governança de IA, Sites, blogs e lojas virtuais) give a summary and four bullets, and then the visitor must ask for a quote without knowing how the work runs, what they receive, or what it excludes. `ServiceDetail.astro` already renders any service that has `detail` and `href` (parent REQ-011, REQ-020), but several headings in it name the diagnosis, and the page has no proof section and no hero art.

## Goals

- Each of the four services has a published detail page in pt-BR and English with the same section set as the audit page.
- A visitor can tell, in one pass, who the service is for, how the work starts (30 minutes at no cost, A-05), the stages, what they receive, what is out of scope, and which real projects prove it.
- Every visible string comes from catalog or copy data, with English parity, no invented number, and no confidential client detail.
- The hub links each card to its page. Each page has its own title, description, canonical, hreflang pair, sitemap entry, Open Graph image, Service and FAQPage JSON-LD, and an entry in the machine-readable indexes.

## Context

### What exists

- `src/components/sales/ServiceDetail.astro` renders hero, symptoms (`fit`), checks (`included`), workflow (`ProcessColumns`), stages (`StageStepper`), deliverables, potential, exclusions, "Quem faz o trabalho" with photo, FAQ (`FaqList`), the closing card (`ClosingCta`) and a mobile sticky CTA.
- `src/pages/servicos/[slug].astro` and `src/pages/en/services/[slug].astro` render `AuditPage.astro` for any slug whose service has `href`, and answer 404 otherwise.
- `AuditPage.astro` already sets `<title>` from `service.title`, the description from `detail.hero.lead`, and a Service JSON-LD from `serviceLd`.
- The hub (`ServicesPage.astro`) shows the detail link on a card only when `service.href` is set (parent REQ-014).
- The hub proof cards are built inline in `ServicesPage.astro` from `hub.proofs.cases` and rendered by `ProofStack.astro`.
- `docs/research/services-pricing/DELIVERY-AND-PRICING.md` sections 2.1 to 2.4 describe the client journey of each of the four services. Its section 3.5 has price ranges for them, marked as internal estimates that must not be published.

### Sources of content (facts only)

| Source | Use |
|--------|-----|
| `src/lib/sales/catalog.ts`, `catalog-en.ts` | Title, summary, audience, `receives`, `caseSlug` of each service |
| `docs/research/services-pricing/DELIVERY-AND-PRICING.md` §2.1 to §2.4 | Journey and first paid phase of each service |
| `src/content/projects/*.md`, `projects-en/*.md` | Proof cases (already published text; confidential ones stay redacted) |
| `src/content/profile/profile.md`, `~/hub/career/src/CV-fde-Fernando-Moreira-20261114.md` | "Quem faz o trabalho" facts |
| `src/lib/sales/proof.ts` | The Ateliê Eh Pique testimonial (a store) |
| `src/content/posts/meu-harness-de-ia-com-rpi.md` | Method behind Governança de IA |

### Confirmed decisions inherited

A-01 (hero art), A-02 (standard closing card), A-04 (Avex references), A-05 (30 minutes at no cost for every service), A-06 (full-bleed sections, `FaqList`, `ClosingCta`, sticky CTA below `md`), A-07 (proof cases, BragStack and Amnesia discontinued) and A-08 (scope cards, author photo) apply to every new page. P-09 (no "5 úteis" promise for a shop) and P-10 (quote modal and WhatsApp only) apply too.

### Slugs (verified in the catalog and `SALES_SLUGS_EN`)

| Service id | pt-BR | English |
|------------|-------|---------|
| `web-product` | `/servicos/sistemas-web` | `/en/services/web-systems` |
| `automation` | `/servicos/ia-dados-automacao` | `/en/services/ai-data-automation` |
| `ai-governance` | `/servicos/governanca-ia` | `/en/services/ai-governance` |
| `website` | `/servicos/sites-lojas-virtuais` | `/en/services/websites-stores` |

## Verified Claims

| Claim | Source (file:line) | Verified |
|-------|--------------------|----------|
| const isAudit = service.service === AI_APP_AUDIT_SERVICE; | `src/components/sales/ServiceDetail.astro:24` | yes |
| <ClosingCta page={isAudit ? 'audit' : 'services'} {locale} /> | `src/components/sales/ServiceDetail.astro:134` | yes |
| included: 'O que eu verifico no diagnóstico', | `src/lib/sales/copy.ts:317` | yes |
| lead: 'O diagnóstico existe para você decidir | `src/lib/sales/copy.ts:323` | yes |
| excluded: 'O que o diagnóstico não inclui', | `src/lib/sales/copy.ts:326` | yes |
| anatomy: z.array(item.extend({ note: z.string().min(1) })).length(4), | `src/lib/sales/catalog-schema.ts:19` | yes |
| slug: 'sistemas-web', | `src/lib/sales/catalog.ts:280` | yes |
| slug: 'ia-dados-automacao', | `src/lib/sales/catalog.ts:296` | yes |
| slug: 'governanca-ia', | `src/lib/sales/catalog.ts:312` | yes |
| slug: 'sites-lojas-virtuais', | `src/lib/sales/catalog.ts:328` | yes |
| export const STAGE_STEPPER_ROUTES = new Set(['/servicos/auditoria-apps-ia', '/en/services/ai-app-audit']); | `tests/helpers/client-scripts.ts:104` | yes |
| { path: '/servicos/auditoria-apps-ia' }, | `src/lib/aeo/sitemap.ts:62` | yes |
| { 'pt-BR': '/servicos/auditoria-apps-ia', en: '/en/services/ai-app-audit' }, | `src/lib/i18n/routes.ts:19` | yes |
| staticPage('/servicos/auditoria-apps-ia' | `src/lib/og/pages.ts:98` | yes |
| {service.href && <a href={service.href} class={link}>{hub.services.detailLabel}</a>} | `src/components/pages/ServicesPage.astro:103` | yes |
| Não publicar** essas faixas | `docs/research/services-pricing/DELIVERY-AND-PRICING.md:245` | yes |

## Requirements

### P1 (MVP)

1. **[REQ-101]** WHEN the sales catalog loads THEN the system SHALL validate a `detail` record and an `href` for `sistemas-web`, `ia-dados-automacao`, `governanca-ia` and `sites-lojas-virtuais` in pt-BR and for `web-systems`, `ai-data-automation`, `ai-governance` and `websites-stores` in English, and the routes of the slug table SHALL answer 200.
2. **[REQ-102]** WHEN a new detail page renders THEN the system SHALL show its sections in this order: hero, symptoms, scope of the first phase, workflow, stages, deliverables, potential, exclusions, proof, "Quem faz o trabalho" with the author photo, FAQ, closing card, and the sticky CTA below `md`.
3. **[REQ-103]** WHEN a detail page renders a heading that names the offer (the first-phase scope title, the exclusions title and the potential lead) THEN the system SHALL read it from that service's `detail.labels`, and the audit page SHALL keep its current strings.
4. **[REQ-104]** WHEN a detail page renders THEN the system SHALL show the hub hero artwork (`HeroArt`, A-01) in the hero section, with the H1, lead and CTA in the text column.
5. **[REQ-105]** WHEN a detail page has `detail.proofs` THEN the system SHALL show a "Provas de trabalho" section with one `ProofStack` card per listed project slug, the first being the service `caseSlug`, SHALL redact confidential cases as in parent REQ-034, and SHALL NOT list `bragstack` or `amnesia-claude-code`.
6. **[REQ-106]** WHEN a detail page renders its workflow THEN the first step SHALL say that the first conversation takes 30 minutes at no cost (A-05), and the stages SHALL follow the journey of that service in `DELIVERY-AND-PRICING.md` §2.1 to §2.4.
7. **[REQ-107]** WHEN a visitor activates the hero CTA, the sticky CTA or the closing card on a detail page THEN the system SHALL open `#quote-dialog` with that page's service preselected.
8. **[REQ-108]** WHEN a detail page closes THEN the system SHALL render the standard `ClosingCta` card (A-02) with an entry of its own per service and locale, quote-only, naming the free 30-minute conversation.
9. **[REQ-109]** WHEN a new detail page renders THEN the system SHALL show no price, price range, hourly rate, day rate or delivery deadline, and the only figures SHALL be those the invented-numbers allowlist permits.
10. **[REQ-110]** WHEN a new detail page renders in English THEN the system SHALL show the same fields as in pt-BR with no Portuguese leakage.
11. **[REQ-111]** WHEN a visitor views the hub in either locale THEN each of the five service cards SHALL link to its detail page with the detail label from copy data.
12. **[REQ-112]** WHEN a published detail route loads THEN the client-script gate SHALL allow the `data-stage-stepper` script within 512 bytes gzip on that route, and the allowed routes SHALL be derived from `detailSlugs` in both locales.
13. **[REQ-113]** WHEN a detail page renders THEN the system SHALL use `service.title` with the title separator as `<title>`, `detail.hero.lead` as the meta description, a canonical URL, an hreflang pair to the other locale, and an Open Graph image path of its own.
14. **[REQ-114]** WHEN the sitemap, the static route pairs or the Open Graph page list are built THEN the system SHALL include every published detail page in both locales, derived from `detailSlugs` and `SALES_SLUGS_EN` and not from a hard-coded audit path.
15. **[REQ-115]** WHEN a detail page renders THEN the system SHALL emit a Service JSON-LD from `serviceLd` and a FAQPage JSON-LD whose questions and answers equal `detail.faq`, both serialised by `serialiseJsonLd`.
16. **[REQ-116]** WHEN `llms.txt`, `llms-full.txt`, `ai-index.json` or `AGENTS.md` are built THEN the system SHALL list every published service detail page with its title, summary and absolute URL in the file's locale.

### P2 (Should Have)

17. **[REQ-117]** WHEN the new sections render next to each other THEN the system SHALL alternate surface backgrounds as on the audit page (parent REQ-019).
18. **[REQ-118]** WHEN the "Sites, blogs e lojas virtuais" page renders THEN the system SHALL show the Ateliê Eh Pique testimonial from `proof.ts` in the proof section, and no other page SHALL reuse it.

### P3 (Nice to Have)

19. **[REQ-119]** WHEN a detail page lists a proof case THEN the system SHALL let the visitor reach the other detail pages through a "Outros serviços" link row from catalog data.

## Edge Cases

- A `detail.proofs` slug with no project in the requested locale: the card is dropped and a test fails, so a typo never reaches production.
- A confidential case on a page: the title is the redacted one and no client name renders (parent REQ-034, `tests/helpers/confidential-clients.ts`).
- A service without `detail.labels`: the page falls back to the generic headings of `salesCopy().detail`, never to the audit wording.
- English route disabled (`EN_PUBLISHED` false): every English detail route answers 404, as today.
- Draft copy left unreviewed: it ships only after Fernando approves; each draft block carries a `// Draft copy, pending Lex review (D-01)` comment.
- The audit page must render byte for byte as before, except the hero art (REQ-104) and the `labels` move (REQ-103).

## Architecture Decisions

- Reuse `ServiceDetail.astro` and the two `[slug].astro` routes. No new page component per service.
- Rename nothing in this delivery. `AuditPage.astro` keeps its name; a later refactor may call it `ServiceDetailPage`.
- Move the proof-card builder from `ServicesPage.astro` to `src/lib/sales/proof-cards.ts` so the hub and the detail pages share it.
- Add `labels` and `proofs` as optional fields of `detailSchema`; make `anatomy` and `addons` optional, because no page renders them and new services should not carry dead copy.
- Add one `ClosingCtaPage` key per service id (`web-product`, `automation`, `ai-governance`, `website`) and pick the key from `service.service`.
- Derive the stage-stepper routes, the sitemap entries, the static route pairs and the Open Graph pages from `detailSlugs` instead of the audit path.

## Grilling Log

Questions only Fernando can answer. Each has options; option A is the recommendation. Implementation tasks name the question they depend on.

**Answered by Fernando on 2026-11-20: G1 to G8, all option A.** The answers change no requirement or task. Note on G1: on 2026-11-20 the audit detail page (`/servicos/auditoria-apps-ia`) renders no `data-hero-art`. The A-01 art is on the hub hero only. Task 5 therefore adds `HeroArt` to all five detail pages, the audit included.

| # | Question | Options | Recommendation |
|---|----------|---------|----------------|
| G1 | Do the detail pages get the hero art? | A: `HeroArt` on all five detail pages, the audit included. B: only on the four new pages. C: no art on detail pages. | A: one layout for every detail page, consistent with A-01. |
| G2 | Do the new pages show a price? | A: no price; say "valor fechado depois da primeira conversa". B: publish the floors of §3.5 (R$ 5.900 web, R$ 3.900 dados, R$ 8.900 governança). C: price only on one page. | A: §3.5 says not to publish these ranges until you compare them with real proposals. |
| G3 | How is the first paid phase named and sold? | A: as in §2.1 to §2.4: "Desenho e escopo" (web), "Mapeamento" (dados), "Imersão" (governança), "Proposta de escopo" (sites, included in the project). B: one generic "Escopo" phase on all four. | A: each name says what the client buys. |
| G4 | Does the diagnosis credit rule (P-03) extend to the new first phases? | A: no credit promise on the new pages for now. B: the first-phase fee becomes credit on the build if it starts within 60 days. | A: P-03 was confirmed for the audit only. |
| G5 | Do the sites page and the others publish a timeline? | A: no timeline; it comes in the proposal. B: "Landing ou site institucional com conteúdo pronto: em geral 5 dias úteis" on the sites page only. | A: P-09 already limits "5 úteis", and §2.1 marks it as an estimate to validate. |
| G6 | Which proof cases go on each page? | A: Sistemas web: `operations-console`, `seu-atelie-aqui`. IA, dados e automação: `financial-normalization`, `data-insights-platform`, `job-radar`. Governança de IA: `ai-dev-framework`, `forja`. Sites: `encantos-brincantes`, `atelie-eh-pique` (with its testimonial), `sudadhara`. B: only the `caseSlug` of each service. | A: two or three real cases per page, all already published, confidential ones redacted. |
| G7 | What does each service exclude? | A: the draft lists in "Proposed Copy" below. B: Fernando writes the lists. | A, after Fernando checks each line, because scope limits are commitments. |
| G8 | Publish all four together or one by one? | A: all four in one release after Lex reviews the copy. B: one at a time, in the order of the plan. | A: the hub links all five cards at once and the copy review happens once. |

| # | Answer (Fernando, 2026-11-20) |
|---|-------------------------------|
| G1 | A: `HeroArt` on all five detail pages, the audit included |
| G2 | A: no price; "valor fechado depois da primeira conversa" |
| G3 | A: Desenho e escopo, Mapeamento, Imersão, Proposta de escopo |
| G4 | A: no credit promise on the new pages |
| G5 | A: no timeline; it comes in the proposal |
| G6 | A: the proof lists of the G6 row |
| G7 | A: the draft exclusion lists in "Proposed Copy", which Fernando checks line by line in the copy review |
| G8 | A: all four in one release after Lex reviews the copy |

## Constraints

- No number that is not in an approved source; the invented-numbers gate runs on every page.
- No client name or metric of a confidential case.
- Keep A-01, A-02 and A-06. Do not edit `src/styles/global.css` `.art-layer`, `src/lib/art/index.ts`, `src/components/layout/SiteControls.astro`, `tests/art/*` or `src/assets/posts/2026/terminal-noir-desktop.webp`.
- Draft copy is marked with `// Draft copy, pending Lex review (D-01)` until Lex reviews and Fernando approves.
- Commit only when Fernando asks. Never push.
- About 15 tests fail before this work because of uncommitted changes by others (navigation order, full-page pt snapshots, closing-card margins). Tasks must not count them as their own regressions.

## Out of Scope

| Item | Reason |
|------|--------|
| Prices and timelines for the new services | Pending G2 and G5; internal estimates only |
| New illustrations per service | A-01 reuses the hub art |
| Calendar booking | P-10 |
| Renaming `AuditPage.astro` | Cosmetic; later refactor |
| English review by Tess beyond parity tests | Separate request after Lex |

## Test Seams

| Seam | What it catches | What it misses |
|------|-----------------|----------------|
| Catalog parse (`servicesFor`, `detailFor`) | Missing or malformed `detail`, `labels`, `proofs`, slugs | Visual layout |
| Route render (`renderToResponse` on `[slug].astro`) | Status, section order, H1, title, JSON-LD, CTA wiring | Real browser behaviour |
| `closingCta(page, locale)` | Missing per-service entry, wrong quote service | Card styling |
| AEO builders (`buildLlmsTxt`, `buildAiIndex`, `buildAgentsMd`, `sitemapEntries`, `ogPages`) | Missing detail URL in a machine file | Search engine indexing |
| Client-script gate | Stepper script on a route outside `detailSlugs` or over budget | Runtime behaviour of the stepper |

## Test Strategy

- Unit: catalog schema and data tests per service, closing-card entries, proof-card builder, AEO builders.
- Integration: AstroContainer render of each route in both locales, with `ptLeftovers` and `inventedNumbersIn` on the visible text.
- Build: the existing build tests (`*.build.test.ts`) and the client-script gate after `npm run build`.
- E2E: none; Fernando checks the four pages in the browser on `localhost:4321`.

## Requirement Traceability

| ID | Description | Priority | Status |
|----|-------------|----------|--------|
| REQ-101 | Four services have `detail` and `href`, routes answer 200 | P1 | Pending |
| REQ-102 | Section order of a new detail page | P1 | Pending |
| REQ-103 | Offer-named headings come from `detail.labels` | P1 | Pending |
| REQ-104 | Hero art on detail pages | P1 | Pending |
| REQ-105 | Proof section from `detail.proofs` | P1 | Pending |
| REQ-106 | Workflow starts with the free 30 minutes; stages follow the journey | P1 | Pending |
| REQ-107 | CTAs open the quote dialog with the service | P1 | Pending |
| REQ-108 | Per-service closing card | P1 | Pending |
| REQ-109 | No price or deadline on new pages | P1 | Pending |
| REQ-110 | English parity | P1 | Pending |
| REQ-111 | Hub links all five cards | P1 | Pending |
| REQ-112 | Stepper script allowed on every detail route | P1 | Pending |
| REQ-113 | Title, description, canonical, hreflang, OG image | P1 | Pending |
| REQ-114 | Sitemap, route pairs and OG list from `detailSlugs` | P1 | Pending |
| REQ-115 | Service and FAQPage JSON-LD | P1 | Pending |
| REQ-116 | Machine indexes list the detail pages | P1 | Pending |
| REQ-117 | Alternating surfaces | P2 | Pending |
| REQ-118 | Ateliê testimonial on the sites page | P2 | Pending |
| REQ-119 | "Outros serviços" link row | P3 | Pending |

## Proposed Copy (draft, 2026-11-20)

Every block below is a draft for Lex to review (D-01) and Fernando to approve. Facts come from the sources in Context; no figure is added. English versions are written in the content tasks with the same facts.

### Sistemas web (`sistemas-web`, `web-product`)

- **Hero:** H1 "Um sistema com login e dados, feito para durar." Lead "Começo pelo desenho do que precisa existir na primeira versão. Depois construo em partes, com testes, e entrego o código e as contas no seu nome." CTA "Quero conversar sobre meu sistema".
- **Quando buscar ajuda (fit):** a planilha virou o sistema; o protótipo não aguenta clientes reais; cada pessoa precisa ver só o que é dela; ninguém sabe mexer no código que existe.
- **O que entra no desenho (included, `labels.included`):** telas e regras de negócio; dados e permissões; recorte da primeira versão; preço e prazo da construção (§2.2).
- **Como vai funcionar (workflow):** Primeira conversa (30 minutos, sem custo) → Desenho e escopo → Construção em partes, com ambiente de teste → Publicação e entrega.
- **Etapas:** Desenho; Construção; Acompanhamento.
- **O que você recebe:** área logada com login; painel administrativo; testes automatizados desde o início; código documentado e seu; ambiente de teste; publicação combinada; instruções de operação; código e contas no seu nome.
- **Potencial (`labels.potentialLead` "O desenho existe para você saber o que vai construir antes de investir na construção."):** conversa sem custo; recorte antes do código; o código é seu.
- **Não inclui (G7):** aplicativo nativo para lojas de aplicativos; produção de textos e imagens do produto; operação do sistema no dia a dia pela sua equipe.
- **Provas (G6):** `operations-console` (confidencial), `seu-atelie-aqui`.
- **FAQ:** "Preciso ter tudo definido?"; "O código fica comigo?"; "Quanto custa?" (valor depois do desenho, G2); "Dá para começar pequeno?".

### IA, dados e automação (`ia-dados-automacao`, `automation`)

- **Hero:** H1 "Menos trabalho manual. Mais rotina que roda sozinha." Lead "Mapeio o trabalho repetitivo de hoje, escolho com você a primeira rotina que vale automatizar e entrego funcionando com dados reais, testes e instruções."
- **Fit:** horas copiando dados entre ferramentas; cada arquivo chega num formato; o relatório sempre atrasa; erro manual que custa caro.
- **O que entra no mapeamento (`labels.included`):** fluxo atual; integrações; riscos dos dados; recorte e preço da primeira automação (§2.3).
- **Workflow:** Primeira conversa (30 minutos, sem custo) → Mapeamento → Primeira rotina com dado real controlado → Entrega e acompanhamento.
- **Etapas:** Mapeamento; Primeira rotina; Acompanhamento.
- **O que você recebe:** integração entre as ferramentas que você usa; tratamento e normalização dos dados; relatórios automáticos; menos erros manuais; testes da rotina; instruções do que roda sozinho e do que ainda é manual; aviso quando a rotina falha.
- **Não inclui (G7):** limpeza de todo o histórico de dados de uma vez; licenças das ferramentas; decisões tomadas pela IA sem revisão humana.
- **Provas (G6):** `financial-normalization` (confidencial), `data-insights-platform` (confidencial), `job-radar`.

### Governança de IA (`governanca-ia`, `ai-governance`)

- **Hero:** H1 "Seu time já programa com IA. Falta provar que o código está certo." Lead "Defino com o seu time o que o agente faz sozinho, o que exige revisão e quais verificações barram uma entrega errada, com especificação e testes."
- **Fit:** o agente entrega código que ninguém revisou; teste afrouxado até ficar verde; cada pessoa usa a IA de um jeito; ninguém consegue mostrar o que o agente fez.
- **O que entra na imersão (`labels.included`):** fluxo atual do time; regras propostas; esboço de testes e evidências; oficina com o time (§2.4).
- **Workflow:** Primeira conversa (30 minutos, sem custo) → Imersão → Oficina com o time → Entrega do método e, se contratada, implantação no repositório.
- **Etapas:** Imersão; Implantação no repositório; Acompanhamento.
- **O que você recebe:** fluxo de trabalho com especificação e testes; regras e limites para os agentes; memória e contexto compartilhados; revisão independente antes de entregar; documento de regras e checklist; como provar cada entrega.
- **Não inclui (G7):** licenças de ferramentas de IA; treinamento de modelos; auditoria de segurança do produto (é o serviço de auditoria).
- **Provas (G6):** `ai-dev-framework` (confidencial), `forja`; link para o post do harness RPI no "Quem faz o trabalho".

### Sites, blogs e lojas virtuais (`sites-lojas-virtuais`, `website`)

- **Hero:** H1 "Um site que explica o seu trabalho e leva o cliente até você." Lead "Design aprovado antes do código, rápido no celular, feito para ser encontrado no Google e por agentes de IA, com contato direto."
- **Fit:** o cliente pergunta tudo pelo WhatsApp; você depende só de rede social; a loja vende por mensagem; o site atual é lento no celular. (Sources: summaries of `encantos-brincantes`, `abracce`, `sudadhara`, `atelie-eh-pique`.)
- **O que entra na proposta (`labels.included`):** objetivo e páginas; o que fica de fora; conteúdo e acessos necessários; prazo e valor na proposta (§2.1).
- **Workflow:** Primeira conversa (30 minutos, sem custo) → Proposta de escopo → Design para aprovação antes do código → Construção, publicação no seu domínio e instruções.
- **Etapas:** Escopo e design; Construção e publicação; Acompanhamento.
- **O que você recebe:** design sob medida; feito para ser encontrado no Google; rápido no celular; botão de contato direto; publicação no seu domínio; instruções para atualizar o conteúdo.
- **Não inclui (G7):** produção de textos e fotos; gestão de redes sociais; anúncios pagos.
- **Provas (G6):** `encantos-brincantes`, `atelie-eh-pique` (com o depoimento, REQ-118), `sudadhara`.
