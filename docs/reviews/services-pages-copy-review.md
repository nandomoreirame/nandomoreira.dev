---
title: "Revisão de copy: páginas de serviços (/servicos e /servicos/auditoria-apps-ia)"
author: "Lex | Copywriter"
date: 2026-11-19
status: draft
type: copy-review
related:
  - docs/research/services-pages/RESEARCH.md
  - docs/research/services-pages/COMPARISON.md
---

# Revisão de copy: páginas de serviços

Foco: vender. Voz do Fernando: clara, prática, técnica sem jargão desnecessário, sem hype.

**Fontes lidas**

- Copy atual: `src/lib/sales/copy.ts` (`SALES_COPY.hub`), `src/lib/sales/catalog.ts` (`SALES_SERVICES`), `src/lib/audit/offer.ts` (`AI_APP_AUDIT_PT`) e `src/lib/sales/payment.ts`.
- Ordem real das seções: `src/components/pages/ServicesPage.astro` (hub) e `src/components/pages/AuditPage.astro` (detalhe). As rotas `src/pages/servicos/index.astro` e `[slug].astro` só montam esses componentes.
- Dev server: `/servicos` e `/servicos/auditoria-apps-ia` responderam 200 em 19/11/2026.
- Pesquisa: `RESEARCH.md` e `COMPARISON.md` (citadas abaixo como "RESEARCH §x" e "COMPARISON §x").

**Regra deste documento:** nenhum preço, prazo, métrica, cliente, depoimento ou case foi inventado. O que depende do Fernando está como `[[DECIDIR: ...]]` e todos estão reunidos na seção 6. Números que aparecem vêm do código (pagamento em `payment.ts`; "desde 2011" via `CAREER_START_YEAR`, confirmado em RESEARCH §1.2) ou da pesquisa, com a origem indicada.

---

## 1. Resumo executivo

1. **O H1 do hub vende método, não resolve a dor.** "Engenharia de software com IA que você consegue auditar" não fala com quem tem um app frágil nem com quem precisa de um site no ar. Troque por uma frase em que o visitante se reconheça (COMPARISON §2.3 e §4.1).
2. **A escada da auditoria está embaralhada.** O título ("Auditoria *e correção*"), os pontos do destaque ("Correção com testes") e o passo "Corrijo com testes" prometem tudo junto. O FAQ diz que o diagnóstico é pago, com escopo próprio, e que a correção é decidida depois. Essa contradição aparece justo onde a página deveria tirar o medo. Separe em três degraus: diagnóstico, correção, acompanhamento (COMPARISON §4.2).
3. **A página não diz o que se compra.** Falta prazo, falta como o valor é fechado, falta a lista do que vai no relatório e falta o que fica de fora. Dá para resolver sem publicar preço: dizer como o valor é fechado e o que a primeira conversa define (COMPARISON §4.3). Prazo e preço viram `[[DECIDIR]]`.
4. **O verbo do CTA é o mesmo para tudo.** "Pedir orçamento" aparece no hero, nos cards, no destaque e no fecho do hub. Na auditoria, o verbo deve ser o da oferta ("Pedir o diagnóstico"). "Orçamento" fica para sites, lojas e produtos (COMPARISON §4.7).
5. **O medo concreto não está escrito.** A página fala em "permissões" e "chaves". As referências nomeiam o que dá medo: um usuário ver dado de outro, chave no navegador, pagamento que falha, não saber voltar atrás (COMPARISON §2.3 e §4.4). Dá para ser específico sem virar jargão de segurança.
6. **O hub não vende nada além da auditoria, e os outros quatro serviços não têm saída.** Só a auditoria tem página de detalhe (RESEARCH §1). Os outros cards terminam em "Pedir orçamento deste serviço". O FAQ do hub também não responde as perguntas que travam a compra.
7. **Prova e RPI estão no lugar errado.** O RPI aparece antes da prova, em tom de engenheiro para engenheiro. As provas são chips com nome de projeto. Nenhuma prova é da auditoria, e essa lacuna precisa ser dita com honestidade, não preenchida com case de outro serviço (COMPARISON §4.8 e §4.9).

**Mudanças de maior impacto, em ordem:** (1) H1 e subtítulo novos no hub; (2) escada diagnóstico → correção → acompanhamento na página da auditoria e no destaque do hub; (3) oferta do diagnóstico explícita (para quem, o que recebe, como funciona, o que não inclui, como o valor é fechado); (4) CTAs com o verbo da oferta e microcopy de apoio ao lado do botão; (5) FAQ da oferta que tira objeções.

---

## 2. Diagnóstico por seção

Legenda: **Atual** = texto no código (arquivo de origem). **Problema** = por que trava a venda. **Recomendação** = o que fazer (a copy pronta está na seção 3).

### 2.1 `/servicos` (hub)

Ordem real em `ServicesPage.astro`: hero, destaque da auditoria, "Mais serviços", método, provas, depoimentos, FAQ, CTA final.

#### Hero
- **Atual** (`copy.ts`, `hub.hero`):
  - Eyebrow: "Serviços"
  - H1: "Engenharia de software com IA que você consegue auditar."
  - Lead: "Eu construo e conserto produtos web, pipelines de dados e fluxos com agentes de IA. Cada entrega vem com testes, evidências e um caminho claro para você continuar sem mim."
  - CTAs: "Pedir orçamento" (abre o modal) e "Ver os serviços" (âncora `#servicos`).
- **Problema:**
  - O H1 é manifesto de método. Quem chega com medo (app frágil) ou com pressa (site no ar) não se reconhece.
  - O lead usa "pipelines de dados" e "fluxos com agentes de IA", vocabulário de quem já sabe o que quer.
  - O CTA primário é o mais genérico possível.
  - "Ver os serviços" leva a uma lista, mas a oferta âncora vem antes dela.
  - Liga com COMPARISON §2.3 (hero não pede a venda) e §4.1.
- **Recomendação:** H1 que nomeia as situações do comprador; lead em 2 frases com quem faz e o que o visitante pode pedir; CTA primário com verbo da situação e secundário para o catálogo. Veja 3.1.

#### Destaque da auditoria
- **Atual** (`hub.featured`):
  - Eyebrow: "Em destaque"
  - Título: "Auditoria e correção de apps feitas com IA"
  - Texto: "O app saiu de uma ferramenta de IA, já tem usuários e cada mudança ameaça quebrar outra coisa? Eu investigo a causa, explico o impacto no seu negócio e corrijo o que você aprovar."
  - Pontos: "Diagnóstico com evidências" / "Correção com testes" / "Publicação que dá para reverter".
  - CTAs: "Conhecer a auditoria" e "Pedir orçamento".
