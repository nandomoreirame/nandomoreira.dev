# Comparativo e recomendações: páginas de serviços

Complemento de `RESEARCH.md`. Foco: vender os serviços. Destinatários imediatos: Lina (design) e Lex (copy). Este arquivo não é ainda o plano de implementação — é a base para escrevê-lo, inclusive o molde das demais páginas de detalhe (`produtos-web`, `ia-dados-automacao`, `governanca-ia`, `sites-lojas-virtuais`).

Coleta: 19 de novembro de 2026, America/Sao_Paulo. Fontes e URLs verificadas estão em `RESEARCH.md`. Nada de preço, prazo ou métrica foi inventado para o Fernando.

---

## 1. Tabela comparativa (hub e detalhe da auditoria)

Legenda: ● presente de forma clara; ◐ parcial ou enterrado (FAQ, texto corrido, peso fraco); ○ ausente.

| Critério | Fernando `/servicos` | Fernando `/servicos/auditoria-apps-ia` | Avexlab (Soluções / Vibe to Production) | AuditMyVibe | codevery | ProductionReady | SDH Vibe Code Rescue | Original Objective | VeryCreatives |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero de problema (não de método) | ◐ título fala de “engenharia auditável” | ● lead com Lovable/Replit/Cursor | ● | ● | ● | ● | ● | ● (na oferta; hero visual misturado no fetch) | ● |
| Ferramentas de vibecode nomeadas no primeiro bloco | ○ só na oferta em destaque, de forma genérica (“ferramenta de IA”) | ● | ● | ● | ● | ● | ● | ● | ● |
| Catálogo com links para detalhe | ◐ só a auditoria tem detalhe; os 4 cards não levam a página | — | ● hub `implementacao-ia` aponta para cada solução | ● (serviços por ferramenta no rodapé) | ○ one-pager | ○ one-pager | ○ one-pager | ○ one-pager | ○ one-pager |
| Oferta em destaque com hierarquia visual forte | ◐ é um card um pouco maior, mesmo ritmo das outras seções | — | ● (páginas próprias + mega menu) | ● (a auditoria *é* a página) | ● | ● | ● | ● | ● |
| Escada Auditoria → Correção → Retenção | ◐ mistura os três no card (“diagnóstico, correção, publicação”) | ◐ existe no corpo e no FAQ, mas o processo mistura diagnóstico e correção | ● três etapas explícitas | ◐ diagnóstico grátis; remediação cotada à parte | ● três pacotes com preço | ● três ofertas + crédito da auditoria | ● três pacotes | ● três ofertas | ● auditoria + hardening com crédito |
| Preço ou faixa publicados | ○ (só condições 40/60 no FAQ) | ○ (valor “na primeira conversa”) | ○ (modelo enterprise) | ● US$ 0 | ● | ● | ● | ● | ● |
| Prazo do diagnóstico | ○ | ○ | ○ | ● 3–5 dias | ● 5 dias | ● 5 dias | ● 3–5 dias | ● 10 dias | ● dias a 2 semanas |
| Entregáveis do relatório listados | ◐ “diagnóstico com evidências” | ◐ “achados com evidências e proposta separada” | ● lista + mock de score | ● gravidade, path, fix | ● relatório + Loom | ● gravidade + roteiro + call | ● relatório + estimativa + call | ● 12 categorias + call 60 min | ● veredito Keep/Harden/Rebuild |
| Catálogo de falhas típicas com gravidade | ○ | ◐ sintomas bons, sem gravidade nem exemplo técnico (RLS, secret, IDOR) | ● | ● | ◐ categorias, menos “horror stories” | ● | ● “sinais de rescue” | ● 12 categorias | ● perguntas de risco |
| Comparativo protótipo vs produção (ou vs scanner) | ○ | ○ | ● | ● tabela DIY/scanner/eles | ○ | ● tabela Prototype vs Production | ○ | ○ | ◐ tese no texto |
| Gatilhos em 1ª pessoa (“se esta frase é a sua”) | ○ (copy `situations` existe no código e não é usada no hub) | ◐ 4 sintomas em 3ª pessoa, bons | ● bloco inteiro de frases | ● “when you should get an audit” | ○ | ◐ lista de issues | ● “signs your app needs a rescue” | ○ | ● dois perfis de entrada |
| Prova social ligada à oferta | ◐ cases em chips + depoimentos de site/relação longa | ○ nenhum case, depoimento ou relatório-exemplo | ● cases com número, logos, vídeos (na home; a Vibe to Production em si tem pouco case específico) | ● depoimentos da auditoria (não verificados de forma independente) | ○ | ● case próprio da auditoria | ◐ selo de contrato alemão, sem case da oferta | ○ nesta página | ◐ depoimentos gerais da agência |
| NDA / regra de acesso visível | ○ | ◐ “acessos combinados antes”, detalhe no FAQ | ○ na Vibe to Production (não em destaque) | ● | ● (FAQ) | ● (o que precisam de acesso) | ● | ○ (não destacado no fetch) | ● NDA + read-only, sem produção |
| CTA com o verbo da oferta | ◐ “Pedir orçamento” / “Conhecer a auditoria” | ● “Conversar sobre meu app” | ● “Solicitar Auditoria Técnica” | ● “Get my free audit” | ● “start audit + fix” | ● | ● “Request audit” | ● | ● |
| FAQ comercial da oferta (reescrita, o que está incluso, acesso) | ◐ FAQ genérico do hub | ● quatro perguntas certas, mas o preço/prazo continuam de fora | ◐ pouca FAQ nas páginas de solução | ● | ● | ● | ● | ● | ● |
| Visual de processo numerado / mock de relatório | ○ passos em grade 2×2 | ◐ passos com borda esquerda, sem numeração forte nem artefato | ● jornadas 01–0n, comparativo arrastável, score ilustrativo | ● | ◐ simples | ● mock de relatório no hero | ◐ pacotes | ◐ | ◐ |

