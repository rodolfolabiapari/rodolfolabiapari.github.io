---
title: Home Assistant
created: 2026-11-26
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - compute
description: Home Assistant no Raspberry Pi 3B com Zigbee, configuração versionada no Forgejo e histórico no InfluxDB.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Home Assistant]] é a plataforma de automação residencial do [[Projeto Homelab]].
Concentra o controle de dispositivos inteligentes da casa, sensores e automações, com processamento local.

> [!info] **Configuração versionada:** a configuração do Home Assistant é commitada a cada hora no [[Forgejo]], com
> segredos e estado de runtime fora do Git.

## Papel no Homelab

Roda em container Docker no [[Raspberry Pi 3B]], em modo privilegiado e com rede do host para acessar o dongle USB Zigbee e dispositivos da rede local.
O container recebe o dongle Zigbee, o diretório de configuração, o fuso horário e o D-Bus do host.

A instalação usa a imagem oficial `stable`, com integrações personalizadas e HACS, incluindo integrações para dispositivos Sonoff e Xiaomi.
Também há sensores <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">ESP32</span> e dispositivos Zigbee. As automações, scripts e cenas ficam em arquivos YAML.

## Como Foi Configurado

- A role `homeassistant` do [[Ansible]] gera o `docker-compose`, ajusta `external_url` para o [[Traefik]] e aplica
  ajustes de `recorder`: retenção curta de 10 dias, intervalo de commit de 30 segundos e exclusão de domínios que não
  precisam de histórico.
- A role `homeassistant-git` faz checkout esparso do subdiretório do Home Assistant em um monorepo no [[Forgejo]] e roda
  um cron a cada hora que commita alterações de configuração. O push usa uma chave de deploy restrita ao repositório.
  Segredos e estado de runtime ficam fora do Git.
- A integração com o [[InfluxDB]] guarda o histórico de sensores de temperatura e umidade, usado nos dashboards e regras
  de alerta do [[Grafana]].

## Como Eu Uso

Acompanho sensores e aciono automações pelo app do Home Assistant no celular.
Os dados de temperatura e umidade aparecem no dashboard do Grafana, e as regras de alerta provisionadas avisam quando uma série fica sem dados por muito tempo.

## Operação e Backup

A configuração tem versão a cada hora no [[Forgejo]], o que dá histórico e rollback cirúrgico.
O [[Backup do Homelab]] complementa com `rsync` dos dados do Home Assistant do Raspberry Pi para o disco do Orange Pi e inclui o resultado nos snapshots restic.
O `Backup do Homelab` não substitui o backup nativo do próprio Home Assistant.

## Veja Também

- [[Projeto Homelab]]
- [[Raspberry Pi 3B]]
- [[Forgejo]]
- [[InfluxDB]]
- [[Grafana]]
- [[Backup do Homelab]]
