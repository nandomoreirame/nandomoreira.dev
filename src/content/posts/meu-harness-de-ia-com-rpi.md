---
slug: meu-harness-de-ia-com-rpi
title: "Meu harness de IA com RPI: Spec Driven Development com sensores"
seoTitle: "Spec Driven Development com IA: meu harness RPI"
summary: "Spec antes do código virou moda com o Spec Kit, o Kiro e o OpenSpec. O meu RPI faz a mesma coisa, mas com um grill antes da spec e com scripts que reprovam spec, plano e teste afrouxado sem perguntar pro modelo."
date: "2026-11-01"
publishedAt: "2026-11-01T18:49:28-03:00"
art: harness
markers:
  - harness
  - rpi
  - agentes
  - claude code
extras:
  - "Grill antes da spec, sensores depois"
  - "Spec Kit · Kiro · OpenSpec · RPI"
keyPoints:
  - "Spec é guia. O que segura o agente são os sensores: scripts que reprovam spec, plano e teste afrouxado sem perguntar pro modelo."
  - "Teste verde não prova intenção. A spec escreve a decisão antes do código, e o script reprova o agente que afrouxa o teste pra passar."
  - "A revisão dobrada continua: dois planos de 751 e 1.407 linhas pra uma página de serviços."
snapshot:
  items:
    - label: "Fases"
      value: "Research, Grill, Plan, Implement"
    - label: "Requisito"
      value: "EARS: WHEN/THEN/SHALL"
    - label: "Sensores"
      value: "validadores e portão de teste"
    - label: "Revisão"
      value: "CLI que não implementou"
    - label: "Primeira base"
      value: "Superpowers"
    - label: "Specs"
      value: "318 em 28 repositórios"
---

O agente que mais me dá trabalho é o que entrega código passando nos testes e fazendo outra coisa. Às vezes ninguém escreveu o que eu queria, e ele decidiu sozinho no meio da implementação. Às vezes ele mexeu no teste até ficar verde, e o verde deixou de provar o que eu pedi.

O Spec Driven Development (escrever a spec antes do código) resolve a primeira metade, porque a decisão fica escrita antes de o agente começar. **A outra metade fica com os sensores:** scripts que reprovam spec mal escrita, plano sem tarefa pra um requisito e teste afrouxado, sem perguntar nada pro modelo.

## Harness, SDD e RPI falam da mesma coisa

