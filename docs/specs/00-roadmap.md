---
project: nandomoreira-dev
generated_at: 2026-08-08
current_sprint: 2
completed_features:
  - infra-deploy-spike
  - design-system-foundation
  - content-data-layer
  - project-catalog
  - home-page
  - aeo-base
total_sprints: 6
source_docs:
  - docs/BRIEF.md
  - docs/PRD.md
  - docs/MVP-SCOPE.md
  - docs/DESIGN-GUIDELINES.md
---

# Roadmap: nandomoreira.dev

## Overview

O portfólio publicado apresenta um desenvolvedor web full-stack genérico enquanto o
trabalho real do último ano é ferramental de agentes de IA, e o site está invisível
para o leitor que hoje faz a triagem inicial: não há `llms.txt`, `sitemap.xml`, dados
estruturados nem rota que um agente possa consultar.

A resposta é um portfólio que é a própria demonstração do que afirma. A camada humana
é 100% em português, escaneável em seções, com 8 cases que explicam a decisão técnica
e não só a lista de tecnologias. A camada de máquina é 100% em inglês: base AEO,
currículo em JSON Resume, servidor MCP com cinco tools e um canal de contratação
verificáveis por qualquer agente sem renderizar a página.

A persona principal é o avaliador técnico decidindo em poucos minutos se vale marcar
uma conversa. A persona secundária, e a tese do produto, é o agente de IA fazendo
triagem em nome dele. A hipótese sob teste é que o problema é de posicionamento e não
de acervo.

## Sprint Table

| Sprint | Slug | Objetivo | Features | Depende de | Done criteria | Esforço |
|--------|------|----------|----------|------------|---------------|---------|
| 1 | `infra-spike` | Provar que Astro 7 SSR sobe no Firebase App Hosting sem o adapter oficial, ou acionar o plano B | `infra-deploy-spike` (F8.1–F8.3) | — | Astro 7 SSR mínimo com `@astrojs/node` standalone e `apphosting.yaml` próprio respondendo em produção; deploy reproduzível por comando documentado. Em caso de falha, plano B (Hosting estático + Cloud Functions) decidido e registrado em ADR | 2 dias |
| 2 | `foundation` | Tokens, componentes base e a fonte única de verdade alimentando um catálogo que renderiza | `design-system-foundation` (—), `content-data-layer` (F3), `project-catalog` (F2) | sprint-1 | Tokens de cor, tipografia, espaçamento e raio no CSS e usados por nome; sete componentes base com todos os estados obrigatórios; catálogo renderizando da content collection com 1 case real; build falha com projeto inválido, comprovado por teste; fallback determinístico de imagem funcionando | 4 dias |
| 3 | `content` | Escrever a evidência e só então montar o hero que ela sustenta | `case-content` (—), `home-page` (F1) | sprint-2 | 8 cases publicados, 2 por bloco nos quatro blocos; nenhum link quebrado em projeto privado; página de case legível em 320px; home com um único CTA primário acima da dobra levando ao catálogo; seções na ordem definida, projetos antes de serviços; nenhum serviço sem case que o comprove; números da trajetória com a narrativa que os contextualiza | 1 semana |
| 4 | `agent-discovery` | Tornar o conteúdo encontrável e consumível por agente sem renderizar página | `aeo-base` (F4), `structured-resume` (F5) | sprint-3 | `/llms.txt`, `/AGENTS.md`, `/robots.txt` e `/sitemap.xml` respondendo 200 em inglês; JSON-LD `Person`, `WebSite` e `CreativeWork`/`SoftwareApplication` passando em validador de dados estruturados; `/api/resume.json` validando contra o schema JSON Resume com a extensão isolada em chave própria; `/api/resume.txt` em texto puro; tudo derivado da fonte única; nenhuma informação sensível nas rotas de máquina | ~3 dias |
| 5 | `agent-action` | O agente deixa de só ler e passa a agir | `mcp-server` (F6), `hire-endpoint` (F7) | sprint-4 | `/api/mcp` com as 5 tools respondendo, validado com um cliente MCP real e não apenas por teste unitário; nenhuma tool retorna dado divergente do site; erro JSON-RPC padronizado sem stack trace; `/api/hire` aceitando payload válido e rejeitando os quatro casos de abuso; registro sobrevive a falha de entrega do e-mail; regras do Firestore negam leitura pública de `hire_requests` | ~4 dias |
| 6 | `launch` | Endurecer e apontar o domínio | `launch-hardening` (F8.4–F8.6) | sprint-5 | Lighthouse acima de 90 em Performance, Acessibilidade e SEO; navegação completa por teclado com foco visível e ordem lógica; sem scroll horizontal em 320px; lint e type-check sem erro; validado em staging; domínio `nandomoreira.dev` apontado; site antigo desativado; revisado em celular real | 3 dias |

