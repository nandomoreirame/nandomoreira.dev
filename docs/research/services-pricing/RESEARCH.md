# Pesquisa: processo, cobrança e preço dos serviços de consultoria

Base para o plano em `docs/research/services-pricing/DELIVERY-AND-PRICING.md`. Serve para o Fernando precificar e descrever o workflow da auditoria de apps feitos com IA e, em seguida, dos demais serviços.

- **Projeto:** `~/dev/projects/nandomoreira.dev`
- **Data da coleta:** 19 de novembro de 2026, America/Sao_Paulo
- **Complementa:** `docs/research/services-pages/RESEARCH.md` e `COMPARISON.md` (páginas de venda e preços internacionais já levantados)
- **Método:** leitura das revisões de design e copy, do catálogo e de `src/lib/audit/offer.ts` / `payment.ts`; WebFetch das páginas de consultorias brasileiras e internacionais; verificação HTTP com curl (200, salvo indicação em contrário). Nenhum preço do Fernando foi inventado como fato de mercado: faixas propostas no plano estão rotuladas como **estimativas**.
- **Câmbio usado só para comparar referências estrangeiras, não para precificar o serviço no Brasil:** PTAX de venda do dólar no Banco Central, fechamento de 19/11/2026: R$ 5,8889. Euro: média de fechamento de cerca de R$ 6,48 no mesmo dia, segundo a Infobae com dados Dow Jones (não é a PTAX oficial). Libra: conversões marcadas como aproximadas.

---

## 1. O que já está decidido no projeto (e o que não está)

Já no código, e portanto utilizável como fato:

- Cinco serviços no catálogo: auditoria e correção de apps feitas com IA; produtos web; IA, dados e automação; governança de IA; sites e lojas virtuais. Só a auditoria tem página de detalhe.
- A auditoria já descreve um diagnóstico pago, com escopo próprio, e correção contratada depois do relatório (`src/lib/audit/offer.ts`).
- Condições de pagamento já publicadas no FAQ do hub (`src/lib/sales/payment.ts`, informadas pelo Fernando em 21/10/2026): 40% de entrada e 60% na entrega; Pix ou cartão; cartão em até 12× com o valor total cobrado no início; 5% de desconto no Pix integral no início.
- Experiência profissional desde 2011 (`CAREER_START_YEAR`).

Ainda em aberto nas revisões (Lex, seção 6; Lina, seção 7): prazo e preço do diagnóstico, crédito na correção, formato do acompanhamento, NDA/acesso, o que entra ou não no diagnóstico, case ou relatório-exemplo, ferramentas atendidas, H1, barra ao vivo, prazo de “5 úteis” para site/loja. O plano responde a cada item com uma recomendação; a decisão final é do Fernando.

---

## 2. Como as consultorias estruturam o diagnóstico até a entrega

O desenho se repete, com nomes diferentes, em auditorias de vibecode, em consultorias brasileiras de código e em *technical due diligence* (TDD) de M&A. A diferença é profundidade e prazo, não a sequência.

### 2.1 Sequência-padrão