---

## 2. Pontos fortes e fracos das páginas atuais

### 2.1 O que já está bom (não jogar fora)

- A decisão comercial de colocar a **auditoria de apps feitos com IA** como oferta âncora está correta e alinhada com um mercado que, em 2026, já tem dezenas de páginas vendendo exatamente isso.
- O tom do Fernando é uma vantagem: português claro, “quem atende é quem constrói”, recusa a reescrever por padrão, diagnóstico pago e separado da correção, código e contas no nome do cliente, termos de pagamento reais e explícitos.
- Os quatro sintomas da página de auditoria (“corrigir uma tela quebra outra”, “o erro já afeta o negócio”, “há dados reais”, “publicar virou um risco”) são bons gatilhos e devem subir de peso, não ser reescritos do zero.
- A fronteira diagnóstica vs correção já está dita no FAQ da auditoria — falta torná-la oferta visível, não nota de rodapé.
- Há prova de trabalho no portfólio e dois depoimentos reais com nome. O problema é o **empacotamento**, não a ausência total de prova.
- O schema `ServiceDetail` e a copy antiga de “situações” (`SALES_COPY.situations`) já existem no código: há matéria-prima para o molde das outras páginas e para um bloco “comece pela sua situação” no hub.

### 2.2 Fracos de estrutura visual (para a Lina)

O hub parece um artigo institucional recortado em fatias iguais, não uma página que conduz à compra.

