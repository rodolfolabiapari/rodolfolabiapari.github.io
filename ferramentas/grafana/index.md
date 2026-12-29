---
title: Grafana
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - analytics
  - compute
  - cloud
description: Grafana no homelab com dashboards versionados no Forgejo, datasources e alertas provisionados.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Grafana]] é a ferramenta de dashboards e visualização de métricas do [[Projeto Homelab]].
Roda em container Docker no [[Orange Pi 3]], atrás do [[Traefik]].

> [!tip] **Git Sync:** salvar um dashboard na UI gera commit no [[Forgejo]]; editar o JSON no repositório atualiza o
> Grafana em até cinco minutos.

## Como Foi Configurado

A role `grafana` do [[Ansible]] gera o `docker-compose`, os datasources e as regras de alerta.
A imagem está fixada na versão 13.2.7 e os plugins ficam em um diretório próprio porque o disco externo está montado com `noexec`.

- **Datasources:** [[VictoriaMetrics]] como Prometheus padrão e [[InfluxDB]] com Flux para os dados do
  [[Home Assistant]].
- **Dashboards:** salvos no próprio Grafana e versionados via **Git Sync** bidirecional com um monorepo no [[Forgejo]].
  Salvar pela UI gera commit; editar o JSON no repositório é puxado pelo Grafana em até cinco minutos. A pasta
  versionada contém visão geral do homelab, detalhe por host, Home Assistant, containers Docker e serviços/backup em
  nuvem.
- **Alertas:** regras provisionadas pelo Ansible na pasta `Alertas`, cobrindo ausência de dados de temperatura e umidade
  no InfluxDB. Ainda não há ponto de contato externo configurado, então os alertas aparecem na UI mas não notificam.

## Como Eu Uso

Uso os dashboards para acompanhar a saúde das placas, o consumo dos containers, o histórico dos sensores de casa e o uso dos backups em nuvem.
O Grafana fica disponível pelo [[Traefik]] na rede local e pela [[Tailscale VPN|Tailscale]] fora de casa.

## Operação e Backup

Os dashboards têm histórico no [[Forgejo]] via Git Sync, o que permite rollback cirúrgico de configuração.
O banco do Grafana, os plugins e o provisionamento entram nos snapshots restic do [[Backup do Homelab]].

## Veja Também

- [[Projeto Homelab]]
- [[Forgejo]]
- [[VictoriaMetrics]]
- [[InfluxDB]]
- [[Backup do Homelab]]