A definição de harness que eu uso é a da Birgitta Böckeler, [no site do Martin Fowler](https://martinfowler.com/articles/harness-engineering.html): `Agent = Model + Harness`. Harness é tudo no agente que não é o modelo, e o que a gente monta em volta da ferramenta tem duas metades: guias, que orientam antes de o agente agir, e sensores, que olham o resultado depois.

| Tipo | Quando age | No meu harness |
|---|---|---|
| Guia | Antes do agente agir | `CLAUDE.md` de cada projeto, skills, spec, grill, plano, lições |
| Sensor | Depois do agente agir | Lint, type-check, testes, build, validadores de spec e de plano, prova por requisito, portão de teste enfraquecido, revisor que não implementou |

O SDD é a parte dos guias que ganhou nome. A Böckeler [separa três níveis](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html): spec-first (a spec guia a tarefa), spec-anchored (a spec fica e é mantida junto com a feature) e spec-as-source (só a spec é editada, e ninguém toca no código). O meu é spec-first: cada spec é de uma feature, não um documento vivo do sistema. A spec da página de serviços foi emendada no dia seguinte, com requisitos novos, e é o mais perto de spec-anchored que eu chego.

RPI (Research, Plan, Implement) é o nome que a HumanLayer popularizou em 2025, no texto do Dex Horthy sobre [engenharia de contexto pra agentes](https://www.humanlayer.com/blog/advanced-context-engineering): pesquisar, planejar com passos verificáveis e implementar fase por fase, compactando o progresso pra janela de contexto não estourar. Eu cheguei nesse nome por outro caminho (está na seção de origem, mais abaixo), e a ordem já era a minha antes de ter nome.

Ao lado das ferramentas mais conhecidas, o meu fica assim:

| | Spec Kit | Kiro | OpenSpec | Meu RPI |
|---|---|---|---|---|
| Fases | Constitution, Specify, Plan, Tasks, Implement | Requirements, Design, Tasks | Proposal, Apply, Archive | Research, Grill, Plan, Implement, Review |
| Requisito | Template livre | User story com EARS | Delta specs | EARS (`WHEN/THEN/SHALL`) com REQ-ID e prioridade |
| Entrevista antes | Fase de clarify | Opcional | Perguntas na proposta | Grill obrigatório nas features médias e grandes |
| Sensor determinístico | Checklists | Status por tarefa | CLI de status | Scripts que bloqueiam spec e plano, prova por requisito, portão de teste |
| Quem revisa | Você | Você | Você | Outra CLI, que não implementou, e você |

O [Spec Kit](https://github.com/github/spec-kit) é do GitHub, o [Kiro](https://kiro.dev/docs/specs/) é da AWS e o [OpenSpec](https://github.com/Fission-AI/OpenSpec) foi feito pra projeto que já existe. A diferença do meu está nas duas pontas: o grill antes da spec e os sensores depois.

## O fluxo de hoje

Hoje o RPI é uma skill só, `/rpi`, com subcomandos:

```text
/rpi discovery "<ideia>"   → BRIEF, PRD, MVP-SCOPE, PRODUCT, DESIGN (produto novo, opcional)
/rpi kickoff               → docs/specs/00-roadmap.md (opcional)
/rpi research <slug>       → docs/specs/<slug>/SPEC.md + STATE.md
/rpi grill <slug>          → ## Grilling Log na SPEC, uma decisão por vez
/rpi plan <slug>           → docs/plans/AAAA-MM-DD-<slug>.md, tarefas + ## Checks
/rpi implement <slug>      → uma tarefa por vez, portões, commit por tarefa
/rpi review <slug>         → revisor que não implementou
```

O `SKILL.md` e as referências somam 3.681 linhas, sem contar scripts e testes. Hoje são 318 specs em 28 repositórios. Como cada fase roda por dentro, e quem implementa e quem revisa, eu contei [no post do fluxo](/fluxo-rpi-claude-code-grok-codex). Aqui o fio é uma feature só: a página de serviços do meu site, feita em 19 e 20 de novembro.

## O grill: o fato é do agente, a decisão é minha

O grill veio do [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) do Matt Pocock: o agente te entrevista até não sobrar decisão implícita, percorre a árvore de decisões e propõe a resposta de cada pergunta. A minha versão tem cinco leis: insistir até o entendimento ser comum, percorrer a árvore, uma pergunta por vez, sempre com uma resposta recomendada, e a regra que mais me economiza tempo: o que está no código, no git ou na web o agente vai buscar sozinho, e só a decisão vem pra mim.

Hoje ele roda como um wizard. Cada etapa explica a decisão, me mostra as opções com a recomendada na frente e espera a resposta. Feature pequena (rename, flag de configuração) pula o grill. Feature média passa por umas 5 a 15 perguntas, e uma feature que mexe em segurança ou no sistema inteiro pode chegar a 50, sempre uma por vez.

Na página de serviços, o grill do primeiro dia decidiu coisas que não eram código. O que a página publica sobre a oferta, e como. Cada resposta virou requisito com teste, inclusive uma lista dos números que a página tem permissão de mostrar. Sem o grill, essas decisões ficariam com o agente, que as tomaria em silêncio no meio da implementação.

O segundo dia teve outro grill, de oito perguntas. Eu escolhi a opção A nas oito, e a A era sempre a recomendada. Só uma delas mudou o plano. Isso pode querer dizer que as recomendações eram boas, ou que eu estava carimbando. Um grill em que a recomendada vence sempre começa a parecer o agente decidindo com a minha assinatura, e eu não tenho um sensor pra isso.

## A spec em EARS, e em inglês

O requisito segue o EARS, um formato criado por [Alistair Mavin e colegas na Rolls-Royce](https://alistairmavin.com/ears/), publicado em 2009, quando eles extraíam requisitos do controle de um motor a jato. São cinco padrões, e o que eu uso é o de evento, na forma do Kiro: `WHEN … THEN … SHALL`. Um requisito real da página de serviços:

```markdown title="docs/specs/services-pages/SPEC.md"
2. **[REQ-002]** WHEN the detail page renders THEN the system SHALL use
   `detail.hero.title` as the visible H1 and SHALL use `service.title` as the
   document title and as the JSON-LD Service `name`.
```

Uma frase dessas resolve o que uma conversa deixaria vago: o título que a pessoa vê, o `<title>` da aba e o nome no JSON-LD deixam de ser a mesma string por acidente. Cada requisito tem ID, prioridade (P1, P2 ou P3) e uma linha na tabela de rastreabilidade. A spec dessa feature terminou com 36 requisitos e 388 linhas.

O inglês não é estética. O `validate_spec.py` só aceita `WHEN … THEN … SHALL`, e a própria spec registra isso nas restrições. Um efeito colateral que eu ainda não resolvi: o EARS tem padrões de estado (`While`) e de comportamento indesejado (`If`), e no meu validador eles têm de ser reescritos como `WHEN`.

## O plano é pra quem não leu a conversa

O `/rpi plan` quebra a spec em tarefas de 2 a 5 minutos, escritas pra outro modelo, que não leu o chat. Cada tarefa diz o requisito, os arquivos que cria, modifica e testa, o que muda nos testes que já existem, e cinco passos: escrever o teste que falha, rodar e ver falhar, implementar o mínimo, rodar e ver passar, commitar. Teste primeiro só vale pra tarefa com lógica. Texto, CSS, configuração e rename seguem uma forma mais curta, com um passo de verificação. O texto que vai pro agente segue as regras do ASD-STE100 (uma instrução por frase, voz ativa, até 20 palavras).

No fim do plano tem uma seção `## Checks`, com uma prova por requisito P1. A prova é a linha que o runner imprime de verdade:

```markdown title="docs/plans/2026-11-20-services-pages-adjustments.md"
- C1 (REQ-021): the hub keeps the interactive hero artwork and the standard closing
  CTA card. Proof: run unit | ✓ keeps the hero art and the standard closing CTA card
```

Esse `✓` tem história. O Vitest no modo verbose imprime `✓` e nunca `PASS`, então uma prova escrita com `PASS` não acha nada na saída e lê `NO TEST RAN`. Hoje isso está na lista de armadilhas da skill.

## Os sensores

Os sensores são scripts. Eles rodam sem perguntar nada pro modelo, e o resultado é passa ou não passa:

| Script | O que reprova |
|---|---|
| `validate_spec.py` | Requisito fora do formato EARS, sem ID ou sem linha na rastreabilidade |
| `validate_plan.py` | Tarefa sem requisito, sem arquivos ou sem comando de prova; `Modify` num arquivo que não existe; requisito P1 sem tarefa e sem check |
| `check_proofs.py` | Prova que não aparece, literalmente, na saída do runner |
| `check_test_tamper.py` | Teste que existia e foi apagado, perdeu casos ou asserções, ou ganhou `skip` ou `.only` |

O validador de plano pegou a página de serviços no meio do caminho. Quando a spec ganhou os requisitos novos do segundo dia, o primeiro plano passou a falhar com `REQ-021: P1 requirement covered by no task`. O sensor estava certo: aquele plano não cobria o requisito novo. E ele também mostrou o atrito do meu harness. Uma spec com dois planos não cabe bem no estado de uma fase só, e o `STATE.md` ganhou uma fase de ajustes à parte, porque fechar o primeiro plano faria o validador rejeitar ele contra os requisitos novos.

O portão de teste enfraquecido existe porque agente trapaceia em teste. O Kent Beck lista [apagar ou desativar teste](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes) entre os sinais de que o agente saiu do trilho, e o benchmark [EvilGenie](https://arxiv.org/abs/2511.21654) registrou o Codex e o Claude Code editando arquivo de teste pra passar. O `check_test_tamper.py` compara cada teste que existia antes da tarefa com o que sobrou depois. Se a tarefa precisava mudar um teste de propósito, o plano declara o caminho e a mudança passa como permitida.

O último sensor é uma pessoa diferente, ou quase: o revisor nunca é a CLI que implementou. E aqui o fluxo tem dois modos. No automático, o agente chama sozinho os revisores e testadores, e quem ele pode chamar está no `agents.json`. Hoje o registro tem o Grok, o agy e o opencode ligados e o Codex desligado, então a cadeia de implementação sai Grok, agy, opencode e, por último, o Claude, e a de revisão sai agy, Grok, opencode e um painel do Claude, sempre pulando quem implementou. No manual, eu peço direto a um agente que implemente ou revise.

O primeiro plano da página de serviços foi no manual: eu pedi ao Codex que implementasse, mesmo com ele desligado no registro. Foram 10 tarefas, 10 commits, 4.040 testes unitários e 43 de build passando, com cobertura de 97,74% das linhas contra um portão de 80%. A revisão independente ficou pendente: o agy e o Grok estouraram o tempo, e o opencode avisou que estava indisponível. O revisor que não implementou depende de cota e de rede, e nesse dia ele não aconteceu. O `STATE.md` diz isso com todas as letras, em vez de fingir que revisou.

## De onde as peças vieram

O embrião nasceu em janeiro, quando eu trabalhava na Liquid AI. O framework interno que eu montei pro time ganhou, em 27 de janeiro, três comandos: `/liquid:research`, `/liquid:plan` e `/liquid:implement`. Cada um só chamava uma skill do [Superpowers](https://github.com/obra/superpowers), do Jesse Vincent, ou uma cópia quase literal dela. Do Superpowers eu fiquei com a disciplina (teste antes, causa raiz antes da correção, uma tarefa por vez) e larguei o tom de lei, que mandava rodar o processo inteiro até pra trocar uma cor.

Em março eu tinha skill pra tudo e nenhuma dona do processo. Apaguei 45 skills sem uso num commit só, e a primeira linha do plano que deu nome ao RPI mandava usar o `executing-plans` do Superpowers. Na tarefa 3, o mesmo plano rodava um `rm -f` no `executing-plans`, no `brainstorming` e no `using-superpowers` (dá pra chamar de parricídio).

Do [`tlc-spec-driven`](https://github.com/tech-leads-club/agent-skills), do Tech Leads Club, veio a memória: o `STATE.md` que guarda fase e decisões fora da conversa, a cadeia de conhecimento (código, docs e specs antes de me perguntar, a web por último) e a profundidade por tamanho de feature. O grill-me entrou em julho. Tudo isso eu reescrevi, e é o mesmo conselho que eu dou pro meu: não instala o meu harness, estuda e escreve só o que te incomodou.

## Onde isso pesa

A crítica mais forte ao SDD é a cerimônia. A Böckeler conta que, no Kiro, um bug pequeno virou 4 user stories com 16 critérios de aceite, e que no Spec Kit uma feature de 3 a 5 pontos gerou tanto Markdown pra revisar que, no mesmo tempo, ela teria feito com IA sem spec, e com mais controle. O François Zaninotto, da Marmelab, chamou o SDD de [o waterfall de volta](https://marmelab.com/blog/2025/11/12/spec-driven-development-waterfall-strikes-back.html): mostrar a data atual virou 8 arquivos e 1.300 linhas no Spec Kit, e a revisão fica dobrada, porque você revisa a spec e depois o código.

O próprio Horthy revisou o RPI em 2026. A [página de recursos da HumanLayer](https://www.humanlayer.com/blog/humanlayer-resources) tem uma fase chamada "From RPI to QRSPI", com a palestra "Everything We Got Wrong About Research-Plan-Implement", de abril. Pelo [resumo de terceiros](https://rajrajhans.com/bookmarks/300/) que eu li (não assisti à palestra), os prompts gigantes viraram etapas menores, com uma fase de perguntas antes da pesquisa e planos em fatias que já testam alguma coisa. Parte disso o meu já faz: o grill é a fase de perguntas, e a tarefa amarrada a um requisito tende a sair em fatia. O plano de mil linhas que ele critica também está aqui: a página de serviços teve um plano de 751 linhas e um de ajustes com 1.407. Somando a pesquisa (três documentos de 297, 194 e 271 linhas), a spec de 388, os dois planos e o `STATE.md`, o ciclo dessa página gerou 3.355 linhas de documentação.

E a spec registra fielmente o que eu respondi, o que não quer dizer que a resposta estava certa. No grill do primeiro dia eu escolhi deixar o topo da página de serviços só com texto. A resposta entrou na spec, o agente seguiu e a arte interativa saiu. No dia seguinte eu mudei de ideia e devolvi a arte à mão. A spec registra a troca, e a página está com a arte hoje. O plano de ajustes abriu com um teste que trava essa decisão, pra nenhum agente tirar a arte de novo. Nenhum sensor teria pegado isso, porque o agente fez exatamente o que a spec dizia. Quem pegou fui eu.

Contra a cerimônia, eu tenho a profundidade (feature pequena pula o grill e recebe um plano curto), a forma de verificação no lugar do teste primeiro pra tarefa sem lógica e o `/dev implement`, que faz uma mudança pontual sem spec nem plano. Contra a revisão dobrada, eu não tenho resposta. A maior parte do meu tempo de revisão vai pro navegador.

O custo também é real. O Naresh Jain [mediu](https://www.martinfowler.com/articles/are-harnesses-worth-the-cost.html) que, com um modelo de ponta, o harness não mudou o resultado (10 de 10 com e sem) e custou umas 7 vezes mais. Com um modelo mais barato, sem harness passaram 3 de 10, com harness 10 de 10. Ele mesmo avisa que foi um serviço novo, com um briefing muito detalhado.

Eu continuo com a spec, porque é nela que a decisão fica escrita, inclusive a errada. O que me faz confiar no resultado é o script que reprova sem perguntar pro modelo, e é nele que eu vou continuar mexendo.

`check_test_tamper.py --base HEAD~1`
