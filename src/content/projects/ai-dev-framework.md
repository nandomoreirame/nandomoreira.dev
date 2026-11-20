---
slug: ai-dev-framework
title: Framework de desenvolvimento com IA
block: professional
art: terminal
summary: "Framework interno da Liquid AI sobre o Claude Code, com teste antes do código e portões de lint, tipos, testes e build. Três modelos têm papéis separados: um implementa, outro revisa e o orquestrador valida e versiona."
problem: |
  Um time que usa agentes de código sem um padrão comum entrega rápido, mas
  sem controle: cada pessoa usa de um jeito, e nada impede uma entrega sem
  teste ou uma ação sem consentimento.
decisions: |
  TDD obrigatório e portões de lint, tipos, testes e build antes de cada
  entrega. Agentes especializados, automações reutilizáveis, hooks de bloqueio
  e memória persistente em camadas. Regras invioláveis de segurança, de
  consentimento humano e de proibição de versionamento autônomo por agente.
outcome: |
  Sustentou a entrega de software do time na Liquid AI, com integrações MCP e
  um servidor próprio de memória compartilhada entre agentes. O código não é
  público.
tech:
  - Claude Code
  - MCP
  - TDD
repoUrl: null
liveUrl: null
featured: false
confidential: true
date: "2026-01-29"
---