| Etapa | O que acontece | Variações observadas |
| --- | --- | --- |
| 1. Conversa inicial / intake | 20–30 minutos para entender o app, o stack, quem depende dele e o prazo. Em geral gratuita e sem compromisso. | Softtor: 30 min sem custo. VeryCreatives e SDH: call de 30 min (a call não é a auditoria). ProductionReady: intake de 30 min já dentro do pacote pago. |
| 2. Acordo, NDA e acesso | Preço e escopo fechados **antes** da análise. Acesso preferencialmente somente leitura ao repositório; às vezes staging. NDA sob pedido ou obrigatório antes de qualquer leitura. | Reche e 4it: NDA antes de qualquer acesso, review em ambiente isolado, acessos revogados no fim. Softtor: escopo de acesso escrito, temporário, revogado na entrega, com confirmação. VeryCreatives: read-only, sem acesso a produção nem a dados de produção. |
| 3. Coleta e análise | Leitura humana do código, config, auth, dados, secrets, pagamentos, infra, testes e publicação. Scanners entram como apoio, não como entrega. | Avexlab Vibe to Production: 10 dimensões. Original Objective: 12 categorias. 4it: 5 dimensões com nota 0–100. Reche: estático, OWASP Top 10, hotspots, performance, dependências. |
| 4. Relatório | Documento para o dono (não só para o dev): o que foi visto, o que foi encontrado, gravidade, evidência, o que é urgente e o que pode esperar, plano e — nas ofertas mais completas — estimativa da correção. | Softtor lista 5 entregas: auditoria de código, de ambiente, mapa de risco, custo estimado de correção, plano. Reche entrega relatório executivo + técnico + roadmap + orçamento modular. VeryCreatives fecha com veredito Keep / Harden / Rebuild. |
| 5. Readout / apresentação | Call de 30–60 minutos (Softtor e ProductionReady: 30–60 min; Reche: Q&A + gravação; 4it: apresentação executiva; codevery: Loom). | Quase todas as ofertas pagas incluem esse passo. |
| 6. Decisão e proposta de correção | A correção é um contrato separado. O relatório é do cliente e pode ir para outro fornecedor. | Softtor, 30labs, 4it e Reche dizem isso explicitamente. 30labs entrega a proposta de preço fechado junto com o relatório. |
| 7. Execução (se contratada) | Correção priorizada, em geral preço fechado por escopo (sprint de hardening, item a item, ou pacote). | ProductionReady e VeryCreatives creditam a taxa da auditoria. Reche credita integralmente se qualquer item do roadmap for executado com eles. Shreesoftic credita 50% em 30 dias. |
| 8. Handoff | Evidências, instruções, testes, às vezes pipeline e rollback. Acessos revogados. | Softtor e 4it enfatizam a revogação. Fernando já promete evidências e publicação reversível no offer atual. |
| 9. Acompanhamento | Retainer mensal ou sustentação: monitoramento, correções pequenas, evolução. | codevery US$ 1.500/mês; SDH a partir de US$ 1.500/mês; Original Objective a partir de £ 1.495/mês (mínimo 3 meses). Avexlab tem etapa de sustentação sem preço público. |

### 2.2 Tempos típicos publicados

**Auditoria productizada de app / vibecode / código de um produto (um sênior ou um time pequeno):**

| Fonte | Prazo publicado | Observação |
| --- | --- | --- |
| Reche Inc. (BR) | 5 dias úteis (imersão 1–2, auditoria 3–4, entrega no dia 5) | Preço não publicado; creditável na execução. https://recheinc.com/pt-BR/servicos/diagnostico-legado |
| Marcelosys (BR, solo) | 4–5 dias (auditoria de um repositório) | R$ 1.800. https://marcelosys.com/pt/pacotes |
| 4it Digital (BR) | até 15 dias úteis | Preço fechado, não publicado. https://www.4itdigital.com.br/ofertas/check-up |
| Softtor (BR) | relatório em 2–3 semanas (análise 1–2 semanas) | Preço fechado depois da entrevista, não publicado. Auditoria de código **e** ambiente, mais larga. https://softtor.com.br/consultoria-tecnica |
| 30labs (BR) | prazo não publicado na página | Faixa R$ 5.000–9.000. https://30labs.com.br/auditoria/ |
| AuditMyVibe, codevery, ProductionReady, SDH | 3–5 dias úteis | Ver `docs/research/services-pages/RESEARCH.md` §3 |
| Original Objective (UK) | 10 dias úteis | £ 1.495 |
| VeryCreatives | “alguns dias a duas semanas” | 499 EUR |

**Technical due diligence de M&A** (referência de teto, não de precificação para PME com app de vibecode): VeryDiligent descreve 2 a 4 semanas para um TDD completo de SaaS (código, arquitetura, segurança, infra e time); um *red-flag review* focado pode sair em 3 a 5 dias úteis, ou 5 a 7 em modo acelerado; alvo menor cabe em 10–12 dias úteis, alvo complexo pede 3–4 semanas. Fonte: https://verydiligent.com/how-long-does-a-technology-due-diligence-take/ (15 de maio de 2026), HTTP 200.

Leitura para o Fernando: o diagnóstico de um app feito com Lovable/Cursor, com um repositório e um sênior fazendo o trabalho, se alinha ao bloco de **5 dias úteis** (Reche, Marcelosys, a maioria das ofertas internacionais). Semanas (Softtor, 4it, TDD completo) cabem quando o sistema é legado largo, tem ambiente de produção complexo ou o cliente pede mapa de risco + custo de correção + apresentação para diretoria.

### 2.3 Porte do app (definição de trabalho, não um padrão de mercado único)

