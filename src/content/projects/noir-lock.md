---
slug: noir-lock
title: Noir Lock
block: systems-cli
art: terminal
summary: "Um bloqueador de sessão para Wayland, em Rust, que sobrevive à queda do shell e só destrava com a senha validada pelo PAM."
problem: >-
  Quando o shell do desktop trava ou reinicia, a tela de bloqueio que vem junto
  com ele some e a sessão fica exposta. O swaylock e o hyprlock resistem a
  isso, mas pedem layouts e widgets para configurar e não combinam com um
  desktop escuro e minimalista. Eu queria uma tela de bloqueio própria, só com
  relógio, data, foto, nome e o campo de senha.
decisions: >-
  Usei Rust, GTK 4 e o protocolo ext-session-lock-v1, então o compositor
  mantém a sessão bloqueada mesmo se o processo morrer. O único caminho para
  destravar é o PAM aceitar a senha. Uma config inválida ou uma imagem
  ausente nunca impede o bloqueio. Um observador (--watch) bloqueia ao receber
  loginctl lock-session e antes de suspender.
outcome: >-
  A versão alfa está publicada no [GitHub](https://github.com/noir-desktop/noir-lock)
  sob a [licença MIT](https://github.com/noir-desktop/noir-lock/blob/main/LICENSE),
  testada no Umbriel e no Niri.
tech:
  - Rust
  - GTK 4
  - Wayland
  - PAM
repoUrl: https://github.com/noir-desktop/noir-lock
liveUrl: null
images:
  - src: /lab/noir-lock/lock-screen.webp
    alt: "Tela de bloqueio com wallpaper desfocado, relógio grande, data, avatar, nome e campo de senha"
    width: 1600
    height: 675
featured: false
confidential: false
date: "2026-12-13"
---
