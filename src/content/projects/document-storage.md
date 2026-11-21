---
slug: document-storage
title: Plataforma de gestão de arquivos
block: professional
art: panels
summary: "Plataforma interna para organizar documentos por cliente e projeto, acompanhar versões e compartilhar arquivos com controle de acesso."
problem: |
  Equipes e parceiros precisam acessar os documentos de cada projeto sem
  confundir versões ou receber acesso a arquivos de outros clientes.
decisions: |
  Organizei a navegação em clientes, projetos e pastas. A interface usa Next.js
  e React, com autenticação via Firebase, regras de acesso por papel e por
  recurso, metadados no Firestore e arquivos no Cloud Storage.
outcome: |
  A plataforma reúne navegação por projeto, histórico de versões e
  compartilhamento de arquivos em uma interface. O código e os documentos
  de trabalho são privados.
tech:
  - Next.js
  - React
  - TypeScript
  - Firebase
  - Firestore
  - Cloud Storage
repoUrl: null
liveUrl: null
images:
  - src: /portfolio/document-storage/project-grid.webp
    alt: "Grade de um projeto fictício com pastas, documentos e itens marcados como favoritos"
    width: 1600
    height: 823
  - src: /portfolio/document-storage/personal-files.webp
    alt: "Área Meus arquivos vazia, com opções para enviar um arquivo ou criar uma pasta"
    width: 1600
    height: 823
  - src: /portfolio/document-storage/clients.webp
    alt: "Listagem de clientes fictícios, com ações para editar cada cadastro ou abrir seus projetos"
    width: 1600
    height: 823
  - src: /portfolio/document-storage/client-projects.webp
    alt: "Projetos de um cliente fictício em uma lista com data, tamanho e número de arquivos"
    width: 1600
    height: 823
featured: false
confidential: true
date: "2026-04-15"
---