- **Hierarquia quebrada.** O hero vende um posicionamento (“engenharia com IA que você consegue auditar”) e a arte ao lado (loja/vitrine, painel) não ilustra nem a auditoria nem a escolha de serviço. A oferta âncora só aparece no segundo bloco, e aparece como um card isolado no mesmo container das outras seções. “Mais serviços” trata quatro ofertas de naturezas diferentes (produto web, automação, governança, site/loja) com o mesmo peso, a mesma densidade e o mesmo botão.
- **Ritmo monótono.** `border-b` + `py-2xl` + título serifado + texto + grade. Não há mudança de fundo, de escala, de largura ou de tipo de módulo (comparativo, logos de ferramenta, mock de relatório, case com imagem). O visitante não sente um clímax comercial.
- **Cards sobrecarregados e sem saída.** Resumo + público + 4 bullets + botão de orçamento, sem imagem e sem link de detalhe. Quem quer entender “Produtos web” só pode abrir o modal. Isso é um beco visual e de navegação.
- **Prova pobre.** Chips com nome de projeto não vendem. Não há thumbnail, problema, resultado, nem rótulo do serviço. A oferta em destaque não tem prova nenhuma ao lado.
- **Método no lugar errado e no formato errado.** Quatro passos de TDD/RPI em grade 2×2 competem com a oferta. É confiança de engenheiro, não jornada de compra. Visualmente parece mais uma seção de “sobre o método” do que um “como começa o trabalho comigo”.
- **Depoimentos e CTA genéricos.** Os depoimentos não são ancorados à oferta da página. O CTA final repete o mesmo “Pedir orçamento” do hero, sem resumir o que se está pedindo.
- **Barra ao vivo em conflito.** “Site em 5 úteis” e “Auditoria” no mesmo peso confundem qual é a oferta principal da sessão.
- **Página de detalhe ainda é um artigo.** `PageHeader` + botão + seções de cards/texto. Sem hero visual, sem faixa de ferramentas, sem pacotes lado a lado, sem artefato de relatório, sem CTA secundário, sem âncora de prazo/preço. A correção e o acompanhamento aparecem como lista tipográfica, não como degraus de oferta.

### 2.3 Fracos de copy (para o Lex)

- **O hero do hub não pede a venda.** “Engenharia de software com IA que você consegue auditar” é um manifesto de método. O comprador da auditoria chega com medo (vazar dado, quebrar produção, não conseguir publicar). O comprador de site/loja chega com um prazo e uma presença. Nenhum dos dois se reconhece na frase de abertura.
- **A escada da oferta está embaralhada.** No card em destaque, diagnóstico, correção e publicação aparecem como um único pacote. Na página de detalhe, o processo “Como eu trabalho” já inclui “Corrijo com testes”, mas o FAQ diz que a correção é um contrato à parte. Isso gera desconfiança no momento exato em que a página deveria reduzir risco.
- **Falta a frase comercial objetiva:** o que eu compro agora, o que recebo, em quanto tempo, por quanto (ou como o valor é fechado), e o que vem depois. As referências que mais vendem essa categoria publicam pelo menos prazo e entregáveis; várias publicam preço. O Fernando já diz que o valor do diagnóstico é alinhado na primeira conversa — isso pode permanecer, mas não pode ser a única âncora.
- **A especificidade técnica está branda demais para o mercado de vibecode.** As referências nomeiam RLS, service-role no bundle, um cliente ver a fatura do outro, webhook sem assinatura, ausência de rollback. O Fernando fala em “permissões” e “chaves” com correção, mas ainda de forma genérica. Dá para ser concreto sem virar jargão de pentest.
- **FAQ do hub não vende nenhum serviço.** Responde dúvidas de contratação geral, o que é útil, mas não responde “o diagnóstico inclui a correção?”, “você reescreve tudo?”, “trabalha com Lovable/Cursor?”, “quanto tempo leva?”, “como é o acesso?”.
- **Prova e depoimento não estão a serviço da oferta âncora.** Encantos e o depoimento da Yara vendem site/loja. Amnesia vende o método de agentes. Nada na página conta uma história de app frágil que ficou seguro e publicável.
- **CTAs genéricos.** “Pedir orçamento” serve para site, loja, produto e auditoria. As referências trocam o verbo conforme o degrau (“Solicitar Auditoria Técnica”, “Request audit”). O detalhe já tem um CTA melhor (“Conversar sobre meu app”); o hub ainda não.
- **RPI/TDD no primeiro plano.** É diferencial verdadeiro e deve aparecer, mas depois da dor, da oferta e da prova — como garantia, não como gancho.

---

## 3. Recomendações de design (Lina)

