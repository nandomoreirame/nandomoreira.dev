# Revisão de design: páginas de serviços (hub e auditoria)

- **Autora:** Lina | Designer (UX/UI)
- **Data:** 19 de novembro de 2026 (America/Sao_Paulo)
- **Escopo:** `/servicos` (`ServicesPage.astro`) e `/servicos/auditoria-apps-ia` (`AuditPage.astro`), com foco em **vender** os serviços.
- **Base:** `docs/research/services-pages/RESEARCH.md` e `COMPARISON.md` (recomendações de design na seção 3 e molde de detalhe na seção 5), `docs/DESIGN-GUIDELINES.md`, `src/styles/global.css` e o código dos componentes.
- **Fora de escopo:** copy final (o Lex está revisando em paralelo; aqui só há textos-exemplo marcados como _placeholder_) e qualquer implementação. Nada em `src/` foi alterado.
- **Estado do documento:** proposta de design para o Fernando aprovar antes de virar plano de implementação.

## Como esta revisão foi feita (e o que não deu para verificar)

- Li o código dos dois componentes, das rotas, do `BaseLayout`, dos componentes de `src/components/sales/` e `src/components/ui/`, os tokens de `global.css` e os cases em `src/content/projects/`.
- Dev server estava no ar: tirei capturas de tela do hub e da auditoria em 1440 px e 390 px (navegador headless na máquina do Fernando, arquivos temporários fora do repositório, já descartados). **As capturas saíram no tema claro (Paper)**, porque o navegador headless não obedeceu à preferência de tema escuro. A leitura do tema Noir (padrão do Fernando) vem dos tokens e do código, e os contrastes foram calculados a partir dos tokens, não medidos na tela. Vale o Fernando conferir o hub no Noir antes de aprovar.
- Não testei teclado nem leitor de tela em navegador real: os pontos de acessibilidade abaixo vêm do código e dos tokens. O que precisa de teste real está marcado como **[verificar]**.
- O `DESIGN-GUIDELINES.md` está parcialmente defasado (diz "escuro exclusivo" e "container em 768 px", mas o código já tem temas Noir/Paper/Sepia e `--container-page: 80rem`). Usei o código como verdade e sugiro atualizar o documento junto com a implementação.

---

## 1. Resumo executivo: o que mais atrapalha a venda

1. **O hub não conduz a lugar nenhum.** O único botão sólido que se repete é "Pedir orçamento" (abre um modal), e só a auditoria tem página de detalhe. Os quatro cards de "Mais serviços" não têm link de saída: o visitante que quer entender "Produtos web" ou "Sites e lojas" só pode abrir o formulário. O caminho até a conversão é curto demais para quem ainda não decidiu e longo demais para quem já decidiu (não há CTA de conversa direta como WhatsApp fora do modal).
2. **A oferta âncora não parece a âncora.** O destaque da auditoria é um card limitado a `max-w-measure` que ocupa só metade da largura, com a outra metade vazia, mesmo fundo e mesma borda das outras seções, sem artefato (relatório, prazo, ferramentas) e sem prova. A arte do hero (loja/vitrine/painel) ilustra "sites e lojas", não a auditoria, e some abaixo de `lg`, então no celular o hero é só texto.
3. **O ritmo é monótono e a hierarquia é plana.** Todas as seções repetem o mesmo molde (`border-b`, `py-2xl/3xl`, título serifado, texto, grade de cards iguais). Os quatro cards de serviços são pesados e idênticos (resumo + público + 4 bullets + botão), o método (4 passos em grade 2×2) aparece antes da prova e as "provas" são chips de texto. Nada muda de escala, fundo ou tipo de módulo, então não existe clímax comercial.
4. **A página da auditoria é um documento, não uma landing de oferta.** `PageHeader` + um botão, depois três grades de cards visualmente iguais (sintomas, o que verifico, processo) com `h2` do mesmo tamanho, correções como lista tipográfica e um botão solto no fim. Falta o que o comprador procura: prazo e escopo à vista, os três degraus (Diagnóstico, Correções, Acompanhamento), um artefato de relatório, prova, CTA com contexto. Só há **dois** CTAs em toda a página (topo e fim).
5. **Prova e confiança estão fora de lugar.** Chips com nome de projeto não vendem, os depoimentos são de site/loja e a oferta âncora não tem prova ao lado. Os sinais de confiança que já existem (código no nome do cliente, acesso combinado antes, quem faz sou eu) estão enterrados no FAQ, longe do primeiro CTA.

Um problema transversal menor: textos pequenos demais em pontos-chave (rótulos `text-micro` de 11 px em caixa alta com `tracking-eyebrow`, texto de apoio dos cards em 14 px `muted`) e CTA principal dependente de `command="show-modal"` sem alternativa se o navegador não suportar Invoker Commands **[verificar o suporte atual nos navegadores-alvo]**.

---

## 2. Diagnóstico por seção

Legenda dos eixos: **H** hierarquia · **E** escaneabilidade · **P** prova · **C** CTA · **A** contraste/acessibilidade (WCAG 2.2 AA) · **M** mobile.

### 2.1 Contraste calculado (tokens existentes)

| Par | Noir | Paper (claro) | Leitura |
| --- | --- | --- | --- |
| `muted-foreground` sobre `surface` | 7,30:1 | 5,97:1 | passa AA com folga |
| `primary` (texto/link) sobre `surface` | 9,23:1 | 5,41:1 | passa AA |
| `primary-foreground` sobre `primary` (botão) | 9,71:1 | 5,96:1 | passa AA |
| `border-strong` sobre `surface` (borda de alvo interativo) | 3,55:1 | 3,28:1 | passa 3:1 (WCAG 1.4.11) |
| `border` (fio decorativo) | 1,24:1 | n/a | decorativo, aceitável só se não for a única pista de um controle |

Conclusão: **contraste de cor não é o problema.** Os riscos de acessibilidade são de tamanho de texto, estados que dependem só de hover e uso de cor como única pista (ver diagnósticos abaixo).

### 2.2 Hub `/servicos`, na ordem em que as seções aparecem

#### Seção 1: Hero (`#hero-title`)

- **Hoje:** duas colunas em `lg`. Esquerda: eyebrow "Serviços", H1 serifado (`text-display`) com o posicionamento de método, lead, botão primário "Pedir orçamento" (modal) e secundário "Ver os serviços" (âncora). Direita: `HeroArt` (3 janelas de navegador: site, loja, painel) com parallax, oculta abaixo de `lg`.
- **Problemas:**
  - **H/C:** o H1 vende método ("auditar"), não um resultado; o primário abre o formulário antes de o visitante saber o que quer. Para o comprador da auditoria e para o de site/loja, nenhum se reconhece na primeira dobra (COMPARISON 2.3).
  - **P:** não há nenhum sinal de confiança junto ao CTA (ferramentas atendidas, quem faz, código no seu nome, resposta).
  - **E:** a arte é decorativa e genérica: mostra vitrine de loja, mas a oferta de destaque é a auditoria. Ocupa metade da dobra sem informar.
  - **M:** no celular a arte some, e o hero fica com dois botões de largura total empilhados, de pesos diferentes, sem nada que diga "comece por aqui".
  - **A:** `HeroArt` é `aria-hidden`, correto. O parallax está condicionado a `prefers-reduced-motion`, conforme o documento; sem achados.
- **Recomendação:** manter o hero **só com texto e sinais de confiança**, com **uma** ação primária por dobra (princípio 2 do DESIGN-GUIDELINES) apontando para a oferta âncora (ou para o seletor de situação, conforme opção A/B do Lex), e um link de texto (não botão) para o catálogo. Trocar a arte por um bloco útil: ou chips de confiança + seletor de situação (opção B), ou o artefato de relatório (ver 3). `HeroArt` pode migrar para a futura página de "Sites e lojas virtuais", onde ilustra de fato o serviço. Liga com COMPARISON 3.1 e 3.7.

#### Seção 2: Destaque da auditoria (`#destaque-auditoria-title`)

- **Hoje:** um único card (`max-w-measure`, `border-border-strong bg-surface`, `p-lg sm:p-xl`) com eyebrow "Em destaque", H2 serifado, parágrafo, três bullets com check e dois botões (primário "Conhecer a auditoria", secundário "Pedir orçamento"). Ocupa metade da largura; a outra metade fica vazia.
- **Problemas:**
  - **H:** é a oferta mais importante e tem o mesmo peso visual (borda, raio, padding, fundo) dos cards de "Mais serviços". A faixa vazia à direita lê-se como erro de layout, não como respiro (o `docs/reviews/services-hub.md` já registra isso como feedback do dono do produto).
  - **E/P:** três bullets genéricos ("Diagnóstico com evidências", "Correção com testes", "Publicação que dá para reverter") sem prazo, sem entregável concreto, sem ferramentas nomeadas, sem prova. A pesquisa mostra que toda referência da categoria tem um artefato (mock de relatório, tabela, score).
  - **C:** dois botões sólido + contornado de peso próximo; o secundário repete o rótulo genérico "Pedir orçamento", que pula a página de detalhe.
  - **Conteúdo/estrutura:** o bullet "Correção com testes" mistura diagnóstico e correção no mesmo pacote, contradizendo o FAQ (COMPARISON 2.3). É decisão de copy do Lex, mas o layout precisa ter lugar para a escada em degraus.
  - **M:** funciona, mas o card em coluna única com bullets e dois botões empilhados é longo e não tem nenhum elemento visual.
- **Recomendação:** transformar em **módulo de oferta** em faixa de largura total (fundo `surface`, bordas `border-strong` em cima e embaixo), 2 colunas em `lg`: esquerda texto + 3 entregáveis + faixa de ferramentas + CTA; direita o **artefato de relatório ilustrativo rotulado como exemplo**. Detalhes em 3.3. Liga com COMPARISON 3.1 e 3.2.

