# Pesquisa: páginas de serviços (hub e detalhes)

Estudo de referências para melhorar a venda dos serviços de Fernando Moreira, com foco no hub `/servicos` e na página de detalhe `/servicos/auditoria-apps-ia`. Serve de base para o plano de design (Lina) e de copy (Lex), e para o molde das demais páginas de detalhe.

- **Projeto:** `~/hub/projects/nandomoreira.dev` (Astro)
- **Destino desta pesquisa:** `docs/research/services-pages/` (neste repositório, não no vault)
- **Data da coleta:** 19 de novembro de 2026, America/Sao_Paulo
- **Método:** leitura do código-fonte e do HTML renderizado em `http://localhost:4321`; WebFetch das páginas da Avexlab e dos concorrentes; verificação de HTTP com curl (`200` confirmado nas URLs listadas abaixo). O screenshot do hub enviado pelo Fernando não pôde ser relido por este executor (arquivo privado); a descrição visual do hub combina o HTML/CSS renderizado, o código e a descrição do pedido.
- **Não inventado:** preços, prazos, métricas e depoimentos só entram quando estavam publicados na página consultada. Métricas de marketing das referências não foram auditadas de forma independente.

Documentos deste diretório:

- `RESEARCH.md` — este arquivo: estado atual, inventário Avexlab, inventário de auditorias de vibecode
- `COMPARISON.md` — tabelas comparativas, pontos fortes/fracos, recomendações de design e de copy, molde de seções para as páginas de detalhe

---

## 1. Estado atual das páginas do Fernando

Fontes no repositório (lidas em 19 de novembro de 2026):

- Hub: `src/pages/servicos/index.astro` → `src/components/pages/ServicesPage.astro` + `src/lib/sales/copy.ts` (`SALES_COPY.hub`) + `src/lib/sales/catalog.ts`
- Detalhe da auditoria: `src/pages/servicos/[slug].astro` → `src/components/pages/AuditPage.astro` + `src/lib/audit/offer.ts`
- HTML renderizado: `GET http://localhost:4321/servicos` (200, ~200 KB) e `GET http://localhost:4321/servicos/auditoria-apps-ia` (200, ~175 KB)
- Observação técnica: `GET http://localhost:4321/servicos/` (com barra final) retornou **404**. A rota válida é `/servicos` sem barra.

Catálogo publicado no hub (`SALES_SERVICES`): cinco ofertas, nesta ordem.

| Slug | Título | Página de detalhe | Case ligado |
| --- | --- | --- | --- |
| `auditoria-apps-ia` | Auditoria e correção de apps feitas com IA | Sim (`href`) | Nenhum `caseSlug` |
| `produtos-web` | Produtos web | Não | BragStack |
| `ia-dados-automacao` | IA, dados e automação | Não | Normalização de dados financeiros |
| `governanca-ia` | Governança de IA | Não | Amnesia (lab) |
| `sites-lojas-virtuais` | Sites e lojas virtuais | Não | Encantos Brincantes |

Só a auditoria tem `href`. Os outros quatro cards do hub exibem o rótulo de orçamento, mas **não** o link “Entender em detalhes”, porque `ServicesPage.astro` só renderiza esse link quando `service.href` existe. O schema `ServiceDetail` em `catalog-schema.ts` (hero, anatomy, fit, included, addons, comparison, faq) ainda não está preenchido no catálogo e a `AuditPage` usa um offer próprio, não esse schema.

Há copy antiga da landing de vendas (`SALES_COPY.situations`, `steps` de 7 etapas, benefícios de ferramentas) que **não é usada** no hub atual.

### 1.1 Hub `/servicos` — seções na ordem renderizada

