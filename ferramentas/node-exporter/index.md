---
title: Node Exporter
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - compute
  - linux
  - cloud
description: Node Exporter para expor métricas de sistema dos hosts ao VictoriaMetrics.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Node Exporter]] é o agente do ecossistema Prometheus que expõe métricas de hardware e sistema operacional dos hosts do [[Projeto Homelab]], como CPU, memória, disco, rede e carga.

## Como Foi Configurado

A role `node_exporter` do [[Ansible]] roda o container em modo de rede e PID do host, com o sistema de arquivos do host montado em modo somente leitura.
Ele está ativo no [[Orange Pi 3]], no [[Raspberry Pi 3B]] e no [[Raspberry Pi 1B+]].

O [[VictoriaMetrics]] faz scrape do endpoint de métricas de cada host.
Como o container usa rede do host, o [[UFW]] precisa de regras na cadeia `before-input` antes do descarte de tráfego inválido; a role adiciona essas regras e recarrega o firewall.

> [!warning] **Imagem scratch:** o `prom/node-exporter` não tem shell nem `curl`, então o container não tem
> healthcheck e depende da política de reinício.

## Como Eu Uso

As métricas aparecem nos dashboards do [[Grafana]], principalmente no dashboard de detalhe por host.
Elas também servem para acompanhar uso de disco, memória e carga das placas.

## Veja Também

- [[Projeto Homelab]]
- [[VictoriaMetrics]]
- [[Grafana]]
- [[Orange Pi 3]]
- [[Raspberry Pi 3B]]
- [[Raspberry Pi 1B+]]
