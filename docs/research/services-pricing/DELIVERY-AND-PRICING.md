> Documento de negócio (workflow, prazos e preços). Não é um plano RPI. Movido de `docs/plans/services-delivery-plan.md` em 2026-11-19 para não se misturar com `docs/plans/YYYY-MM-DD-<slug>.md`.

# Plano de prestação e precificação dos serviços

Plano operacional para o Fernando vender a consultoria própria: workflow do diagnóstico à entrega, adaptação para os cinco serviços, modelo de cobrança, faixas em BRL e modelos de documento.

- **Data:** 19 de novembro de 2026, America/Sao_Paulo
- **Base de evidência:** `docs/research/services-pricing/RESEARCH.md` (fontes e URLs) e `docs/research/services-pages/`
- **Público-alvo assumido:** PMEs e fundadores no Brasil, apps feitos com ferramentas de IA (Lovable, Bolt, Cursor, v0 etc.), cobrança em real
- **Regra:** tudo que for número de preço, prazo interno ou valor-dia do Fernando está marcado como **estimativa**, para ele validar. Nada disso é fato de mercado sobre o que ele “já cobra”. Os modelos abaixo **não substituem revisão jurídica** de contrato ou de NDA.

Este arquivo ainda não é copy final de página. A seção 1.7 é o esqueleto pronto para a Lina e o Lex transformarem na seção “Como vai funcionar”.

---

## 0. Números de planejamento (estimativas)

Usados em todas as contas deste plano. Fontes e ressalvas estão na pesquisa.

| Parâmetro | Valor de planejamento (estimativa) | Por quê |
| --- | --- | --- |
| Valor-hora alvo | **R$ 320/h** | Mediana de “consultoria sênior” no benchmark Lancei 2026 (faixa publicada R$ 220–500/h). O Monitor do Mercado cita sênior freelancer a R$ 220–300/h. |
| Horas produtivas faturáveis por dia | **6 h** | Não usar 8 h: relatório, mensagens e troca de contexto comem o dia. |
| **Valor-dia alvo** | **R$ 1.900** (arredondamento de 320 × 6; faixa de trabalho R$ 1.800–2.200) | Acima da diária de sênior PJ alocado (~R$ 860, se R$ 17.212,64 / 20 dias, Código Fonte TV 2026) e abaixo do ticket internacional de auditoria sênior. |
| Âncora local do diagnóstico | **R$ 5.000–9.000** | 30labs, oferta brasileira de auditoria de apps feitos com IA. |
| Prazo típico P/M | **5 dias úteis de calendário** | Reche (5 dias), Marcelosys (4–5), maioria das ofertas internacionais (3–5). |

O Fernando pode subir o valor-dia depois de 5–8 diagnósticos pagos, quando tiver ritmo real de horas. Enquanto não houver esse histórico, estes números são o ponto de partida — não uma promessa rígida.

Definição de porte (síntese operacional da pesquisa, seção 2.3):

- **P:** um repo, MVP/vibecode, poucas telas, auth simples, um banco, pagamento nenhum ou de um provedor, poucos usuários.
- **M:** produção com usuários reais, papéis ou organizações, pagamento, 1–3 integrações.
- **G:** vários repos ou sistemas, muitas integrações, volume alto, compliance, ou legado misturado com código gerado por IA.

---

## 1. Workflow da auditoria: do diagnóstico à entrega

### 1.1 Visão em uma linha por etapa

1. **Conversa inicial (gratuita, 30 min).** O cliente conta o que o app faz, em que ferramenta nasceu e o que está falhando; o Fernando diz se cabe, classifica o porte e informa o valor e o prazo do diagnóstico.
2. **Acordo e acesso.** Proposta curta, pagamento do diagnóstico, NDA se pedido, acesso somente leitura (e staging, se existir). Nada de análise começa antes disso.
3. **Análise.** Leitura do código, da autenticação, dos dados, das chaves, dos pagamentos, da infra, dos testes e do jeito de publicar.
4. **Relatório.** Documento em linguagem clara, com achados, evidências, gravidade, prioridades e uma proposta separada de correção.
5. **Conversa de apresentação (45–60 min).** Percorre o relatório, tira dúvidas, aponta o que é urgente.
6. **Decisão do cliente.** O relatório é dele e pode ser levado a outra pessoa. Se quiser correção, o valor do diagnóstico vira crédito (recomendação: 100% em até 60 dias).
7. **Correção (contrato separado, se houver).** Só o que foi aprovado, com testes, publicação combinada e volta atrás preparada.
8. **Handoff.** Evidências, instruções, acessos revogados ou devolvidos.
9. **Acompanhamento (opcional).** Mensalidade com cota de horas, ou demandas avulsas a preço fechado.