As fontes não usam uma escala P/M/G unificada. Elas variam prazo e preço por “tamanho do codebase e profundidade do escopo” (Reche, 4it, 30labs). A divisão abaixo é uma **síntese operacional** para o plano, não um dado coletado pronto:

- **P (pequeno):** um repositório, app relativamente novo (MVP / vibecode), poucas telas, autenticação simples, um banco, pagamento inexistente ou de um provedor só, poucos usuários reais.
- **M (médio):** já em produção com usuários de verdade; papéis ou organizações; pagamento; uma a três integrações; ambiente de homologação incerto.
- **G (grande):** vários repositórios ou sistemas, muitas integrações, alto volume, exigência de compliance, ou mistura de legado com trechos gerados por IA.

O tempo de calendário quase sempre é maior que o tempo de teclado: espera de acesso, dúvidas, escrita do relatório e a call de apresentação entram no prazo prometido ao cliente.

---

## 3. Modelos de cobrança

### 3.1 Os modelos e quando aparecem

| Modelo | Como funciona | Onde aparece | Prós para quem está começando | Contras |
| --- | --- | --- | --- | --- |
| **Preço fixo productizado (diagnóstico)** | Um pacote com entregáveis, prazo e valor definidos antes de começar. | Marcelosys, 30labs, codevery, ProductionReady, VeryCreatives, ThynkQ, Shreesoftic, Next313 | Fácil de explicar e de vender; o cliente não teme “o relógio”. Força o Fernando a delimitar escopo. | Risco de app maior do que o pacote. Mitigação: porte P/M/G e “G sob consulta”. |
| **Escopo fechado por fases** | Diagnóstico fixo; correção orçada depois, também a preço fechado. | 30labs, Softtor, Reche, ProductionReady, SDH, Avexlab (três etapas) | É o desenho que o offer atual do Fernando já descreve. Reduz briga de escopo. | A correção não tem preço na vitrine — e não deve ter, porque depende dos achados. |
| **Crédito do diagnóstico na correção** | Se o cliente segue com a correção num prazo, o valor pago no diagnóstico abate o da execução (100% ou 50%). | Reche (100%, qualquer item); ProductionReady e VeryCreatives (100%); FRAI (100% em 60 dias); Of Ash and Fire / Next313 (discovery creditado); Shreesoftic (50% em 30 dias) | Reduz a fricção de “pagar duas vezes”. Ajuda a converter o segundo contrato sem baratear o diagnóstico. | Se o crédito for 100% e poucos clientes seguirem, o diagnóstico vira custo de aquisição. Mitigação: prazo de validade do crédito (30–60 dias) e crédito só na primeira fatura de correção. |
| **Hora ou dia** | Cobrança pelo tempo. | Comum em freelancer clássico; Shreesoftic reserva hora “só para emergência”. Marcelosys tem um pacote de 5 horas (R$ 1.200), que é hora disfarçada de pacote. | Simples de calcular. Útil em acompanhamento pontual ou extra fora do escopo. | Péssimo como oferta de entrada: o cliente sente risco, o vendedor vira relógio, e o diagnóstico “pensante” fica subavaliado. |
| **Sprint de correção** | 1–2 semanas, preço fixo, lista do que entra (em geral Critical/High). | ProductionReady, Original Objective, codevery “audit + fix”, Shreesoftic | Cabe depois do relatório. Entrega visível. | Precisa do diagnóstico para não chutar o escopo. |
| **Retainer / mensalidade** | Horas ou fila de pedidos por mês, cancelável ou com mínimo. | codevery, SDH, Original Objective, 4it (“Pode Dormir”) | Receita previsível depois da primeira correção. | Só faz sentido quando já existe um app no ar e confiança. Não deve ser a porta de entrada. |
| **Value-based** | Preço pelo valor do problema (risco evitado, receita destravada), não pelo tempo. | Mais comum em consultoria estratégica cara; poucas páginas de auditoria de código publicam isso | Potencial de ticket maior | Difícil de justificar sem histórico de cases e sem número de risco que o Fernando ainda não tem como prova pública. |
| **Sinal e saldo (ou 100% no início)** | Diagnósticos curtos: muitas vezes 100% antecipado, ou 50/50. Projetos longos: sinal + saldo ou marcos. | Shreesoftic: auditoria 100% no início; sprints 50/50; acima de US$ 10 mil, três marcos. Fernando já usa 40/60 em projetos. | Protege o caixa de um solo. | 40/60 num trabalho de 5 dias é operacionalmente pesado (duas cobranças em uma semana). Ver recomendação no plano. |

