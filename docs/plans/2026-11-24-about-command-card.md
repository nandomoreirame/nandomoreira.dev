# Plano: card do comando about no site

**Goal:** Mostrar o comando `curl -fsSL links.nandomoreira.dev | sh` com botão de copiar (só ícone). Revisado em 2026-11-24 por decisão do Fernando: o comando usa a home, e o mesmo card (texto à esquerda, campo com o comando e o ícone à direita, como o do Nuno Maduro) entra em `/sobre`, `/en/about`, na home e em `/en`.
**Origin:** /dev implement
**Status:** in progress
**Out of scope:** Script novo ou JavaScript de cliente novo, animação de digitação, contador de execuções, mudança no `about.sh` (vive em `projects/links`).
**Total Tasks:** 3

Decisões fixas: o card usa `TerminalWindow` e `CopyButton`, que o `SiteControls` já liga. As strings saem de `src/lib/i18n/messages/` nos dois idiomas. Nenhum botão primário novo.

### Task 1: Componente AboutCommand e mensagens

**Done when:** `AboutCommand` renderiza um único layout (título e texto à esquerda, campo do comando e ícone de copiar à direita, sem vão), em pt-BR e em inglês. O texto copiado é só o comando, sem o `$`. A paridade do dicionário passa.

### Task 2: Entrar em /sobre e na home

**Done when:** `/sobre` e `/en/about` mostram o card logo depois do bloco da bio. A home e `/en` mostram o mesmo card logo abaixo do hero. O snapshot da página sobre muda só por esse bloco. Os portões de CTA único, de JavaScript, de valores soltos e de pt-BR nas páginas inglesas passam.

### Task 3: Verificar no navegador e documentar

**Done when:** UI check passa em 390px e 1280px, nos dois idiomas, sem erro de console nem rolagem horizontal da página. `npm run verify` termina verde. O CHANGELOG lista a mudança.
