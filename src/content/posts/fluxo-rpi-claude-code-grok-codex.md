---
slug: fluxo-rpi-claude-code-grok-codex
title: "Fluxo RPI com vários agentes: um implementa, outro revisa, e o teste vem antes"
seoTitle: "Fluxo RPI: um agente implementa, outro revisa"
summary: "Pesquisa, grill e plano antes de qualquer feature, como eu já trabalhava. Uma CLI escreve cada tarefa, outra que não escreveu revisa, e o teste vem antes do código quando a tarefa tem lógica."
date: "2026-10-10"
publishedAt: "2026-10-10T12:08:11-03:00"
art: flow
markers:
  - claude code
  - rpi
  - agentes
extras:
  - "1 tarefa por vez, teste primeiro, revisor diferente"
  - "Grok · agy · opencode · Codex · Claude Code"
keyPoints:
  - "Pesquisa, grill e spec antes do código: na hora de implementar, não sobra decisão para o agente tomar."
  - "Quem revisa nunca é quem implementou, e o Grok tem a escrita no git bloqueada por permissão, não por pedido no prompt."
  - "Saída 3 é indisponibilidade e passa a tarefa pra próxima CLI da cadeia; saída 4 é a CLI escrevendo no git, e o fluxo para."
snapshot:
  items:
    - label: Comando
      value: "/rpi <subcomando>"
    - label: Implementa
      value: "1ª CLI ligada da cadeia"
    - label: Revisa
      value: "outra CLI, nunca a mesma"
    - label: Registro
      value: "agents.json"
    - label: Formato
      value: markdown
---

Eu já criei muitos projetos em que a pesquisa e o planejamento vêm antes de qualquer feature. O RPI saiu disso. Não teve um projeto, nem um diff que eu olhei e pensei "agora vou inventar um método". Como dev sênior, essa ordem já era a minha, e passar ela pro agente foi natural.

A pergunta errada é qual modelo escreve melhor. No meu fluxo, o que muda o resultado é a ordem e quem confere quem. A CLI que eu chamo conduz. Outra CLI escreve o código de cada tarefa, uma terceira, que não escreveu, revisa o diff, e quem conduz commita a tarefa revisada e roda lint, type-check, testes e build no fim.

Este site foi construído assim. Os exemplos abaixo saem dele.

```bash
/rpi research ai-view     # lê o projeto e escreve a spec
/rpi grill ai-view        # uma decisão por vez, registrada na spec
/rpi plan ai-view         # transforma a spec em tarefas atômicas
/rpi implement ai-view    # executa as tarefas, uma por vez
/rpi review ai-view       # revisão de quem não implementou
```