### Mapeamento com os milestones do MVP-SCOPE

| Milestone | Sprint |
|-----------|--------|
| M1 — Spike valida o deploy, ou plano B decidido | 1 |
| M2 — Catálogo renderiza da content collection, com 1 case real | 2 |
| M3 — 8 cases escritos e publicados | 3 |
| M4 — Quatro superfícies de agente respondendo, MCP validado com cliente real | 5 |
| M5 — Domínio apontado | 6 |

## Feature Index

Cada feature abaixo vira uma invocação de `/rpi:research <slug>`, salvo as marcadas
como conteúdo. As specs são salvas em `docs/specs/<slug>/SPEC.md`.

| Slug | PRD ID | Prioridade | Sprint | Descrição |
|------|--------|------------|--------|-----------|
| `infra-deploy-spike` | F8 (F8.1–F8.3) | P0 | 1 | Spike de deploy: Astro 7 com `@astrojs/node` standalone no Firebase App Hosting via `apphosting.yaml` próprio. Bloqueia todo o resto |
| `design-system-foundation` | — | P0 | 2 | Tokens semânticos de cor, tipografia, espaçamento, raio e motion, mais os sete componentes base em Astro com todos os estados obrigatórios. Derivada de `DESIGN-GUIDELINES.md`; sustenta F1 e F2 |
| `content-data-layer` | F3 | P0 | 2 | Fonte única de verdade em Astro Content Collections com schema Zod validado em build, alimentando site, currículo, `llms.txt`, JSON-LD e as tools do MCP |
| `project-catalog` | F2 | P0 | 2 | Grid agrupado pelos quatro blocos do acervo e página de case por projeto, com regra de integridade de link e fallback determinístico de imagem |
| `case-content` | — | P0 | 3 | **Conteúdo, não código. Não passa por `/rpi:research`.** Os 8 cases escritos, 2 por bloco. Está no índice por ser o maior risco do projeto (RISK-003) e item da Definition of Done |
| `home-page` | F1 | P0 | 3 | Home em seções escaneáveis com prova antes da oferta, um único CTA primário e cada serviço referenciando um case que o comprove |
| `aeo-base` | F4 | P0 | 4 | Superfície estática de descoberta para agentes e answer engines em inglês: `llms.txt`, `AGENTS.md`, `robots.txt`, `sitemap.xml` e JSON-LD |
| `structured-resume` | F5 | P0 | 4 | Currículo em JSON Resume com bloco de extensão próprio para agentes, tooling de IA e disponibilidade, mais versão em texto puro |
| `mcp-server` | F6 | P0 | 5 | Servidor MCP em `/api/mcp` com o SDK oficial na versão estável do protocolo, expondo `get_profile`, `list_projects`, `get_project`, `get_resume` e `check_availability` |
| `hire-endpoint` | F7 | P0 | 5 | Canal de contratação por agente com validação Zod estrita, limite de tamanho antes do parse, honeypot, rate limit por instância, persistência no Firestore e notificação por e-mail |
| `launch-hardening` | F8 (F8.4–F8.6) | P0 | 6 | Lighthouse, acessibilidade por teclado, validação em staging e cutover do domínio |

### Fora do MVP

Permanecem no PRD e entram depois do lançamento, sem sprint alocada neste roadmap.

| Slug | PRD ID | Prioridade | Versão alvo |
|------|--------|------------|-------------|
| `agents-page` | F9 | P1 | v1.1 |
| `dynamic-og-images` | F10 | P1 | v1.1 |
| `analytics` | F12 | P1 | v1.1 (necessária para fechar H3) |
| `catalog-filter` | F11 | P1 | v1.2 (primeira ilha interativa) |
| `i18n-foundation` | F15 | P1 | 2026-10 |
| `i18n-content` | F15 | P1 | 2026-10 |
| `i18n-sales` | F15 | P1 | em implementação (2026-11-13) |
| `services-pages` | — | P1 | implementação local concluída, revisão independente pendente |
| `interactive-demos` | F13 | P2 | v2.0 |

## Riscos que atravessam o roadmap