### 3.2 Leitura para quem nunca vendeu consultoria própria

O padrão de quem productiza serviço de engenharia, no Brasil e fora, é:

1. **Diagnóstico pago, preço fechado, prazo curto.**
2. **Correção à parte, também a preço fechado, só depois do relatório.**
3. **O relatório é do cliente** (pode levar para outro).
4. **Crédito do diagnóstico** se ele seguir com quem diagnosticou, com prazo de validade.
5. **Acompanhamento mensal** só como terceiro degrau.

Cobrar por hora no diagnóstico é o hábito do freelancer antigo, e as páginas que mais vendem essa categoria fugiram disso. Hora continua útil para extra, urgência e retainer com cota de horas — não para a vitrine do diagnóstico.

---

## 4. Referências de preço no Brasil

### 4.1 Salário e hora de sênior PJ (o piso de oportunidade, não o preço da consultoria)

A consultoria solo **não** deve ser precificada como o salário mensal de um PJ alocado em um único cliente. O salário é o custo de oportunidade; o preço de consultoria precisa cobrir ociosidade, venda, ferramentas, impostos e o intervalo entre projetos.

- **Pesquisa Salarial de Programadores 2026, Código Fonte TV.** Coleta de 23/2 a 9/6/2026, respostas autodeclaradas, amostragem por conveniência (a audiência do canal tende a estar super-representada; a própria página pede que os números sejam lidos como panorama, não como censo).
  - Amostra geral: 17.046 profissionais. Média de sênior: **R$ 14.607,85**/mês. Especialista / tech lead / principal: **R$ 20.601,64**. https://pesquisa.codigofonte.com.br/2026
  - Recorte PJ: 4.536 profissionais. Média de sênior PJ: **R$ 17.212,64**/mês. Especialista / tech lead / principal PJ: **R$ 22.325,83**. https://pesquisa.codigofonte.com.br/2026/modelo/pj
- **Lancei, “Benchmark Freelancer Brasil 2026”.** Tabela de valores-hora “baseados em pesquisas e comunidades freelancer (2025-2026)” — não é uma pesquisa amostral com metodologia publicada. Mediana (valor mais comum, segundo a própria página): full stack sênior **R$ 300/h** (faixa R$ 220–450); consultoria sênior **R$ 320/h** (faixa R$ 220–500); especialista em consultoria mediana **R$ 550/h**. https://www.lancei.pro/benchmark (200).
- **Monitor do Mercado, 28/6/2026.** Matéria jornalística com tabela: sênior freelancer **R$ 220–300/h**; pleno R$ 130–200; júnior R$ 80–120. Não apresenta amostra nem método primário. https://monitordomercado.com.br/noticias/399275-quanto-um-programador-freelancer-cobra-por-hora-no-brasil-em-2026-e-o-que-define-o-nivel-junior-pleno-e-senior/
- **Glassdoor, Revelo, Catho, Workana e 99Freelas:** nesta coleta não foi encontrada uma tabela pública, atual e citável de “hora de sênior” nessas plataformas (Workana/99Freelas são marketplaces de proposta, não pesquisas). Não inventar média a partir de anúncios isolados.
- **CrazyStack** (“Salários de Desenvolvedores 2026” e guias de freelancer): o curl da página de salários retornou **403**. O conteúdo indexado fala em sênior PJ na casa de R$ 200–350/h, mas, sem página lida por completo, **não entra como âncora**.

**Tradução para valor-dia (conta ilustrativa, não preço de mercado):** uma mediana de consultoria sênior de R$ 320/h, em 6 horas produtivas faturáveis por dia (não 8, para caber escrita, reunião e troca de contexto), dá cerca de **R$ 1.920/dia**. Na faixa R$ 220–350/h, o dia de 6 horas cai entre **R$ 1.320 e R$ 2.100**. Um sênior PJ “alocado” a R$ 17.212/mês, dividido por 20 dias, dá só cerca de R$ 860/dia — número de emprego contínuo, inadequado como diária de consultoria.

### 4.2 Consultorias brasileiras que publicam (ou recusam publicar) o preço do diagnóstico

Todas as URLs abaixo responderam HTTP 200 em 19/11/2026.