### 1.2 O que o cliente fornece, o que recebe, critério de saída

| Etapa | O cliente fornece | O cliente recebe | Critério de saída (pode seguir em frente quando…) | Esforço interno, estimativa |
| --- | --- | --- | --- | --- |
| 1. Conversa inicial | História do app, link se estiver no ar, ferramenta usada, o que preocupa | Clareza se o trabalho cabe, porte (P/M/G), valor e prazo do diagnóstico | Valor, prazo e o que entra estão ditos por escrito (e-mail ou proposta) | 0,5 h (não entra na fatura) |
| 2. Acordo e acesso | Aceite, pagamento, NDA assinado se pedido, convite de leitura ao repo (e staging) | Confirmação de início e data prevista de entrega | Acesso funciona, ambiente roda ou está documentado o bastante para inspecionar, pagamento do diagnóstico compensado | 0,5–1 h, mais espera do cliente |
| 3. Análise | Respostas pontuais (no máximo uma call curta) | — (trabalho interno) | As dimensões combinadas foram percorridas e os achados têm evidência (arquivo, trecho, passo para reproduzir) | ver tabela 1.3 |
| 4. Relatório | — | PDF/documento do diagnóstico + proposta de correção (preço fechado ou faixas por item) | O documento passa no checklist da seção 4.2 | 0,5–1,5 dia, já incluído na 1.3 |
| 5. Apresentação | Agenda e quem precisa ouvir | Call de 45–60 min (gravação, se o cliente quiser) | O cliente confirma que entendeu os achados críticos e a proposta | 1 h |
| 6. Decisão | Sim / não / “quero só uma parte” | Relatório continua dele; crédito formalizado se seguir | Ou o ciclo se encerra (acessos revogados), ou o contrato de correção é aceito | 0,5 h |
| 7. Correção | Aprovações, acessos de escrita limitados ao necessário, ambiente de teste | PRs/commits, testes, publicação combinada, notas do que mudou | Cada item aprovado tem evidência de correção e de verificação; rollback combinado foi testado ou documentado | sprint de 1–2 semanas, orçado depois |
| 8. Handoff | Confirmação de recebimento | Instruções, evidências, lista de pendências que ficaram de fora, acessos revogados | Lista de acesso zerada; o cliente consegue publicar ou sabe quem publica | 0,5 dia, no fim da correção |
| 9. Acompanhamento | Fila de pedidos do mês, ou um incidente | Relato mensal do que foi feito, dentro da cota | Fim do mês ou cancelamento no ciclo seguinte | ver seção 3.3 |

### 1.3 Tempo por porte (estimativa)

São dias de **trabalho do Fernando**, não necessariamente dias corridos. O prazo prometido ao cliente é de **calendário**, e já inclui a espera de acesso e a call.

| | Porte P | Porte M | Porte G |
| --- | --- | --- | --- |
| Análise + relatório + apresentação | **2,5 a 3,5 dias** de trabalho | **4 a 5,5 dias** | **7 a 10 dias**, ou recorte de escopo na conversa |
| Prazo de calendário a prometer | **5 dias úteis** depois do acesso e do pagamento | **5 a 8 dias úteis** (recomendada a publicação de “até 8 dias úteis” se não quiser duas faixas) | **10 a 15 dias úteis**, fechado na conversa |
| Quando recusar ou recortar | — | App com vários produtos no mesmo contrato | Vira “diagnóstico de um recorte” (um sistema, um repo) ou orçamento próprio; não cabe no pacote P/M |

Se o acesso atrasar, o relógio de calendário **não começa**. Isso precisa estar escrito na proposta.

### 1.4 Dimensões da análise (o que o diagnóstico cobre)

Alinhado ao que o offer atual já promete, com a especificidade que as referências usam. Recomendação: cobrir sempre estas quatro áreas, e nomear o que **não** entra (seção 1.5).