#### Seção 3: "Mais serviços" (`#servicos`)

- **Hoje:** `SectionIntro` + grade 2×2 de cards (`rounded-md border bg-surface p-lg`), cada um com ícone, H3, resumo, público, 4 bullets com check, e no rodapé um link "Entender em detalhes" (**só se `service.href` existir, e hoje nenhum dos quatro tem**) e um botão contornado "Pedir orçamento deste serviço". Âncoras `servico-<slug>` para o seletor de situações.
- **Problemas:**
  - **C/H:** o único destino real do card é o modal. O rótulo "Pedir orçamento deste serviço" é longo, igual nos quatro e é a única ação: beco de navegação (COMPARISON 2.2 e 3.3).
  - **E:** cada card tem ~70 palavras e cinco blocos de tipos de texto (resumo, público, bullets, link, botão) em tamanhos `body`, `small` e `small`, todos em cinza médio. Os quatro são visualmente idênticos, apesar de serem ofertas de natureza diferente (construir, operar, governar, presença).
  - **A:** o texto de apoio (`text-small`, 14 px, `muted`) passa em contraste, mas é a maior parte do card; combinado com os bullets em `text-small` o card inteiro fica "pequeno e cinza". Os cards **não são clicáveis**, mas ganham `hover:border-strong`, o que sugere clique que não existe.
  - **M:** quatro cards longos empilhados formam um trecho de rolagem de várias telas sem nenhum ponto de ancoragem (na captura de 390 px, cada card tem na ordem de 450 a 500 px de altura).
- **Recomendação:** cards **leves** (ícone, título, **uma linha de problema**, 2 a 3 entregáveis, rótulo do tipo de oferta e **um** link-botão "Entender em detalhes" que leva à página do serviço). Enquanto a página de detalhe não existir, o card mostra um estado visível "Página em preparação" e uma ação alternativa clara ("Falar sobre este serviço" abrindo o modal com o serviço pré-selecionado). O card inteiro vira área clicável só quando houver destino. Variar o tratamento por tipo de oferta (selo "Construir", "Automatizar", "Governar", "Presença"). Detalhes em 3.4.

#### Seção 4: Método (`#metodo-title`)

- **Hoje:** título "Como eu trabalho: especificação, testes e revisão", lead, lista ordenada em grade 2×2 (borda esquerda `primary`, `h3` + parágrafo) e link para o artigo do RPI.
- **Problemas:**
  - **H:** é prova de engenharia para quem já está convencido, e fica **antes** da prova social e do FAQ. Ocupa uma seção inteira com o mesmo peso da oferta.
  - **E:** a grade 2×2 de uma lista **sequencial** esconde a ordem (o olho lê em Z, e não há número visível; o `ol` só tem borda esquerda). Não é uma jornada de compra ("o que acontece depois que eu pedir"), é um método interno (COMPARISON 2.2).
  - **A:** `ol` semântico, boa; mas a ordem não é visível para quem enxerga.
- **Recomendação:** substituir por **"Como começa"**, uma linha de 3 a 4 passos numerados (01–04) na jornada do cliente (conversa, escopo/acesso, diagnóstico ou desenho, proposta), horizontal em `lg`, vertical no celular. O método RPI vira uma **faixa de garantia** de uma ou duas frases logo abaixo, com o link para o artigo. Liga com COMPARISON 3.5, 4.8.

#### Seção 5: Provas de trabalho (`#provas-title`)

- **Hoje:** título, lead e uma lista de chips (`min-h-11`, borda `border-strong`) com o nome de cada projeto vinculado a um serviço (`caseSlug`).
- **Problemas:**
  - **P:** chips com nome não provam nada: sem imagem, sem problema, sem resultado, sem rótulo do serviço que o case sustenta. Os cases já têm `problem`, `outcome` e `art`/imagens em `src/content/projects/*.md` e `public/servicos/trabalhos/`; o dado existe e não é usado.
  - **H:** não há prova da auditoria (a oferta âncora). Mostrar cases de outros serviços logo depois dela sem rótulo pode dar a impressão de que a auditoria tem histórico que não tem.
  - **E:** quatro chips em linha parecem uma barra de filtros, não evidência.
- **Recomendação:** **cards de case** (thumbnail, rótulo do serviço, uma linha de problema, resultado em linguagem simples, link). Nenhum número inventado: o `outcome` do case já é a fonte. Para a auditoria, módulo honesto: ou o relatório-exemplo ilustrativo rotulado, ou a ausência explícita de case (COMPARISON 4.9). Princípio 1 do guia: "a evidência vem antes da afirmação".

#### Seção 6: Depoimentos (`Testimonials`)

- **Hoje:** grade de 2 `figure` com citação, nome e empresa (Yara Santiago e Edson Luiz), título "O que dizem".
- **Problemas:** **P/H** os depoimentos são de site/loja, ficam desligados de qualquer serviço e têm o mesmo peso de qualquer outra seção; o título genérico não diz de qual trabalho falam. **E** duas citações longas em `text-body` sem destaque da frase-chave.
- **Recomendação:** ancorar cada depoimento ao serviço que ele comprova (rótulo "Sites e lojas") e mostrar **um** em destaque (citação curta em serifa) logo depois da prova ou dentro do card de "Sites e lojas virtuais". Não atribuir depoimento de site à auditoria (COMPARISON 4.9).

#### Seção 7: FAQ (`FaqList`, `#duvidas`)

- **Hoje:** coluna estreita centralizada (`max-w-narrow`), título centralizado, quatro `details` com chevron.
- **Problemas:** **C/P** o FAQ responde contratação geral (quem faz, pagamento, código), não as perguntas que travam a primeira conversa (o diagnóstico inclui correção? trabalha com Lovable/Cursor? precisa reescrever? quanto tempo?), e não tem CTA depois. **E** é a única seção centralizada da página; quebra o alinhamento à esquerda das demais sem motivo de hierarquia.
- **A:** `details/summary` nativo com `min-h-11` e foco visível, bom; o ícone gira com `group-open`, e o estado aberto é visível por mais que a rotação (o texto aparece). Sem achados bloqueantes.
- **Recomendação:** manter o componente (é bom), alinhar à esquerda em 2 colunas em `lg` (título e lead à esquerda, perguntas à direita) para variar o ritmo, e fechar com uma linha "Não achou a sua dúvida?" com CTA de conversa (WhatsApp ou modal). Perguntas por contexto são do Lex (COMPARISON 4.6).

#### Seção 8: CTA final (`#orcamento-heading`)

- **Hoje:** `border-t`, H2 serifado, lead e **um** botão primário "Pedir orçamento".
- **Problemas:** **C** repete o mesmo rótulo do hero e dos cards, sem resumir o que se está pedindo; **H** não é uma faixa de fechamento (sem fundo, sem moldura), parece mais um parágrafo; **C** não oferece a saída alternativa que o modal já tem (WhatsApp) nem um segundo caminho para quem ainda não quer preencher formulário.
- **Recomendação:** faixa de fechamento (`surface`, `border-strong`, o mesmo padrão do `SalesCta`) com **dois** caminhos: primário "[verbo da oferta]" (modal) e secundário WhatsApp. Uma linha de reasseguramento de resposta **só se o Fernando confirmar um prazo real** [[PREENCHER: prazo de resposta à primeira mensagem]].

#### Elementos globais que afetam o hub

- **Cabeçalho:** o item "Serviços" está marcado como ativo e há a pílula "Disponível para novos projetos". Bom ponto de confiança, mas ele leva ao `/contato`, não ao modal de orçamento; dois caminhos de contato com formulários diferentes. **[decisão do Fernando: unificar a conversão?]**
- **Barra ao vivo (`LiveBar`):** está **oculta** (`LIVE_BAR_VISIBLE = false`), então o conflito "Site em 5 úteis" vs "Auditoria" apontado na pesquisa **não ocorre hoje**. Se voltar, deve refletir a página atual ou promover uma oferta por vez (COMPARISON 3.7).
- **`FloatingActions`:** componente órfão (já registrado em `docs/reviews/services-hub.md`). Se o botão "voltar ao topo" for desejado numa página que vai ficar mais longa, reaproveitar em `BaseLayout`.
- **Botão do modal:** todos os CTAs principais são `<button command="show-modal" commandfor="quote-dialog">`. Sem JavaScript de polyfill e sem `href` de fallback, em navegador sem Invoker Commands o botão não faz nada **[verificar suporte e, se preciso, trocar por link `/contato#orcamento` com enhancement]**.

### 2.3 Página `/servicos/auditoria-apps-ia`, na ordem em que as seções aparecem

Observação de estrutura que vale para a página toda: ela usa `BaseLayout` **sem** `bleed` (coluna única contida) e espaçamento próprio (`mt-2xl border-t pt-xl`, `mb-3xl`), enquanto o hub usa seções de largura total com `py-2xl lg:py-3xl`. As duas páginas, vizinhas na navegação, têm **ritmos diferentes**. Todos os `h2` usam `text-h1` (2,25 rem), então nenhuma seção se destaca de outra.

#### Seção A: Cabeçalho (`PageHeader` + botão)