- **Problema:**
  - O texto abre bem, com uma pergunta de reconhecimento. O resto mistura os três degraus num pacote só.
  - "Correção com testes" e "Publicação que dá para reverter" soam como parte do que se compra agora, mas o FAQ da página de detalhe diz que a correção é decidida depois do relatório.
  - Não diz o que o diagnóstico entrega, nem como o valor é fechado.
  - As ferramentas (Lovable, Replit, Cursor) ficam fora do hub, embora estejam no detalhe.
  - O eyebrow "Em destaque" não diz nada ao comprador.
  - Dois botões disputam: "Conhecer a auditoria" e "Pedir orçamento". Orçamento não é o verbo da oferta.
  - Liga com COMPARISON §2.3 (escada embaralhada) e §4.2 e §4.3.
- **Recomendação:** vender o diagnóstico como porta de entrada, citar a correção como passo seguinte e opcional, nomear as ferramentas, trocar o eyebrow por algo de reconhecimento e dar ao CTA secundário o verbo da oferta. Veja 3.1 e 3.3.

#### Mais serviços (cards)
- **Atual** (`hub.services` e `catalog.ts`): título "Mais serviços"; lead "Escolha pelo problema que você quer resolver. As provas ficam na seção abaixo."; cada card tem ícone, título, resumo, público, 4 itens e o botão "Pedir orçamento deste serviço". O link "Entender em detalhes" só aparece quando existe `href`, e nenhum dos quatro tem.
- **Problema:**
  - Cada card despeja resumo, público e quatro bullets. Nada indica o ponto de partida.
  - Sem detalhe, o único caminho é o modal.
  - O lead promete que "as provas ficam na seção abaixo", mas a seção abaixo é o método. As provas vêm duas seções depois.
  - Os resumos de IA/dados ("Pipelines de dados e automações...") começam pelo termo técnico, não pela dor da planilha (COMPARISON §5.3).
  - Governança soa como treinamento, quando é método de engenharia.
  - Liga com COMPARISON §2.2 (cards sobrecarregados e sem saída) e §5.3.
- **Recomendação:** card curto com uma linha de problema, 2–3 entregáveis, e "Entender em detalhes" quando a página existir. Até lá, o botão deve dizer o que acontece ("Contar o que preciso"), não o genérico "Pedir orçamento deste serviço". Corrigir o lead para não prometer o que vem abaixo. Veja 3.7.

#### Como eu trabalho (método)
- **Atual** (`hub.method`):
  - Título: "Como eu trabalho: especificação, testes e revisão"
  - Lead: "O mesmo método que uso nos meus próprios projetos vale para o seu. Nada é construído sem que o objetivo esteja escrito e sem um teste que prove o resultado."
  - Quatro passos: Pesquisa / Plano / Implementação com testes ("Cada tarefa começa por um teste que falha...") / Revisão independente.
  - Link para o artigo do RPI.
- **Problema:**
  - Honesto e verdadeiro, mas fala com quem já comprou a ideia de engenharia.
  - "Um teste que falha" é jargão para o comprador que ainda decide se pede o diagnóstico.
  - Está antes das provas e disputa atenção com a oferta.
  - Liga com COMPARISON §2.3 (RPI/TDD no primeiro plano) e §4.8.
- **Recomendação:** manter, mas como garantia, depois da prova, em linguagem de resultado ("o que muda para você"), com o RPI como link. Veja 3.8.

#### Provas de trabalho
- **Atual** (`hub.proofs`): título "Provas de trabalho"; lead "Casos reais, com decisões e resultados escritos. Quando houver depoimento, ele aparece aqui."; o código renderiza chips com os cases ligados aos serviços (BragStack, Normalização de dados financeiros, Amnesia, Encantos Brincantes, conforme RESEARCH §1).
- **Problema:**
  - O lead promete "decisões e resultados escritos", mas o chip é só um nome.
  - A frase "Quando houver depoimento, ele aparece aqui" é nota interna; o visitante não precisa saber disso.
  - A auditoria não tem case. Os chips sugerem que os quatro cobrem a oferta âncora, e não cobrem.
  - Liga com COMPARISON §2.2 (prova pobre) e §4.9.
- **Recomendação:** um lead que diga a que serviço cada prova pertence; rótulo "Serviço: ..." em cada chip; para a auditoria, texto honesto dizendo que a prova é a trajetória e o método, e não um case publicado. Veja 3.8.

#### Depoimentos
- **Atual:** componente `Testimonials` (dados em `src/lib/sales/proof.ts`): Yara Santiago (Ateliê éh Pique, site) e Edson Luiz (relação de 15 anos), segundo RESEARCH §1.1.
- **Problema:** são depoimentos reais e vendem site e relação de confiança. Não falam de auditoria e **não podem ser apresentados como se falassem** (COMPARISON §4.9).
- **Recomendação:** manter, mas com legenda do serviço a que se referem (por exemplo, "sobre um site") e sem sugerir que sustentam a auditoria.

#### FAQ
- **Atual** (`hub.faq`): Preciso entender de tecnologia? / Quem faz o trabalho? / Como funciona o pagamento? (`PAYMENT_ANSWER`: 40% de entrada e 60% na entrega, Pix ou cartão, até 12x, 5% de desconto no Pix integral) / O código e as contas ficam comigo? O cabeçalho é "Dúvidas frequentes — As perguntas mais comuns de quem está dando o primeiro passo."
- **Problema:** boas respostas, mas nenhuma sobre a oferta âncora ("o diagnóstico inclui a correção?", "funciona com Lovable/Cursor?", "preciso refazer tudo?", "quanto tempo leva?", "como é o acesso?"). A resposta de pagamento descreve projeto de construção e não deixa claro se vale para o diagnóstico. Liga com COMPARISON §2.3 e §4.6.
- **Recomendação:** misturar 3 perguntas gerais (as melhores das atuais) com 4 da oferta âncora. Veja 3.6.

#### CTA final
- **Atual** (`contact`): "Vamos conversar sobre o seu projeto?" / "Quem atende é quem constrói, sem intermediário. Você conta o que precisa e eu te digo o caminho mais simples." / botão "Pedir orçamento".
- **Problema:** o lead é bom e a voz é a certa. O botão repete o mesmo verbo do topo e a frase não resume o que se está pedindo. O `contact.note` ("Respondo pessoalmente, pelo canal que você escolher.") existe no código e não aparece nesta página.
- **Recomendação:** manter o lead (é a voz do Fernando), trocar o botão por um verbo que descreve o pedido e trazer a nota de resposta para perto do botão. Veja 3.5.

### 2.2 `/servicos/auditoria-apps-ia`

Ordem real em `AuditPage.astro`: header com título, lead e CTA; quando buscar ajuda; o que eu verifico no diagnóstico; como eu trabalho; correções e acompanhamento; quem faz o trabalho; dúvidas frequentes; CTA final.

