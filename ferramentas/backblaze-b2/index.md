---
title: Backblaze B2
created: 2026-10-06
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - storage
  - seguranca
  - computing
description: Backblaze B2 como destino offsite dos backups restic do homelab.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/blackblaze-b2
---

## O Que É

O [[Backblaze B2]] é o serviço de armazenamento de objetos na nuvem usado como destino offsite dos backups do [[Projeto Homelab]].

> [!info] **Criptografia no cliente:** o Backblaze B2 recebe apenas dados cifrados pelo [[restic]].

## Papel no Homelab

É a terceira camada do [[Backup do Homelab]].
O [[restic]] envia para o B2 os dados dos serviços, os dumps e as configurações gerados no [[Orange Pi 3]].
A criptografia acontece no cliente, antes do upload, então o provedor recebe apenas dados cifrados.

Os primeiros envios foram completos e os seguintes são incrementais, aproveitando a deduplicação do restic.
A retenção é controlada pelo próprio restic, com a mesma política local de 7 diários, 4 semanais e 12 mensais.

## Como Foi Configurado

As credenciais da conta e da chave de aplicação ficam no Ansible Vault e são gravadas em um arquivo protegido no host, usado somente pelos scripts de backup.
Um coletor diário consulta o tamanho, a quantidade de arquivos e o último snapshot do repositório B2 e grava essas métricas no [[InfluxDB]], para o dashboard de serviços em nuvem do [[Grafana]].

## Como Eu Uso

Uso o B2 como cópia de recuperação contra perda do disco local ou da própria casa.
O restore é feito com o restic a partir do repositório remoto, usando a senha do restic guardada no Ansible Vault.

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[restic]]
- [[Grafana]]
