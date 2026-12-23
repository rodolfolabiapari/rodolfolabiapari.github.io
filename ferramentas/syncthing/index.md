---
title: Syncthing
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - storage
description: Syncthing como sincronização contínua dos backups entre Orange Pi 3 e Raspberry Pi 3B.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Syncthing]] é a ferramenta de sincronização contínua de arquivos usada na segunda camada do [[Backup do Homelab]].
Ele replica os backups do [[Orange Pi 3]] para o [[Raspberry Pi 3B]] sem depender de nuvem.

## Como Foi Configurado

A role `syncthing` do [[Ansible]] roda um container Docker em cada um dos dois hosts:

- no Orange Pi 3 o diretório de backups é compartilhado como **send-only**;
- no Raspberry Pi 3B o diretório de recebimento é **receive-only**.

O fluxo é intencionalmente de mão única: alterações no Raspberry Pi não voltam para o Orange Pi, evitando que um erro no destino sobrescreva a origem.
A UI web fica atrás do [[Traefik]] nos dois hosts.

O pareamento dos dispositivos foi feito uma vez pela UI e fica persistido no volume de configuração do container; os redeploys do Ansible não perdem o pareamento.
O [[Raspberry Pi 1B+]] ficou de fora por causa do pouco espaço em cartão e do custo de CPU em ARMv6.

> [!info] **Fluxo de mão única:** o Orange Pi 3 envia e o Raspberry Pi 3B recebe; alterações no destino não voltam
> para a origem.

## Como Eu Uso

O Syncthing mantém uma cópia contínua dos dumps e snapshots do Orange Pi no Raspberry Pi 3B.
Ele cobre o caso de perder o disco do Orange Pi ou de um backup local falhar, e é complementado pela cópia offsite no [[Backblaze B2]].

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[Orange Pi 3]]
- [[Raspberry Pi 3B]]