#### Header (título, lead, CTA)
- **Atual** (`offer.ts`):
  - Título (também é `<title>`, nome no JSON-LD e H1): "Auditoria e correção de apps feitas com IA".
  - Lead: "Seu app feito com Lovable, Replit ou Cursor já tem usuários, mas cada mudança ameaça quebrar outra coisa? Eu investigo a causa, explico o impacto no seu negócio e corrijo o que foi aprovado com testes e uma publicação que dá para reverter."
  - CTA: "Conversar sobre meu app".
- **Problema:**
  - O lead nomeia as ferramentas e tem a dor, que são os melhores trechos da página.
  - O H1 é o nome do serviço, não a dor (COMPARISON §5.1, hero de problema).
  - "e correção" no título já promete tudo junto.
  - O lead cobre diagnóstico e correção numa frase.
  - Não há chips de confiança (prazo, acesso combinado, quem faz) nem microcopy do que acontece depois do clique.
  - O lead também vira `description` do SEO e do JSON-LD (`AuditPage.astro`), então um texto longo demais serve mal nos dois lugares.
  - Só existe um CTA.
- **Recomendação:** H1 de problema, lead de 2–3 linhas com para quem, o que acontece e o que fica separado, CTA com o verbo da oferta e microcopy, e uma descrição curta própria para SEO. Veja 3.2, 3.3 e 3.5.

#### Quando buscar ajuda (4 sintomas)
- **Atual** (`detail.fit`): "Corrigir uma tela quebra outra" / "O erro já afeta o negócio" / "Há dados reais no sistema" / "Publicar virou um risco", cada um com uma frase de apoio.
- **Problema:** é a melhor seção da página e COMPARISON §2.1 diz para subir de peso, não reescrever. Só faltam a primeira pessoa e uma ou duas frases mais concretas ("pagamento não aparece", "só uma pessoa sabe publicar" já existem em `offer.ts`).
- **Recomendação:** manter os quatro, acrescentar gatilhos em primeira pessoa (COMPARISON §4.5) e ligar cada um ao que o diagnóstico responde. Veja 3.4.

#### O que eu verifico no diagnóstico (4 cartões)
- **Atual** (`detail.included`): Segurança e dados / Infraestrutura / Testes e qualidade do código / Relatório e proposta ("achados com evidências, prioridades pelo impacto no negócio e uma proposta separada para as correções").
- **Problema:**
  - A seção mistura o que é revisado (três áreas) com o que é entregue (o relatório). São coisas diferentes e o comprador quer saber a segunda.
  - Os termos "permissões no servidor e no banco" e "chaves" estão corretos e fracos de imagem (COMPARISON §2.3).
  - Falta dizer o que fica de fora.
- **Recomendação:** separar "o que eu reviso" de "o que você recebe". Colocar os riscos em linguagem de negócio. Acrescentar "o que não está incluído". Veja 3.3.

#### Como eu trabalho (4 passos)
- **Atual** (`detail.anatomy`): Investigo a causa / Defino o plano com você / Corrijo com testes / Verifico antes de publicar, cada um com uma nota do RPI ("Pesquisa do RPI · causas e evidências", etc.).
- **Problema:**
  - O passo 3 e o 4 já são correção e publicação. O comprador lê "isso tudo faz parte do diagnóstico?".
  - As notas "do RPI" são do processo interno, não da jornada do cliente (COMPARISON §5.1 passo 6).
  - É a contradição central com o FAQ.
- **Recomendação:** processo do diagnóstico em passos de cliente (conversa, acesso, análise, relatório, decisão). A correção e a publicação vão para o degrau 2. O RPI vira uma nota curta. Veja 3.3 e 3.4.

#### Correções e acompanhamento
- **Atual** (`detail.addons`): três blocos de texto: Correções prioritárias / Publicação e recuperação / Acompanhamento, cada um com uma frase.
- **Problema:** são os degraus 2 e 3 da escada, mas aparecem como lista tipográfica de "extras" depois do processo, sem promessa, entregável nem limite. Liga com COMPARISON §2.3 e §4.2.
- **Recomendação:** subir para antes ou junto do processo, como degraus com promessa e entregável. Veja 3.3.

#### Quem faz o trabalho
- **Atual** (`detail.underTheHood`): "Sou desenvolvedor sênior e conduzo o trabalho diretamente... desde 2011. Uso o RPI para dividir o trabalho em pesquisa, planejamento e implementação..." e "Meus agentes ajudam a ler o código... Eu valido as conclusões... Acessos e tratamento de dados são combinados antes do trabalho." Link "Leia sobre meu processo com RPI".
- **Problema:** conteúdo ótimo e honesto. Está num bloco longo e técnico, depois do processo. O ponto de confiança que importa ao comprador (acesso combinado antes, quem responde, o que acontece com o código) está enterrado no segundo parágrafo.
- **Recomendação:** encurtar, abrir pela responsabilidade ("quem atende é quem constrói") e deixar o RPI como link.

#### FAQ
- **Atual** (`detail.faq`): quatro perguntas (explicar o problema; reescrita; acesso; diagnóstico inclui correção).
- **Problema:** as quatro são as certas. Faltam as que fecham a venda: prazo, o que vem no relatório, ferramentas/stacks, e se uma revisão garante que o app está seguro. Em COMPARISON §1, a linha "FAQ comercial da oferta" mostra o diagnóstico como parcial por isso.
- **Recomendação:** manter as quatro (com pequenos ajustes) e acrescentar de 3 a 4. Veja 3.6.

#### CTA final
- **Atual:** o mesmo botão do topo, "Conversar sobre meu app", sem frase de fecho.
- **Problema:** não repete a promessa nem oferece alternativa. COMPARISON §5.1 pede a promessa em uma frase mais o mesmo verbo do hero e o WhatsApp como alternativa.
- **Recomendação:** frase de fecho + botão com o mesmo verbo do hero + link de WhatsApp (o texto "Prefiro conversar pelo WhatsApp" já existe em `contact.whatsapp`). Veja 3.5.

---

## 3. Propostas de reescrita (texto para colar)

Convenção: **[A]**, **[B]**, **[C]** são alternativas. A marcada com ★ é a que eu recomendo.

### 3.1 `/servicos`: H1, subtítulo, destaque

**H1**

- ★ **[A]** "App frágil, site para ir ao ar ou trabalho manual demais? Comece pelo seu problema."
- **[B]** "Seu app feito com IA já tem usuários? Descubra se ele aguenta."
  - Use se o Fernando quiser que o hub seja, na prática, a porta da auditoria (opção A da COMPARISON §4.1). Os outros serviços perdem peso no topo.
- **[C]** "Software que funciona de verdade, feito por quem atende você."
  - Opção segura, mais institucional; vende menos que A e B.