Recomendações concretas, sem pedir redesign fora da identidade do site (Terminal Noir / `DESIGN-GUIDELINES.md`). Não alterar código nesta pesquisa.

1. **Reconstruir a hierarquia do hub em três camadas visuais, não em fatias iguais.** Camada 1: hero que já aponta para um caminho de compra (oferta âncora ou seletor de situação). Camada 2: módulo de destaque da auditoria com largura, contraste e arte próprios (problema + 3 entregáveis + ferramentas + CTA primário “Conhecer a auditoria” + CTA secundário de conversa). Camada 3: catálogo dos demais serviços em cards mais leves, com uma ação primária clara. A arte atual do hero (vitrine/painel) ou muda de assunto, ou sai do hero e ilustra o serviço correspondente.

2. **Fazer do destaque da auditoria um módulo de oferta, não um card solto.** Fundo ou moldura distintos, possível layout 2 colunas (texto + mock de trecho de relatório / score ilustrativo claramente rotulado como exemplo, no espírito da Avexlab e da ProductionReady). Incluir uma faixa curta de ferramentas (Lovable, Cursor, Replit, Bolt, v0 — só as que o Fernando de fato atende). Evitar que esse bloco tenha o mesmo padding e a mesma borda dos cards de “Mais serviços”.

3. **Descongestionar e destravar a grade “Mais serviços”.** Menos texto no card (título, uma linha de problema, 2–3 entregáveis no máximo). Diferenciar visualmente tipos de oferta (construir vs. operar vs. presença). Cada card precisa de um link de detalhe — ou, enquanto a página não existir, um estado visível “página em preparação” não deve ser o único caminho: nesse caso, o card ainda pode âncorar “como começo” e o orçamento, mas o hub não pode fingir um catálogo profundo que desemboca só num modal. Quando as páginas de detalhe existirem, o botão primário do card deve ser “Entender em detalhes”; o orçamento fica secundário.

4. **Trocar os chips de “Provas de trabalho” por cards de case.** Thumbnail já existente em `/public/servicos/` ou no portfólio, uma linha de contexto, um resultado em linguagem simples (sem inventar métrica), e a tag do serviço. Se a auditoria ainda não tiver case público, não preencher com projeto alheio: usar um módulo honesto (“como parece um diagnóstico”) com artefato ilustrativo rotulado, ou omitir prova específica e não fingir que os quatro chips cobrem a oferta âncora.

5. **Variar o ritmo das seções.** Alternar faixa larga e medida, fundo `surface` e `background`, lista numerada vertical para processo (01–04, como a Avexlab) em vez de grade 2×2, e um bloco de gatilhos ou comparativo com tipografia e densidade diferentes. Quebrar a monotonia do `border-b` repetido.

6. **Desenhar a página de detalhe como landing de oferta, não como artigo de docs.** Hero com CTA + chips de confiança (prazo quando houver, “diagnóstico com escopo próprio”, “acesso combinado antes”, “eu faço o trabalho”). Em seguida, sintomas; depois, **três cards de degrau** (Diagnóstico / Correções / Acompanhamento) com o que entra e o que não entra. Processo numerado em uma coluna. Opcional de alto valor: tabela “protótipo vs pronto para o ar” e um mock de índice de relatório. Depoimento ou case, se houver; senão, não forçar. CTA final com o mesmo verbo do hero, não um genérico.

7. **Alinhar a cromia de CTAs e a barra ao vivo à oferta da página.** No hub, o primário deve conduzir à auditoria ou à escolha do serviço; “Pedir orçamento” não pode ser o único botão sólido em todas as seções. Na barra ao vivo, evitar que “site em 5 úteis” e “auditoria” disputem o mesmo peso sem contexto — ou a barra reflete a página corrente, ou promove uma única oferta âncora por vez.

8. **Reaproveitar componentes já existentes em vez de inventar um segundo sistema.** Há `SituationGrid`, `StepsTimeline`, `ServiceComparison`, `ToolsGrid`, `ProjectShowcase` e o schema de detalhe. O buraco atual é de composição e hierarquia, não de falta total de peças.

