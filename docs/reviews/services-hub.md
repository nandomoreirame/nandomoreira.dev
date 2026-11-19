# Review: services-hub

- **Round:** 2026-11-18
- **Open findings:** 9
- **State:** awaiting independent review
- **Independent review:** pending (self-assessment)

> File rewritten whole on every `/rpi review`. A finding only disappears from here
> because it stopped existing in the code: whoever fixes it does not mark it resolved.

<!-- findings:begin -->

| Severity | File:line | Issue | Suggested fix |
|----------|-----------|-------|---------------|
| Critical | (gate) | prettier: Code style issues in src/lib/audit/offer.ts, tests/api/hire-form.test.ts, tests/i18n/language-suggestion.test.ts | fix before anything else |
| Standards | — | — | — |
| High | tests/sales/floating-actions.test.ts | TAMPER: removeu o caso que garantia FloatingActions/#topo em toda página de vendas ao aposentar SalesLayout, sem allowlist no plano e sem substituição em BaseLayout | Ou allowliste o path no plano com razão (SalesLayout retirado) e remova o componente morto, ou mova FloatingActions para BaseLayout e reinstaure o teste no hub |
| High | tests/sales/review-copy-en.test.ts | TAMPER: removeu o teste que localizava links de detalhe em ServiceBlocks (en) sem allowlist; coverage de i18n dos cards legados caiu | Allowliste no plano se ServiceBlocks deixou de ser superfície de venda, ou reaponte o teste para ServicesPage e os labels caseLabel/detailLabel em en |
| High | tests/search/palette-markup.test.ts | TAMPER: removeu a asserção de que a command palette não aparece no SalesLayout sem substituir por cobertura equivalente pós-retirada | Allowliste a remoção (SalesLayout não existe) ou asserte que /servicos via BaseLayout ainda carrega a palette |
| High | tests/sales/landing-page.test.ts | TAMPER: deletou landing-page.test.ts, layout.test.ts, layout-en.test.ts e pages-en.test.ts na retirada do SalesLayout sem declará-los em Test changes do plano | Acrescente os quatro paths em Test changes da tarefa de cleanup com a razão SalesLayout retired, ou restaure cobertura mínima do hub em BaseLayout |
| Medium | src/components/sales/FloatingActions.astro:1 | Componente FloatingActions ficou órfão: nenhum import em src/ após remover SalesLayout | Delete o componente e o teste restante, ou reanexe-o em BaseLayout se o botão Voltar ao topo ainda for desejado no hub |
| Spec | — | — | — |
| Medium | src/components/pages/ServicesPage.astro:47 | Card de destaque da auditoria ocupa max-w-page inteiro enquanto o texto só tem max-w-measure no lead: sobra faixa vazia à direita e o espaçamento interno fica estranho (feedback do dono do produto) | Restringir o card a max-w-measure (ou grid 2 colunas com arte/CTA na direita), alinhar padding e gap ao ritmo das outras seções do hub |
| Medium | src/components/pages/ServicesPage.astro:83 | Dono do produto pediu remover o link Ver o trabalho que prova dos cards; REQ-002 e Decision 4 exigem 4 service cards with cases, e main-services/catalog assertam os hrefs de portfolio | Atualizar SPEC/plano (REQ-002) para tirar cases dos cards e manter só a seção Provas, depois remover caseLabel do card, ajustar copy e testes; não remova só o markup sem mudar o requisito |
| Low | src/components/pages/ServicesPage.astro:33 | Hero do /servicos perdeu SalesHero/HeroArt e o parallax de mouse; o plano Task 6 reescreveu o hub sem arte, mas o dono notou a regressão visual | Se o parallax for desejado no hub, reintroduzir HeroArt (ou Portrait) no hero de ServicesPage com data-parallax; senão documentar no SPEC que o hero do hub é só tipografia |

<!-- findings:end -->

## Checks

<!-- checks:begin -->

| Check | Test | Holds |
|-------|------|-------|
| C1 | tests/sales/main-services.test.ts::renders /servicos and /en/services with the 7 hub sections | yes |
| C2 | tests/sales/catalog.test.ts::offers the 5 core services in order with proving cases | yes |
| C3 | tests/sales/detail-page.test.ts::serves the AI app audit sub-page and returns 404 for unpublished slugs | yes |
| C4 | tests/sales/host.test.ts::redirects contrate hosts and legacy audit paths with 301 | yes |
| C5 | tests/sales/main-services.test.ts::renders hub with commandfor=quote-dialog | yes |
| C6 | tests/sales/form.test.ts::quote dialog redirects with orcamento query and hash | yes |

<!-- checks:end -->