1. **Segurança e dados.** Login, permissões no servidor e no banco, um usuário ver ou alterar dado de outro, chaves e segredos no código ou no navegador, webhooks e pagamentos se existirem.
2. **Infraestrutura e publicação.** Hospedagem, ambientes, backups, logs, como publicar e como voltar atrás.
3. **Testes e qualidade.** Fluxos essenciais sem cobertura, pontos em que uma mudança quebra outra, dependências claramente arriscadas.
4. **Relatório e proposta.** Achados com evidência, prioridade pelo impacto no negócio, o que pode esperar, proposta separada para correção.

Não é pentest certificado, não é auditoria LGPD jurídica, não é *technical due diligence* de M&A.

### 1.5 Fora de escopo do diagnóstico (escrever na proposta e na página)

- Implementação de correção (degrau 2).
- Teste de invasão (pentest) e caça a ameaça avançada.
- Análise completa de custo de nuvem / FinOps (pode haver um comentário se um desperdício for óbvio, sem relatório de custos).
- Infraestrutura à qual o Fernando não tiver acesso.
- Reescrita do produto, desenho de marca, novas funcionalidades.
- Garantia de que o app “está seguro” no sentido jurídico ou de certificação.

### 1.6 Como a correção e o acompanhamento se encaixam

A correção só começa com:

- relatório entregue e apresentado;
- lista de itens aprovados pelo cliente;
- preço fechado daquele recorte (recomendação: sprint de 1 ou 2 semanas, ou itens agrupados por prioridade);
- novo aceite e pagamento nas condições da seção 3.4;
- acessos de escrita limitados ao necessário, preferencialmente em branch e com staging.

O acompanhamento só é oferecido depois de uma correção (ou de um app que o Fernando já tenha entregue). Não vender retainer na primeira conversa.

### 1.7 Texto-base para a seção “Como vai funcionar” (esqueleto, não copy final)

Pronto para o Lex reescrever no tom do site e para a Lina numerar visualmente (01–06). Os prazos abaixo assumem que o Fernando aceita as estimativas da seção 1.3 e da 3.

> **Como vai funcionar**
>
> 1. **Conversamos 30 minutos.** Você me conta o que o app faz, em que ferramenta foi feito e o que está errado. Eu digo se o diagnóstico cabe, quanto custa e em quantos dias úteis entrego. Nada é cobrado nessa conversa.
> 2. **Você libera um acesso de leitura.** Assinamos o que for preciso (incluindo um NDA, se você quiser), você paga o diagnóstico e me dá acesso somente de leitura ao código. Eu só começo depois disso.
> 3. **Eu leio o que foi construído.** Olho login, permissões, dados, chaves, pagamentos, publicação e os testes que existem — e o que falta.
> 4. **Você recebe um relatório.** Por escrito, em linguagem clara: o que encontrei, onde, o que é urgente, o que pode esperar e uma proposta à parte para corrigir. O relatório é seu, mesmo que a correção seja feita por outra pessoa.
> 5. **Apresento o relatório numa conversa.** Em cerca de uma hora, percorremos os achados e tiramos as dúvidas.
> 6. **Você decide o que fazer.** Se quiser que eu corrija, o valor do diagnóstico abate o da correção (se a correção começar em até 60 dias). Eu só mexo no que você aprovou, com testes e uma publicação que dá para reverter.

Os números de prazo e de preço só entram nessa seção depois da decisão da seção 5.

---

## 2. Workflow adaptado aos outros quatro serviços

O mesmo espinhaço (conversa → acordo → trabalho visível → aprovação → entrega → handoff), com o “diagnóstico” mudando de papel. Em construção (site, produto, automação), a primeira fase paga pode ser um **escopo** ou um **desenho**, não uma auditoria de risco.

### 2.1 Sites e lojas virtuais

**Jornada do cliente**

1. Conversa: objetivo (ser encontrado, lançar oferta, vender, publicar conteúdo), prazo, referências.
2. Proposta de escopo fechado: o que entra (institucional, landing, blog, loja e em que profundidade), o que fica de fora, prazo, valor, 40% de entrada.
3. Conteúdo e acessos: textos, logo, domínio, contas (hospedagem, domínio, pagamento se for loja).
4. Design para aprovação **antes** do código (o site já promete isso na copy antiga de vendas).
5. Construção e revisão em ambiente de teste.
6. Publicação no domínio do cliente, instruções, acompanhamento inicial de alguns dias.