1. **Hero.** Eyebrow “Serviços”. Título: “Engenharia de software com IA que você consegue auditar.” Lead: constrói e conserta produtos web, pipelines e fluxos com agentes; cada entrega vem com testes, evidências e um caminho para continuar sem ele. CTAs: “Pedir orçamento” (abre o modal `quote-dialog`) e “Ver os serviços” (`#servicos`). Ao lado, arte decorativa (`HeroArt`: “loja / vitrine”, “painel”).
2. **Em destaque.** Card único da auditoria. Texto: o app saiu de uma ferramenta de IA, já tem usuários e cada mudança ameaça quebrar outra coisa. Pontos: diagnóstico com evidências; correção com testes; publicação que dá para reverter. CTAs: “Conhecer a auditoria” e “Pedir orçamento”.
3. **Mais serviços.** Grade 2×2 com os outros quatro serviços. Cada card tem ícone, título, resumo, público, 4 entregáveis e botão “Pedir orçamento deste serviço”. Densidade textual alta, peso visual igual, sem imagem, sem preço, sem prazo, sem link de detalhe.
4. **Como eu trabalho.** Quatro passos em grade 2 colunas (Pesquisa, Plano, Implementação com testes, Revisão independente), com link para o artigo do RPI. O método é o processo interno de engenharia (especificações e TDD), não a jornada comercial do comprador.
5. **Provas de trabalho.** Lead promete “casos reais, com decisões e resultados escritos”. Na prática, quatro chips/links: BragStack, Normalização de dados financeiros, Amnesia, Encantos Brincantes. Sem thumbnail, sem resultado, sem métrica, sem ligação visual com o serviço. A oferta em destaque (auditoria) não tem case.
6. **Depoimentos.** Yara Santiago (Ateliê éh Pique: site de arquivos digitais, elogio a design e conversão) e Edson Luiz (relação de 15 anos, qualidade acima da expectativa). Nenhum dos dois fala de auditoria de apps feitos com IA.
7. **FAQ.** Quatro perguntas genéricas: preciso entender de tecnologia; quem faz o trabalho; pagamento (40% entrada / 60% na entrega, cartão em até 12×, 5% no Pix integral — termos reais em `src/lib/sales/payment.ts`); o código e as contas ficam com o cliente.
8. **CTA final.** “Vamos conversar sobre o seu projeto?” + “Pedir orçamento” (mesmo modal).

A barra ao vivo do site mistura duas ofertas no mesmo peso: “SITES E LOJAS: Seu site ou sua loja no ar em 5 úteis” e “AUDITORIA: Auditoria e correção de apps feitas com IA”.

Visualmente (pelo HTML/CSS): seções empilhadas com o mesmo `border-b`, o mesmo `max-w-page` e o mesmo ritmo de padding; o destaque da auditoria é só um card com borda um pouco mais forte, não um módulo de oferta; a arte do hero não ilustra o problema da auditoria nem a grade de serviços.

### 1.2 Detalhe `/servicos/auditoria-apps-ia` — seções

1. **Header + CTA.** Título da oferta. Lead nomeia Lovable, Replit e Cursor, fala de usuários reais e do risco de cada mudança quebrar outra coisa. CTA único: “Conversar sobre meu app” (modal, serviço pré-selecionado). Sem chips de confiança (prazo, NDA, o que o diagnóstico entrega, valor). Sem preço. Sem prazo.
2. **Quando buscar ajuda** (4 cards): corrigir uma tela quebra outra; o erro já afeta o negócio; há dados reais no sistema; publicar virou um risco.
3. **O que eu verifico no diagnóstico** (4 cards): segurança e dados; infraestrutura; testes e qualidade do código; relatório e proposta (achados com evidências + proposta **separada** para correções).
4. **Como eu trabalho** (4 passos com notas do RPI): investigo a causa; defino o plano com você; corrijo com testes; verifico antes de publicar. A sequência mistura diagnóstico e correção, embora o FAQ diga que a correção não está incluída no diagnóstico.
5. **Correções e acompanhamento** (três blocos de texto, não pacotes): correções prioritárias; publicação e recuperação; acompanhamento.
6. **Quem faz o trabalho.** Desenvolvedor sênior desde 2011, conduz o trabalho direto, usa RPI, agentes ajudam e ele responde pelas decisões. Acessos combinados antes. Link para o artigo do RPI.
7. **FAQ:** não precisa explicar o problema em jargão (valor do diagnóstico alinhado na primeira conversa); reescrita só se os achados justificarem; acesso limitado depois do formulário; o diagnóstico é pago e tem escopo próprio.
8. **CTA final** repetido: “Conversar sobre meu app”.

O que a página **não** tem, e as referências quase sempre têm: preço ou faixa; prazo do diagnóstico; escada visual Diagnóstico → Correção → Acompanhamento; lista explícita do que vai no relatório; logos das ferramentas; catálogo de falhas típicas com gravidade; tabela protótipo vs produção; relatório-exemplo; depoimento ou case desta oferta; menção visível a NDA; CTA secundário (“ver um exemplo de relatório”, “falar no WhatsApp”) no hero.

---

## 2. Avexlab — páginas de Soluções