**Subtítulo (lead) para [A]**

> Eu sou o Fernando, desenvolvedor sênior. Eu diagnostico e conserto apps feitos com IA, construo produtos web, automações e sites, e converso direto com você, sem intermediário. Escolha abaixo a frase que mais parece com a sua.

**Subtítulo para [B]**

> Eu sou o Fernando, desenvolvedor sênior. Eu analiso o seu app, mostro o que pode quebrar ou vazar dados e só corrijo o que você aprovar. Também construo produtos web, automações e sites.

**Eyebrow (opcional)** — "Serviços" pode ficar. Se trocar: "Quem atende é quem constrói".

**CTAs do hero**

- Primário: **"Pedir o diagnóstico do meu app"** (leva ao destaque da auditoria, ou abre o modal com o serviço da auditoria pré-selecionado, como o botão do destaque já faz).
- Secundário: **"Ver todos os serviços"** (âncora `#servicos`).
- Microcopy ao lado dos botões: *"Sem compromisso. Você conta o problema e eu respondo pessoalmente."* (base: `contact.note` e `contact.eyebrow` já existentes).

> Nota: se o primário leva só à auditoria, quem procura site ou loja precisa do secundário. Por isso o H1 [A] nomeia as três situações.

**Destaque da auditoria (hub): reescrita**

- Eyebrow: "Para apps feitos com Lovable, Replit ou Cursor" (as três ferramentas já nomeadas no código; ampliar depende de [[DECIDIR: lista de ferramentas atendidas]]).
- Título: "Diagnóstico de app feito com IA"
- Texto:
  > O app saiu de uma ferramenta de IA, já tem usuários e cada mudança ameaça quebrar outra coisa? Eu leio o código, mostro o que pode quebrar ou vazar dados e dou a ordem do que consertar primeiro. A correção é uma decisão sua, depois do relatório.
- Pontos (três degraus, não um pacote):
  - "Diagnóstico: relatório com evidências e prioridades"
  - "Correção: só do que você aprovar, com testes"
  - "Acompanhamento: opcional, depois da entrega"
- CTA primário: **"Conhecer a auditoria"** (manter).
- CTA secundário: **"Pedir o diagnóstico"**.
- Microcopy: *"O valor é combinado na primeira conversa, antes de qualquer trabalho."* [[DECIDIR: confirmar se quer essa frase ou publicar prazo/preço]]

---

### 3.2 `/servicos/auditoria-apps-ia`: H1, subtítulo, chips

**H1**

- ★ **[A]** "Seu app feito com IA já tem usuários. Descubra o que pode quebrar antes que quebre."
- **[B]** "Antes de crescer, saiba se o seu app feito com IA aguenta."
- **[C]** "Um app feito com IA funciona na demonstração. O diagnóstico mostra se ele funciona com cliente de verdade."

> Nota técnica para quem implementar: hoje o título do serviço (`title` em `offer.ts`) alimenta H1, `<title>` e JSON-LD. Para usar um H1 de problema, o nome do serviço ("Auditoria e correção de apps feitas com IA") continua no `<title>` e no JSON-LD, e o H1 passa a vir de um campo novo. Isso é decisão de implementação, fora do escopo desta revisão de copy (nada em `src/` foi alterado).

**Subtítulo (lead)** — para [A]:

> Se o seu app nasceu no Lovable, no Replit ou no Cursor e já tem gente usando, cada ajuste pode quebrar outra tela e você não sabe o que está exposto. Eu leio o código, mostro os riscos com evidências, explico o impacto no seu negócio e ordeno o que consertar primeiro. A correção vem depois, só do que você aprovar.

**Descrição curta para SEO / compartilhamento** (hoje é o lead inteiro):

> Diagnóstico de apps feitos com Lovable, Replit ou Cursor: relatório com riscos, evidências e prioridades. A correção é uma decisão sua, depois do relatório.

**Chips de confiança** (só os que o código já afirma; os demais ficam condicionados):

- "Quem faz sou eu, o Fernando"
- "Acessos combinados antes, limitados à etapa"
- "Diagnóstico com escopo próprio"
- "O código e as contas ficam no seu nome" (fonte: FAQ do hub, `hub.faq`)
- [[DECIDIR: prazo típico do diagnóstico, se for publicar]]

---

### 3.3 Oferta da auditoria e escada diagnóstico → correção → acompanhamento

#### Oferta do diagnóstico (texto para o corpo da página)

**Para quem é**

> Para quem lançou um app feito com ajuda de IA e precisa confiar nele antes de mostrar a clientes, ou antes de crescer. Não precisa saber explicar o problema em termos técnicos: me conte o que deveria acontecer, o que acontece hoje e quem é afetado.

(Base: `catalog.ts`, `audience` da auditoria; `offer.ts`, FAQ "Preciso saber explicar o problema tecnicamente?".)

**O problema**

> Apps feitos com ferramentas de IA costumam funcionar bem até chegar gente de verdade. Aí aparecem as perguntas que a ferramenta não respondeu:
> - Cada pessoa vê só o que pode ver, ou um usuário consegue abrir o dado de outro?
> - Chaves e senhas estão guardadas do jeito certo, ou ficaram no código ou no navegador?
> - Se uma publicação der errado, dá para voltar à versão anterior?
> - Os fluxos que importam para o negócio (entrar, pagar, receber o pedido) têm algum teste?

(Base: `offer.ts`, `included` e `fit`; as formulações vêm de COMPARISON §4.4. São perguntas que eu respondo no diagnóstico, não afirmações sobre o app de ninguém.)

**O que você recebe**

> Um relatório escrito para quem toca o negócio, não só para quem programa:
> - **Achados com evidências**: o que encontrei, onde e como reproduzir.
> - **Prioridades pelo impacto no negócio**: o que precisa ser resolvido antes de crescer e o que pode esperar.
> - **Uma proposta separada** para as correções, para você decidir o que contratar.
> [[DECIDIR: usar escala de gravidade (crítico / alto / médio) no relatório? As referências usam, COMPARISON §4.4]]
> [[DECIDIR: oferecer conversa de apresentação do relatório (walkthrough)?]]

(Base: `offer.ts`, item "Relatório e proposta".)

**O que eu reviso**

> - **Segurança e dados**: login, permissões no servidor e no banco, e como chaves e outros dados sensíveis são guardados.
> - **Infraestrutura**: hospedagem, configuração, registros de erro, backups e como recuperar o serviço se uma mudança falhar.
> - **Testes e qualidade do código**: os fluxos essenciais sem teste e os pontos do código que tornam cada mudança cara ou imprevisível.

(Base: `offer.ts`, `included`.)

**Como funciona** (jornada do cliente, 5 passos)

