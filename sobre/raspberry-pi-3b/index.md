---
title: Raspberry Pi 3B
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - linux
  - sre
  - networking
description: Raspberry Pi 3B ARM64 que roda Home Assistant, Pi-hole e serviços da casa.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

Raspberry Pi 3B ARM64 usado para os serviços ligados à casa e à rede no [[Projeto Homelab]].
A placa foi preparada com Raspberry Pi OS e configurações iniciais de SSH e usuário feitas pelo `raspi-config`.

> [!info] **Casa e rede:** concentra o [[Home Assistant]], o DNS principal e os serviços da casa.

## Papel no Homelab

- [[Home Assistant]] em container com acesso ao dongle USB Zigbee
- [[Pi-Hole]] principal, só como DNS local
- [[Tracktor]] para acompanhar veículos, abastecimentos e manutenção
- [[Ponto Bot]] para registrar as batidas de ponto pelo Telegram
- [[Syncthing]] recebendo a réplica dos backups do [[Orange Pi 3]]
- [[Node Exporter]] para métricas do host

A configuração do [[Home Assistant]] é versionada a cada hora no [[Forgejo]], e o host é gerenciado pelo grupo `rpi3` do [[Ansible]].

## Operação

O [[Backup do Homelab]] puxa os dados do [[Home Assistant]] para o Orange Pi 3 e replica a pasta de backups via [[Syncthing]].
O acesso remoto aos serviços passa pela [[Tailscale VPN|Tailscale]] e pelo [[Traefik]], sem exposição direta de portas para a internet.

## Veja Também

- [[Orange Pi 3]]
- [[Raspberry Pi 1B+]]
- [[Projeto Homelab]]