**Tempo (estimativa, a validar com o histórico real do Fernando):** landing ou institucional simples, da ordem de 5 a 10 dias úteis de trabalho; loja com pagamento e catálogo, várias semanas. A barra ao vivo hoje diz “no ar em 5 úteis”: só manter se o Fernando confirmar para **qual recorte** isso vale (por exemplo, landing com conteúdo pronto). Se a loja não cabe em 5 úteis, a frase precisa ser recortada.

**Cobrança recomendada:** preço fechado por escopo, 40% entrada / 60% na entrega, regras já existentes de Pix e cartão. Não vender por hora. Não publicar valor-hora. Faixa de preço **não é proposta aqui como âncora de mercado**, porque esta pesquisa não levantou tabelas confiáveis de site/loja no Brasil; o valor sai do valor-dia × dias estimados + margem, na proposta de cada caso (ver 3.5).

### 2.2 Produtos web (sistema com login, painel, dados)

**Jornada**

1. Conversa: quem usa, o que precisa existir na primeira versão, o que já existe.
2. **Fase paga de desenho/escopo** (recomendação: 3 a 5 dias de trabalho, preço fixo): mapa das telas e regras, riscos, recorte do MVP, preço e prazo da construção.
3. Aprovação do recorte.
4. Construção em fatias, com critério de aceite por fatia e ambiente de teste.
5. Testes, publicação, documentação, handoff. O código e as contas ficam no nome do cliente.

**Tempo (estimativa):** desenho em uma semana de calendário; construção, semanas a poucos meses, conforme o recorte. Não chutar um prazo único na vitrine.

**Cobrança recomendada:** desenho/escopo a preço fixo (pode seguir a lógica do diagnóstico, inclusive crédito se a construção começar em 60 dias). Construção em preço fechado por fase, 40/60 ou três marcos se o projeto passar de algumas semanas.

### 2.3 IA, dados e automação

**Jornada**

1. Conversa: o trabalho manual de hoje, ferramentas usadas, o que “pronto” significa (horas poupadas, menos erro, relatório no prazo).
2. **Mapeamento pago e curto** (estimativa: 1,5 a 3 dias): fluxo atual, integrações, riscos de dado, recorte da primeira automação, preço da implementação.
3. Implementação da primeira rotina, com teste em dado real controlado.
4. Handoff: o que roda sozinho, o que ainda é manual, como acompanhar falha.

**Cobrança recomendada:** igual ao produto web em miniatura — mapeamento fixo + implementação fechada. Não vender “pipeline” genérico por hora.

### 2.4 Governança de IA (método, limites e prova para o time)

**Jornada**

1. Conversa: como o time já usa agentes, o que já deu errado, o que precisa ser demonstrável.
2. **Imersão paga** (estimativa: 3 a 5 dias, ou uma semana de calendário): diagnóstico do fluxo atual, regras propostas (o que o agente pode fazer sozinho, o que exige revisão), esboço de testes e de evidência.
3. Oficina com o time para ajustar as regras.
4. Entrega: documento de trabalho (regras, checklist, como provar), e, se contratado à parte, implantação do harness no repositório do cliente.

**Cobrança recomendada:** imersão a preço fixo; implantação como fase seguinte, fechada depois. Acompanhamento mensal só se o time quiser revisão contínua.

---

## 3. Modelo de cobrança e faixas sugeridas

### 3.1 Recomendação principal (para quem está começando)

**Vender um diagnóstico productizado, a preço fixo, com prazo curto, relatório do cliente e crédito integral na correção se ela começar em até 60 dias. Correção e acompanhamento são degraus seguintes, também a preço fechado, sem valor na vitrine.**

Por quê: é o desenho que o próprio offer já descreve; é o que a 30labs, a Softtor, a Reche e as ofertas internacionais de vibecode usam; tira o Fernando do hábito antigo de cobrar hora; e o crédito reduz o medo de “pagar para descobrir e pagar de novo para consertar”.

Não começar por value-based, nem por mensalidade, nem por “vamos olhando”.

### 3.2 Diagnóstico da auditoria — faixas (estimativa)

Conta: valor-dia R$ 1.900 × dias de trabalho da seção 1.3, com arredondamento para um preço publicável e alinhamento à âncora da 30labs (R$ 5.000–9.000) nos portes P e M.