| # | Risco | Onde aparece | Como o roadmap responde |
|---|-------|--------------|-------------------------|
| RISK-001 | Astro SSR não sobe no App Hosting sem adapter oficial mantido | Sprint 1 | O spike é a sprint 1 inteira e bloqueia todo o resto. Plano B declarado em F8.2 |
| RISK-003 | Os 8 cases nunca são escritos (probabilidade **Alta**) | Sprint 3 | `case-content` é item explícito do índice e a sprint 3 escreve os cases **antes** da home, não depois |
| RISK-005 | Prazo estoura e nada vai ao ar | Fronteira entre sprints 4 e 5 | Ao fim da sprint 4 o conjunto do corte de emergência (F1, F2, F3, F4, F5, F8) está completo. Se o prazo estourar, pula-se a sprint 5 e F6/F7 entram depois, com o site já no ar |
| RISK-002 | `/api/hire` sem rate limit nativo na plataforma | Sprint 5 | Contador em memória por instância, aceito como aproximado. Cloud Armor fica como escalada |
| RISK-004 | Prova social exibida é legado Jekyll de 2018 | Sprint 3 | Narrativa de trajetória assumida na home, em vez de número agregado sem contexto |

## Status

Atualizado em 2026-08-08.

| Slug | Sprint | SPEC | Plano | Situação |
|------|--------|------|-------|----------|
| `infra-deploy-spike` | 1 | `infra-deploy-spike/SPEC.md` | `2026-08-08-infra-deploy-spike.md` | **Concluída** |
| `design-system-foundation` | 2 | `design-system-foundation/SPEC.md` | `2026-08-08-design-system-foundation.md` | **Concluída** |
| `content-data-layer` | 2 | `content-data-layer/SPEC.md` | `2026-08-08-content-data-layer.md` | **Concluída** |
| `project-catalog` | 2 | `project-catalog/SPEC.md` | `2026-08-08-project-catalog.md` | **Concluída** |
| `case-content` | 3 | `case-content/SPEC.md` | `2026-08-09-case-content.md` | **Concluída** (15 cases; o piso de 2 por bloco virou mínimo, não teto) |
| `home-page` | 3 | `home-page/SPEC.md` | `2026-08-08-home-page.md` | **Concluída** (portfólio e laboratório em seções separadas) |
| `aeo-base` | 4 | `aeo-base/SPEC.md` | `2026-08-08-aeo-base.md` | **Concluída** |
| `theme-restyle` | — | `theme-restyle/SPEC.md` | `2026-08-09-theme-restyle.md` | **Concluída** |
| `notes` | F14 | `notes/SPEC.md` | `2026-08-09-notes.md` | **Concluída**, depois sucedida por `blog-migration` |
| `blog-migration` | F14 | `blog-migration/SPEC.md` | `2026-08-09-blog-migration.md` | **Concluída** (40 posts importados, `/posts` + arquivo por ano; revoga REQ-002 de `notes`) |
| `ai-view` | — | `ai-view/SPEC.md` | `2026-10-08-ai-view.md` | **Concluída** |
| `generative-case-art` | — | `generative-case-art/SPEC.md` | `2026-10-07-generative-case-art.md` | **Concluída** |
| `structured-resume` | 4 | a escrever | a escrever | Desbloqueada pelo ADR-001 |
| `mcp-server` | 5 | a escrever | a escrever | Desbloqueada pelo ADR-001 |
| `hire-endpoint` | 5 | a escrever | a escrever | Desbloqueada pelo ADR-001 |
| `launch-hardening` | 6 | a escrever | a escrever | Desbloqueada pelo ADR-001 |

Specs e planos vivem em `docs/specs/<slug>/` e `docs/plans/`.

As quatro últimas ficaram sem spec porque plano A e plano B produziriam arquiteturas
diferentes para rota de servidor e para cutover. **Esse bloqueio caiu:** o ADR-001
confirmou o plano A, então elas podem ser especificadas quando convier.

### O que está em produção

O deploy **é automático desde 2026-08-09**: o backend tem o repositório GitHub conectado
e `rolloutPolicy: {"codebaseBranch": "main"}`, então push em `main` dispara build e
rollout sozinho, em cerca de 3 minutos. `traffic.current.splits[].build` da REST API é a
autoridade sobre o que está servindo.

Em 2026-08-09 a produção serve o acervo completo: 15 cases, blog migrado em `/posts` com
arquivo por ano de 2015 a 2019, as quatro rotas de máquina e os redirects legados
(`/notas`, `/projetos`) respondendo 301 real.

Fora do ar, porque nem spec têm: `/api/resume.json`, `/api/resume.txt`, `/api/mcp` e
`/api/hire`, todas 404.

### Próximo passo