- **Hoje:** caminho em mono (`~/servicos/auditoria-apps-ia`), H1 serifado "Auditoria e correção de apps feitas com IA", lead longo (3 linhas), um botão primário "Conversar sobre meu app".
- **Problemas:**
  - **H/P:** o caminho em mono é charmoso, mas ocupa o lugar do breadcrumb útil ("Serviços / Auditoria"). O título é o **nome do serviço**, não o problema do comprador. O lead é bom (nomeia Lovable, Replit e Cursor), mas é um bloco único de 60 palavras com três ideias (investigo, explico, corrijo).
  - **C:** um único botão sem apoio: sem CTA secundário ("ver o que está incluso"), sem sinais de confiança (acesso combinado, código no seu nome, quem faz), sem prazo/escopo à vista (COMPARISON 3.6).
  - **E:** o cabeçalho ocupa o topo e, abaixo, nada o diferencia das seções seguintes: sem faixa, sem fundo, sem elemento visual. Acima da dobra não há nenhuma imagem, mock nem ficha da oferta.
  - **M:** funciona; o botão fica logo abaixo do lead, mas não há ancoragem para o que vem depois.
- **Recomendação:** hero de oferta com breadcrumb, H1 de problema (Lex), lead em 2 a 3 linhas, CTA primário com o verbo da oferta, link secundário "Ver o que está incluso", **chips de confiança** (3 a 4) e, à direita em `lg`, uma **ficha da oferta** em estilo terminal (prazo, como o valor é fechado, acesso, quem faz). Ver 4.

#### Seção B: "Quando buscar ajuda" (4 sintomas)

- **Hoje:** `h2` + grade 2×2 de cards (`rounded-md border bg-surface p-lg`), cada um com `h3` e parágrafo.
- **Problemas:** **E** os sintomas, que são o gatilho de reconhecimento mais forte da página, aparecem no mesmo formato de cards cinza da seção seguinte; não soam como frases do comprador. **H** `h3` semibold e parágrafo cinza em todos, sem ênfase. **P** o hover de borda sugere clique que não existe.
- **Recomendação:** lista de **gatilhos em primeira pessoa** (a frase do comprador em serifa, o desdobramento em cinza abaixo), numerados em mono (01–04), sem moldura de card, para distinguir de "o que eu verifico". Cada gatilho pode ter uma etiqueta do degrau que resolve (Diagnóstico). Sobe de peso, sem reescrever do zero (COMPARISON 2.1).

#### Seção C: "O que eu verifico no diagnóstico" (4 áreas)

- **Hoje:** `h2` + grade 2×2 **idêntica** à anterior (mesma moldura, mesmo `h3`, mesmo tamanho).
- **Problemas:** **E** duas grades iguais em sequência: o olho não distingue "sintomas" de "o que será verificado"; é a causa principal da sensação de documento. **P** não mostra a gravidade nem exemplos técnicos concretos (RLS, chave no código, IDOR), que a pesquisa mostra serem o diferencial das referências. **H** o item "Relatório e proposta" não é uma dimensão verificada, é o **entregável**: está misturado com as dimensões.
- **Recomendação:** separar em **"O que eu reviso"** (dimensões, lista densa em duas colunas com ícone e uma linha de exemplo) e **"O que você recebe"** (entregáveis do relatório ao lado do artefato ilustrativo). Gravidade como etiqueta de texto + forma, **nunca só cor** (ver 5.5). Exemplos técnicos são do Lex.

#### Seção D: "Como eu trabalho" (4 passos)

- **Hoje:** lista ordenada em grade 2×2 com borda esquerda `primary`, título, parágrafo e uma nota em `text-small` com o rótulo do RPI.
- **Problemas:** **E** grade 2×2 de passos sequenciais, sem número visível; a ordem se perde. **C/P** o passo 3 "Corrijo com testes" já faz parte do processo, mas o FAQ diz que a correção é contrato à parte: a **estrutura visual não separa** o que é diagnóstico do que é correção, e isso gera desconfiança no ponto em que a página deveria reduzir risco (COMPARISON 2.3). **A** a nota "Pesquisa do RPI · …" em `text-small muted` é jargão interno no meio do fluxo do comprador.
- **Recomendação:** **linha do tempo vertical numerada (01–05)** na jornada do cliente, com um **divisor visível** entre "Diagnóstico" e "Correção (só se você aprovar)". O RPI sai das notas dos passos e vira garantia numa seção própria curta.

#### Seção E: "Correções e acompanhamento" (add-ons)

- **Hoje:** lista simples de três itens (`h3` + parágrafo), `max-w-measure`, sem moldura.
- **Problemas:** **H** é a seção que descreve **a receita futura** e é a mais fraca da página: tipografia de corpo, sem destaque, sem relação visual com o diagnóstico. **C** sem CTA e sem indicar que é opcional, nem que só vem depois do relatório. A escada (Diagnóstico → Correções → Acompanhamento), que as referências vendem com três pacotes, está reduzida a duas listas separadas por seções diferentes.
- **Recomendação:** **três cards de degrau** lado a lado (Diagnóstico em destaque como porta de entrada; Correções aprovadas; Acompanhamento) com "incluso" e "não incluso" em cada um, e o escopo/valor de cada degrau. Ver 4.

#### Seção F: "Quem faz o trabalho"

- **Hoje:** dois parágrafos em `max-w-measure` e um link para o artigo do RPI.
- **Problemas:** **P** a seção que mais constrói confiança (sênior, anos de experiência, "respondo pelas decisões") é só texto, sem rosto e sem os sinais de acesso/confidencialidade; fica no final, depois do processo. **H** o link de RPI aparece como a única ação.
- **Recomendação:** bloco curto com `Portrait` pequeno, 3 afirmações em lista (quem faz, código e contas no seu nome, acesso combinado antes) e o RPI como garantia. Pode subir para logo depois da escada, onde a dúvida "quem vai mexer no meu código" aparece.

#### Seção G: FAQ

- **Hoje:** `details` nativos em `max-w-measure`, sem chevron (marcador padrão do navegador), estilo diferente do `FaqList` do hub.
- **Problemas:** **H** duas implementações diferentes do mesmo componente em páginas vizinhas. **A** `summary` sem indicador visual de aberto/fechado além do marcador padrão; funciona, mas é inconsistente com o hub.
- **Recomendação:** reutilizar `FaqList` (chevron, foco visível, `min-h-11`). Acrescentar as perguntas pendentes (prazo, o que vai no relatório, NDA/acesso, stacks atendidos), que são do Lex.

#### Seção H: CTA final

- **Hoje:** o mesmo botão do topo, solto em `mt-xl`, sem título nem texto.
- **Problemas:** **C/H** é o único elemento depois do FAQ, sem faixa e sem contexto, e só repete o botão do topo. **M** no celular, o visitante chega ao fim sem ter visto outro ponto de conversão no meio.
- **Recomendação:** faixa de fechamento no padrão do `SalesCta`, com a promessa em uma frase e o **mesmo verbo do hero**, mais WhatsApp como alternativa. Mais **CTAs intermediários** (depois da escada e depois do processo) e, no celular, uma barra de CTA fixa (ver prioridades).

---

## 3. Hub `/servicos`: nova hierarquia e wireframe

### 3.1 Princípios do novo hub

- **Uma ação primária por dobra** (princípio 2 do guia). O primário do hero e do módulo âncora aponta para a mesma coisa; o resto é link de texto ou botão secundário.
- **Três camadas visuais** (COMPARISON 3.1): (1) hero que já abre um caminho de compra; (2) módulo âncora com largura, fundo e artefato próprios; (3) catálogo em cards leves.
- **Ritmo por alternância de fundo e de formato**, não por mais `border-b`: `background` → `background` → `surface` (faixa) → `background` → `surface` → `background` → `surface` (fechamento).
- **O hub reconhece, vende a porta de entrada, mostra as portas, prova e responde** (COMPARISON 5.2). Não carrega o molde inteiro de cada serviço.
- **Componentes existentes primeiro**: `SituationGrid`, `StepsTimeline` (variante compacta), `TerminalWindow`, `FaqList`, `SalesCta`, `Portrait`, `Button`, `SectionIntro`. Itens novos: `ReportPreview`, `ServiceCard` leve, `ProofCard`, `TrustChips`, `CtaBand` (ver seção 5).

### 3.2 Ordem das seções e objetivo de cada uma

| # | Seção | Fundo | Objetivo (uma frase) | CTA da seção | Componente base |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero | `background` | O visitante se reconhece e sabe o primeiro passo em 5 segundos | **Primário:** abrir a auditoria (ou a situação). **Link:** "ver todos os serviços" | novo `Hero` de oferta + `TrustChips` |
| 2 | Comece pela sua situação | `background` | Encaminhar quem ainda não escolheu para o serviço certo | cada cartão-link leva à âncora do serviço ou à auditoria | `SituationGrid` (reaproveitar) |
| 3 | Módulo âncora: auditoria | `surface` em faixa | Vender o diagnóstico como porta de entrada, com artefato | **Primário:** "Conhecer a auditoria"; **secundário:** conversar | novo `OfferModule` + `ReportPreview` |
| 4 | Outros serviços | `background` | Mostrar as demais portas com uma saída clara cada | "Entender em detalhes" (ou estado "em preparação") | novo `ServiceCard` leve |
| 5 | Como começa | `surface` | Reduzir o medo do primeiro passo; RPI como garantia | link de texto para o artigo | `StepsTimeline` compacta + `GuaranteeStrip` |
| 6 | Provas | `background` | Evidência real, por serviço | cada card leva ao case | novo `ProofCard` + depoimento em destaque |
| 7 | Dúvidas | `background` | Responder o que trava a conversa | linha "Não achou?" com conversa | `FaqList` em 2 colunas |
| 8 | Fechamento | `surface` + `border-strong` | Pedir a conversa com contexto | **Primário:** verbo da oferta; **secundário:** WhatsApp | `CtaBand` (padrão `SalesCta`) |

Caminho até a conversão (hub): hero → **auditoria** (página de detalhe) → CTA de conversa → modal (formulário com serviço pré-selecionado) ou WhatsApp. Para os demais serviços: card → página de detalhe → CTA do serviço → modal. Em todo ponto há uma saída para o modal ou para o WhatsApp sem passar por três cliques. **Agendamento:** hoje o site **não tem link de agenda** (o modal e o WhatsApp são os caminhos); se o Fernando quiser agendamento, é um terceiro CTA [[PREENCHER: existe ou existirá agenda online (Cal.com, Google Calendar)? Se sim, o link]].