| Porte | Dias de trabalho (estimativa) | Conta bruta | **Preço sugerido (estimativa)** | Prazo de calendário a prometer |
| --- | --- | --- | --- | --- |
| P | 3 | 3 × 1.900 = 5.700 | **R$ 5.900** | 5 dias úteis após acesso e pagamento |
| M | 5 | 5 × 1.900 = 9.500 | **R$ 8.900** | até 8 dias úteis após acesso e pagamento |
| G | 8 ou mais | 8 × 1.900 = 15.200, e sobe | **A partir de R$ 12.900**, fechado na conversa (pode ser um recorte, não o sistema inteiro) | 10 a 15 dias úteis, fechado na conversa |

**O que publicar no site (recomendação):**

- Sim: “O diagnóstico tem preço fechado, combinado na primeira conversa, antes de qualquer acesso.”
- Sim: a faixa ou o piso **“a partir de R$ 5.900”**, e o prazo típico **“em geral em 5 dias úteis para um app de um repositório”**.
- Não: a tabela P/M/G completa (pode ir só na proposta), o valor-hora, o valor-dia.
- Não: preço da correção nem do acompanhamento, até existirem 2–3 casos reais.

Se o Fernando preferir não exibir número nenhum na primeira versão da página, a frase “valor fechado na primeira conversa, antes de qualquer acesso” já resolve a maior parte da fricção — é o modelo Softtor/4it. A faixa ajuda a filtrar quem espera um diagnóstico de R$ 800. Recomendação: **publicar o piso**.

### 3.3 Correção e acompanhamento (estimativa interna, não publicar)

**Correção.** Orçar depois do relatório, em um destes formatos:

- Sprint de 1 semana (cerca de 5 dias): ordem de **R$ 9.500 a R$ 12.000**.
- Sprint de 2 semanas: ordem de **R$ 18.000 a R$ 24.000**.
- Itens avulsos, se forem poucos: valor-dia × dias estimados, com mínimo de 1 dia (R$ 1.900).

Esses números são só teto interno. O preço apresentado ao cliente é fechado para o recorte aprovado. Referência internacional de hardening (dezenas de milhares de reais) é alta demais para a primeira clientela brasileira; a 30labs explicitamente tira o conserto da faixa de R$ 5–9 mil, mas não publica o valor.

**Crédito.** Recomendação: 100% do valor pago no diagnóstico abate a primeira fatura de correção, se o aceite da correção ocorrer em **até 60 dias** da entrega do relatório. Depois disso, o diagnóstico permanece válido como documento, mas não como crédito. Se o cliente contratar só um item pequeno, o crédito não pode ultrapassar o valor desse item (o saldo não vira reembolso).

**Acompanhamento.** Começar simples, depois de pelo menos uma correção:

- **Retainer mensal (estimativa):** R$ 4.900/mês, até 8 horas, um pedido por vez, cancelamento para o ciclo seguinte. (8 h × R$ 320 = R$ 2.560 de teclado; o restante cobre disponibilidade, contexto e a fila curta. Se parecer baixo depois de dois clientes, subir para R$ 6.900.)
- Alternativa: demandas avulsas a preço fechado, mínimo de um dia.

Não publicar o retainer até o formato estar testado. Na página, basta: “Depois da correção, posso acompanhar o app por um valor mensal combinado.”

### 3.4 Pagamento, Pix e cartão

O FAQ atual (40/60, cartão em 12× com valor total no início, 5% no Pix integral) vale bem para **construção** (site, loja, produto, implementação de automação).

Para o **diagnóstico de 5 a 8 dias**, a recomendação é outro desenho, porque duas cobranças na mesma semana dão trabalho demais:

- **Diagnóstico:** 100% no aceite, antes do acesso (Pix, com o desconto de 5% se o Fernando quiser manter a regra; ou sem desconto, por ser um ticket menor). Cartão parcelado é opcional neste degrau.
- **Correção e projetos:** manter 40% no aceite e 60% na entrega, nas regras já escritas. Se a correção passar de 3–4 semanas, considerar um marco no meio.

Escrever isso no contrato e, se for o caso, num item do FAQ da auditoria, separado do FAQ de “como funciona o pagamento” do hub.

### 3.5 Faixas para os outros serviços (estimativa, esforço × valor-dia)

Sem âncora de mercado tão clara quanto a da auditoria. Usar como teto interno e fechar cada proposta na conversa. **Não publicar** essas faixas até o Fernando confrontar com propostas que ele mesmo já fez.