> 1. **Conversa.** Você conta o que acontece e em qual plataforma o app foi feito. Combinamos escopo e valor do diagnóstico.
> 2. **Acesso.** Pelo formulário você manda só a descrição do problema. Depois combinamos acessos limitados a esta etapa, por convite ou canal seguro.
> 3. **Análise.** Eu leio código, configuração e registros de erro, sempre com os acessos autorizados. Meus agentes ajudam a ler e organizar; eu valido e respondo pelas conclusões.
> 4. **Relatório.** Você recebe achados, evidências, prioridades e a proposta separada.
> 5. **Decisão.** Você escolhe o que corrigir, com quem e quando. O diagnóstico termina aqui.

(Base: `offer.ts`, `anatomy` e `faq`; `underTheHood`.)

**O que não está incluído**

> - **A correção.** O diagnóstico é um trabalho pago, com escopo próprio. Corrigir é um contrato separado, depois do relatório.
> - **Uma garantia de que o app está seguro.** Nenhuma revisão prova isso. O relatório diz o que eu verifiquei, o que encontrei e o que ficou fora do escopo.
> - **Reescrever o app por padrão.** Preservo o que funciona e só proponho reescrita se os achados justificarem o custo e o risco.
> [[DECIDIR: o diagnóstico inclui teste de invasão (pentest) ou análise de custos de nuvem? Se não, dizer "não inclui" explicitamente]]

(Base: FAQ de `offer.ts`, "O diagnóstico já inclui a correção?" e "Meu app precisa ser refeito?"; o item sobre garantia atende a regra de não prometer segurança absoluta.)

**Como o valor é fechado**

> O valor do diagnóstico é combinado na primeira conversa, depois de eu entender o app e o escopo. Você sabe o valor antes de qualquer acesso. [[DECIDIR: publicar preço, faixa ou prazo, ou manter "valor na primeira conversa"; COMPARISON §3.8 lista as faixas das referências, que são de outros mercados e moedas e não servem de âncora sem decisão sua]]

#### A escada (três degraus)

| Degrau | Promessa | Entregável | Condição |
| --- | --- | --- | --- |
| **1. Diagnóstico** | "Você sai sabendo o que está frágil, o que é grave e o que pode esperar." | Relatório com achados, evidências, prioridades pelo impacto no negócio e proposta separada para as correções. | Trabalho pago, escopo próprio. [[DECIDIR: preço e prazo]] |
| **2. Correção** | "Eu corrijo só o que você aprovou, e mostro a prova de que funcionou." | Mudanças implementadas e os testes e verificações de cada entrega. Publicação em ambiente de teste, combinada com você, com volta à versão anterior preparada. | Contrato separado, depois do relatório. [[DECIDIR: o valor do diagnóstico vira crédito na correção, como em ProductionReady e VeryCreatives, RESEARCH §3.3 e §3.6?]] |
| **3. Acompanhamento** | "Depois da entrega, eu continuo cuidando para a próxima mudança não derrubar o que já funciona." | Melhorias combinadas e acompanhamento dos sinais de falha que importam para o negócio. | Opcional. [[DECIDIR: formato e cobrança (por demanda, mensal, etc.)]] |

(Base das promessas e entregáveis: `offer.ts`, `addons` e `anatomy`; estrutura da escada: COMPARISON §4.2 e §5.1 item 4.)

**Texto de cada degrau para a página**

> **1. Diagnóstico**
> Para saber onde você está. Eu leio o código, a configuração e os registros de erro, e você recebe um relatório com o que encontrei, a evidência, a prioridade pelo impacto no seu negócio e uma proposta separada para as correções. Não inclui corrigir nada.
>
> **2. Correção**
> Para resolver o que importa. Depois do relatório, você escolhe o que corrigir. Eu implemento só isso, mostro os testes e as verificações de cada entrega e publico em um ambiente de teste antes, combinado com você, com a volta à versão anterior preparada.
>
> **3. Acompanhamento**
> Para não voltar ao ponto de partida. Se você quiser, continuo depois da entrega: melhorias combinadas e atenção aos sinais de falha que importam para o seu negócio. Opcional.

#### Cartão do catálogo (`catalog.ts`) para a auditoria

> **Título:** Diagnóstico e correção de apps feitos com IA
> **Resumo:** Seu app nasceu numa ferramenta de IA e ficou frágil? Eu leio o código, mostro o que pode quebrar ou vazar dados e deixo você decidir o que corrigir.
> **Recebe:** "Relatório com riscos e evidências" / "Prioridades pelo impacto no seu negócio" / "Proposta separada para as correções"

(O cartão atual lista "Correção das falhas mais graves" e "Testes que protegem o que foi corrigido" como parte do que se recebe, o que repete a mistura dos degraus.)

---

### 3.4 Gatilhos em primeira pessoa (hub e detalhe)

Para o bloco "Se isto parece com você" (COMPARISON §4.5; sintomas base em `offer.ts`, `fit`):

> - "Montei no Lovable (ou Replit, ou Cursor) e agora tem cliente de verdade."
> - "Cada ajuste que a IA faz quebra outra tela."
> - "Meu cliente não consegue entrar, ou o pagamento não aparece."
> - "Tenho dado real no sistema e não sei se cada pessoa vê só o que pode."
> - "Só uma pessoa sabe publicar e ninguém sabe como voltar atrás."
> - "Preciso saber se posso colocar isso no ar."

Cada frase aponta para o diagnóstico. No hub, as frases da `SALES_COPY.situations` ("Quero que me encontrem no Google", "Tenho uma ideia de aplicativo ou sistema", "Perco horas com tarefas repetitivas e planilhas", etc., em `copy.ts`) já servem para os outros serviços e podem entrar no mesmo bloco, cada uma ligada ao seu serviço.

---

### 3.5 CTAs e microcopy de apoio

| Onde | Botão principal | Botão secundário | Microcopy perto do botão |
| --- | --- | --- | --- |
| Hub, hero | "Pedir o diagnóstico do meu app" | "Ver todos os serviços" | "Sem compromisso. Você conta o problema e eu respondo pessoalmente." |
| Hub, destaque da auditoria | "Conhecer a auditoria" | "Pedir o diagnóstico" | "O valor é combinado na primeira conversa, antes de qualquer trabalho." |
| Hub, card dos outros serviços | "Entender em detalhes" (quando a página existir) | "Contar o que preciso" | "Respondo pessoalmente, pelo canal que você escolher." (base: `contact.note`) |
| Hub, fecho | "Contar o que preciso" | WhatsApp ("Prefiro conversar pelo WhatsApp", já existente) | "Quem atende é quem constrói, sem intermediário." (base: `contact.lead`) |
| Auditoria, hero | "Pedir o diagnóstico do meu app" | "Ver o que está incluso" (âncora na página) | "Você não precisa explicar o problema em termos técnicos. Conte o que acontece e quem é afetado." |
| Auditoria, fecho | "Pedir o diagnóstico do meu app" | WhatsApp | "O diagnóstico não inclui a correção: você decide depois de ler o relatório." |

