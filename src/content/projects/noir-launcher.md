---
slug: noir-launcher
title: Noir Launcher
block: systems-cli
art: terminal
summary: "Um atalho no Wayland para abrir aplicativos, fazer contas rápidas, copiar emojis e rodar scripts dos meus dotfiles."
problem: >-
  Eu abria aplicativos com um atalho, mas ainda precisava ir ao terminal para
  fazer contas rápidas ou rodar scripts dos meus dotfiles. Queria resolver
  essas tarefas na mesma caixa de busca, sempre pelo teclado.
decisions: >-
  Usei Rust, GTK 4 e layer-shell para abrir a janela sobre o desktop. O
  processo fica residente, e o atalho alterna a visibilidade via D-Bus.
  Os scripts declaram título e categoria em comentários no cabeçalho. Quando
  um script é configurado para exibir a saída na janela, o launcher mostra o
  resultado ali mesmo, pronto para copiar.
outcome: >-
  A versão alfa está publicada no [GitHub](https://github.com/nandomoreirame/noir-launcher)
  sob a [licença MIT](https://github.com/nandomoreirame/noir-launcher/blob/main/LICENSE),
  com CachyOS e Umbriel como ambiente suportado.
tech:
  - Rust
  - GTK 4
  - Wayland
  - D-Bus
repoUrl: https://github.com/nandomoreirame/noir-launcher
liveUrl: null
images:
  - src: /lab/noir-launcher/app-search.webp
    alt: "Busca por spot com o Spotify selecionado no topo da lista de aplicativos"
    width: 964
    height: 695
  - src: /lab/noir-launcher/calculator.webp
    alt: "Calculadora mostrando o resultado 38 para a expressão 22+32/2"
    width: 964
    height: 695
  - src: /lab/noir-launcher/emoji-picker.webp
    alt: "Seletor de emojis com o rosto revirando os olhos selecionado na lista de resultados"
    width: 964
    height: 695
  - src: /lab/noir-launcher/inline-output.webp
    alt: "Script de tradução exibindo o texto em português acima da opção de copiar o resultado"
    width: 961
    height: 496
featured: false
confidential: false
date: "2026-12-11"
---