### 3.3 Wireframe desktop (≥ 1024 px, container `max-w-page` de 80 rem)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ [logo] SOBRE · BLOG · PORTFÓLIO · SERVIÇOS · LAB · MCP · CONTATO     [● Disponível] EN ☾│  cabeçalho existente
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 1 HERO  (fundo: background)                                                          │
│                                                                                      │
│  SERVIÇOS                                                                            │
│  ┌───────────────────────────────────────────────────┐  ┌──────────────────────────┐ │
│  │ H1 serifado (text-display), 2–3 linhas            │  │ ● COMECE PELA SUA SITUAÇÃO│ │
│  │ [[H1 do Lex: dor ou seletor]]                     │  │ ─────────────────────────│ │
│  │                                                   │  │ "…frase 1…"      → Audit.│ │
│  │ lead 2–3 linhas (text-body, muted)                │  │ "…frase 2…"      → Produto│ │
│  │                                                   │  │ "…frase 3…"      → Site  │ │
│  │ [ ▶ CTA PRIMÁRIO com verbo da oferta →]  ver todos│  │ (só na opção B do Lex;   │ │
│  │                                os serviços ↓      │  │  na opção A: ficha curta)│ │
│  │ ✓ chip  ✓ chip  ✓ chip  ✓ chip   (TrustChips)     │  └──────────────────────────┘ │
│  └───────────────────────────────────────────────────┘                               │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 2 COMECE PELA SUA SITUAÇÃO (fundo: background; some se a opção B já usa o hero)      │
│  01 / SITUAÇÃO          02 / SITUAÇÃO          03 / SITUAÇÃO                         │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐                    │
│  │ "frase 1ª pessoa"│  │ "frase 1ª pessoa"│  │ "frase 1ª pessoa"│                    │
│  │ ──────────────── │  │ ──────────────── │  │ ──────────────── │                    │
│  │ Serviço       →  │  │ Serviço       →  │  │ Serviço       →  │                    │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘                    │
├══════════════════════════════════════════════════════════════════════════════════════┤
│ 3 MÓDULO ÂNCORA: AUDITORIA  (faixa de largura total, fundo: surface, border-strong)  │
│                                                                                      │
│  EM DESTAQUE · PORTA DE ENTRADA                    ┌─ relatorio-exemplo.md ─ ● ● ● ──┐│
│  H2 serifado (text-h1)                             │ EXEMPLO ILUSTRATIVO · não é um  ││
│  lead (2–3 linhas)                                 │ cliente real                    ││
│  ✓ entregável 1                                    │ ─────────────────────────────── ││
│  ✓ entregável 2                                    │ [CRÍTICO] achado de exemplo     ││
│  ✓ entregável 3                                    │ [ALTO]    achado de exemplo     ││
│  Ferramentas: Lovable · Cursor · Replit · …        │ [MÉDIO]   achado de exemplo     ││
│  [[só as que o Fernando atende]]                   │ Próximo passo: proposta separada││
│  [ Conhecer a auditoria → ]  Conversar sobre meu app└─────────────────────────────────┘│
│  (primário)                  (secundário, link/botão contornado)                     │
├══════════════════════════════════════════════════════════════════════════════════════┤
│ 4 OUTROS SERVIÇOS  (fundo: background)                                               │
│  H2 "Outros serviços" + lead curto                                                   │
│  ┌──────────────────────────┐ ┌──────────────────────────┐                           │
│  │ [ícone]   CONSTRUIR      │ │ [ícone]   AUTOMATIZAR    │   cards leves, 2×2        │
│  │ H3 Produtos web          │ │ H3 IA, dados e automação │                           │
│  │ 1 linha de problema      │ │ 1 linha de problema      │                           │
│  │ • entregável  • entreg.  │ │ • entregável  • entreg.  │                           │
│  │ Entender em detalhes →   │ │ Entender em detalhes →   │                           │
│  └──────────────────────────┘ └──────────────────────────┘                           │
│  ┌──────────────────────────┐ ┌──────────────────────────┐                           │
│  │ GOVERNAR  Governança IA  │ │ PRESENÇA  Sites e lojas  │                           │
│  └──────────────────────────┘ └──────────────────────────┘                           │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 5 COMO COMEÇA (fundo: surface)                                                       │
│  H2                                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    01 ─ 02 ─ 03 ─ 04        │
│  │ 01 passo │→ │ 02 passo │→ │ 03 passo │→ │ 04 passo │    (jornada do cliente)     │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘                              │
│  ▌Garantia (1–2 frases): especifico, testo e reviso; código no seu nome. Ler sobre RPI→│
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 6 PROVAS (fundo: background)                                                         │
│  H2                                                                                  │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐                             │
│  │ thumbnail │ │ thumbnail │ │ thumbnail │ │ thumbnail │   ProofCard                 │
│  │ [serviço] │ │ [serviço] │ │ [serviço] │ │ [serviço] │                             │
│  │ problema  │ │ problema  │ │ problema  │ │ problema  │                             │
│  │ resultado │ │ resultado │ │ resultado │ │ resultado │                             │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘                             │
│  ❝ depoimento em destaque (1) ❞ — nome, empresa · [rótulo do serviço]                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 7 DÚVIDAS (fundo: background)                                                        │
│  ┌──────────────────────┐  ┌───────────────────────────────────────────────┐         │
│  │ H2 + lead            │  │ ▸ pergunta 1                                  │         │
│  │ "Não achou?" →       │  │ ▸ pergunta 2                                  │         │
│  │ Conversar            │  │ ▸ pergunta 3 … (6 a 7)                        │         │
│  └──────────────────────┘  └───────────────────────────────────────────────┘         │
├══════════════════════════════════════════════════════════════════════════════════════┤
│ 8 FECHAMENTO (CtaBand, fundo: surface, border-strong)                                │
│  H2 serifado (promessa em 1 frase)         [ ▶ verbo da oferta → ]  [ WhatsApp ]     │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

Notas do wireframe desktop:

- **Hero:** a coluna direita é opcional. Opção B do Lex (seletor de situação): lista de 3 linhas-link aqui e a seção 2 some, para não repetir. Opção A (dor da auditoria): sem coluna direita, ou ficha curta da oferta, e a seção 2 permanece. Em qualquer caso, a arte `HeroArt` sai do hero.
- **Módulo âncora:** colunas 7/5 (texto/artefato). O padding da faixa é `py-2xl lg:py-3xl`, o mesmo das outras seções, mas a faixa tem **fundo próprio** e as bordas `border-strong` em cima e embaixo. É a única seção do hub com artefato visual: essa assimetria é intencional.
- **Cards "Outros serviços":** mantêm a grade 2×2 (4 itens), agora com altura de ~60% do atual. Se o Fernando quiser dar mais peso a "Sites e lojas virtuais" (oferta com prova mais pronta, COMPARISON 6), o card dele pode ganhar a largura de duas colunas na linha de baixo [[decisão do Fernando]].
- **Provas:** 4 cards em `lg`, 2 em `sm`, 1 abaixo de `sm`. Só entram cards de cases que existem; o card da auditoria só entra se houver case ou relatório-exemplo [[PREENCHER: existe case público da auditoria?]]. Sem isso, a seção abre com um parágrafo honesto de uma linha (texto do Lex) e os demais cases rotulados pelo serviço.

### 3.4 Wireframe mobile (390 px, uma coluna, `px-lg`)

```
┌────────────────────────────┐
│ [logo]  [● Disp.]   ☰  EN ☾│  cabeçalho
├────────────────────────────┤
│ SERVIÇOS                   │
│ H1 serifado                │  text-display (3rem) cai para 2–3 linhas;
│ (3–4 linhas)               │  conferir quebra a 320 px
│ lead (2–3 linhas)          │
│ ┌────────────────────────┐ │
│ │ ▶ CTA PRIMÁRIO       → │ │  largura total, min-h-11
│ └────────────────────────┘ │
│ ver todos os serviços ↓    │  link de texto (não botão)
│ ✓ chip  ✓ chip             │  chips quebram em 2 linhas
│ ✓ chip  ✓ chip             │
├────────────────────────────┤
│ COMECE PELA SUA SITUAÇÃO   │
│ ┌────────────────────────┐ │
│ │ 01 "frase"             │ │  cartões-link empilhados,
│ │ Serviço →              │ │  toda a área clicável (min-h-11)
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ 02 …                   │ │
│ └────────────────────────┘ │
├════════════════════════════┤
│ MÓDULO ÂNCORA (surface)    │
│ EM DESTAQUE                │
│ H2                         │
│ lead                       │
│ ✓ entregável (3)           │
│ ┌─ relatorio-exemplo.md ─┐ │  artefato abaixo do texto,
│ │ EXEMPLO ILUSTRATIVO    │ │  versão curta: 3 achados
│ │ [CRÍT.] …  [ALTO] …    │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ ▶ Conhecer a auditoria │ │  primário
│ └────────────────────────┘ │
│ Conversar sobre meu app →  │  secundário em texto
├════════════════════════════┤
│ OUTROS SERVIÇOS            │
│ ┌────────────────────────┐ │
│ │ [ícone] CONSTRUIR      │ │  cards leves empilhados
│ │ Produtos web           │ │  (≈ 220–260 px cada)
│ │ 1 linha + 2 itens      │ │
│ │ Entender em detalhes → │ │
│ └────────────────────────┘ │
│  … ×4                      │
├────────────────────────────┤
│ COMO COMEÇA (surface)      │
│ 01 ● passo                 │  lista vertical numerada,
│ │                          │  com fio vertical entre os números
│ 02 ● passo                 │
│ 03 ● passo                 │
│ 04 ● passo                 │
│ ▌Garantia (1–2 frases)     │
├────────────────────────────┤
│ PROVAS                     │
│ cards em 1 coluna          │  ou carrossel com scroll-snap
│ ❝ depoimento ❞             │  (opcional; ver nota)
├────────────────────────────┤
│ DÚVIDAS                    │
│ ▸ pergunta …               │
│ Não achou? Conversar →     │
├════════════════════════════┤
│ FECHAMENTO (surface)       │
│ H2                         │
│ [ ▶ verbo da oferta     → ]│
│ [ WhatsApp               ] │
└────────────────────────────┘
```