| Oferta | Preço publicado | Prazo | O que entra | Crédito na correção |
| --- | --- | --- | --- | --- |
| **30labs**, auditoria de apps feitos com Lovable, Bolt, Replit, v0, Bubble etc. https://30labs.com.br/auditoria/ | **R$ 5.000 a R$ 9.000**; o conserto **não** está nessa faixa | não publicado | documento com o que foi verificado, achados, urgente vs. pode esperar, linguagem para o dono; proposta de preço fechado para o conserto; lista de contas (domínio, repo, banco, pagamento) e em nome de quem estão | não mencionado; o relatório é do cliente e pode ir para outra pessoa |
| **Marcelosys**, auditoria de código (um repo, tamanho combinado). https://marcelosys.com/pt/pacotes | **R$ 1.800** | 4–5 dias | arquitetura, segurança, dependências, performance; relatório priorizado; call de apresentação. Não inclui implementação, pentest certificado nem infra sem acesso | não; correção orçada depois |
| **Marcelosys**, outros pacotes (contexto de ticket) | webhook R$ 950 (2–3 dias); 5 h de bugs R$ 1.200; pagamentos R$ 3.300 (5–7 dias) | — | preço fixo, escopo confirmado em 24 h | — |
| **Reche Inc.**, diagnóstico de legado. https://recheinc.com/pt-BR/servicos/diagnostico-legado | não publicado (“conforme tamanho do codebase e profundidade”) | 5 dias úteis | relatórios executivo e técnico, roadmap 3–6 meses, estimativa por item, Q&A, gravação | **100%** se contratar qualquer item da execução |
| **Softtor**, consultoria técnica. https://softtor.com.br/consultoria-tecnica | não publicado; “valor fechado por relatório, definido depois da entrevista”; “você sabe o valor antes da análise começar” | 2–3 semanas | cinco entregas (código, ambiente, mapa de risco, custo de correção, plano); apresentação de 1 h; 0 compromisso de contratar correção | não mencionado; correção só se pedida |
| **4it Digital**, Check-up. https://www.4itdigital.com.br/ofertas/check-up | não publicado; preço fechado pelo tamanho e pela profundidade da análise de segurança; valor antes de começar | até 15 dias úteis | nota 0–100 em 5 dimensões, riscos, plano, apresentação; NDA, read-only, acessos revogados, dado não usado para treinar modelo | o diagnóstico não é cobrado de novo se o cliente seguir com a 4it (aproveitamento, não necessariamente um “crédito” em reais) |

**Âncora mais próxima do serviço do Fernando:** a 30labs, que vende diagnóstico pago de apps nascidos em ferramentas de IA, no Brasil, na faixa **R$ 5.000–9.000**, com correção à parte e relatório do cliente. Marcelosys a R$ 1.800 em 4–5 dias é um piso solo bastante agressivo (cerca de R$ 360–450/dia se forem 4–5 dias cheios) e serve mais como limite inferior do que como alvo para alguém com 15 anos de engenharia em produção.

### 4.3 Referências internacionais já levantadas, convertidas para o real

Conversão ilustrativa com PTAX de venda USD 5,8889 em 19/11/2026. Euro a R$ 6,48 (fechamento médio citado pela Infobae no mesmo dia). Libra aproximada a R$ 7,72 (agregadores da PTAX do dia; **não** reabri o arquivo oficial de todas as moedas — tratar como ordem de grandeza).

| Oferta | Preço na origem | Ordem de grandeza em BRL (19/11/2026) | Prazo |
| --- | --- | --- | --- |
| AuditMyVibe | US$ 0 (remediação sob consulta) | R$ 0 | 3–5 dias |
| codevery, audit | US$ 349 | ~ R$ 2.055 | 5 dias |
| codevery, audit + fix | US$ 1.497 | ~ R$ 8.815 | 2 semanas |
| codevery, maintain | US$ 1.500/mês | ~ R$ 8.833/mês | mensal |
| VeryCreatives, audit | 499 EUR | ~ R$ 3.230 | dias a 2 semanas |
| VeryCreatives, hardening | a partir de 4.900 / 9.900 EUR | ~ R$ 31.800 / 64.200 | variável |
| ProductionReady, audit | US$ 1.500–3.000 | ~ R$ 8.830–17.670 | 5 dias |
| ProductionReady, hardening | US$ 4.500–8.000 | ~ R$ 26.500–47.100 | 5–10 dias |
| SDH, audit | US$ 2.500 | ~ R$ 14.720 | 3–5 dias |
| SDH, hardening | a partir de US$ 6.000 | a partir de ~ R$ 35.300 | semanas |
| Original Objective, audit | £ 1.495 | ~ R$ 11.540 | 10 dias |
| Original Objective, sprint | £ 4.995 (lite £ 2.995) | ~ R$ 38.600 (lite ~ R$ 23.100) | 2 semanas (lite 1) |
| Original Objective / SDH retainer | a partir de £ 1.495 ou US$ 1.500/mês | da ordem de R$ 8.800–11.500/mês | mensal |