Site: [https://avexlab.com.br/](https://avexlab.com.br/). Estúdio brasileiro de implementação corporativa de IA (AVEX AI LTDA, CNPJ 60.427.252/0001-23; escritórios em Goiânia e São Paulo; parceiros Microsoft). Público diferente do Fernando (empresa/TI vs. founder/solo e times pequenos), mas a arquitetura de “Soluções” é a referência pedida — e a página **Vibe to Production** é o análogo direto da auditoria de apps feitos com IA.

**Coleta.** O `sitemap.xml` (https://avexlab.com.br/sitemap.xml, `lastmod` da home em 2026-11-09) lista 9 URLs em `/solucoes/`. O menu lista outras que **existem e respondem 200**, mas não estão no sitemap: `ia-preditiva`, `agentic-commerce`, `agentes-microsoft` e `vibe-to-production`. O curl da origem devolve um casco HTML de ~6,4 KB (site renderizado no cliente; imagens em `lovable-uploads`). O conteúdo abaixo veio do HTML já renderizado via WebFetch, não do casco.

Preço público: **nenhuma** das páginas de solução da Avexlab publica valor, faixa ou tabela de pacotes. O CTA padrão é conversa (“Falar com Especialista”, “Agendar Diagnóstico”, “Solicitar Auditoria Técnica”, “Solicitar Demonstração”).

### 2.1 Mapa das soluções

Agrupamento do menu (Implementação de IA, Diagnóstico, Capacitação):

| Grupo | Página | URL | HTTP |
| --- | --- | --- | --- |
| Hub de implementação | Implementação de Inteligência Artificial | https://avexlab.com.br/solucoes/implementacao-ia | 200 |
| Implementação | IA Preditiva | https://avexlab.com.br/solucoes/ia-preditiva | 200 |
| Implementação | Agentic Commerce | https://avexlab.com.br/solucoes/agentic-commerce | 200 |
| Implementação | Agentes Microsoft | https://avexlab.com.br/solucoes/agentes-microsoft | 200 |
| Implementação | Agentes Personalizados | https://avexlab.com.br/solucoes/agentes-personalizados | 200 |
| Implementação | Automação de Documentos | https://avexlab.com.br/solucoes/automacao-documentos | 200 |
| Implementação | Agentes de Suporte | https://avexlab.com.br/solucoes/agente-suporte | 200 |
| Implementação | Data Talks | https://avexlab.com.br/solucoes/data-talks | 200 |
| Implementação | Copilotos AVEX | https://avexlab.com.br/solucoes/copilotos-avex | 200 |
| Implementação | Plataforma de Inteligência Setorial | https://avexlab.com.br/solucoes/plataforma-inteligencia-setorial | 200 |
| Diagnóstico | AI Compass | https://avexlab.com.br/solucoes/ai-compass | 200 |
| Diagnóstico | Vibe to Production | https://avexlab.com.br/solucoes/vibe-to-production | 200 (fora do sitemap) |
| Capacitação | Letramento em IA | https://avexlab.com.br/solucoes/letramento | 200 |

Home, cases e um destino extra também respondem 200: https://avexlab.com.br/, https://avexlab.com.br/cases, https://avexlab.com.br/diagnostico-ia.

### 2.2 Padrão de estrutura das páginas de solução

Apesar de variação de densidade, as páginas de detalhe repetem um esqueleto comercial:

1. **Menu de soluções persistente** (categorias + lista), que orienta o visitante no catálogo.
2. **Hero com promessa específica**, não com o nome interno do serviço. Exemplos: “IA está mudando drasticamente os softwares corporativos.” (Vibe to Production); “Antecipe o que acontece amanhã usando os dados que sua empresa já possui.” (IA Preditiva); “Da primeira mensagem ao pagamento, conduzido por um agente de IA.” (Agentic Commerce).
3. **Lead que nomeia o problema e o tipo de comprador**, seguido de CTA primário e, com frequência, um secundário (“Falar com Especialista” + “Agendar Diagnóstico”).
4. **Jornada numerada** (3 a 6 etapas) logo no primeiro terço da página — diagnóstico, arquitetura, integração, validação, sustentação, etc.
5. **Corpo que ensina a oferta:** o que a solução faz, para quem, em quais situações, com listas de capacidades ou tipos de uso (documentos jurídicos/comerciais/RH; agentes de vendas/operações/financeiro/RH; aplicações da plataforma setorial).
6. **Prova quando existe:** métricas na home (economia potencial de R$ 2 milhões/ano; até 67% de redução de esforço; +18% no NPS e 90% menor tempo de resposta); depoimentos com nome, cargo e empresa; cases setoriais; parceria Microsoft. Em páginas de produto, a prova às vezes vira bloco de “impacto” com números grandes.
7. **Entregáveis explícitos** (“o que você recebe”, “principais entregas”, “ao final da auditoria”).
8. **CTA final** repetindo o verbo da oferta (auditoria, diagnóstico, demonstração, treinamento).

A home reforça confiança com “Empresas que confiam na AVEX”, parceria Microsoft, jornada completa em 4 passos, cases com resultado numérico, depoimentos em vídeo e texto, e formulário de contato com interesse pré-classificado (Diagnóstico e consultoria, Capacitação, Desenvolvimento, Plataforma, Parcerias, Outro).

Cuidado ao copiar: algumas páginas (Copilotos AVEX, Agentes de Suporte, Data Talks, AI Compass) usam métricas de alto impacto (“até 90% de redução no tempo de atendimento”, “300% ROI médio identificado”, “até 40% de redução em tarefas burocráticas”, esta última atribuída a “estudo da Microsoft”). São claims de marketing da própria Avexlab, não evidência independente. O Fernando não deve imitar o recurso de número grande sem dado próprio. Vale copiar a **hierarquia** e a **especificidade**, não o hábito de métrica solta. O AI Compass, no HTML renderizado, ainda **repete blocos de etapas** várias vezes — um anti-padrão de implementação, não de conteúdo.

### 2.3 Vibe to Production (análogo direto)

URL: https://www.avexlab.com.br/solucoes/vibe-to-production (200).

Tese da página, nas palavras da Avexlab: ferramentas de IA (a página cita Lovable, Cursor, Claude Code, Replit, Windsurf e outras) deram a qualquer área o poder de criar aplicações; “Aplicação funcionando ≠ aplicação pronta para produção”; “O problema não é o Vibe Coding. É quando um protótipo passa a assumir responsabilidades de um software corporativo.”

Seções principais:

- Hero de risco (poder + risco do mesmo tamanho), com a linha “01 Ideia → 02 Prompt → 03 Aplicação funcionando”.
- Ecossistema de vibe coding: construir ficou fácil; fácil não é produção.
- Comparativo **Protótipo / Vibe code inicial** vs **Ambiente corporativo** (poucos usuários vs dezenas/milhares; permissões simplificadas vs múltiplos níveis; pouca observabilidade vs logs e auditoria; etc.).
- Catálogo de problemas com gravidade: Segurança (crítico), Arquitetura (alto), Infraestrutura (alto), Escalabilidade (alto), Dados (crítico), Observabilidade (médio), Governança (médio). Exemplos concretos: credenciais expostas, secrets no código, endpoints vulneráveis, backups ausentes.
- Oferta em **três etapas:** 01 Auditoria Técnica; 02 Hardening para Produção; 03 Sustentação.
- Auditoria em **dez dimensões:** Segurança, Arquitetura, Infraestrutura, Banco de Dados, APIs e Integrações, Escalabilidade, Performance, Observabilidade, Governança, Custos.
- Mock de “Production Readiness Score” — a própria página avisa que os números são **fictícios e só ilustram o formato do relatório**.
- Entregáveis da auditoria: diagnóstico técnico, riscos classificados, recomendações, arquitetura recomendada quando necessário, backlog priorizado, plano de ação para produção.
- Hardening: lista longa de entregas (vulnerabilidades, auth, credenciais, arquitetura, banco, ambientes, logs, monitoramento, backups, erros, testes, CI/CD, performance, infra, implantação).
- Sustentação: monitoramento, incidentes, dependências, segurança, infra, custos, pequenas evoluções, suporte.
- Jornada completa “do primeiro prompt à operação contínua”.
- Bloco de gatilho: “Se uma dessas frases faz sentido…” (“Nossa área criou um sistema no Lovable.”, “Precisamos saber se o código está seguro.”, etc.).
- Fecho: “Vibe coding não é o problema. Construir rápido é uma vantagem. Colocar em produção sem revisão é o risco.”
- CTAs: “Solicitar Auditoria Técnica” e “Falar com a AVEX”. Sem preço, sem prazo publicado.

Este é o molde mais útil para a página de auditoria do Fernando: problema nomeado, ferramentas nomeadas, gravidade, escada de oferta, entregáveis, gatilhos em primeira pessoa, e a tese de que não se trata de banir a IA, e sim de pôr engenharia no meio.

### 2.4 AI Compass e Letramento (o outro lado do “diagnóstico”)

- **AI Compass** (https://www.avexlab.com.br/solucoes/ai-compass): consultoria para diagnosticar oportunidades de IA/automação área a área e devolver um roadmap. Etapas: pré-diagnóstico, avaliação, co-diagnóstico, entrega e evolução. “O que você recebe” é uma lista clara (análise área a área, oportunidades, protótipos, demonstração, roadmap, acompanhamento). Resultados descritos em três cases qualitativos/quantitativos (ex.: até 80% no tempo de primeiro atendimento; 46 processos mapeados). CTA: “Iniciar Diagnóstico” / “Falar com Nosso Time”. É diagnóstico de **oportunidade de negócio**, não de código — útil como referência de “o que você recebe” e de processo consultivo, menos como referência da auditoria técnica.
- **Letramento em IA** (https://www.avexlab.com.br/solucoes/letramento): capacitação com módulos (sensibilização, cases, ferramentas prontas, engenharia de prompt, construção de agentes no n8n). “Metodologia realizada em mais de 100 empresas” (claim da página). CTA: “Solicitar Treinamento”. Mostra como uma página de detalhe pode ser organizada por módulos/entregáveis quando a oferta não é um produto único.

### 2.5 Outras páginas de implementação (o que aproveitar)

- **Implementação de IA** (hub do grupo): grade de cards com 3 bullets e “Saiba mais” + CTA “Solicitar Consulta Gratuita”. Melhor referência de catálogo do que o “Mais serviços” atual, porque cada card aponta para um detalhe.
- **IA Preditiva:** headline de benefício; fluxo Dados → Padrões → Modelo → Probabilidade → Ação; grade de usos (churn, demanda, manutenção, risco, ruptura, propensão); método até o modelo em produção.
- **Agentic Commerce:** jornada comercial numerada (entender, recomendar, consultar, criar pedido, gerar pagamento, enviar); integrações por sistema; um case nomeado (Constance) em construção.
- **Agentes Microsoft:** prova de parceria e de encaixe no stack que a empresa já usa (Copilot Studio, Power Automate, Entra ID, governança).
- **Agentes Personalizados:** processo 01–05; “casos implementados” por área, com o que o agente faz, impacto e diagrama de arquitetura (ingestão → processamento → output). Boa referência de detalhe com profundidade, desde que o Fernando só use o que puder provar.
- **Automação de Documentos:** contexto do problema; taxonomia do que pode ser automatizado; como funciona; benefícios numerados; dois CTAs no fecho.
- **Plataforma de Inteligência Setorial:** problema do conhecimento disperso; para quem (associações, conselhos); como funciona; “muito além de um chatbot”; implementação em 6 passos.

---

## 3. Sites que vendem diagnóstico / auditoria de webapps feitos com vibecode

Critério: oferta comercial de revisão técnica (segurança, qualidade, prontidão para produção) de apps nascidos em ferramentas de IA (Lovable, Bolt, Cursor, v0, Replit, Claude, etc.). Todas as URLs abaixo responderam **HTTP 200** em 19 de novembro de 2026 (America/Sao_Paulo).

Foram usadas como referências principais cinco ofertas humanas de auditoria/hardening, mais a Avexlab. Outras duas (Promattic; e menções a LaunchGuard / SaferCode) entram como adjacentes.

### 3.1 AuditMyVibe — auditoria gratuita como ímã

- **URL:** https://auditmyvibe.com/free-audit (200). Home: https://auditmyvibe.com/ (200).
- **Oferta:** “Free Vibe Code Audit”, revisão manual de segurança e prontidão para produção de apps feitos com Lovable, Bolt, Cursor, Replit, v0 e Claude. “100% free, no credit card”. Remediação é opcional e cotada à parte.
- **Prazo:** 3–5 dias úteis. “0 sales calls required.” NDA sob pedido. Código apagado 30 dias após a entrega, salvo continuidade.
- **Entregáveis:** achados por gravidade (Critical / High / Medium / Low), caminhos de arquivo e trechos, explicação em linguagem simples, roteiro priorizado de correção. Mais de 20 categorias em quatro blocos: Security & Auth; Database & RLS; Performance & Scale; Production Readiness.
- **Estrutura da página:** hero com proposta e números da própria oferta (gratuito, prazo, categorias); definição do que é a auditoria; estatísticas de mercado (cita Veracode 2025: 45% do código gerado por IA contém vulnerabilidade; estudo CodeRabbit: 2,7× mais vulnerabilidades; custo típico de auditoria tradicional US$ 5 mil–30 mil — claims da página, com fonte nomeada); dores do comprador; catálogo de achados típicos com gravidade (chaves hardcoded, RLS quebrado, edge functions sem proteção, N+1, escalada de privilégio) e um “real example”; processo em 3 passos; ferramentas suportadas; “quando auditar”; para quem; tabela comparativa DIY vs scanner vs AuditMyVibe; auto-check de 10 perguntas; depoimentos (primeiro nome + contexto da ferramenta); preço US$ 0; FAQ; formulário.
- **Gatilhos de confiança:** gratuidade explícita, NDA, revisão humana (não dump de scanner), prazo curto, especificidade técnica (RLS, service-role, `verify_jwt`), relatórios “plain English”.
- **Preço:** US$ 0 no diagnóstico. Remediação não tem preço público.

### 3.2 codevery — pacotes baratos e escada clara

- **URL:** https://codevery.io/ (200).
- **Oferta:** “your vibe-coded app, reviewed by a human” para quem construiu com Lovable, Bolt, Cursor ou Claude. Três pacotes:
  - **Audit** — US$ 349, pagamento único, 5 dias úteis. Checagem de env/secrets, auth + rotas + pagamento, bandeiras de arquitetura, relatório com nota e walkthrough em Loom. Re-check adicional por US$ 200.
  - **Audit + fix** — US$ 1.497, 2 semanas. Auditoria completa + até 5 correções críticas no repositório; correções extras a US$ 200 ou migração para o plano mensal.
  - **Maintain** — US$ 1.500/mês, até 8 horas, 1 pedido ativo, cancelamento a qualquer momento; emergência de produção reconhecida em 4 horas úteis.
- **Estrutura:** hero direto; tese (“ai tools build fast”); menção a pesquisa da Georgia Tech (43.000+ advisories, 74 vulnerabilidades confirmadas ligadas a ferramentas de IA — claim da página); 3 passos; o que a auditoria cobre; cards de preço; FAQ.
- **Gatilhos de confiança:** preço e prazo publicados, engenheiro sênior, scan + leitura humana, linguagem simples, Loom, NDA (no FAQ), escada de upsell sem surpresa.

### 3.3 ProductionReady.co — auditoria + sprint de hardening

- **URL:** https://productionready.co/ (200).
- **Oferta:**
  - **Vibe Code Audit** — US$ 1.500–3.000 (preço fechado). Call de 30 min, revisão de código e configuração, relatório em 5 dias úteis, achados por gravidade, roteiro, call de 30 min.
  - **Hardening Sprint** — US$ 4.500–8.000. Resolve Critical e High; migração de secrets; auth; validação; CORS/API; separação de ambientes; verificação; **taxa da auditoria é creditada integralmente**.
  - **Backend Build** — escopo sob consulta (banco, API, auth, hosting, CI/CD, monitoramento, backups, documentação).
- **Estrutura:** hero “You built it. Now let’s make it production-ready.” com mock de relatório (14 achados: 4 Critical, 5 High, 4 Medium, 1 Low — ilustração da própria página); lista de falhas típicas; três formas de trabalho; processo em 4 passos (prazo típico ponta a ponta: 3 semanas, segundo a página); tabela Prototype vs Production-ready; tabela comparativa dos três serviços; case próprio (“14 findings → 0 critical, 3 weeks, 0 UI changes”, citado como case study 2025 da própria empresa); FAQ (quase nunca precisa reconstruir; stacks Next.js/React/Node/Python/FastAPI/Supabase; apps já no ar; o que precisa de acesso).
- **Gatilhos de confiança:** preço e prazo fixos, crédito da auditoria no hardening, tabela protótipo vs produção, case com recusa a reescrever UI, checklist de falhas comuns.

### 3.4 SDH — Vibe Code Rescue (estúdio, contrato alemão)

- **URL:** https://sdh.global/services/ai-software-development/vibe-code-rescue/ (200). SDH IT GmbH (Hamburgo; também Ucrânia e Canadá).
- **Oferta:**
  - **Audit** — US$ 2.500 preço fixo, 3–5 dias úteis. Revisão de código, banco e infra; o que manter, endurecer ou reescrever; relatório com prioridades e estimativas; call de walkthrough.
  - **Hardening** — a partir de US$ 6.000, preço exato depois da auditoria. Correções de segurança, banco, pagamentos/webhooks/e-mail, testes, CI, refatoração pontual.
  - **Deploy & Ops** — a partir de US$ 1.500/mês, preço exato depois da auditoria.
- **Estrutura:** hero com selos “Fixed-price audit • Keep what works • German contract”; sinais de que o app precisa de rescue (quebra com usuários reais, chaves no browser, um usuário vê dados de outro, pagamentos/e-mails falham, cada prompt quebra outra coisa, não há deploy de verdade); pacotes; “How a rescue works” (call gratuita 30 min → auditoria → hardening → launch/support); FAQ de stacks (Lovable, Bolt, Cursor, Replit, v0, Windsurf, Claude Code; React/Next, Node, Python, Supabase, Firebase, PostgreSQL, Stripe).
- **Gatilhos de confiança:** preço fixo da auditoria, “keep what works”, NDA, contrato com empresa alemã, estimativa do próximo passo antes de começar, call gratuita.

### 3.5 Original Objective — Production Support (preço em libra)

- **URL:** https://www.originalobjective.com/software-development/vibe-coding-production-support (200). Empresa no Reino Unido (nº 08622488).
- **Oferta (preços publicados no FAQ e nos cards):**
  - **Production Readiness Audit** — £ 1.495, preço fixo, 10 dias úteis. Revisão do repo, do app no ar e da infra em 12 categorias; achados por gravidade; roteiro; call de 60 min.
  - **Production Hardening Sprint** — £ 4.995 (2 semanas) ou Lite £ 2.995 (1 semana, 2–3 correções urgentes). Inclui o que está na auditoria + endurecimento de auth, observabilidade, secrets em vault, CI/CD e testes do caminho crítico, controles de custo de LLM, docs de handover.
  - **Production Managed Service** — a partir de £ 1.495/mês, mínimo de 3 meses (faixas Watch £ 1.495 e Hold £ 2.950).
- **As 12 categorias** publicadas: authentication and authorisation; secrets and environment hygiene; observability; error handling and resilience; LLM cost controls; test coverage and CI/CD; database integrity and migrations; security posture; performance and scale ceilings; GDPR and data protection; deployment and rollback; incident readiness. A página destaca observabilidade como “a coisa mais comum que falta” (nove em dez apps, claim da própria empresa).
- **Caveat da coleta:** o WebFetch da parte superior da página misturou blocos de copy de CMS/Umbraco aparentemente fora de lugar. Os cards de preço, as 12 categorias e o FAQ de vibe coding estavam coerentes e batem com o que a busca indexou. Usar só essas seções como fonte.
- **Gatilhos de confiança:** preço fixo publicado (“no day-rate surprises”), recusa a reconstruir do zero, lista de stacks aceitos e recusados (não pega Django nem Rails), ênfase em observabilidade e GDPR (contexto UK).

### 3.6 VeryCreatives — Vibe Code to Production

- **URL:** https://verycreatives.com/services/vibe-code-to-production (200).
- **Oferta:**
  - Auditoria de código: **499 EUR** preço fixo, “a few days to two weeks”.
  - Hardening depois, preço fixo acordado antes: **a partir de 4.900 EUR** para destravar o lançamento; **a partir de 9.900 EUR** para deixar production-ready; **taxa da auditoria é creditada**.
- **Processo:** call gratuita de 30 min (não é a auditoria); NDA e acesso somente leitura ao repositório (a página afirma não precisar de acesso a produção nem a dados de produção); o arquiteto sênior lê o código, sobe o app num banco vazio, roda scanners e confere o resultado no código; o relatório é escrito para o dono, com veredito **Keep, Harden or Rebuild**, prontidão em seis áreas (security, architecture, data and compliance, operations, code health, delivery), riscos pelo momento em que precisam ser corrigidos, ações urgentes, plano e preço do próximo passo.
- **Gatilhos de confiança:** veredito em uma palavra, relatório para o dono (não para o desenvolvedor), crédito da auditoria, tese explícita de que scanner sozinho não basta (exemplo publicado: scan de secrets limpo, mas senha admin padrão e vazamento entre clientes encontrados na leitura), depoimentos da agência (Reachbird e outros — são depoimentos gerais da VeryCreatives, não necessariamente desta oferta).
- **Estatística repetida:** 45% do código gerado por IA contém vulnerabilidades (Veracode, 2025), também usada pela AuditMyVibe.

### 3.7 Adjacentes (úteis, mas não entram como par principal)

- **Promattic** — https://promattic.com/vibe-code-audit/ (200). Auditoria para Lovable, Bolt, Cursor, Replit e v0. Processo em 5 passos (handover seguro / NDA, scans, revisão sênior, relatório em inglês simples, correção e re-check opcional). Entregáveis: segurança, qualidade, performance, lista priorizada, relatório, correções opcionais. **Sem preço público.** CTA é conversa / e-mail `info@promattic.com`. Boa referência visual (mock de código com gravidade, “launch readiness” 42 → 94).
- **SaferCode** — https://www.safercode.dev/supabase-security-review (200). Recorte específico: revisão de segurança Supabase para apps feitos com IA (RLS, chaves service-role, storage, edge functions). Útil para o vocabulário técnico que o copy da auditoria pode nomear quando o stack for Supabase.
- **LaunchGuard** — https://www.launchguard.dev/ (200) e o artigo https://www.launchguard.dev/research/security-checklist. Mais produto/checklist do que consultoria humana; o artigo lista checagens específicas para Lovable, Bolt e Cursor. Fonte de sintomas, não de página de venda de serviço comparável.

### 3.8 Faixa de preço observada (só o que estava publicado)

Valores na moeda e na data da página, sem conversão e sem sugerir preço para o Fernando:

| Oferta | Diagnóstico / auditoria | Correção / hardening | Retenção |
| --- | --- | --- | --- |
| AuditMyVibe | US$ 0 (3–5 dias) | sob consulta | — |
| codevery | US$ 349 (5 dias) | US$ 1.497 (até 5 correções, 2 semanas) | US$ 1.500/mês |
| VeryCreatives | 499 EUR (dias a 2 semanas) | a partir de 4.900 / 9.900 EUR (crédito da auditoria) | — |
| Original Objective | £ 1.495 (10 dias) | £ 4.995 (2 semanas) ou £ 2.995 Lite | a partir de £ 1.495/mês (mín. 3 meses) |
| ProductionReady.co | US$ 1.500–3.000 (5 dias) | US$ 4.500–8.000 (crédito da auditoria) | Backend sob escopo |
| SDH | US$ 2.500 (3–5 dias) | a partir de US$ 6.000 | a partir de US$ 1.500/mês |
| Avexlab Vibe to Production | não publicado | não publicado | não publicado |
| Promattic | não publicado | opcional, não publicado | — |
| Fernando (hoje) | não publicado (FAQ: valor alinhado na 1ª conversa; diagnóstico pago e separado da correção) | não publicado | não publicado |

Prazos de auditoria, quando publicados, caem entre **3 e 10 dias úteis**.

---

## 4. Padrões que se repetem nas referências (e faltam hoje)

Quase todas as páginas que vendem auditoria de vibecode fazem isto:

1. **Headline de problema**, não de método. As ferramentas são nomeadas no primeiro bloco.
2. **Escada de oferta visível:** Auditoria → Hardening/correção → Sustentação, com fronteira clara do que está incluso em cada degrau.
3. **Preço e/ou prazo** no mesmo primeiro ecrã da oferta — ou, no modelo enterprise da Avexlab, um CTA de diagnóstico e zero ambiguidade de que o próximo passo é uma conversa comercial.
4. **Entregáveis do relatório** (gravidade, evidência, prioridade, plano, às vezes walkthrough).
5. **Catálogo de falhas típicas** com gravidade (chaves, RLS/permissões, um usuário vê dados de outro, pagamentos, ausência de backup/rollback).
6. **Gatilhos em primeira pessoa** (“Temos um MVP funcionando e queremos colocar em produção.”).
7. **Comparativo** protótipo vs produção, ou DIY/scanner vs revisão humana.
8. **Confiança operacional:** NDA, acesso somente leitura, “não reescrevo por padrão”, quem faz o trabalho, o que acontece com o código depois.
9. **CTA com o verbo da oferta** (“Solicitar Auditoria Técnica”, “Request audit”), repetido no hero e no fecho — não só “pedir orçamento”.
10. **Prova específica da oferta** (case, mock de relatório, depoimento de quem passou pela auditoria) — ou, na falta dela, um artefato ilustrativo claramente rotulado como exemplo.

O que o Fernando já tem e as referências também usam: tom direto; recusa a reescrever por padrão; diagnóstico pago e separado da correção (hoje só no FAQ); sintomas de encaixe; revisão humana; “quem atende é quem constrói”; termos reais de pagamento (40/60, Pix, parcelamento).

---

## 5. Fontes consultadas

### Páginas do projeto

- Código e copy citados na seção 1, mais `src/lib/sales/payment.ts` e `src/lib/sales/catalog-schema.ts`.
- HTML local em 19 de novembro de 2026: `http://localhost:4321/servicos` e `http://localhost:4321/servicos/auditoria-apps-ia`.

### Avexlab

- https://avexlab.com.br/
- https://avexlab.com.br/sitemap.xml e https://avexlab.com.br/robots.txt
- Todas as URLs da tabela da seção 2.1, mais https://avexlab.com.br/cases e https://avexlab.com.br/diagnostico-ia

### Auditoria / rescue de vibecode

- https://auditmyvibe.com/ e https://auditmyvibe.com/free-audit
- https://codevery.io/
- https://productionready.co/
- https://sdh.global/services/ai-software-development/vibe-code-rescue/
- https://www.originalobjective.com/software-development/vibe-coding-production-support
- https://verycreatives.com/services/vibe-code-to-production
- https://promattic.com/vibe-code-audit/
- https://www.safercode.dev/supabase-security-review
- https://www.launchguard.dev/ e https://www.launchguard.dev/research/security-checklist

Estatísticas de mercado aparecem nas páginas da AuditMyVibe e da VeryCreatives com atribuição a Veracode (2025) e, no caso da AuditMyVibe, também a CodeRabbit. Foram registradas como claims das páginas, não reabertas nesta pesquisa.