Notas do mobile:

- **Zona de toque:** todos os botões e linhas-link com `min-h-11` (44 px), como o `Button` já faz; espaço `gap-sm` ou maior entre alvos adjacentes.
- **Provas:** empilhar em 1 coluna é a opção segura. Carrossel horizontal com `scroll-snap` só se houver 4 ou mais cards e com os cards acessíveis por teclado/foco (não esconder conteúdo atrás de gesto). Recomendo **não** usar carrossel no primeiro passo.
- **Sem barra fixa no hub:** o hub tem CTA em cada dobra. Barra fixa fica para a página de detalhe (seção 4.4).
- **Hero:** a ausência da arte no celular deixa de ser um buraco, porque o hero já é texto + chips.

---

## 4. Página `/servicos/auditoria-apps-ia`: nova hierarquia e wireframe

### 4.1 Princípios

- **Landing de oferta, não artigo de docs** (COMPARISON 3.6). A página passa a usar `bleed` e seções de largura total no mesmo ritmo do hub (`py-2xl lg:py-3xl`), com fundos alternados.
- **A escada vira estrutura visual:** Diagnóstico (porta de entrada, pago, com escopo próprio) → Correções aprovadas → Acompanhamento. A fronteira "diagnóstico acaba aqui" aparece em três lugares: hero (ficha), escada (cards) e processo (divisor).
- **Escopo à vista mesmo sem preço:** ficha com prazo, "como o valor é fechado", acesso e quem faz. O que o Fernando decidir publicar entra; o que não decidiu fica como [[PREENCHER]].
- **CTA em cada etapa de decisão:** hero, após a escada, após o processo e fechamento. Mesmo verbo (o do Lex) em todos.
- **Uma ação primária por dobra**; o resto é link de texto ou secundário.

### 4.2 Ordem das seções

| # | Seção | Fundo | Objetivo | CTA | Peso visual |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero de oferta | `background` | Reconhecimento + promessa + primeiro passo | **Primário** (verbo da oferta) + link "ver o que está incluso" | alto: H1 serifado, chips, ficha |
| 2 | Se isto parece com você | `background` | Gatilhos em 1ª pessoa que confirmam o problema | link do degrau Diagnóstico | médio: lista numerada, sem cards |
| 3 | O que está em jogo | `surface` | Catálogo de riscos em linguagem de negócio, com gravidade | (nenhum, ou link para a escada) | médio: tabela/linhas, etiqueta de gravidade |
| 4 | A escada: 3 degraus | `background` | Tornar a oferta e a fronteira explícitas | **Primário** só no card Diagnóstico | **alto:** 3 cards, um em destaque |
| 5 | O que eu reviso e o que você recebe | `surface` | Dimensões + entregáveis do relatório | secundário opcional | médio-alto: 2 colunas + `ReportPreview` |
| 6 | Como funciona | `background` | Jornada numerada com divisor diagnóstico/correção | **Primário** ao final | médio: timeline vertical |
| 7 | Protótipo × pronto para o ar | `surface` | Tabela comparativa (opcional, alto valor) | — | médio: tabela |
| 8 | Prova | `background` | Case, relatório-exemplo rotulado, ou ausência honesta | — | médio |
| 9 | Quem faz | `surface` | Confiança, acesso e garantia | link RPI | baixo: bloco curto |
| 10 | Dúvidas | `background` | FAQ da oferta | "Não achou?" | médio |
| 11 | Fechamento | `surface` + `border-strong` | Repetir promessa e verbo | **Primário** + WhatsApp | alto |

Seções 3 e 7 são opcionais conforme o molde (COMPARISON 5.1); se o Fernando quiser uma página mais curta na primeira entrega, o mínimo vendável é 1, 2, 4, 6, 10, 11.

### 4.3 Wireframe desktop (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ cabeçalho existente                                                                  │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 1 HERO DE OFERTA (background)                                                        │
│  Serviços / Auditoria de apps de IA            ← breadcrumb (substitui ~/servicos/…) │
│  ┌─────────────────────────────────────────────────┐ ┌─────────────────────────────┐ │
│  │ H1 serifado: problema do comprador              │ │ ─ ficha-do-diagnostico ─    │ │
│  │ [[H1 do Lex, nomeia Lovable/Cursor/Replit]]     │ │ prazo      [[PREENCHER]]    │ │
│  │                                                 │ │ valor      fechado na 1ª    │ │
│  │ lead 2–3 linhas                                 │ │            conversa [[Lex]] │ │
│  │                                                 │ │ acesso     combinado antes  │ │
│  │ [ ▶ Solicitar diagnóstico → ]  Ver o incluso ↓  │ │ quem faz   Fernando         │ │
│  │                                                 │ │ correção   contrato à parte │ │
│  │ ✓ chip  ✓ chip  ✓ chip  ✓ chip                  │ └─────────────────────────────┘ │
│  └─────────────────────────────────────────────────┘                                 │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 2 SE ISTO PARECE COM VOCÊ (background)                                               │
│  H2                                                                                  │
│  01  ❝ frase em 1ª pessoa (serifa) ❞            03  ❝ frase … ❞                      │
│      desdobramento curto (muted)                     desdobramento                   │
│  02  ❝ frase … ❞                                04  ❝ frase … ❞                      │
│      desdobramento                                   desdobramento                   │
│                                      → Veja o que o diagnóstico cobre                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 3 O QUE ESTÁ EM JOGO (surface)            [seção opcional]                           │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐ │
│  │ RISCO                         │ EM LINGUAGEM DE NEGÓCIO          │ GRAVIDADE    │ │
│  │ permissões/dados              │ [[Lex: frase]]                   │ [CRÍTICO]    │ │
│  │ chaves e segredos             │ [[Lex: frase]]                   │ [CRÍTICO]    │ │
│  │ publicação e volta atrás      │ [[Lex: frase]]                   │ [ALTO]       │ │
│  │ pagamentos e webhooks         │ [[Lex: frase]]                   │ [ALTO]       │ │
│  └─────────────────────────────────────────────────────────────────────────────────┘ │
│  Nota: gravidade = classificação usada no relatório, não promessa de achado.         │
├══════════════════════════════════════════════════════════════════════════════════════┤
│ 4 A ESCADA (background)                                                              │
│  H2: "Três degraus, cada um com escopo próprio"      [[texto do Lex]]                │
│  ┌──────────────────────┐ ┌────────────────────┐ ┌────────────────────┐              │
│  │ PORTA DE ENTRADA     │ │ SÓ APÓS O RELATÓRIO│ │ OPCIONAL           │              │
│  │ ▌1 Diagnóstico       │ │ 2 Correções        │ │ 3 Acompanhamento   │              │
│  │ (border-primary)     │ │ aprovadas          │ │                    │              │
│  │ valor/prazo:         │ │ valor/prazo:       │ │ valor/prazo:       │              │
│  │ [[PREENCHER]]        │ │ [[PREENCHER]]      │ │ [[PREENCHER]]      │              │
│  │ ✓ incluso …          │ │ ✓ incluso …        │ │ ✓ incluso …        │              │
│  │ – não incluso …      │ │ – não incluso …    │ │ – não incluso …    │              │
│  │ [ ▶ Solicitar     → ]│ │ Ver como funciona ↓│ │ Ver como funciona ↓│              │
│  └──────────────────────┘ └────────────────────┘ └────────────────────┘              │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 5 O QUE EU REVISO / O QUE VOCÊ RECEBE (surface)                                      │
│  ┌──────────────────────────────┐   ┌─ relatorio-exemplo.md ─ ● ● ● ─────────────┐   │
│  │ O QUE EU REVISO              │   │ EXEMPLO ILUSTRATIVO · não é cliente real   │   │
│  │ ▸ Segurança e dados          │   │ Sumário · prioridades · evidências ·       │   │
│  │ ▸ Infraestrutura             │   │ [CRÍTICO] achado de exemplo ………           │   │
│  │ ▸ Testes e qualidade         │   │ [ALTO]    achado de exemplo ………           │   │
│  │ O QUE VOCÊ RECEBE            │   │ Próximo passo: proposta separada           │   │
│  │ ✓ relatório + evidências     │   └────────────────────────────────────────────┘   │
│  │ ✓ prioridade por impacto     │                                                    │
│  │ ✓ proposta separada          │                                                    │
│  └──────────────────────────────┘                                                    │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 6 COMO FUNCIONA (background)                                                         │
│  H2                                                                                  │
│  01 ● Conversa e escopo ─────────────┐                                               │
│  02 ● Acesso combinado               │  DIAGNÓSTICO                                  │
│  03 ● Investigação e relatório ──────┘                                               │
│  ── ── ── ── ── ── só se você aprovar ── ── ── ── ── ── ── ──   (divisor visível)    │
│  04 ● Correção com testes ───────────┐  CORREÇÃO                                     │
│  05 ● Publicação reversível ─────────┘                                               │
│                              [ ▶ Solicitar diagnóstico → ]   (CTA intermediário)     │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 7 PROTÓTIPO × PRONTO PARA O AR (surface)  [opcional]                                 │
│  tabela 3 colunas: critério | hoje (protótipo) | depois do trabalho                  │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 8 PROVA (background)                                                                 │
│  [[PREENCHER: case público da auditoria / relatório-exemplo / ausência honesta]]     │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 9 QUEM FAZ (surface)                                                                 │
│  [retrato]  3 afirmações (quem faz · código e contas no seu nome · acesso combinado) │
│             garantia RPI em 1–2 frases · link do artigo                              │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ 10 DÚVIDAS (background)  FaqList, 2 colunas: título à esquerda, perguntas à direita  │
├══════════════════════════════════════════════════════════════════════════════════════┤
│ 11 FECHAMENTO (CtaBand)  promessa em 1 frase   [ ▶ mesmo verbo → ] [ WhatsApp ]      │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Wireframe mobile (390 px)

