---
title: VictoriaMetrics
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - analytics
  - compute
  - cloud
description: VictoriaMetrics como banco de séries temporais para métricas de hosts e containers.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[VictoriaMetrics]] é o banco de séries temporais compatível com Prometheus que guarda as métricas de infraestrutura do [[Projeto Homelab]].

## Papel no Homelab

Roda em modo standalone, como container Docker no [[Orange Pi 3]].
A role `victoriametrics` do [[Ansible]] gera a configuração de scrape que coleta:

- métricas de sistema dos três hosts via [[Node Exporter]];
- métricas de containers do Orange Pi 3 via [[cAdvisor]].

A retenção é de 90 dias.
O VictoriaMetrics é o datasource padrão do tipo Prometheus no [[Grafana]], usado nos dashboards de visão geral, detalhe por host e containers.

> [!tip] **Métricas descartáveis:** os dados do VictoriaMetrics ficam fora dos backups do [[Backup do Homelab]].

## Veja Também

- [[Projeto Homelab]]
- [[Node Exporter]]
- [[cAdvisor]]
- [[Grafana]]
- [[InfluxDB]]