RPI é Research, Plan e Implement, e a ideia de separar essas fases não é minha: a HumanLayer [popularizou o nome](https://www.humanlayer.com/blog/advanced-context-engineering) em 2025. O que eu fiz foi distribuir cada fase entre CLIs diferentes e pôr scripts no meio, conferindo. De onde as peças vieram e como isso se compara ao Spec Kit e ao Kiro eu contei [no post do harness](/meu-harness-de-ia-com-rpi).

## A decisão fica escrita antes do código

Pedir "adiciona uma visão pra IA em cada página" esconde um monte de escolha: qual rota, o que acontece com a página que não tem markdown, se entra JavaScript, como copiar o conteúdo, o que vai pro sitemap. Se ninguém pergunta, o agente escolhe, e eu descubro a escolha no code review.

Eu gasto o tempo **antes** de existir código, quando mudar de ideia custa uma linha de texto. Na hora de implementar, não sobra decisão pro agente tomar.

## O comando que eu digito só escolhe a rota

Quando escrevi a primeira versão deste post, cada fase era um slash command (`/rpi:research`, `/rpi:plan`, `/rpi:implement`) que chamava uma skill. Hoje é uma skill só, `/rpi`, e o `SKILL.md` dela é quase só uma tabela de rotas:

```markdown title="~/.skills/rpi/SKILL.md"
Leia apenas a rota indicada nos argumentos. Passe a ela os argumentos restantes.
Siga as instruções da rota.
```

Cada subcomando (`research`, `grill`, `plan`, `implement`, `review` e mais quatro) aponta pra um arquivo em `references/`, e os passos mecânicos moram em scripts. O comando só roteia, então eu evoluo o processo sem mudar o que digito.

## A spec sai de pergunta, não de chute

O `/rpi research` começa lendo: código, documentos do projeto, specs que já existem. Fato que sustenta uma decisão de desenho entra na spec com `arquivo:linha`, e o que não tem onde ancorar fica marcado como suposição.

Depois vem o grill, adaptado do [`grill-me`](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) do Matt Pocock. Ele percorre a árvore de decisões, uma por vez, e cada pergunta já vem com a resposta que ele recomenda e o motivo. Eu reajo a uma proposta em vez de pensar do zero. Se a resposta está no código, o agente vai buscar. Se é escolha minha, ele pergunta e espera. Feature pequena pula essa etapa, e cada resposta vai pro `## Grilling Log` da spec.

O resultado é `docs/specs/<slug>/SPEC.md`. Na época da visão IA, os requisitos deste site eram em português, no formato `QUANDO … ENTÃO … DEVE`. Hoje o `validate_spec.py` só aceita a forma em inglês do EARS, `WHEN … THEN … SHALL`, e rejeita a spec que sai disso. Um requisito real, da página de serviços:

```markdown title="docs/specs/<slug>/SPEC.md"
2. **[REQ-002]** WHEN the detail page renders THEN the system SHALL use
   `detail.hero.title` as the visible H1 and SHALL use `service.title` as the
   document title and as the JSON-LD Service `name`.
```

Cada requisito tem um ID e uma prioridade (P1, P2 ou P3). O ID segue a tarefa, o teste e o commit. A spec também registra o que ficou de fora, pra mesma discussão não voltar na semana seguinte.

Nenhuma spec é salva sem eu aprovar.

## A tarefa tem de caber na mão de quem não leu a conversa

O `/rpi plan` quebra a feature em tarefas de dois a cinco minutos. O cabeçalho de uma delas, do plano de ajustes da página de serviços:

```markdown title="docs/plans/2026-11-20-services-pages-adjustments.md"
### Task 1: Lock the manual decisions with a characterization test

**Requirement:** REQ-021
**Files:**
- Create: `tests/helpers/services-pages-render.ts`
- Create: `tests/sales/services-adjustments.test.ts`

**Test changes:** none
```

Depois do cabeçalho vêm os passos: escrever o teste que falha, rodar e ver falhar, implementar o mínimo, rodar e ver passar, commitar. Isso vale pra tarefa com lógica. Texto, CSS, configuração e rename seguem uma forma mais curta, com um passo de verificação no lugar do teste primeiro.

**Um engenheiro sem o contexto da conversa precisa conseguir executar a tarefa.** Na prática esse engenheiro é outro modelo. Ele não leu o chat, não conhece o projeto e recebe só o texto. Se o plano depende de algo que só está na minha cabeça, está incompleto.

O `validate_plan.py` confere isso antes de salvar: toda tarefa tem requisito, arquivos e comando de prova, todo arquivo marcado como `Modify` existe, todo `Create` ainda não existe, e todo requisito P1 tem tarefa e uma prova na seção `## Checks`. Caminho errado vira arquivo novo no lugar errado, e o script pega antes.

## Uma CLI implementa, outra revisa

O fluxo tem dois modos. No automático, a CLI que eu chamo decide sozinha quem implementa, quem revisa e quem testa, a partir de uma cadeia. As CLIs que ela pode chamar ficam num registro, o `agents.json`, que eu ligo e desligo com `/rpi agents`. No manual, eu peço direto a um agente que implemente ou revise, sem passar pela cadeia. Foi assim que o Codex implementou o primeiro plano da página de serviços, mesmo desligado no registro.

Com todas ligadas, a ordem base pra implementar é Grok, Codex, agy, opencode e, por último, o Claude. Pra revisar, agy, Codex, Grok, opencode e um painel do Claude. O registro de hoje:

```json title="~/.skills/rpi/agents.json"
{
  "grok": { "enabled": true, "roles": ["implementer", "reviewer"] },
  "codex": { "enabled": false, "roles": ["implementer", "reviewer"] },
  "agy": { "enabled": true, "roles": ["implementer", "reviewer"] },
  "opencode": { "enabled": true, "roles": ["implementer", "reviewer"] }
}
```

Com o Codex desligado, a cadeia automática de implementação sai Grok, agy, opencode e Claude, e a de revisão sai agy, Grok, opencode e o painel do Claude, sempre pulando a CLI que implementou a tarefa:

| Etapa | Quem | Como |
|---|---|---|
| Implementa código e teste | A primeira CLI ligada da cadeia | `<cli>-implement.sh`, headless |
| Revisa o diff da tarefa | A primeira da cadeia de revisão que não implementou | `<cli>-review.sh`, sobre uma cópia do diff |
| Valida e commita a tarefa | A CLI que eu chamei, a principal | `/git commit` por tarefa; lint, type-check, testes e build |

A principal monta o prompt com o texto da tarefa, o requisito, o contexto do projeto, a regra de TDD e a proibição de escrever no git, e entrega pro implementador:

```bash
grok-implement.sh --prompt-file /tmp/grok-task-3.md --cwd <projeto>
```

Quando ele termina, o diff vai pro revisor, com as regras de revisão no próprio texto, porque nem toda CLI lê as minhas skills:

```bash
agy-review.sh --cwd <projeto> --prompt-file /tmp/agy-task-3.md --out /tmp/agy-task-3.rows
```

O revisor devolve achados por severidade. Crítico ou alto volta pro implementador com a evidência. Médio ou baixo segue. Se a tarefa mexe em tela, a principal ainda abre as rotas no navegador antes do commit, e uma falha ali também devolve a tarefa.

Eu acompanho isso de perto. Gosto de ler os pensamentos da IA direto no terminal, tarefa por tarefa. Não espero o arquivo de estado pra saber que alguma coisa travou.

O revisor acha coisa quase toda vez. Em geral é correção de código, alucinação do implementador. No servidor [MCP](https://modelcontextprotocol.io) deste site, o Codex, que revisava naquela época, achou um caso que nem o implementador nem eu tínhamos visto: fechar o servidor num `finally` esvaziava a resposta antes de ela sair, e não fechar vazava um servidor por requisição. A correção foi adiar o fechamento pro fim do stream.

## Quem implementa não commita

Não é um pedido no prompt, que o modelo pode ignorar. O script do Grok passa uma lista de comandos proibidos pra própria CLI:

```bash
DENY_RULES=(
  "Bash(git commit:*)"
  "Bash(git push:*)"
  "Bash(git add:*)"
  "Bash(git merge:*)"
  "Bash(git rebase:*)"
  "Bash(git reset:*)"
  # ...
)
```

As outras CLIs não têm essa lista, então o script delas confere o git depois: se a CLI escreveu no repositório, ele sai com código 4, e o fluxo para pra eu olhar o `git log` e o `git status`, sem commitar nada em cima. Revisor trabalha sobre uma cópia do diff, e o Codex, quando revisa, roda em sandbox somente leitura. Quem commita é a principal, uma tarefa por commit. Push só quando eu peço.

Aprendi a bloquear do jeito caro. Dei a uma CLI uma lista de arquivos pra commitar e ela fez cinco commits: o que eu pedi e mais quatro grupos de mudança que estavam sujos na árvore. Lista de escopo não restringe agente. Permissão restringe. Se você roda mais de uma CLI, bloqueie a escrita no git na própria ferramenta, e não no texto do prompt.

## Quando um deles cai, eu vejo na hora

As CLIs dependem de cota, autenticação e rede. Os scripts separam a falha pelo código de saída:

| Saída | Significado | O que o fluxo faz |
|---|---|---|
| `0` | Terminou | Segue pra revisão |
| `2` | Chamada errada | Corrige a chamada |
| `3` | Indisponível: cota, auth, rate limit, rede ou timeout | Passa a tarefa pra próxima CLI da cadeia e pula essa até o fim |
| `4` | A CLI escreveu no git | Para tudo |
| outro | Rodou, mas falhou | Se mudou arquivo, vai pra revisão; se não mudou, próxima CLI |

"O Grok não respondeu" e "o Grok escreveu código errado" pedem reações diferentes. No primeiro eu troco de executor. No segundo eu devolvo o problema e peço de novo.

Na visão IA deste site eu percebi de cara, porque estava no terminal. O Grok fez as tarefas 1 a 6, estourou o tempo no meio da 7, e o Claude assumiu dali. O Codex estava sem cota, então a revisão também foi do Claude. A feature saiu inteira, dez tarefas, suíte verde. Como cada tarefa se sustenta sozinha, o Claude pegou a 7 do ponto em que o Grok parou, sem precisar da conversa.

Às vezes nenhum revisor responde. No primeiro plano da página de serviços, o agy e o Grok estouraram o tempo e o opencode avisou que estava indisponível. A revisão independente ficou pendente, e o `STATE.md` registra isso em vez de fingir que revisou.

## Cada feature tem o próprio diário

O estado fica em `docs/specs/<slug>/STATE.md`:

```yaml title="docs/specs/<slug>/STATE.md"
---
feature: ai-view
phase: none
started_at: 2026-10-08
depth: standard
spec_path: docs/specs/ai-view/SPEC.md
plan_path: docs/plans/2026-10-08-ai-view.md
---
```

Não existe um estado global. Eu rodo duas sessões ao mesmo tempo, em terminais diferentes, uma pesquisando enquanto a outra implementa, sem uma sobrescrever a outra. Duas features no mesmo repositório vão pra worktrees separadas.

É nesse arquivo que fica quem implementou o quê, o que caiu e qual evidência mostrou que terminou.

## O portão que dizia PASS sem ter rodado

Um portão que reporta sucesso sem ter rodado é pior do que portão nenhum.

Numa versão antiga, o script rodava lint, type-check e build, e não rodava a suíte. Uma rodada fechou com `result: PASS` e sete testes vermelhos. Em outra, rodando da pasta errada, ele não achou ferramenta nenhuma, pulou tudo com um aviso e reportou `PASS` com zero verificação.

Hoje o portão roda lint, formatação, type-check, a suíte e o build, e a prova de cada requisito P1 é a linha que o runner imprime de verdade. No Vitest essa linha começa com `✓`, nunca com `PASS`, então uma prova escrita com `PASS` lê `NO TEST RAN`. Desde 15 de novembro tem mais um portão: a tarefa falha se apagar, pular ou afrouxar um teste que já existia. Um passo pulado não é um passo verde, e o perigo, com agente, é o verde que ninguém questiona.

## No dia a dia

Feature nova:

```bash
/rpi research hire-endpoint
/rpi grill hire-endpoint
/rpi plan hire-endpoint
/rpi implement hire-endpoint
```

Dá pra planejar várias e implementar todas de uma vez. Com dois ou mais slugs, cada plano ganha a própria worktree e branch, e o merge é em sequência no fim:

```bash
/rpi implement mcp-server hire-endpoint structured-resume --agentic
```

Correção pequena, que não merece spec, vai no `/dev implement`, com um grill rápido e sem plano.

Não uso RPI pra tudo. Trocar uma cor, corrigir um texto ou ajustar um espaçamento vai direto. O fluxo começa quando existe decisão pra tomar.

## O que eu mantenho

Gosto do jeito que está. Continuo mexendo na forma de trabalhar, e desde a primeira versão deste post mudou bastante coisa: a skill virou uma só, o grill ganhou etapa própria, os requisitos passaram pro inglês e a cadeia de CLIs virou um registro que eu ligo e desligo. O desenho de hoje eu assino.

Já discordaram de mim. Disseram que o fluxo é engessado demais, porque o teste vem antes da implementação e a IA demora mais pra terminar o trabalho. Eu sigo firme. Teste é essencial em qualquer feature, e a única concessão que eu fiz foi tirar o teste primeiro das tarefas sem lógica, como texto e CSS.

`/exit`