```
┌────────────────────────────┐
│ Serviços / Auditoria       │  breadcrumb em mono (text-small)
│ H1 serifado (3–4 linhas)   │
│ lead (2–3 linhas)          │
│ ┌────────────────────────┐ │
│ │ ▶ Solicitar diagnóstico│ │  primário, largura total
│ └────────────────────────┘ │
│ Ver o que está incluso ↓   │
│ ✓ chip  ✓ chip             │
│ ✓ chip  ✓ chip             │
│ ┌─ ficha-do-diagnostico ─┐ │  ficha abaixo dos chips,
│ │ prazo / valor / acesso │ │  em coluna única
│ └────────────────────────┘ │
├────────────────────────────┤
│ SE ISTO PARECE COM VOCÊ    │
│ 01 ❝ frase ❞               │  lista vertical, sem moldura
│    desdobramento           │
│ 02 … 03 … 04 …             │
├────────────────────────────┤
│ O QUE ESTÁ EM JOGO         │
│ risco ─ [CRÍTICO]          │  a tabela vira lista de linhas:
│ frase                      │  nome + etiqueta de gravidade
│ risco ─ [ALTO] …           │  na 1ª linha, frase na 2ª
├════════════════════════════┤
│ A ESCADA                   │
│ ┌────────────────────────┐ │  Diagnóstico primeiro e expandido;
│ │ ▌1 Diagnóstico         │ │  os outros dois degraus como
│ │ ✓ incluso  – não incl. │ │  cards recolhidos (<details>) com
│ │ ▶ Solicitar        →   │ │  resumo visível
│ └────────────────────────┘ │
│ ▸ 2 Correções aprovadas    │
│ ▸ 3 Acompanhamento         │
├────────────────────────────┤
│ O QUE EU REVISO            │
│ O QUE VOCÊ RECEBE          │
│ ┌─ relatorio-exemplo.md ─┐ │
├────────────────────────────┤
│ COMO FUNCIONA              │  timeline vertical 01–05 com fio
│ 01 ● … 02 ● … 03 ●         │  e divisor "só se você aprovar"
│ ── só se você aprovar ──   │
│ 04 ● … 05 ●                │
│ ▶ Solicitar diagnóstico    │  CTA intermediário
├────────────────────────────┤
│ PROVA · QUEM FAZ · DÚVIDAS │
├════════════════════════════┤
│ FECHAMENTO + WhatsApp      │
└────────────────────────────┘
 ┌────────────────────────────┐
 │ ▶ Solicitar diagnóstico    │  BARRA FIXA (só na página de detalhe):
 └────────────────────────────┘  aparece depois que o CTA do hero sai da
                                 tela; some perto do fechamento e com o
                                 modal aberto; respeita safe-area.
```

Notas do mobile da auditoria:

- **Os degraus 2 e 3 recolhidos** em `<details>` evitam que o celular vire uma coluna de três cards longos; o resumo (título + valor/prazo) fica sempre visível, e o degrau 1 é o único aberto e o único com botão.
- **Barra fixa de CTA:** é o ajuste de maior impacto para quem lê no celular numa página de ~11 seções. Regras: `min-h-11`, fundo `surface` com `border-t border-border-strong`, `padding-bottom: env(safe-area-inset-bottom)`, não cobrir o conteúdo (espaço inferior reservado no `main`), sem animação sob `prefers-reduced-motion`, e **nunca** sobre o campo de foco quando o teclado do modal estiver aberto. Se `FloatingActions`/voltar ao topo for reativado, os dois não podem colidir.

---

## 5. Molde visual reutilizável para as páginas de detalhe

Aplica-se a `/servicos/produtos-web`, `/servicos/ia-dados-automacao`, `/servicos/governanca-ia`, `/servicos/sites-lojas-virtuais` e à reescrita da auditoria. Segue a ordem da seção 5.1 do COMPARISON e usa **somente tokens que já existem** em `global.css`.

### 5.1 Estrutura de seções (ordem fixa; peso varia por serviço)

| # | Seção | Obrigatória? | Fundo | Auditoria | Produtos web | IA/dados | Governança | Sites e lojas |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero de oferta + chips + ficha | sim | `background` | alto | alto | alto | alto | alto |
| 2 | Se isto parece com você | sim | `background` | alto | médio | médio | médio | baixo |
| 3 | O que está em jogo | só auditoria e governança | `surface` | alto | — | — | médio | — |
| 4 | Pacote ou degraus (incluso / não incluso) | sim | `background` | **degraus** | pacote + add-ons | pacote + add-ons | pacote | **pacote com prazo** |
| 5 | O que reviso (ou construo) / o que você recebe | sim | `surface` | alto | alto | alto | alto | médio |
| 6 | Como funciona (timeline numerada) | sim | `background` | alto | alto | alto | médio | médio |
| 7 | Comparativo ("o que muda") | opcional | `surface` | alto | alto | médio | — | — |
| 8 | Prova (case daquele serviço) | sim, honesta | `background` | ausente: relatório-exemplo | BragStack | normalização financeira | Amnesia (rotular como laboratório) | Encantos + depoimento da Yara |
| 9 | Quem faz | sim, curta | `surface` | curto | curto | curto | curto | curto |
| 10 | Dúvidas da oferta | sim | `background` | 7 a 8 | 5 a 6 | 5 a 6 | 5 a 6 | 5 a 6 |
| 11 | Fechamento (`CtaBand`) | sim | `surface` | sim | sim | sim | sim | sim |

Regras de composição:

- **Alternar fundos** (`background` ↔ `surface`) e **nunca** repetir o mesmo formato de módulo em duas seções seguidas (grade de cards depois de grade de cards). Se duas seções vizinhas forem listas, uma vira lista sem moldura.
- **Uma ação primária por dobra.** Todo CTA primário na página usa o **mesmo verbo** do hero.
- **Seção sem evidência não entra** (princípio 1 do guia): prova ausente vira texto honesto ou sai.
- **No máximo 3 sinais de peso alto** por página (hero, escada/pacote, fechamento). O resto é médio ou baixo, para a hierarquia existir.

### 5.2 Componentes, anatomia e estados

Estados obrigatórios do guia para todo elemento interativo: `default`, `hover`, `focus-visible`, `active`, `disabled`. Toda lista: `com conteúdo` e `vazio` (o vazio existe para falha de dado em desenvolvimento).

