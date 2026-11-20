---
translationOf: ai-dev-framework
title: AI development framework
summary: "Internal Liquid AI framework on top of Claude Code, with the test before the code and gates for lint, types, tests and build. Three models have separate roles: one implements, another reviews, and the orchestrator validates and commits."
problem: |
  A team that uses coding agents without a shared standard ships fast but
  without control: each person works a different way, and nothing stops a
  delivery without tests or an action without consent.
decisions: |
  Mandatory TDD and gates for lint, types, tests and build before each
  delivery. Specialized agents, reusable automations, blocking hooks and
  layered persistent memory. Inviolable rules for security, human consent and
  a ban on autonomous commits by agents.
outcome: |
  It sustained the team's software delivery at Liquid AI, with MCP
  integrations and a custom memory server shared between agents. The code is
  not public.
---