| Serviço | Primeira fase paga (estimativa) | Execução (estimativa) |
| --- | --- | --- |
| Sites e lojas | Inclusa no preço do projeto (conversa gratuita) | Valor-dia × dias do escopo aprovado; entrada 40%. Prazo “5 úteis” só no recorte que for verdadeiro |
| Produtos web | Desenho/escopo: **R$ 5.900 a R$ 8.900** (3–5 dias), creditável na construção em 60 dias | Construção em fases, preço fechado depois do desenho |
| IA, dados e automação | Mapeamento: **R$ 3.900 a R$ 6.900** (1,5–3 dias), creditável | Implementação da primeira rotina, preço fechado |
| Governança de IA | Imersão: **R$ 8.900 a R$ 12.900** (3–5 dias + oficina) | Implantação do método no repo, preço fechado |

### 3.6 O que vai e o que não vai para o site

**Publicar**

- A escada Diagnóstico → Correção → Acompanhamento, com o que entra e o que não entra em cada degrau.
- O workflow da seção 1.7.
- Prazo típico do diagnóstico e “o relógio começa depois do acesso e do pagamento”.
- “Preço fechado na primeira conversa, antes de qualquer acesso”, e, se aceito, “a partir de R$ 5.900”.
- NDA sob pedido, acesso somente leitura, relatório do cliente, correção opcional, crédito em 60 dias (se aceito).
- Condições 40/60 para projetos de construção.

**Não publicar**

- Valor-hora ou valor-dia.
- Preço da correção, do retainer ou da tabela interna P/M/G completa (esta última pode ir só no e-mail de proposta).
- Métricas de resultado que o Fernando ainda não tem (tempo médio real, “X falhas por app”).
- Qualquer número desta seção sem o rótulo interno de estimativa até ele decidir.

---

## 4. Templates práticos

### 4.1 Checklist do diagnóstico (uso interno)

**Antes da conversa**

- [ ] O cliente descreveu o app, a ferramenta e o problema em um parágrafo (formulário ou WhatsApp)
- [ ] Há link de produção ou de demonstração, se existir
- [ ] A conversa de 30 min está marcada

**Na conversa**

- [ ] O que o app faz e quem depende dele
- [ ] Ferramenta e stack (Lovable, Cursor, Replit, Bolt, v0, outro; banco; pagamento)
- [ ] Já tem usuário real e dado pessoal?
- [ ] O que já deu errado
- [ ] Porte P, M ou G (ou recorte)
- [ ] Valor, prazo de calendário e o que não entra, ditos em voz alta

**Antes de começar**

- [ ] Proposta aceita e pagamento do diagnóstico compensado
- [ ] NDA assinado, se pedido
- [ ] Acesso somente leitura funciona
- [ ] Como rodar ou inspecionar está documentado, ou um staging existe
- [ ] Data de entrega confirmada (o relógio começa neste dia)

**Durante a análise**

- [ ] Segurança e dados (auth, permissões, IDOR, secrets, storage, webhooks/pagamento se houver)
- [ ] Infra e publicação (ambientes, backup, logs, deploy, rollback)
- [ ] Testes e qualidade (fluxos críticos, quebras em cadeia, dependências arriscadas)
- [ ] Cada achado tem evidência, gravidade e impacto em linguagem de negócio
- [ ] Fora de escopo encontrado foi anotado, não “resolvido de surpresa”

**Antes de enviar o relatório**

- [ ] O documento passa na estrutura 4.2
- [ ] A proposta de correção está separada (itens, esforço, preço fechado ou faixa por pacote)
- [ ] A apresentação está marcada
- [ ] Não foi prometida garantia de segurança jurídica ou de pentest

**No encerramento, se não houver correção**

- [ ] Acessos revogados
- [ ] Confirmação enviada ao cliente

### 4.2 Estrutura do relatório entregue

Documento único, em português claro, com um resumo que o dono do app consegue ler sozinho e um anexo técnico.