| Componente | Anatomia (tokens) | Estados específicos |
| --- | --- | --- |
| **ServiceCard** (hub) | `rounded-md border border-border bg-surface p-lg`; ícone Lucide `size-6 text-primary`; rótulo de tipo em mono `text-micro` (ver 5.5 sobre o tamanho); `h3 text-h3 font-semibold`; 1 linha em `text-body text-muted-foreground`; 2 a 3 itens `text-small` com check; link de ação no rodapé (`mt-auto`) | **default:** `border-border`. **hover:** `border-border-strong`, só quando o card inteiro é clicável. **focus-visible:** `outline-2 outline-offset-2 outline-primary` no link (ou no card, se inteiro clicável). **"Em preparação":** sem seta, rótulo textual "Página em preparação" em `muted` e ação alternativa "Falar sobre este serviço" (abre o modal pré-selecionado). **disabled:** não usar `disabled` em link; usar o estado "em preparação" acima. |
| **OfferModule** (hub, módulo âncora) | faixa `border-y border-border-strong bg-surface`; grade `lg:grid-cols-[7fr_5fr] gap-xl`; eyebrow mono em `text-primary`; `h2 font-serif text-h1`; lista de 3 entregáveis; faixa de ferramentas; 2 CTAs | **hover:** não há; o módulo não é clicável, só os CTAs. **foco:** nos CTAs. |
| **TrustChips** | lista `flex flex-wrap gap-sm`; cada chip `inline-flex items-center gap-xs rounded-full border border-border-strong px-md py-xs text-small text-foreground` com ícone check `text-primary` | **estático** (não interativo, `<ul>`). Se um chip virar link, ganha os estados de link. **Regra:** só entra chip que seja **verdade verificável** (prazo [[PREENCHER]] fica de fora até confirmar). |
| **Hero de oferta** | breadcrumb `font-mono text-small text-muted-foreground`; `h1 font-serif text-display` (cai para `text-h1` abaixo de `sm`, como no `PageHeader`); lead `text-lead text-muted-foreground max-w-measure`; CTA primário + link secundário; chips | CTA primário usa `Button arrow`; link secundário usa o estilo de link do hub (`text-primary underline underline-offset-4`). |
| **FichaOferta** (ficha-do-diagnostico) | `TerminalWindow` (já existe) com `filename`; linhas `font-mono text-small` em pares chave/valor (chave `muted`, valor `foreground`) | estático. Valores ainda em aberto aparecem como "a definir na conversa" (texto do Lex), nunca em branco. |
| **SymptomList** | lista `ol`; número `font-mono text-micro tracking-eyebrow text-muted-foreground`; frase `font-serif text-h3 text-foreground`; desdobramento `text-body text-muted-foreground` | estático; sem hover. Opcional: link do degrau que resolve, com estado de link. |
| **RiskTable** | tabela semântica (`<table>` com `<caption>` e `<th scope>`); linhas separadas por `border-border`; coluna de gravidade com etiqueta (ver 5.5) | **mobile:** vira lista de linhas (CSS `display:block` por linha) sem perder a associação cabeçalho↔célula **[verificar com leitor de tela]**. |
| **TierCards** (escada) | 3 cards `rounded-md border bg-surface p-lg`; o do degrau de entrada tem `border-primary` e rótulo "Porta de entrada" no topo; blocos "Incluso" (check `text-primary`) e "Não incluso" (ícone de traço `lucide:minus` em `muted`, com a palavra "não incluso" no `<h4>`/texto, nunca só o ícone) | **hover:** nenhum (não são clicáveis); só o botão do degrau 1 tem hover. **foco:** botão. **mobile:** degraus 2 e 3 em `<details>` com o resumo visível. |
| **DeliverablesBlock** | duas colunas em `lg` (`lg:grid-cols-2 gap-xl`): lista "O que eu reviso" (ícone + título + uma linha) e "O que você recebe" (lista com check) | estático. |
| **ReportPreview** | `TerminalWindow` com `filename="relatorio-exemplo.md"`; **faixa fixa** no topo "EXEMPLO ILUSTRATIVO · não é um cliente real" (`font-mono text-micro uppercase`, borda `border-warning`/texto `foreground`, legível sem cor); 3 achados com etiqueta de gravidade; rodapé "Próximo passo: proposta separada" | estático e `aria-label` que diga que é ilustrativo. Conteúdo e achados são do Lex; **nenhum número, cliente ou métrica**. |
| **ProcessTimeline** | `ol` vertical; número `font-mono text-h3 text-primary`; fio `border-l border-border-strong`; título `text-h3 font-semibold`; texto `text-body text-muted-foreground`; **divisor** "só se você aprovar" em `font-mono text-small text-muted-foreground` com `border-dashed border-border-strong` | estático. Substitui `StepsTimeline` full quando a página tem o divisor diagnóstico/correção. |
| **ComparisonTable** | reaproveitar `ServiceComparison` (já existe, com `<caption>` e colunas); cabeçalho `bg-surface-elevated`; coluna "depois" com `text-foreground` e a coluna "hoje" em `muted`; ícone + texto, não só cor | **mobile:** colunas viram blocos empilhados por critério. **foco:** não interativo. |
| **ProofCard** | `rounded-md border bg-surface`; thumbnail `aspect-video` com `alt` descritivo (já há `alt` nos trabalhos); rótulo do serviço em mono; 1 linha de problema; 1 linha de resultado (do campo `outcome`); link "Ver o case" | **hover:** `border-border-strong` quando o card inteiro é link. **focus-visible:** outline no card inteiro. **sem imagem:** fallback com `art` do case (já existe) ou ícone Lucide; nunca imagem quebrada (guia, "Fallback de imagem"). |
| **Testimonial em destaque** | `figure` com `blockquote` serifado, `figcaption` com nome, empresa e rótulo do serviço comprovado | estático. |
| **FaqList** | já existe: `details` com `min-h-11`, chevron, foco visível | **aberto/fechado:** o chevron gira e o texto aparece (informação não depende do giro). Em `lg`, 2 colunas (título à esquerda, perguntas à direita). |
| **CtaBand** | padrão do `SalesCta`: `rounded-lg border border-border-strong bg-surface p-lg sm:p-xl`, `hover:border-primary` apenas decorativo; H2 serifado; 2 botões | **foco:** nos botões. O hover do container não indica clique; manter só se não confundir (ver 5.5). |
| **StickyCta** (mobile, detalhe) | barra `fixed inset-x-0 bottom-0 bg-surface border-t border-border-strong`, botão primário largura total | **visível/oculta:** aparece após o hero sair da tela, esconde antes do `CtaBand` e com o modal aberto. Sem animação sob `prefers-reduced-motion`. |

### 5.3 Espaçamento (somente a escala existente)

| Onde | Token | Observação |
| --- | --- | --- |
| Padding vertical de seção | `py-2xl` (mobile) / `lg:py-3xl` (desktop) | Igual ao hub atual; **a auditoria passa a usar o mesmo** (hoje usa `mt-2xl` + `pt-xl`). |
| Padding horizontal de seção | `px-lg` dentro de `mx-auto w-full max-w-page` | Modo `bleed`, como no hub. |
| Entre título da seção e conteúdo | `gap-xl` (grande) ou `gap-lg` (compacto) | Um só por tipo de seção. |
| Dentro de cards | `p-lg`, `gap-md`; em módulos grandes `sm:p-xl` | O `p-xl` só no módulo de oferta e nos `CtaBand`. |
| Entre cards | `gap-md` | Em grades de 3 ou 4 colunas. |
| Entre ícone e rótulo | `gap-xs` / `gap-sm` | Como já em `Button`. |
| Entre alvos de toque adjacentes | `gap-sm` ou mais | Mobile. |

Nenhum valor fora da escala (regra do guia). Proibido `mt-[Npx]` e valores ad hoc.

### 5.4 Tipografia e cor

| Papel | Classe/token | Observação |
| --- | --- | --- |
| H1 do hero | `font-serif text-display font-semibold text-pretty text-foreground` (`font-normal` na auditoria atual, por herança do `PageHeader`); definir **um** peso para todas as páginas de serviço | Conferir quebra de linha a 320 px (3 rem em 320 px). |
| H2 de seção | `font-serif text-h1 font-normal text-foreground` | Hoje todos os H2 são `text-h1`. Manter, mas **reduzir o H2 de seções de peso baixo** (Quem faz, Dúvidas) para `text-h2` para a hierarquia existir. |
| H3 de card | `text-h3 font-semibold text-foreground` | Como hoje. |
| Corpo | `text-body text-muted-foreground`; texto principal em `text-foreground` | `max-w-measure` (42 rem) para parágrafos. |
| Apoio | `text-small text-muted-foreground` | **Nunca** para informação que decide a compra (prazo, escopo, valor). Essas vão em `text-body text-foreground`. |
| Eyebrow/rótulo | `font-mono text-micro uppercase tracking-eyebrow text-primary` | Ver 5.5: considerar `text-caption` (13 px) para rótulos com informação. |
| Número de etapa | `font-mono text-h3 text-primary` | Como `StepsTimeline`. |
| CTA primário | `bg-primary text-primary-foreground` (`Button`) | Só **um** por dobra. |
| CTA secundário | `border border-border-strong bg-surface text-foreground` | Como `Button secondary`. |
| Link de texto | `text-primary underline underline-offset-4 hover:text-foreground` | Como `link` no hub. |
| Sucesso/incluso | ícone check em `text-primary` (padrão do site); `text-success` só para estado de sucesso de formulário | Não introduzir verde para "incluso". |
| Alerta/gravidade | `text-destructive` (crítico), `text-warning` (alto), `text-muted-foreground` (médio), **sempre com a palavra** | Cores existem nos três temas. |

### 5.5 Acessibilidade (WCAG 2.2 AA) e responsividade

**Acessibilidade**

- **Contraste:** todos os pares de cor usados passam (seção 2.1). **Atenção a tokens semânticos** `warning`/`destructive` sobre `surface`/`surface-elevated` nos três temas: calcular o par antes de usar **[verificar]**; o resultado esperado é passar, mas a combinação não foi medida aqui.
- **Cor nunca é a única pista:** gravidade, incluso/não incluso e estado "em preparação" sempre com texto. Os ícones de check e traço têm `aria-hidden` e o texto carrega o significado.
- **Tamanho do texto:** `text-micro` (11 px) em caixa alta com `tracking-eyebrow` é pequeno para um rótulo que carrega informação. Para eyebrow puramente decorativo, aceitável; para rótulos que dizem "Porta de entrada", "Exemplo ilustrativo" ou o tipo de oferta, usar **`text-caption` (13 px)** ou `text-small`. O aviso "Exemplo ilustrativo" **nunca** em `text-micro`.
- **Foco visível:** manter `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary` (padrão do site). Cartões clicáveis recebem o outline no card inteiro; o foco não pode ser cortado por `overflow-hidden`.
- **Alvos de toque:** `min-h-11 min-w-11` (44 px, mais que os 24 px do WCAG 2.2) em todo botão, link isolado, `summary` e linha-link. Espaçamento `gap-sm` entre alvos vizinhos.
- **Estrutura:** um único `h1`; `h2` por seção com `aria-labelledby`; `ol` para sequências (processo, situações); `table` com `caption` e `th scope` para comparativo e riscos; `details/summary` para FAQ e degraus recolhidos.
- **Hover não é pista de clique:** remover `hover:border-*` de cards que **não** são clicáveis (hoje o hub e a auditoria fazem isso em quase todos).
- **Âncoras:** `scroll-mt-2xl` nas seções-alvo, como já existe, para não parar sob o cabeçalho fixo. Ao pular por âncora, mover o foco para o título da seção (`tabindex="-1"`) **[verificar]**.
- **Modal de orçamento:** o `dialog` já vem de `show-modal` (foco preso e `Esc` nativos). Garantir fallback sem Invoker Commands (link para `/contato`) **[verificar suporte]**.
- **Movimento:** o parallax já respeita `prefers-reduced-motion`; qualquer animação nova (barra fixa, aparecimento de seções) deve ficar parada sob essa preferência.
- **Imagens:** thumbnails de case com `alt` descritivo; `ReportPreview` descreve-se como ilustração.

**Responsividade**

