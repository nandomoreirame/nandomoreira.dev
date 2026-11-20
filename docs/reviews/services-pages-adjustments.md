# Review: services-pages-adjustments

- **Round:** 2026-11-20
- **Open findings:** 5
- **State:** awaiting fix
- **Implemented by:** grok
- **Independent review:** done (agy)

> File rewritten whole on every `/rpi review`. A finding only disappears from here
> because it stopped existing in the code: whoever fixes it does not mark it resolved.

<!-- findings:begin -->

| Severity | File:line | Issue | Suggested fix |
|----------|-----------|-------|---------------|
| Standards | — | — | — |
| Low | src/components/sales/ProofStack.astro:35 | As pílulas data-proof-pill e data-proof-confidential usam text-micro (0.6875rem, equivalente a 11px), violando a restrição da especificação (SPEC.md:238) que proíbe rótulos de 11px. | Substituir text-micro por text-caption (13px) ou text-small (14px) nas pílulas do cartão. |
| Low | tests/design-system/no-client-js.build-test.ts:22 | A rota em inglês /en/services/ai-app-audit não foi incluída em SSR_ROUTES conforme previsto na Task 10 do plano, deixando o orçamento gzip do script data-stage-stepper sem verificação na página construída em inglês. | Adicionar /en/services e /en/services/ai-app-audit à lista SSR_ROUTES no teste de build. |
| Spec | — | — | — |
| High | src/components/sales/StageStepper.astro:36 | O estilo visual de etapa ativa (borda e fundo destacados) está fixo em index === 0 na renderização SSR e não acompanha aria-expanded quando bindStageStepper ativa outra etapa, mantendo o primeiro botão destacado mesmo após abrir os painéis 02 ou 03. | Vincular o estilo ativo ao atributo aria-expanded="true" via seletores CSS ([data-stage-button][aria-expanded="true"]) ou variantes aria-expanded:* do Tailwind em vez de condicionar as classes a index === 0. |
| Medium | src/components/sales/ProofStack.astro:29 | O cartão usa bg-foreground e text-background (com botão bg-background text-foreground e arte sobre bg-primary/20), o que no tema padrão Terminal Noir pinta o cartão de branco (#f4f4f5) em vez de escuro (A-04) e reduz o contraste dos tokens .art-hero, .art-base e .art-faint de generateArt, calibrados para background e surface. | Usar tokens de superfície compatíveis com o tema (como bg-surface-elevated, text-foreground, text-muted-foreground e bg-background no painel de arte) para preservar a polaridade do cartão e o contraste WCAG AA da arte generativa nos temas Noir e Paper. |
| Medium | src/components/sales/ProofStack.astro:82 | O bloco @supports (animation-timeline: view()) não define animação ligada ao scroll e aplica scale: calc(1 - (var(--i) * 0.015)) estaticamente, deixando os cartões posteriores (que ficam à frente na pilha sticky) menores que os cartões anteriores (que ficam atrás), invertendo o REQ-032. | Aplicar animation-timeline: view() para reduzir a escala do cartão à medida que ele recua para trás do próximo cartão ativo na pilha, mantendo o cartão ativo à frente em escala 1. |

<!-- findings:end -->

## Checks

<!-- checks:begin -->

| Check | Test | Holds |
|-------|------|-------|
| C1 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C2 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C3 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C4 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C5 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C6 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C7 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C8 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C9 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C10 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C11 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C12 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C13 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C14 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C15 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C16 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C17 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C18 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C19 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C20 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C21 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C22 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C23 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C24 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C25 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C26 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C27 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C28 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C29 | docs/reviews/services-pages-adjustments.proofs.md | yes |
| C30 | docs/reviews/services-pages-adjustments.proofs.md | yes |

<!-- checks:end -->