Uma das quatro features sem spec, todas desbloqueadas pelo ADR-001. Por dependência do
corte de emergência do RISK-005, `structured-resume` (F5) vem primeiro: fecha a sprint 4
e completa o conjunto mínimo de lançamento.

## Como usar este roadmap

1. Rode `/rpi:research <feature-slug>` para a primeira feature da sprint corrente.
2. Depois que `/rpi:implement` concluir, atualize este arquivo: adicione o slug em
   `completed_features` no frontmatter e incremente `current_sprint` quando a sprint
   fechar.
3. Repita até todas as sprints estarem concluídas.

Ordem sugerida da sprint 2, por dependência: `design-system-foundation` e
`content-data-layer` em paralelo, `project-catalog` depois dos dois.

## Decision Log

- 2026-10-19: versão inglesa completa (`i18n-foundation`/`i18n-content`/`i18n-sales`) substitui a F15 `english-pages` e reverte "bilíngue completo descartado" do MVP-SCOPE; pedido do Fernando, sem esperar a H3.
- 2026-10-08: `ai-view` adiciona a visão IA de toda página (`<página>/ia`, `<página>.md`) e o switcher Humano | IA. Renderização no servidor com `marked` 18.1.0, abas só com CSS; o botão Copiar entra no script único do `PointerField`, que deixa de ser "só o efeito de ponteiro" e passa a ser o script do site, sob o mesmo orçamento de 1,5 KB.
- 2026-10-07: generative-case-art revoga duas decisões, por escolha do autor. Grid de
  cards volta a /portfolio e /lab (contra o theme-restyle), justificado pela arte gerada
  por case, que não é o card genérico que o restyle combatia. "Zero JS no P0" ganha uma
  exceção nomeada, o efeito de ponteiro, sob portão de lista de permissão e orçamento de
  1,5 KB gzip.
- 2026-08-09: **Repositório GitHub conectado ao backend do App Hosting.** O rollout
  deixou de ser manual: `rolloutPolicy` é `{"codebaseBranch": "main"}` e push em `main`
  dispara build e rollout em cerca de 3 minutos. Isso antecipa a recomendação que estava
  reservada para o cutover da sprint 6 e responde qual commit está servindo, que o deploy
  a partir do fonte local não permitia. Ressalva registrada: `firebase.json` mantém
  `"alwaysDeployFromSource": true`, então um `firebase deploy` manual ainda publica o
  fonte local por cima, inclusive não commitado. Fica como saída de emergência, não como
  caminho normal.
- 2026-08-09: `blog-migration` sucede `notes`. Os 40 textos de 2015-2019 (Gatsby) e 2024
  (Notion) entraram em `/posts`, com arquivo por ano em rota estática. REQ-002 de `notes`,
  que proibia data em superfície humana, foi revogado por inteiro: a regra servia a nota
  atemporal e se inverte diante de um acervo histórico, onde a ausência de data engana.
- 2026-08-09: `case-content` reaberta para além dos 8 cases originais. O portão
  `block-coverage` exigia **exatamente** 8 cases e 2 por bloco, o que transformava um piso
  de cobertura em teto e quebraria o build ao publicar o nono. Corrigido para mínimo. O
  acervo foi a 15 cases, com campo `discontinued` para trabalho de cliente fora do ar.
- 2026-08-09: `case-content` concluída. Oito cases no ar, dois por bloco.
  `portfoliosnap.app` respondeu 525; o segundo case de `ai-product` é
  `mousai.gallery`, e o rótulo do bloco passou a "Produtos SaaS" para não
  inflar IA (REQ-008). Cases confidenciais sem link exigem aviso na página.
- 2026-08-09: F14 promovida de "Blog" P2 para "Notas" P0. A objeção que a promoção
  vence é a de volume: notas curtas sem data visível, sem periodicidade e sem arquivo
  por período não competem com os 8 cases. A estrutura entra agora; o conteúdo
  continua subordinado a RISK-003. `theme-restyle` e `notes` saíram do plano e foram
  implementadas.
- 2026-08-08: `design-system-foundation` concluída, após revisão que achou 6 defeitos
  (um bloqueante: o portão `npm run verify` estava vermelho no main). Todos corrigidos.
  REQ-013 e REQ-014 ficaram pendentes por estarem fora das 14 tarefas do plano; REQ-014
  (estado vazio) entra naturalmente em `project-catalog`.
- 2026-08-08: REQ-010 do design system reescrito. `DESIGN-GUIDELINES.md` se contradizia:
  proibia animar o que não fosse `transform`/`opacity` enquanto definia o token `fast`
  como "hover, mudança de cor". Resolvido em favor de proibir propriedade que dispara
  layout, e permitir cor.
