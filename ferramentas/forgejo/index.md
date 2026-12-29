---
title: Forgejo
created: 2026-10-06
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - sre
  - linux
  - computing
description: Forgejo como servidor Git, issues, pull requests e Actions do homelab.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Forgejo]] é o servidor [[git]] auto-hospedado do [[Projeto Homelab]].
É um fork comunitário do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">gitea</span> que uso para repositórios, issues, pull requests e o pipeline que publica este blog.

> [!info] **Fonte única:** o vault do blog, o motor do blog e os repositórios de infraestrutura vivem aqui.

## Papel no Homelab

Roda no [[Orange Pi 3]] em dois containers: a aplicação Forgejo e um PostgreSQL para os dados. Ele hospeda:

- o vault do Obsidian, que é a fonte única do blog
- o motor do blog e os repositórios de infraestrutura e automação
- o monorepo de configurações versionadas, como o [[Home Assistant]] e os dashboards do [[Grafana]]
- repositórios de projetos pessoais e de estudo

O Forgejo Actions roda no notebook como runner e executa o pipeline que exporta o conteúdo do vault, builda o site e publica no GitHub Pages.
O SSH do [[git]] e o HTTPS via [[Traefik]] são usados pelos clientes do dia a dia.

## Como Foi Configurado

A role `forgejo` do [[Ansible]] gera o `docker-compose` com a imagem do Forgejo e PostgreSQL 15, variáveis de ambiente para banco, URL, chave secreta, cache e sessão.
O banco fica em PostgreSQL no disco externo do Orange Pi 3; os dados da aplicação ficam em volumes do host.

O HTTPS passa pelo [[Traefik]]. O acesso é restrito à rede local e à [[Tailscale VPN|Tailscale]], com firewall [[UFW]].
Chaves de deploy por repositório e o usuário de automação são usados para os fluxos de configuração e CI, sem compartilhar uma chave pessoal.

## Operação e Backup

O [[Backup do Homelab]] faz um dump lógico diário com `forgejo dump`, guarda os arquivos por algumas semanas e inclui tanto o dump quanto os dados do PostgreSQL e da aplicação nos snapshots do restic.
Também existe um script de restauração documentado no repositório privado do homelab.

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[Orange Pi 3]]
- [[git]]