---

## 4. Recomendações de copy (Lex)

1. **Reescrever o hero do hub para um reconhecimento imediato do comprador.** Duas opções honestas, a escolher no plano de escrita: (A) o hub abre pela dor da oferta âncora (“O app saiu do Lovable/Cursor, já tem usuários e você não sabe se está seguro para crescer”) e trata os outros serviços como catálogo abaixo; ou (B) o hub abre por um seletor de situação (“Comece pela frase que é a sua”) e encaminha para auditoria, produto, automação, governança ou site/loja. O manifesto do método (“engenharia que você consegue auditar”) pode virar subtítulo ou bloco posterior, não o H1.

2. **Separar em voz alta os três degraus da auditoria.** Diagnóstico (pago, com escopo e entregáveis próprios). Correções aprovadas (só depois do relatório). Acompanhamento (opcional). Essa fronteira hoje vive no FAQ e é contradita pelo processo “Corrijo com testes” e pelos três bullets do card em destaque. O card do hub deve vender o **diagnóstico** como porta de entrada e mencionar correção como passo seguinte, não como se já estivesse inclusa.

3. **Tornar explícito o pacote do diagnóstico, mesmo sem preço público.** Mínimo a escrever na página de detalhe (e, em versão curta, no módulo de destaque): o que é revisado (as quatro áreas já existem); o que o cliente recebe (relatório com evidências, prioridade por impacto no negócio, proposta separada); como o valor é fechado (“na primeira conversa, com escopo”); e, se o Fernando puder assumir, um prazo típico. Não inventar número. Se houver prazo real, publicá-lo — nas referências, prazo sozinho já reduz fricção quando o preço fica para a conversa (modelo Avexlab + prazo seria ainda mais forte).

4. **Especificar falhas típicas em linguagem de negócio, com um toque técnico.** Subir frases do tipo: “um usuário logado consegue ver ou alterar dado de outro”; “chave de API ou de banco foi parar no código ou no navegador”; “o pagamento confirma na tela e falha no servidor”; “só uma pessoa sabe publicar, e não há como voltar atrás”. Gravidade (crítico / alto / médio) ajuda o escaneamento, como na Avexlab e na AuditMyVibe, desde que o Fernando use a escala só como classificação do relatório, não como terrorismo vazio.

5. **Colocar um bloco de gatilhos em primeira pessoa no hub e no detalhe da auditoria.** A Avexlab faz isso muito bem. Reaproveitar e atualizar `SALES_COPY.situations`, e acrescentar frases da auditoria: “Montei no Lovable e agora tem cliente de verdade”; “Cada ajuste que a IA faz quebra outra tela”; “Preciso saber se posso colocar isso no ar”. Cada frase aponta para um serviço.

6. **Reescrever o FAQ por contexto.** Hub: uma mistura curta de contratação geral (quem faz, pagamento, dono do código) **e** perguntas da oferta âncora (o diagnóstico inclui correção? trabalha com Lovable/Cursor? precisa reescrever?). Detalhe da auditoria: manter as quatro atuais e acrescentar prazo, o que vai no relatório, NDA/acesso, stacks atendidos. Cada futura página de detalhe leva FAQ próprio, não o FAQ genérico do hub.

7. **Trocar o verbo dos CTAs conforme o degrau e a página.** Hub, módulo âncora: “Conhecer a auditoria” (primário) e “Solicitar diagnóstico” ou “Conversar sobre meu app” (secundário). Cards de outros serviços: “Entender em detalhes”. Detalhe: manter “Conversar sobre meu app” ou “Solicitar diagnóstico”. Reservar “Pedir orçamento” para ofertas de construção (site, loja, produto) e para o modal, não para tudo.

8. **Recolocar o RPI como garantia, não como gancho.** Uma ou duas frases depois da oferta (“eu especifico, testo e reviso; nada vai para o ar sem evidência; o código fica no seu nome”) + link para o artigo. Tirar “Cada tarefa começa por um teste que falha” do primeiro terço do hub — isso é linguajar de quem já comprou a ideia de engenharia, não de quem ainda está decidindo se pede o diagnóstico.

