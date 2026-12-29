---
title: cAdvisor
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - compute
  - cloud
description: cAdvisor para coletar métricas de uso e desempenho dos containers do Orange Pi 3.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[cAdvisor]] (Container Advisor) é o agente que coleta métricas de uso e desempenho dos containers Docker do [[Projeto Homelab]].

## Como Foi Configurado

Roda em container no [[Orange Pi 3]], em modo privilegiado, com montagens somente leitura do sistema de arquivos e dos dados do Docker.
A role `cadvisor` do [[Ansible]] gera o `docker-compose` e sobe o serviço na rede compartilhada.

O container usa a flag `--docker_only=true` para expor apenas métricas de containers.
O [[VictoriaMetrics]] faz scrape do cAdvisor, e os dados aparecem no dashboard de containers do [[Grafana]], com consumo de CPU, memória e rede por container e uma visão detalhada de cada um.

> [!info] **Métricas de containers:** o cAdvisor cobre CPU, memória e rede por container no Orange Pi 3.

## Como Eu Uso

Uso o dashboard de containers no Grafana para descobrir qual serviço está consumindo mais memória ou CPU no Orange Pi 3, especialmente quando alguma placa começa a ficar lenta.

## Veja Também

- [[Projeto Homelab]]
- [[VictoriaMetrics]]
- [[Grafana]]
- [[Docker]]
