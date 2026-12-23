---
title: InfluxDB
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - databases
  - analytics
  - cloud
description: InfluxDB como banco de séries temporais dos sensores do Home Assistant.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[InfluxDB]] é o banco de séries temporais usado no [[Projeto Homelab]] para guardar o histórico de sensores do [[Home Assistant]], como temperatura e umidade.

## Como Foi Configurado

Roda em container Docker no [[Orange Pi 3]], com dados no disco externo.
A role `influxdb` do [[Ansible]] inicializa a instância com uma organização própria, um bucket dedicado ao Home Assistant e um token de administração; o token fica no Ansible Vault e é repassado ao provisionamento do [[Grafana]].

O Home Assistant envia os dados dos sensores para o InfluxDB.
O Grafana usa o datasource InfluxDB com linguagem Flux apontando para o bucket do Home Assistant.
Também uso consultas em InfluxQL quando estou explorando os dados manualmente.

> [!info] **Dois bancos, dois papéis:** o InfluxDB guarda o histórico dos sensores; o [[VictoriaMetrics]] cuida das
> métricas de hosts e containers.

## Como Eu Uso

O InfluxDB mantém o histórico de longo prazo dos sensores de casa, enquanto o [[VictoriaMetrics]] cuida das métricas de infraestrutura dos hosts e containers.
No Grafana, o dashboard do Home Assistant e as regras de alerta de temperatura e umidade consultam o InfluxDB.

## Operação e Backup

Os dados do InfluxDB ficam no disco externo do Orange Pi 3 e entram nos snapshots restic do [[Backup do Homelab]].

## Veja Também

- [[Projeto Homelab]]
- [[Home Assistant]]
- [[Grafana]]
- [[VictoriaMetrics]]
- [[Backup do Homelab]]