9. **Não inventar prova.** Se não houver case público de auditoria, o copy deve ser honesto e usar prova adjacente com rótulo certo (anos de engenharia, método, depoimentos de entrega em geral) ou um relatório-exemplo fictício **explicitamente ilustrativo**, como a Avexlab faz no score. Não atribuir os depoimentos da Yara ou do Edson a uma auditoria que eles não descreveram.

10. **Manter a voz já característica.** Frases curtas, segunda pessoa, sem jargão gratuito, sem métrica inflada no estilo de algumas páginas da Avexlab (“até 90%”, “300% de ROI”). A referência serve para estrutura e especificidade, não para volume de claim.

---

## 5. Molde de seções para as páginas de detalhe

Usar este esqueleto em todas as páginas novas (`/servicos/produtos-web`, `/servicos/ia-dados-automacao`, `/servicos/governanca-ia`, `/servicos/sites-lojas-virtuais`) e como alvo de reescrita de `/servicos/auditoria-apps-ia`. Ajustar o peso das seções à oferta: auditoria enfatiza risco, sintomas, entregáveis do relatório e a escada; site/loja enfatiza prazo, o que entra no pacote, prova visual e contato; governança enfatiza método e o que o time passa a controlar.

### 5.1 Ordem recomendada

1. **Hero da oferta**
   - Breadcrumb: Serviços / [nome].
   - H1 de problema ou de resultado (não o nome interno do serviço).
   - Lead de 2–3 linhas: para quem, em que situação, o que acontece depois de contratar.
   - CTA primário com o verbo da oferta; CTA secundário (“ver o que está incluso” ou WhatsApp, se for o caso).
   - Chips de confiança (3–4): prazo típico *se for real*; “quem faz sou eu”; “código e contas no seu nome”; “diagnóstico com escopo próprio” (quando couber); “acesso combinado antes”.
2. **Se isto parece com você**
   - 4–6 gatilhos em primeira pessoa ou sintomas curtos. É a seção de reconhecimento. Na auditoria, são os sintomas já escritos, talvez acrescidos de frases tipo Avexlab.
3. **O que está em jogo** (obrigatória na auditoria; opcional e mais curta nas outras)
   - Catálogo breve de riscos ou de dores, em linguagem de negócio. Na auditoria: permissões, segredos, publicação, dados, pagamentos. Evitar wall of text.
4. **A oferta em degraus ou o pacote**
   - Auditoria: três cards — Diagnóstico | Correções aprovadas | Acompanhamento — com incluso / não incluso.
   - Construção (site, produto, automação): o que o cliente leva, o que fica de fora, o que é add-on.
   - Preço público só se o Fernando decidir publicar. Sem número inventado. Se não houver preço, escrever com clareza *como* o valor é fechado e o que a primeira conversa define.
5. **O que eu reviso / o que você recebe**
   - Dimensões do trabalho (já existem quatro na auditoria; podem chegar a uma lista um pouco mais específica, no espírito das 10 dimensões da Avexlab, sem copiar o framework).
   - Entregáveis: relatório, evidências, prioridades, proposta seguinte, walkthrough se ele quiser oferecer.
6. **Como o trabalho acontece**
   - 4–6 passos numerados na jornada do cliente (conversa → acesso → diagnóstico ou desenho → aprovação → entrega), não o jargão interno do RPI. O RPI pode aparecer como nota curta ou link.
7. **Comparativo ou “o que muda”** (alto valor na auditoria e no produto web)
   - Tabela curta: situação atual vs. depois do trabalho, ou protótipo vs. pronto para o ar. A ProductionReady e a Avexlab mostram que essa tabela vende melhor do que um parágrafo.
8. **Prova**
   - Um case daquele serviço, com problema e resultado. Na falta, artefato ilustrativo rotulado como exemplo, ou omissão explícita. Não reciclar case de outro serviço sem dizer isso.