Esses números **não** devem ser copiados para a vitrine brasileira. O poder de compra, o ticket médio de uma PME/founder e a concorrência local (30labs a R$ 5–9 mil) puxam o diagnóstico para baixo da faixa internacional de US$ 1.500–2.500. A faixa internacional continua útil como teto e como referência de *estrutura* (prazo, crédito, retainer), não como preço-alvo.

---

## 5. Implicações para o cálculo do Fernando

Síntese que o plano transforma em números explícitos, todos rotulados como estimativa:

1. **Valor-hora/dia de planejamento** deve ficar na zona de consultoria sênior brasileira (por volta de R$ 250–350/h, ou cerca de R$ 1.800–2.200/dia úteis de 6 horas), não na diária de PJ alocado (~R$ 860) nem no piso de marketplace.
2. **O preço do diagnóstico** deve caber, para porte P e M, na âncora local da 30labs (R$ 5.000–9.000), com G saindo dessa faixa e indo para orçamento na conversa.
3. **O prazo a publicar** para um diagnóstico típico (P/M) é da ordem de **5 dias úteis**, com G alongando para 10–15.
4. **A correção não tem preço na vitrine**; estima-se internamente em sprints de 1–2 semanas a partir do valor-dia, e fecha-se depois do relatório.
5. **Crédito integral com prazo** (30 ou 60 dias) é o mecanismo mais comum para converter a correção sem desvalorizar o diagnóstico.
6. **O que publicar no site:** prazo típico, o que entra e o que não entra, como o valor é fechado, e — se o Fernando aceitar — uma faixa ou um “a partir de” do diagnóstico. Não publicar valor-hora, nem preço da correção, nem retainer até ter um formato testado.

---

## 6. Fontes

### Já no projeto

- `docs/research/services-pages/RESEARCH.md` e `COMPARISON.md`
- `docs/reviews/services-pages-copy-review.md` (seção 6, 17 `[[DECIDIR]]`)
- `docs/reviews/services-pages-design-review.md` (seção 7, `[[PREENCHER]]`)
- `src/lib/audit/offer.ts`, `src/lib/sales/catalog.ts`, `src/lib/sales/payment.ts`

### Processo e preço no Brasil (HTTP 200)

- https://30labs.com.br/auditoria/
- https://marcelosys.com/pt/pacotes
- https://softtor.com.br/consultoria-tecnica
- https://recheinc.com/pt-BR/servicos/diagnostico-legado
- https://www.4itdigital.com.br/ofertas/check-up

### Remuneração

- https://pesquisa.codigofonte.com.br/2026 e https://pesquisa.codigofonte.com.br/2026/modelo/pj
- https://www.lancei.pro/benchmark
- https://monitordomercado.com.br/noticias/399275-quanto-um-programador-freelancer-cobra-por-hora-no-brasil-em-2026-e-o-que-define-o-nivel-junior-pleno-e-senior/ (secundária)

### Processo e preço internacionais (já verificados na pesquisa anterior; reusados aqui)

- Avexlab Vibe to Production, AuditMyVibe, codevery, ProductionReady, SDH, Original Objective, VeryCreatives, Promattic (ver RESEARCH de services-pages)
- https://www.ofashandfire.com/packages, https://next313.com/pricing, https://thynkq.com/pricing, https://frai.es/en/pricing, https://www.shreesoftic.com/pricing (modelos de crédito e pagamento)
- https://verydiligent.com/how-long-does-a-technology-due-diligence-take/

### Câmbio

- https://ptax.bcb.gov.br/ptax_internet/consultarUltimaCotacaoDolar.do — PTAX venda USD 5,8889 em 19/11/2026 (200)
- https://www.infobae.com/noticias/2026/11/19/euro-hoy-en-brasil-cotizacion-de-cierre-del-19-de-noviembre/ — euro cerca de R$ 6,48 no fechamento do mesmo dia
