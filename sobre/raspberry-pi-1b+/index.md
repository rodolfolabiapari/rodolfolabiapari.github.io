---
title: Raspberry Pi 1B+
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - linux
  - sre
  - networking
description: Raspberry Pi 1B+ ARMv6 usado para Pi-hole secundário, métricas e backup off-host.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

Raspberry Pi 1B+ ARMv6 e 32 bits, com Ethernet de 100 Mbps, aproveitado no [[Projeto Homelab]] para cargas leves.
É a placa mais antiga e com mais limitações de compatibilidade: qualquer imagem ou container precisa suportar ARMv6.

> [!warning] **ARMv6:** imagens e containers precisam ser compatíveis com 32 bits e com a arquitetura antiga da placa.

## Papel no Homelab

- Segunda instância do [[Pi-Hole]] como redundância de DNS
- [[Node Exporter]] para métricas do host
- Cópia off-host dos snapshots do [[Backup do Homelab]] via restic

O host é gerenciado pelo grupo `rpi1` do [[Ansible]] e tem [[UFW]] ativo.
O [[Syncthing]] não roda aqui por causa do pouco espaço em cartão e do custo de CPU em ARMv6.

## Veja Também

- [[Orange Pi 3]]
- [[Raspberry Pi 3B]]
- [[Projeto Homelab]]