9. **Quem faz o trabalho**
   - Um bloco curto. Não deve ser a seção mais longa da página. Acesso, confidencialidade e responsabilidade do Fernando cabem aqui.
10. **FAQ da oferta**
    - 4–7 perguntas desta página, não o FAQ genérico do hub.
11. **CTA final**
    - Repetir a promessa em uma frase e o mesmo verbo do hero. Espaço para o WhatsApp como alternativa, já existente no modal.

### 5.2 O que o hub deve fazer em relação a esse molde

O hub não precisa (e não deve) conter o molde inteiro de cada serviço. Ele precisa:

- reconhecer a situação do visitante;
- vender a porta de entrada da oferta âncora (diagnóstico);
- apresentar os outros serviços como portas claras, cada uma com um link para o detalhe;
- mostrar prova real em formato de card;
- responder as 4 perguntas que travam a primeira conversa;
- repetir um CTA.

As situações já escritas em `SALES_COPY.situations` são o candidato natural à segunda seção do hub, depois do hero (ou *como* hero, se a opção B da recomendação 1 de copy for a escolhida).

### 5.3 Conteúdo mínimo por serviço (para o plano de escrita seguinte)

| Serviço | Promessa que a página precisa cravar | Prova já disponível no site (sem inventar) | Risco de copy hoje |
| --- | --- | --- | --- |
| Auditoria de apps de IA | Diagnosticar com evidências um app nascido em ferramenta de IA, separar o que é crítico, e só então corrigir o que for aprovado, com publicação reversível | Nenhum case rotulado desta oferta; método e trajetória desde 2011; depoimentos gerais | Misturar diagnóstico e correção; prometer “correção” no card do hub |
| Produtos web | Tirar do papel um sistema com login, dados e painel, como produto — não como protótipo | BragStack | Competir com a auditoria no mesmo tom de “consertar app frágil” |
| IA, dados e automação | Tirar trabalho repetitivo de planilha e arquivo solto, com dados confiáveis e rotina no automático | Normalização de dados financeiros | Ficar abstrato (“pipelines”) sem a dor da planilha |
| Governança de IA | Dar regra, limite e prova ao uso de agentes de código no time | Amnesia (lab) — deixa explícito que é laboratório, se for o caso | Soar como treinamento Avexlab (letramento) em vez de método de engenharia |
| Sites e lojas virtuais | Presença no ar, rápida no celular, encontrável, com contato direto (e o prazo de “5 úteis” só se continuar verdadeiro para o recorte que ele oferece) | Encantos Brincantes; depoimento da Yara (Ateliê éh Pique) | Deixar esse serviço competir no hero com a auditoria sem um caminho próprio |

---

## 6. Prioridade sugerida para o plano seguinte

Ordem recomendada de trabalho, depois desta pesquisa:

1. Copy + layout do **módulo âncora** e do **hero do hub** (maior ganho de venda com menor superfície).
2. Reescrita da **página de auditoria** no molde da seção 5, com a escada Diagnóstico → Correção → Acompanhamento desembaralhada.
3. Redesign da grade de serviços, provas e ritmo do hub.
4. Escrita das **quatro páginas de detalhe** restantes, uma a uma, no mesmo molde, começando pela que tiver prova mais pronta (provavelmente Sites e lojas, com Encantos + depoimento da Yara).
5. FAQ, CTAs e barra ao vivo alinhados à oferta de cada página.

Decisão em aberto, que o plano de escrita precisa pedir ao Fernando (sem inventar resposta):

- Quais ferramentas ele quer listar como atendidas (hoje o copy cita Lovable, Replit e Cursor; as referências também falam de Bolt, v0, Windsurf, Claude Code).
- Se existe um prazo típico real para o diagnóstico, e se ele quer publicá-lo.
- Se quer preço público, faixa, ou manter “valor na primeira conversa”.
- Se há (ou haverá) um case ou relatório-exemplo publicável da auditoria.
- Qual oferta a barra ao vivo deve privilegiar.