1. **Capa e contexto.** Nome do app, data, porte, o que foi visto (repo, ambientes), o que não foi visto e por quê.
2. **Resumo de uma página.** O estado geral em três a cinco frases; os achados críticos; a recomendação (manter e corrigir / endurecer / recortar e reescrever partes), sem jargão.
3. **Achados.** Para cada um: título, gravidade (crítico / alto / médio / baixo — recomendação: usar esta escala), impacto no negócio em uma frase, evidência (arquivo, trecho ou passo), o que fazer, urgência (agora / neste mês / pode esperar).
4. **O que está razoável.** O que não precisa mexer agora (evita o viés de “achar problema em tudo”, ponto que a Softtor trata no FAQ).
5. **Prioridades.** Ordem sugerida, dependências, o que pode ser paralelo.
6. **Proposta de correção (anexo ou seção final claramente separada).** Itens que o Fernando se dispõe a executar, prazo, preço fechado, o que fica de fora, validade do crédito (60 dias).
7. **Acessos e contas (se couber).** Em nome de quem estão domínio, repo, banco e pagamento — a 30labs faz isso e é especialmente útil para founder não técnico.
8. **Limites.** O que o diagnóstico não foi (pentest, auditoria jurídica, garantia).

Se no futuro houver um relatório-exemplo público, usar dados fictícios e o rótulo “exemplo ilustrativo”, como a Avexlab e a 4it fazem.

### 4.3 Esqueleto de proposta / contrato

Isto é um roteiro de cláusulas, não um contrato pronto. Mandar para revisão de um advogado antes do primeiro cliente pagante.

**Proposta do diagnóstico (uma ou duas páginas)**

- Identificação das partes (dados da PJ do Fernando e do cliente).
- Objeto: diagnóstico técnico do aplicativo X, no recorte Y (um repositório, um ambiente).
- Entregáveis: relatório na estrutura acima + conversa de apresentação de até 60 minutos.
- Prazo de calendário e quando o relógio começa (acesso + pagamento).
- Preço fechado, forma de pagamento (recomendação: 100% no aceite), validade da proposta (ex.: 15 dias).
- O que o cliente precisa fornecer (acesso de leitura, NDA se pedido, uma pessoa para dúvidas).
- Fora de escopo (seção 1.5).
- Confidencialidade e uso do código: somente para este trabalho; sem treinar modelo com o código do cliente; acessos revogados no fim.
- O relatório é do cliente; a correção não está inclusa.
- Crédito: 100% na primeira fatura de correção aceita em até 60 dias; não é reembolsável se a correção for menor que o crédito, além do valor dessa correção.
- Limitação de responsabilidade típica de consultoria (o diagnóstico não é garantia de ausência de falhas, nem substitui seguro ou parecer jurídico).
- Foro.

**Anexo ou contrato da correção** (só depois do relatório)

- Lista numerada do que será feito e do que não será.
- Preço fechado, 40/60 (ou marcos), prazo, ambiente de teste, publicação combinada, rollback.
- Critério de aceite de cada item (teste ou verificação descrita).
- O que acontece se aparecer trabalho novo: orçamento escrito, nada começa sem aceite.
- Garantia limitada ao que está no escopo (a 30labs formula bem: o que o cliente decidiu não consertar fica de fora).
- Propriedade do código e das contas no nome do cliente.
- Revogação de acessos na entrega.

**NDA e acesso**

- Oferecer NDA mútuo antes de qualquer acesso, sempre que o cliente pedir, e como padrão quando houver dado pessoal em produção.
- Pedir somente leitura no diagnóstico. Escrita só na correção, no repo do cliente, de preferência em branch.
- Não pedir acesso a produção com dado real se um staging existir; se só houver produção, combinar o mínimo e registrar o risco.
- Ao terminar, revogar e confirmar por e-mail.

---

## 5. Decisões que restam, com recomendação

Consolida os 17 `[[DECIDIR]]` do Lex, os `[[PREENCHER]]` da Lina e o que este plano acrescenta. A decisão é do Fernando; a coluna da direita é o que este documento recomenda, com base na pesquisa.

