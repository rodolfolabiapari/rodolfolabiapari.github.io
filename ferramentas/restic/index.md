---
title: restic
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - storage
  - seguranca
description: restic como ferramenta de backup criptografado e deduplicado usada nas camadas do homelab.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[restic]] é a ferramenta de backup criptografado e deduplicado usada pelo [[Backup do Homelab]].
Ele grava snapshots em repositórios locais e remotos.

## Papel no Homelab

O restic é usado pelo script diário de backup no [[Orange Pi 3]] para enviar os dados dos serviços, arquivos de configuração e dumps para:

- um repositório local no disco externo do Orange Pi 3;
- um repositório off-host no [[Raspberry Pi 1B+]] via SFTP;
- um repositório offsite no [[Backblaze B2]].

Os dados são cifrados no cliente antes de sair do Orange Pi 3.
As métricas do [[VictoriaMetrics]] e os dados do [[Node Exporter]] ficam de fora por serem descartáveis.

## Como Foi Configurado

A role `backup` do [[Ansible]] instala o restic, gera as chaves SSH e o arquivo de senha do repositório, inicializa os repositórios e configura os crons.
A senha do restic fica no Ansible Vault e em um arquivo protegido no host; as credenciais do Backblaze B2 ficam em arquivo separado, usado só pelos scripts de backup.

A política de retenção é de 7 snapshots diários, 4 semanais e 12 mensais, aplicada com `forget --prune`.

> [!tip] **Verificação semanal:** o `restic-check` valida todos os repositórios e falha se o snapshot mais recente
> tiver mais de 36 horas.

## Como Eu Uso

- Listar snapshots e conferir o que entrou em cada cópia.
- Montar um snapshot para restaurar arquivos específicos.
- Rodar `restic check` semanalmente para detectar corrupção ou backup parado.

Os comandos e os procedimentos de restauração ficam no repositório privado do homelab, não nesta nota.

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[Backblaze B2]]
- [[Syncthing]]