**Frase de fecho da auditoria (acima do botão final):**

> Se você quer saber o que pode quebrar antes que quebre, o primeiro passo é uma conversa. Você conta o que acontece, eu explico o que o diagnóstico cobre e combinamos o valor antes de qualquer acesso.

**Regra de verbos (COMPARISON §4.7):** "Pedir o diagnóstico" para a auditoria; "Pedir orçamento" só para site, loja e produto; "Entender em detalhes" para links de detalhe; "Contar o que preciso" quando o serviço ainda não tem página própria e o botão abre o modal.

---

### 3.6 FAQ

#### FAQ da auditoria (mantém as 4 atuais, com ajuste, e soma 4)

Perguntas e respostas só com o que já está no código ou na pesquisa. O que depende de decisão está marcado.

1. **Preciso saber explicar o problema tecnicamente?**
   > Não. Conte o que deveria acontecer, o que acontece hoje e quem é afetado. Se souber, diga em qual plataforma o app foi criado. Na primeira conversa, alinhamos o escopo e o valor do diagnóstico.

   (Igual ao texto atual de `offer.ts`.)

2. **O diagnóstico já inclui a correção?**
   > Não. O diagnóstico é um trabalho pago, com escopo próprio. Quando você recebe o relatório, escolhe quais correções quer contratar, comigo ou não. [[DECIDIR: confirmar "ou não", isto é, que o relatório pode ser levado a outra pessoa]]

   (Base: atual + COMPARISON §4.2. O trecho "comigo ou não" é proposta, não está no código.)

3. **O que vem no relatório?**
   > Os achados com evidência (o que encontrei, onde e como reproduzir), as prioridades pelo impacto no negócio e uma proposta separada para as correções. [[DECIDIR: escala de gravidade e conversa de apresentação, se oferecer]]

   (Base: `offer.ts`, "Relatório e proposta".)

4. **Meu app precisa ser refeito?**
   > A decisão vem da investigação. Preservo os fluxos que funcionam e proponho reescrita apenas se os achados justificarem o custo e o risco da mudança.

   (Igual ao atual.)

5. **Quanto tempo leva o diagnóstico?**
   > [[DECIDIR: prazo típico, se existir e se for publicar. Se não publicar, usar: "O prazo depende do tamanho do app e do acesso que consigo ter. Combinamos na primeira conversa, antes de começar."]]

6. **Como compartilho acesso ao app?**
   > Pelo formulário, envie só a descrição do problema. Depois combinamos acessos limitados à etapa, por convite ou canal seguro. Acessos e tratamento de dados são combinados antes do trabalho. [[DECIDIR: oferecer NDA e/ou acesso somente leitura, como VeryCreatives e outros, RESEARCH §3.6]]

   (Base: atual + `underTheHood`.)

7. **Com quais ferramentas você trabalha?**
   > Apps feitos com Lovable, Replit e Cursor. [[DECIDIR: ampliar para Bolt, v0, Windsurf, Claude Code e quais stacks (por exemplo Supabase, Firebase, Next.js), como nas referências, COMPARISON "Decisão em aberto"]]

8. **Você garante que meu app fica seguro?**
   > Não existe revisão que garanta isso. O relatório diz o que eu verifiquei, o que encontrei e o que ficou fora do escopo, para você decidir com informação. O que eu entrego é evidência e prioridade, não um selo.

   (Pergunta de honestidade de escopo. Sem números, sem promessa absoluta.)

#### FAQ do hub (substitui o atual)

1. **Meu app feito com IA precisa de diagnóstico ou de correção?**
   > Começa pelo diagnóstico: um relatório com o que está frágil, as evidências e a ordem do que consertar. A correção é um contrato separado, só do que você aprovar.
2. **Você trabalha com Lovable, Replit e Cursor?**
   > Sim. [[DECIDIR: lista final de ferramentas e stacks]]
3. **Preciso entender de tecnologia para contratar?**
   > Não. Você me conta o problema com as suas palavras, e eu explico cada passo sem jargão e sem esconder o que não funciona. (atual)
4. **Quem faz o trabalho?**
   > Eu, Fernando. Uso agentes de IA como ferramenta, mas cada linha entregue passa por teste e por revisão minha. (atual)
5. **Como funciona o pagamento?**
   > Use `PAYMENT_ANSWER` para sites, lojas e produtos (40% de entrada e 60% na entrega, Pix ou cartão, até 12x, 5% de desconto no Pix integral; fonte `payment.ts`). Para o diagnóstico: [[DECIDIR: o diagnóstico segue o mesmo modelo de pagamento?]]
6. **O código e as contas ficam comigo?**
   > Sim. O código, o domínio e as contas dos serviços ficam no seu nome, e eu deixo a documentação para quem vier depois. (atual)

Cabeçalho sugerido do FAQ do hub — título "Dúvidas antes de pedir" e lead "As respostas que as pessoas mais querem ter antes da primeira conversa." (o lead atual, "As perguntas mais comuns de quem está dando o primeiro passo", descreve o leitor, não promete resposta).

---

### 3.7 Cards dos outros serviços (para quando as páginas existirem)

Sem inventar prova nem prazo. Cada card: uma linha de problema, 2–3 entregáveis, saída clara. As frases usam só o que está no `catalog.ts` e em COMPARISON §5.3.

- **Produtos web**
  - Problema: "Tenho uma ideia de sistema com login, cadastro e painel, e preciso tirar do papel como produto, não como protótipo."
  - Recebe: área logada com login; painel administrativo; testes automatizados desde o início; código documentado e seu.
  - Prova: BragStack (`caseSlug` atual).
- **IA, dados e automação**
  - Problema: "Perco horas com planilhas, arquivos soltos e tarefas manuais."
  - Recebe: integração entre as ferramentas que você usa; dados tratados e normalizados; relatórios automáticos.
  - Prova: Normalização de dados financeiros (atual).
- **Governança de IA**
  - Problema: "Meu time já programa com IA e eu quero regra, limite e prova de que funciona."
  - Recebe: fluxo de trabalho com especificação e testes; regras e limites para os agentes; revisão independente antes de entregar.
  - Prova: Amnesia, **rotulada como laboratório** (COMPARISON §5.3).
