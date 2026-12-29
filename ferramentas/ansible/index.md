---
title: Ansible
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - sre
  - linux
description: Ansible como infraestrutura como código do homelab, com playbooks, roles e segredos no Vault.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

Ferramenta de automação e configuração de máquinas usada como infraestrutura como código no [[Projeto Homelab]].
Escolhi o [[Ansible]] no lugar de <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terraform</span> e <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Terragrunt</span> para aprender outra abordagem de IaC, mais voltada a configuração e execução idempotente.

> [!tip] **Idempotência:** cada playbook pode ser aplicado de novo sem efeito colateral; o modo `--check --diff`
> mostra o que mudaria antes de aplicar.

## Papel no Homelab

Todo o homelab é descrito e aplicado por Ansible:

- playbooks separados para os grupos `opi`, `rpi3` e `rpi1`, além de um playbook geral
- uma role por serviço ou necessidade do host, como [[Docker]], [[UFW]], [[Traefik]], [[Forgejo]], [[Pi-Hole]],
  [[Home Assistant]] e [[Backup do Homelab]]
- templates de [[Docker|Docker Compose]] e arquivos de configuração gerados a partir de variáveis
- tarefas idempotentes, com tags para aplicar apenas um serviço e modo `--check` para simulação

## Como Foi Configurado

Os segredos ficam criptografados com Ansible Vault e são referenciados pelas variáveis das roles.
As variáveis comuns, como usuário, fuso horário e UID dos containers, ficam em group vars; as específicas de cada máquina ficam em host vars.

Os playbooks também cuidam de detalhes de operação: normalização de permissões dos dados persistentes, redes Docker compartilhadas, regras de firewall, cron de backup e geração de chaves de deploy.
O repositório fica no [[Forgejo]], com histórico de mudanças e PRs.

## Como Eu Uso

- Aplico o playbook de um host para reconciliar tudo o que ele deve ter.
- Uso `--tags` para aplicar só uma role, como [[Grafana]] ou [[Radicale]], quando altero um serviço.
- Uso `--check --diff` para revisar mudanças antes de aplicar.

## Veja Também

- [[Projeto Homelab]]
- [[Docker]]
- [[Forgejo]]