| # | Decisão | Recomendação |
| --- | --- | --- |
| 1 | Ferramentas e stacks atendidos na copy | Publicar Lovable, Replit, Cursor **e** Bolt, v0 e Claude Code, se o Fernando de fato aceitar esses casos (o perfil técnico comporta). Nomes de stack (Supabase, Firebase, Next.js) entram como “os que essas ferramentas costumam gerar”, não como lista fechada. Recusar o que ele não quiser (ex.: nativo mobile, Django) e dizer isso no FAQ. |
| 2 | Prazo típico do diagnóstico, e se publica | Publicar: **em geral 5 dias úteis** depois do acesso e do pagamento, para um app de um repositório. G: prazo fechado na conversa (10–15 dias úteis). |
| 3 | Preço ou faixa, ou só “valor na primeira conversa” | **Publicar o piso “a partir de R$ 5.900”** e manter “valor fechado na primeira conversa, antes de qualquer acesso”. Tabela interna: P R$ 5.900, M R$ 8.900, G a partir de R$ 12.900. São **estimativas** de partida. |
| 4 | O valor do diagnóstico vira crédito na correção | **Sim, 100%**, na primeira fatura de correção aceita em até **60 dias**. Não é reembolso. |
| 5 | Formato e cobrança do acompanhamento | Retainer mensal depois da correção, começando em **R$ 4.900/mês** (até 8 h, um pedido por vez, **estimativa**). Não publicar o número ainda. |
| 6 | O diagnóstico segue o 40/60 dos projetos | **Não.** Diagnóstico: **100% no aceite**, antes do acesso. Correção e construção: manter 40/60, Pix, cartão e 5% no Pix integral. |
| 7 | O relatório pode ser levado a outra pessoa | **Sim.** Escrever “comigo ou não”. É o padrão ético das referências e gera confiança. |
| 8 | Escala de gravidade no relatório | **Sim:** crítico / alto / médio / baixo. |
| 9 | Conversa de apresentação do relatório | **Sim, inclusa**, 45–60 min. Oferecer gravação. |
| 10 | NDA e acesso somente leitura | **Sim:** NDA sob pedido (e como padrão se houver dado pessoal); diagnóstico sempre com leitura; acessos revogados no fim, com confirmação. |
| 11 | Pentest e custo de nuvem entram? | **Não entram.** Escrever “não inclui teste de invasão nem análise completa de custos de nuvem”. |
| 12 | Case ou relatório-exemplo publicável | Se não houver case real, publicar um **relatório-exemplo fictício, rotulado como ilustrativo**. Não reciclar depoimento de site/loja como se fosse auditoria. |
| 13 | Qual oferta a barra ao vivo privilegia | A **auditoria**, enquanto for a oferta âncora. “Sites e lojas em 5 úteis” só volta se o prazo for verdadeiro para um recorte explícito. |
| 14 | Prazo de “5 úteis” para site e loja | **Confirmar o recorte.** Recomendação: manter só para landing ou institucional com conteúdo pronto; loja leva outro prazo, dito na proposta. |
| 15 | Verbos de CTA de automação e governança | Aceitar os do Lex como ponto de partida (“Contar o que faço na mão hoje”; “Conversar sobre o meu time”). |
| 16 | H1 do hub e da auditoria | Seguir a recomendação do Lex (hub: começar pelo problema; auditoria: “Seu app feito com IA já tem usuários…”). Separar H1 de `<title>` e JSON-LD, como o Lex anotou. |
| 17 | Microcopy do valor | Se o piso for publicado: “A partir de R$ 5.900, com o valor exato fechado na primeira conversa, antes de qualquer acesso.” Se não houver número na página, manter “O valor é combinado na primeira conversa, antes de qualquer trabalho.” |
| 18 | Unificar caminhos de contato (Lina) | Manter formulário (modal) + WhatsApp, que já existem. Agenda tipo Cal.com só se o Fernando quiser um terceiro caminho; não é necessário para lançar. |
| 19 | Dar largura dupla a “Sites e lojas” no hub (Lina) | **Não**, enquanto a auditoria for a âncora. Sites e lojas já terão prova forte na seção de cases. |
| 20 | Duas fontes de conteúdo (offer.ts vs. schema ServiceDetail) | **Unificar antes das páginas novas**, como a Lina pediu: uma fonte por serviço. Fora deste documento, mas trava implementação. |
| 21 | Valor-dia e revisão das faixas | Começar com **R$ 1.900/dia** como conta interna. Revisar depois de 5–8 diagnósticos pagos, com as horas reais anotadas. |

---

## 6. Primeiros passos práticos (fora do código)

1. O Fernando valida ou ajusta as estimativas da seção 0 e da tabela 3.2 (é a decisão que destrava o copy e o design).
2. Lex aplica o workflow 1.7 e os números aprovados na revisão de copy.
3. Lina encaixa o workflow numerado e a ficha de prazo/piso no layout já proposto.
4. Um advogado revisa o esqueleto 4.3 antes do primeiro cliente pagante.
5. O Fernando anota as horas reais do primeiro diagnóstico (mesmo que use o preço fixo) para corrigir o valor-dia.

Nada neste plano foi commitado nem aplicado em `src/`.