- **Sites e lojas virtuais**
  - Problema: "Preciso de uma presença online confiável, rápida no celular, que as pessoas encontrem no Google."
  - Recebe: design sob medida; feito para ser encontrado no Google; rápido no celular; botão de contato direto.
  - Prova: Encantos Brincantes; depoimento da Yara (Ateliê éh Pique).
  - Atenção: o prazo "5 úteis" que aparece na barra ao vivo (RESEARCH §1.1) só deve entrar na copy se continuar verdadeiro para o recorte oferecido. [[DECIDIR: prazo que vale para site e loja]]

**Lead da seção** (substitui "Escolha pelo problema que você quer resolver. As provas ficam na seção abaixo.", que promete algo que não vem logo abaixo):

> Escolha pelo problema que você quer resolver. Em cada serviço, vejo o que você recebe e como começamos.

---

### 3.8 Método e prova (hub)

**Método** (reposicionar depois da prova; o texto atual é fiel, falta dizer o que muda para o cliente):

- Título: "O que eu faço para você poder confiar na entrega"
- Lead: "Nada vai para o ar sem eu ter escrito o objetivo, testado o resultado e revisado o código. Você recebe as evidências e o código no seu nome."
- Passos (um por linha, em linguagem de resultado):
  - **Pesquisa**: entendo o problema e separo o que é fato do que é suposição.
  - **Plano**: escrevo o que vai ser feito, em tarefas pequenas, com o critério para saber se funcionou.
  - **Implementação com testes**: cada tarefa tem um teste que prova o resultado. Se não passa, não entrega.
  - **Revisão independente**: uma segunda leitura confere tudo antes da entrega, e você recebe as evidências.
- Link: "Leia sobre o meu processo com RPI" (manter).

**Provas**

- Lead: "Trabalhos feitos e no ar, cada um com o serviço a que pertence. Para a auditoria de apps feitos com IA, a prova hoje é o método e a minha trajetória: desenvolvo software profissionalmente desde 2011 (RESEARCH §1.2)."
- Rótulo em cada chip: "Produtos web · BragStack", "IA, dados e automação · Normalização de dados financeiros", "Governança de IA · Amnesia (laboratório)", "Sites e lojas · Encantos Brincantes".
- [[DECIDIR: existe (ou vai existir) um case ou relatório-exemplo publicável da auditoria? Se sim, entra aqui e na página de detalhe. Se não, manter o texto honesto acima.]]
- Se o Fernando quiser um relatório-exemplo, ele deve ser **fictício e rotulado como "exemplo ilustrativo"**, sem números reais (modelo: mock da Avexlab e da ProductionReady, que avisam que é ilustração, RESEARCH §2.3 e §3.3).

**Depoimentos:** manter, com a legenda do serviço a que se referem. Não usar na página da auditoria.

---

## 4. Guia de escrita para as demais páginas de detalhe

Aplica-se a `produtos-web`, `ia-dados-automacao`, `governanca-ia` e `sites-lojas-virtuais`, e à reescrita da auditoria. Base: COMPARISON §5.

### 4.1 Ordem das seções e objetivo de cada uma

| # | Seção | Objetivo | Fórmula de copy |
| --- | --- | --- | --- |
| 1 | **Hero da oferta** | O visitante se reconhece em 5 segundos e sabe o próximo passo. | Breadcrumb "Serviços / [nome]". H1 de problema ou resultado (não o nome interno). Lead de 2–3 linhas: para quem, em que situação, o que acontece depois de contratar. CTA primário com o verbo da oferta; secundário "ver o que está incluso". 3–4 chips de confiança. |
| 2 | **Se isto parece com você** | Reconhecimento. | 4–6 frases em primeira pessoa ou sintomas curtos. Uma situação por frase. |
| 3 | **O que está em jogo** (obrigatória na auditoria; curta nas outras) | Dar peso à dor em linguagem de negócio. | Lista breve de riscos ou dores. Sem parede de texto. |
| 4 | **A oferta (pacote ou degraus)** | Dizer o que se compra e o que não. | Auditoria: três degraus. Construção: o que o cliente leva, o que fica fora, o que é opcional. Preço só se o Fernando decidir; senão, escrever como o valor é fechado. |
| 5 | **O que eu reviso / o que você recebe** | Tornar o resultado palpável. | Dimensões do trabalho + entregáveis (relatório, evidências, prioridades, proposta seguinte). |
| 6 | **Como o trabalho acontece** | Reduzir incerteza. | 4–6 passos na jornada do cliente: conversa, acesso, diagnóstico ou desenho, aprovação, entrega. RPI só como nota ou link. |
| 7 | **Comparativo** (auditoria e produtos web) | Mostrar a diferença em uma olhada. | Tabela curta "situação atual vs. depois" ou "protótipo vs. pronto para o ar". |
| 8 | **Prova** | Dar motivo para acreditar. | Um case daquele serviço, com problema e resultado. Sem case: artefato ilustrativo rotulado, ou omissão explícita. Nunca reciclar case de outro serviço sem dizer. |
| 9 | **Quem faz o trabalho** | Confiança pessoal e operacional. | Bloco curto. Abre com "quem atende é quem constrói". Acesso, confidencialidade e responsabilidade cabem aqui. |
| 10 | **FAQ da oferta** | Tirar as últimas objeções. | 4–7 perguntas desta página, nunca o FAQ genérico do hub. |
| 11 | **CTA final** | Fechar. | A promessa em uma frase + o mesmo verbo do hero + WhatsApp como alternativa. |

Ajuste de peso por serviço (COMPARISON §5): auditoria enfatiza risco, sintomas, relatório e escada; site/loja enfatiza prazo, o que entra no pacote, prova visual e contato; governança enfatiza método e o que o time passa a controlar.

### 4.2 Tom e voz (o jeito Fernando)

- Fale em primeira pessoa ("eu leio", "eu corrijo") e trate o leitor por "você".
- Frases curtas. Um assunto por frase. Voz ativa.
- Diga o que existe, o que fica de fora e quem decide. Se não incluir, escreva "não inclui".
- Termo técnico só quando o comprador vai ouvi-lo na conversa. Na primeira vez, explique em meia frase ("permissões no banco, ou seja, quem pode ver o quê").
- Fale de risco como fato verificável, não como ameaça. Sem "seu app vai ser hackeado".
- Sem hype e sem números soltos. A pesquisa mostra claims como "até 90%" e "300% de ROI" em páginas concorrentes (RESEARCH §2.2) e recomenda não imitar (COMPARISON §4.10).
- Sem promessa absoluta ("100% seguro", "sem bugs", "garantido").
- Quando só a ferramenta de IA tiver feito algo, diga que foi a ferramenta. Quando o Fernando valida, diga que ele valida.

### 4.3 Fórmulas de headline