- 2026-08-08: Tags globais (`html`, `body`) passam a ser estilizadas por `@apply` no
  `global.css`, nunca por `class` na marcação. A regra vale só para tag pura e global,
  sem variante; componente segue compondo utilitário na marcação. Portão em
  `tests/design-system/global-tags.test.ts`.
- 2026-08-08: Sprint 1 concluída. Plano A confirmado em `docs/adr/001-hosting-platform.md`:
  Astro 7 SSR com `@astrojs/node` standalone está no ar no App Hosting. O gate F8.1
  fechou e a sprint 2 está liberada. O plano B não foi acionado.
- 2026-08-08: Região corrigida de `us-east1` para `us-east4` em BRIEF, PRD, MVP-SCOPE,
  spec e plano. O App Hosting nunca ofereceu `us-east1`; as regiões disponíveis são
  `asia-east1`, `asia-southeast1`, `europe-west4`, `us-central1`, `us-east4` e
  `us-east5`. O Firestore de F7 fica co-locado em `us-east4`.
- 2026-08-08: Deploy a partir do fonte local (`alwaysDeployFromSource`), não de
  repositório GitHub conectado. Conectar o GitHub fica recomendado antes do cutover da
  sprint 6, para rastrear qual commit está servindo. **Superada em 2026-08-09**, quando o
  repositório foi conectado e o rollout virou automático.
- 2026-08-08: Specs e planos gerados até a fronteira do spike (sprints 1 a 4). As
  quatro features de sprint 4b em diante ficam sem spec até o ADR
  `docs/adr/001-hosting-platform.md` existir, porque plano A e plano B produzem
  arquiteturas diferentes para rota de servidor e para cutover. Planejá-las agora seria
  apostar no plano A.
- 2026-08-08: Research conduzido em modo autônomo, derivado de `BRIEF.md`, `PRD.md`,
  `MVP-SCOPE.md` e `DESIGN-GUIDELINES.md`, sem interview por feature. O discovery já
  havia rodado 3 rodadas de interview e 3 de grilling, e o PRD já traz requisitos no
  formato QUANDO/ENTÃO/DEVE por feature.
- 2026-08-08: Cinco tools no MCP tratadas como autoritativas (`get_profile`,
  `list_projects`, `get_project`, `get_resume`, `check_availability`). `BRIEF.md` e a
  prosa de F6 dizem "quatro tools", mas F6.2, o grilling #5 do PRD e a Definition of
  Done do `MVP-SCOPE.md` listam cinco. Confirmado pelo autor.
- 2026-08-08: Roadmap e specs subsequentes escritos em pt-BR, com o formato de
  requisito QUANDO/ENTÃO/DEVE, acompanhando o idioma de todo o acervo em `docs/`.
  Identificadores, slugs e chaves de frontmatter permanecem em inglês. Confirmado
  pelo autor.
- 2026-08-08: Spike de deploy definido como sprint 1 e bloqueador de tudo, conforme
  F8.1 do PRD ("ANTES de qualquer implementação de feature") e RISK-001.
- 2026-08-08: F8 dividida entre a sprint 1 (F8.1–F8.3, o spike) e a sprint 6
  (F8.4–F8.6, qualidade e cutover). São momentos distintos do ciclo e agrupá-los
  tornaria a sprint 1 impossível de fechar.
- 2026-08-08: `design-system-foundation` criada como feature sem ID no PRD, derivada
  de `DESIGN-GUIDELINES.md`, porque F1 e F2 dependem dos tokens e componentes.
- 2026-08-08: `case-content` incluída no índice de features apesar de ser conteúdo e
  não código, por ser o maior risco do projeto (RISK-003) e item contável da
  Definition of Done. Não passa por `/rpi:research`.
- 2026-08-08: Fase "Camada de máquina" do `MVP-SCOPE.md` dividida em duas sprints
  (4 e 5) para que a fronteira entre elas coincida com o corte de emergência do
  RISK-005.
- 2026-08-08: Cases escritos antes da home na sprint 3, conforme a armadilha
  declarada no `MVP-SCOPE.md` ("o hero decorre do que eles provam").
- 2026-08-08: Nenhum track secundário. `LANDING-PAGE-SPEC.md` não foi gerado por
  decisão do discovery (grilling #11 do PRD): a estrutura da home está em F1 e nos
  User Flows, e um documento separado duplicaria a fonte de verdade.
