---
title: Orange Pi 3
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - linux
  - sre
  - storage
  - networking
description: Orange Pi 3 ARM64 que roda os serviços de infraestrutura e dados do homelab.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

Placa ARM64 de baixo consumo usada como núcleo do [[Projeto Homelab]].
Roda Armbian, escolhido porque o sistema oficial da Orange Pi não deu boot de forma confiável nas tentativas anteriores.

> [!info] **Núcleo:** concentra os dados persistentes, o proxy e a maior parte dos serviços do homelab.

## Papel no Homelab

É a máquina que concentra infraestrutura, dados e observabilidade:

- [[Traefik]] como entrada HTTP/HTTPS dos serviços
- [[Forgejo]] com PostgreSQL para repositórios Git e automação
- [[Vaultwarden]] para senhas
- [[Firefly III]] com PostgreSQL para finanças
- [[Homer]] como painel de atalhos
- [[Radicale]] para CalDAV e tarefas
- [[Syncthing]] enviando a cópia dos backups
- [[opencode|OpenCode]] para agentes de IA
- [[Node Exporter]], [[cAdvisor]], [[VictoriaMetrics]], [[InfluxDB]] e [[Grafana]] para monitoramento
- [[Tailscale VPN|Tailscale]] para acesso remoto
- Scripts de backup local com restic, descritos em [[Backup do Homelab]]

O disco externo, formatado em ext4 e montado via [[Ansible]], guarda os dados persistentes dos serviços, os dumps e os snapshots locais de backup.

## Como Foi Configurado

O host é gerenciado pelo grupo `opi` do [[Ansible]].
Os containers são definidos com [[Docker|Docker Compose]] e compartilham a rede externa do [[Traefik]] e redes internas por serviço.
Os dados persistentes ficam no disco externo, e os segredos são criptografados com Ansible Vault.
O firewall [[UFW]] só libera o necessário, incluindo as regras de contorno para containers em modo host.

## Veja Também

- [[Raspberry Pi 3B]]
- [[Raspberry Pi 1B+]]
- [[Projeto Homelab]]