| Breakpoint | Comportamento |
| --- | --- |
| base (320 px+) | Coluna única; timeline vertical; tabelas viram listas de linhas; degraus 2 e 3 recolhidos; barra fixa de CTA (detalhe). |
| `sm` (640 px) | Cards de serviço e provas em 2 colunas; chips em uma linha quando couber. |
| `lg` (1024 px) | Hero em 2 colunas; módulo âncora 7/5; escada em 3 colunas; timeline com divisor lateral; FAQ em 2 colunas; barra fixa some. |
| `xl` (1280 px) | Container já no teto de `80rem`; margens crescem sozinhas. |

Testar a 320 px a cada seção (item do checklist do guia). Em 320 px, H1 `text-display` e o texto dos chips são os pontos de quebra mais prováveis.

### 5.6 Encaixe com o código existente (para quem for implementar)

- **Reaproveitar:** `Button`, `SectionIntro`, `SituationGrid`, `FaqList`, `ServiceComparison`, `TerminalWindow`, `Portrait`, `SalesCta`, `Testimonials` (ajustado).
- **Novos (pequenos):** `ServiceCard` leve, `OfferModule`, `ReportPreview`, `TrustChips`, `TierCards`, `ProcessTimeline` (com divisor), `ProofCard`, `StickyCta`, `CtaBand` (generalizar o `SalesCta` para aceitar dois botões).
- **Schema `ServiceDetail` (`catalog-schema.ts`):** hoje cobre `hero`, `anatomy` (4 exatos), `fit` (4 exatos), `included`, `addons`, `underTheHood`, `comparison` e `faq`. Para o molde faltam, no mínimo, **chips de confiança**, **ficha da oferta**, **degraus/pacote com incluso e não incluso**, **riscos com gravidade**, **prova (case ou ausência)** e **o divisor do processo**. Além disso o schema exige `hero.title`, que `AI_APP_AUDIT_PT` (`lib/audit/offer.ts`) não tem, e `AuditPage` lê `offer.ts`, não o schema: há **duas fontes de verdade** para a mesma página. Recomendo unificar antes de escrever as quatro páginas novas **[decisão de arquitetura do Gil/dev]**.
- **Testes e documentos que vão precisar acompanhar a mudança:** `tests/sales/main-services.test.ts` (hoje afirma "7 hub sections" e os `href` dos cases), `docs/reviews/services-hub.md` (achados abertos sobre largura do card, link "Ver o trabalho" e hero sem arte) e o próprio `DESIGN-GUIDELINES.md` (defasado em modo, container e componentes de vendas). Esta revisão **responde** ao achado do card (módulo em 2 colunas) e à regressão do hero (arte sai do hero de propósito).

---

## 6. Prioridades (impacto × esforço)

Esforço estimado em ordem de grandeza (P = pequeno, M = médio, G = grande). Impacto é sobre **conversão**. Depende do copy do Lex onde indicado.

| # | Item | Impacto | Esforço | Depende de | Fase |
| --- | --- | --- | --- | --- | --- |
| 1 | **Módulo âncora** em faixa de largura total, 2 colunas, com `ReportPreview` rotulado (seção 3.3) | Muito alto | M | copy do módulo e dos achados-exemplo (Lex); decisão sobre ferramentas listadas | **1** |
| 2 | **Hero do hub** sem `HeroArt`, uma ação primária, `TrustChips` | Muito alto | P | H1 e chips (Lex); confirmar quais chips são verdadeiros | **1** |
| 3 | **Hero da auditoria** com breadcrumb, CTA + link secundário, `TrustChips` e `FichaOferta` | Muito alto | M | H1 e ficha (Lex); prazo e como o valor é fechado (Fernando) | **1** |
| 4 | **Escada em 3 degraus** (`TierCards`) na auditoria, separando diagnóstico de correção | Muito alto | M | copy de "incluso/não incluso" (Lex) | **1** |
| 5 | **Cards de serviço leves** com saída clara ("Entender em detalhes" ou "em preparação") | Alto | M | página de detalhe de cada serviço (fase 3) | **1** (estado "em preparação") |
| 6 | **Fechamento em faixa** com dois caminhos (modal + WhatsApp) no hub e na auditoria | Alto | P | verbo da oferta (Lex) | **1** |
| 7 | **Fallback do modal sem Invoker Commands** (link para `/contato`) | Médio-alto (se o suporte falhar) | P | verificar suporte nos navegadores-alvo | **1** |
| 8 | **Processo numerado** com divisor diagnóstico/correção (substitui 2×2 nos dois lugares) | Alto | P-M | passos na jornada do cliente (Lex) | **2** |
| 9 | **Auditoria no ritmo do hub** (`bleed`, fundos alternados, mesmo `py`) e reutilizar `FaqList` | Alto | M | — | **2** |
| 10 | **Cards de prova** (`ProofCard`) no hub; módulo honesto de prova da auditoria | Alto | M | [[PREENCHER: case ou relatório-exemplo da auditoria]] | **2** |
| 11 | **"Como começa"** no hub (jornada) + garantia RPI como faixa | Médio | P | copy (Lex) | **2** |
| 12 | **Sintomas em 1ª pessoa** (`SymptomList`) e **riscos com gravidade** (`RiskTable`) | Médio-alto | M | copy e exemplos técnicos (Lex) | **2** |
| 13 | **FAQ por contexto** em 2 colunas + CTA "Não achou?" | Médio | P | perguntas (Lex) | **2** |
| 14 | **Barra fixa de CTA no mobile** (só detalhe) | Médio-alto | M | — | **3** |
| 15 | **Molde das 4 novas páginas** (começar por Sites e lojas, que tem prova mais pronta) | Alto (cobertura) | G | copy de cada serviço; schema unificado | **3** |
| 16 | **Depoimento ancorado ao serviço** e em destaque | Médio | P | — | **3** |
| 17 | **Ajustes de acessibilidade:** `text-micro` em rótulos informativos, remover hover de cards não clicáveis, âncoras com foco | Médio | P | — | **junto com 1 a 6** |
| 18 | **Atualizar `DESIGN-GUIDELINES.md`** (modo, container, componentes de vendas) | Baixo imediato | P | — | **3** |

Sequência recomendada, na ordem do COMPARISON (seção 6): **fase 1** = itens 1 a 7 (ganho de venda com menor superfície: hub e hero e módulo âncora, escada); **fase 2** = itens 8 a 13; **fase 3** = itens 14 a 18 mais as páginas novas. O item 17 entra junto com a fase 1, porque são correções de poucas linhas nos mesmos componentes.

---

## 7. Pendências, decisões e [[PREENCHER]]

Nada abaixo foi inventado; cada item precisa de resposta do Fernando ou do Lex.

- [[PREENCHER: ferramentas de vibecode atendidas (hoje o copy cita Lovable, Replit e Cursor; as referências citam Bolt, v0, Windsurf, Claude Code)]]: define a faixa de ferramentas do módulo âncora e os chips.
- [[PREENCHER: prazo típico real do diagnóstico, e se o Fernando quer publicá-lo]]: entra na ficha, nos chips e no degrau 1.
- [[PREENCHER: preço público, faixa, ou manter "valor na primeira conversa"]]: define o campo de valor da ficha e dos degraus.
- [[PREENCHER: existe (ou existirá) case ou relatório-exemplo publicável da auditoria?]]: define a seção de prova e se o `ReportPreview` precisa ser inteiramente ilustrativo.
- [[PREENCHER: qual oferta a barra ao vivo deve privilegiar, se ela voltar]] (hoje oculta).
- [[PREENCHER: link de agendamento (Cal.com ou similar)]], se o Fernando quiser um terceiro caminho de conversão além do formulário e do WhatsApp.
- [[PREENCHER: prazo de resposta à primeira mensagem]], se for ser publicado no fechamento.
- **Textos:** H1, leads, chips, ficha, frases dos gatilhos, riscos, degraus, passos, FAQ, rótulos de CTA e o texto do `ReportPreview` são do **Lex**. Os rótulos e textos-exemplo deste documento são *placeholders* de estrutura.
- **Decisão do Fernando:** manter dois caminhos de contato (pílula "Disponível" → `/contato`, CTAs → modal) ou unificar.
- **Decisão do Fernando:** dar mais peso a "Sites e lojas virtuais" no hub (largura dupla) por ter a prova mais pronta, ou manter os quatro cards iguais.
- **Verificações que ficaram para a implementação** (marcadas **[verificar]** acima): hub no tema Noir em tela real, suporte a Invoker Commands nos navegadores-alvo, contraste de `warning`/`destructive` sobre `surface`, tabela responsiva com leitor de tela, quebra do H1 a 320 px.

## Referências usadas

- `docs/research/services-pages/COMPARISON.md`: seções 2.2 (fracos de estrutura visual), 3 (recomendações de design), 4 (copy, para o Lex), 5 (molde) e 6 (prioridade).
- `docs/research/services-pages/RESEARCH.md`: referências de mercado (Avexlab, AuditMyVibe, ProductionReady, entre outras) usadas pela comparação.
- `docs/DESIGN-GUIDELINES.md`: princípios (evidência antes da afirmação; uma ação primária por dobra), escala de espaçamento, estados obrigatórios, alvo de toque de 44 px, WCAG AA.
- `docs/reviews/services-hub.md`: achados abertos sobre o card em destaque, o link dos cases e a arte do hero.
- Código: `src/components/pages/ServicesPage.astro`, `AuditPage.astro`; `src/components/sales/*`; `src/components/ui/Button.astro`, `PageHeader.astro`, `TerminalWindow.astro`; `src/lib/sales/catalog.ts`, `catalog-schema.ts`, `copy.ts`, `proof.ts`; `src/lib/audit/offer.ts`; `src/styles/global.css`.