- **Problema com consequência:** "[Situação do leitor]. [O que pode acontecer / o que ele quer saber]." Ex.: "Seu app feito com IA já tem usuários. Descubra o que pode quebrar antes que quebre."
- **Pergunta de reconhecimento:** "[Sintoma em primeira pessoa]? [Promessa curta]." Ex.: "Perde horas com planilhas e arquivos soltos? Deixe a rotina rodar sozinha."
- **Resultado concreto:** "[Coisa pronta] que [benefício verificável]." Ex.: "Um site rápido no celular, que as pessoas encontram no Google."
- **Evitar:** o nome interno do serviço ("Governança de IA") ou o método ("Engenharia com TDD") como H1.

> Os exemplos acima são formatos, não texto aprovado. A copy final de cada página depende de [[DECIDIR]] do Fernando (prazo, preço, prova) e deve ser conferida com ele.

### 4.4 Fórmula de CTA

`[Verbo da oferta] + [objeto do cliente]`, seguido de uma microcopy de uma linha que diz o que acontece depois do clique e que o clique não obriga nada.

- Auditoria: "Pedir o diagnóstico do meu app".
- Site, loja ou produto: "Pedir orçamento".
- Automação: "Contar o que faço na mão hoje" [[DECIDIR: confirmar o verbo]].
- Governança: "Conversar sobre o meu time" [[DECIDIR: confirmar o verbo]].
- Microcopy modelo: "Você conta o problema e eu respondo pessoalmente, pelo canal que você escolher." (base: `contact.note`).

### 4.5 Checklist de revisão antes de publicar

- [ ] O H1 fala do problema ou do resultado do cliente, não do nome do serviço nem do método?
- [ ] O lead diz para quem é, em que situação e o que acontece depois de contratar?
- [ ] Está claro o que se compra, o que se recebe e o que **não** está incluso?
- [ ] Está claro como o valor é fechado? Há prazo ou `[[DECIDIR]]` marcado?
- [ ] Todo número, nome de cliente ou depoimento aparece em código, na pesquisa ou foi aprovado pelo Fernando?
- [ ] A prova pertence a **este** serviço? Se não, está rotulada?
- [ ] O CTA usa o verbo da oferta, e a microcopy diz o que acontece depois do clique?
- [ ] O FAQ responde as perguntas desta oferta (incluso, prazo, acesso, ferramentas, o que não faz)?
- [ ] Nenhuma frase promete garantia absoluta?
- [ ] A voz soa como o Fernando falando (primeira pessoa, frases curtas, sem hype)?
- [ ] O RPI aparece como garantia e como link, não como gancho?
- [ ] O título para SEO e a descrição curta cabem em uma frase cada e não repetem o lead inteiro?
- [ ] O texto aparece em `pt-BR` e a versão em inglês (`copy-en.ts`, `offer.ts` EN, `catalog-en.ts`) foi atualizada junto? (A cópia em inglês não foi revisada aqui.)

### 4.6 O que evitar

- Abrir com o método ou o processo ("especificação, testes e revisão").
- "Pedir orçamento" como único verbo para tudo.
- Misturar diagnóstico e correção no mesmo pacote sem dizer qual é qual.
- Jargão sem tradução ("pipelines", "RLS", "service-role"). Se precisar do termo, explique em meia frase.
- Métrica solta, percentual de ganho ou ROI sem dado próprio.
- Prova emprestada de outro serviço, sem rótulo.
- Notas internas visíveis ao visitante ("Quando houver depoimento, ele aparece aqui.").
- Prometer o que a seção seguinte não entrega (como "as provas ficam na seção abaixo").
- Texto repetido em blocos (anti-padrão de implementação que a pesquisa observou na Avexlab, RESEARCH §2.2).
- Copiar claims dos concorrentes. Copie estrutura e especificidade, não o volume do claim.

---

## 5. Notas de alinhamento e pontos que não são de copy

- **Para a Lina (design):** os CTAs propostos e as microcopies precisam de espaço visual ao lado ou abaixo do botão. A escada em três degraus pede um módulo próprio (três cartões, com "incluso / não incluso"), conforme COMPARISON §3.6. Os rótulos de serviço nos chips de prova precisam caber.
- **Implementação (fora de escopo desta revisão, nada em `src/` foi alterado):**
  - O H1 de problema da auditoria exige campo novo ou separação entre `title` e H1 (ver nota em 3.2).
  - O lead do hub aparece também como `description`; a descrição curta de 3.2 evita que o lead inteiro vá para o SEO.
  - A rota `/servicos/` com barra final devolve 404 (RESEARCH §1). Fora de copy, mas vale registrar.
- **Versão em inglês:** `copy-en.ts`, `offer.ts` (EN) e `catalog-en.ts` têm a mesma estrutura. Esta revisão cobre só o pt-BR.

---

## 6. Pendências para o Fernando decidir

1. [[DECIDIR: quais ferramentas e stacks atender na copy (hoje: Lovable, Replit, Cursor; referências também citam Bolt, v0, Windsurf, Claude Code, Supabase, Firebase, Next.js)]]
2. [[DECIDIR: prazo típico do diagnóstico, se existir e se for publicar]]
3. [[DECIDIR: preço ou faixa do diagnóstico, ou manter "valor na primeira conversa"]]
4. [[DECIDIR: o valor do diagnóstico vira crédito na correção]]
5. [[DECIDIR: formato e cobrança do acompanhamento (por demanda, mensal, outro)]]
6. [[DECIDIR: o diagnóstico segue o mesmo modelo de pagamento dos projetos (40% de entrada e 60% na entrega, Pix, cartão)]]
7. [[DECIDIR: o relatório pode ser levado a outra pessoa para corrigir ("comigo ou não")]]
8. [[DECIDIR: usar escala de gravidade (crítico / alto / médio) no relatório]]
9. [[DECIDIR: oferecer conversa de apresentação do relatório (walkthrough)]]
10. [[DECIDIR: oferecer NDA e/ou acesso somente leitura, e como dizer isso]]
11. [[DECIDIR: o diagnóstico inclui ou exclui teste de invasão (pentest) e análise de custos de nuvem, e como escrever "não inclui"]]
12. [[DECIDIR: existe (ou vai existir) um case ou relatório-exemplo publicável da auditoria]]
13. [[DECIDIR: qual oferta a barra ao vivo deve privilegiar]] (fonte: COMPARISON "Decisão em aberto")
14. [[DECIDIR: prazo que vale para site e loja (a barra ao vivo diz "5 úteis")]]
15. [[DECIDIR: verbos de CTA de automação e de governança ("Contar o que faço na mão hoje", "Conversar sobre o meu time")]]
16. [[DECIDIR: H1 do hub (A recomendado, B, ou C) e do detalhe da auditoria (A recomendado, B, ou C)]]
17. [[DECIDIR: manter ou trocar a frase de microcopy "O valor é combinado na primeira conversa, antes de qualquer trabalho" caso decida publicar preço ou prazo]]
