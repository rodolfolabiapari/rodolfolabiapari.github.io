---
title: UFW
created: 2026-04-04
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - seguranca
  - networking
  - linux
  - computing
description: UFW como firewall dos hosts do homelab, com regras geradas pelo Ansible.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

UFW (Uncomplicated Firewall) é o firewall usado nos hosts do [[Projeto Homelab]].
A role `ufw` do [[Ansible]] instala, configura e ativa o firewall em cada máquina.

## Como Foi Configurado

- Política padrão: negar conexões de entrada, permitir saída e negar encaminhamento.
- SSH é liberado explicitamente para administração.
- Cada serviço recebe apenas as regras necessárias, definidas nas variáveis do host.
- Containers com `network_mode: host`, como [[Node Exporter]] e [[Pi-Hole]], exigem regras na cadeia `before-input`
  antes do descarte de tráfego inválido do conntrack. O Ansible aplica essas regras automaticamente e recarrega o UFW.

> [!warning] **Containers em rede do host:** regras de firewall para [[Node Exporter]] e [[Pi-Hole]] precisam entrar
> na cadeia `before-input`, antes do descarte por conntrack.

## Como Eu Uso

O firewall é a primeira barreira dos hosts.
Os serviços web ficam atrás do [[Traefik]] e não expõem portas diretamente para a internet; o acesso remoto acontece pela [[Tailscale VPN|Tailscale]].
O [[Docker]] também tem regras próprias, então cada serviço novo entra no checklist de firewall do Ansible.

## Veja Também

- [[Projeto Homelab]]
- [[Orange Pi 3]]
- [[Raspberry Pi 3B]]
- [[Raspberry Pi 1B+]]
