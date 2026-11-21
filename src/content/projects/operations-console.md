---
slug: operations-console
title: Painel de operação de bases
block: professional
art: panels
summary: "Produto interno da Liquid AI que virou a fonte da verdade da operação: fase, responsável, prazo e saúde de cada base de cliente ficam num só lugar, para o time e para a liderança. Interface em React 19, API em Hono, acesso por papel com Firebase e insights gerados pelo Gemini."
problem: |
  O acompanhamento das bases de cada cliente ficava espalhado e no Jira, sem
  uma visão por base: o time e a liderança não viam num só lugar em que fase
  cada base estava, quem cuidava dela e se o prazo corria risco.
decisions: |
  Construí a interface em React 19 e a API em Hono, com controle de acesso por
  papel no Firebase. Cada etapa tem prazo, e o painel classifica cada base em
  no prazo, em risco ou atrasada. A extração e a pré-normalização partem da
  própria interface, e o Gemini gera insights sobre a fila de processamento.
outcome: |
  Entregue em produção na Liquid AI como a fonte da verdade da carteira de
  clientes, com o histórico de cada etapa. Com ele começou a migração que tira
  o acompanhamento do Jira. O código e os nomes dos clientes não são públicos.
tech:
  - React
  - Hono
  - Firebase
  - Gemini
  - TypeScript
repoUrl: null
liveUrl: null
images:
  - src: /portfolio/operations-console/board.webp
    alt: "Quadro de operação com bases fictícias distribuídas pelas etapas, com indicadores de prazo, prioridade e responsável"
    width: 1600
    height: 828
  - src: /portfolio/operations-console/dataset-drawer.webp
    alt: "Painel lateral de uma base fictícia com resumo, situação dos documentos e acesso à linha do tempo"
    width: 1600
    height: 828
  - src: /portfolio/operations-console/delivery-timeline.webp
    alt: "Detalhe de uma base fictícia com a linha do tempo da entrega, resumos e ações rápidas"
    width: 1600
    height: 828
featured: false
confidential: true
date: "2026-04-01"
---
