---
title: Backup do Homelab
created: 2026-10-06
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - sre
  - storage
  - seguranca
  - computing
description: "Arquitetura de backup do homelab em três camadas: restic local, Syncthing e Backblaze B2."
lang: pt-br
enableToc: true
aliases:
  - ferramentas/homelab-backup-architecture
---

## Visão Geral

O backup do [[Projeto Homelab]] usa três camadas complementares: uma cópia local rápida com [[restic]], uma réplica contínua via [[Syncthing]] e uma cópia offsite no [[Backblaze B2]].

| Camada | Mecanismo | Onde | Retenção |
|---|---|---|---|
| 1 | [[restic]] local | Disco do [[Orange Pi 3]] e cópia off-host no [[Raspberry Pi 1B+]] | 7 diários, 4 semanais, 12 mensais |
| 2 | [[Syncthing]] | [[Orange Pi 3]] para [[Raspberry Pi 3B]] | Contínua |
| 3 | [[restic]] offsite | [[Backblaze B2]] | 7 diários, 4 semanais, 12 mensais |

> [!warning] **Configuração versionada não é ==🟠backup==**
>  O histórico em [[git]] do [[Home Assistant]] e do [[Grafana]]
> complementa o esquema com rollback cirúrgico, mas não substitui os backups completos.

## Camada 1: Local com restic

O script diário no [[Orange Pi 3]]:

- faz `pg_dump` do banco do [[Firefly III]];
- faz backup consistente do banco SQLite do [[Vaultwarden]] pelo host, com `sqlite3 .backup`;
- gera um dump lógico do [[Forgejo]] com `forgejo dump`;
- puxa os dados do [[Home Assistant]] do [[Raspberry Pi 3B]] com `rsync`;
- envia os dados dos serviços, os dumps e as configurações para o restic.

O restic grava snapshots em um repositório local no disco externo do Orange Pi 3 e em uma cópia off-host no [[Raspberry Pi 1B+]] via SFTP.
A retenção é de 7 diários, 4 semanais e 12 mensais, com `forget --prune`.
Métricas do [[VictoriaMetrics]] e dados do [[Node Exporter]] ficam fora porque são descartáveis.

## Camada 2: Réplica com Syncthing

O [[Syncthing]] mantém uma cópia contínua da pasta de backups do Orange Pi 3 no Raspberry Pi 3B.
O fluxo é de mão única: Orange Pi 3 como **send-only** e Raspberry Pi 3B como **receive-only**.
O Raspberry Pi 1B+ fica de fora por causa do pouco espaço em cartão e do custo de CPU em ARMv6.

## Camada 3: Offsite no Backblaze B2

O restic também envia os mesmos dados para um repositório no [[Backblaze B2]].
O primeiro envio foi completo e os seguintes são incrementais.
A criptografia acontece no cliente, antes do upload, com a senha do restic; as credenciais do B2 ficam separadas e só são usadas pelos scripts de backup.

## Verificação e Alertas

- Um cron semanal roda `restic-check` em todos os repositórios e falha se houver corrupção ou se o snapshot mais recente
  tiver mais de 36 horas.
- O script de backup retorna erro se alguma fase falhar, em vez de mascarar falhas com saída zero.
- As notificações vão para o Telegram: falhas geram aviso; o sucesso só notifica quando habilitado.
- Os coletores diários gravam o tamanho e a contagem de snapshots do B2 no [[InfluxDB]] para o dashboard de serviços em
  nuvem do [[Grafana]].

## Restauração

Os procedimentos de restore ficam no repositório privado do homelab. Em linhas gerais:

- **[[Forgejo]]:** dump lógico ou restauração do PostgreSQL e dos dados a partir de um snapshot restic, com script de
  restauração dedicado.
- **[[Vaultwarden]]:** script de restauração do banco SQLite, que passou por drill de teste.
- **[[Firefly III]]:** restauração do `pg_dump` e do diretório de upload.
- **[[Home Assistant]]:** restauração da configuração pelo Git ou pelo backup nativo do próprio Home Assistant.
- **Demais serviços:** restaurar o diretório de dados correspondente a partir de um snapshot restic.

## Chaves e Segredos

Senhas, chaves e credenciais de backup ficam no Ansible Vault e em arquivos protegidos no host, fora do Git e fora das notas públicas.
A lista completa de segredos e o kit de recuperação ficam no repositório privado do homelab.

## Veja Também

- [[Projeto Homelab]]
- [[restic]]
- [[Syncthing]]
- [[Backblaze B2]]
- [[Forgejo]]
- [[Vaultwarden]]
- [[Firefly III]]
- [[Home Assistant]]
- [[Grafana]]
