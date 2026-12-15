---
title: Projeto Homelab
created: 2026-09-08
updated: 2026-09-09
draft: false
tags:
  - projeto
  - homelab
  - docker
  - ansible
  - home-assistant
  - backup
  - seguranca
  - kubernetes
  - filosofia
  - fpga
  - redes
  - zigbee
  - iot
  - livros
description: Descrição da minha infraestrutura de equipamentos do meu homelab
lang: pt-br
enableToc: true
aliases:
  - Homelab
  - Homelab Project
---

> Documento gerado automaticamente de acordo com minha estrutura ansible do meu [[Projeto Homelab|Homelab]]. É um esboço do que preciso documentar.

## Introdução

> [!info] Objetivo
> Montar um Projeto Homelab usando ansible para trazer os principais serviços que uso todos os dias para perto de mim. Aprender ansible, docker, sla, estratégias de backup, alta-disponibilidade, seguranca e me divertir com novos projetos como home-assistant e arr-family com jellyfin.

## Decisão de arquitetura (ADR)[^1] - #adr

> [!info] **Decisão:** Todo o projeto é construído com ansible.
> **Por quê:** Escolhi ansible para aprender mais. Já conheço os conceitos de terraform e terragrunt e nada de ansible.

> [!info] **Decisão:** Não escolhi kubernetes.
> **Por quê:** Acho que ele traz mais overhead do que solução por enquanto. Tenho apenas dispositivos pequenos e lentos, e o Kubernetes consumiria recursos fundamentais para minhas cargas de trabalho.
> Se tivesse que escolher uma solução melhor por agora, seria um docker-swarm, mas vendo meu projeto hoje, também não preciso disso.
>
> Tenho uma filosofia de que o simples é melhor do que dor de cabeça. Hoje todas as cargas de trabalho e configurações são definidas pelo ansible dentro de um pipeline. Simples e funciona bem.

> [!info] **Decisão:** Raspberry Pis em vez de computadores padrão
> **Por quê:** Durante meus anos de graduação e mestrado trabalhei com dispositivos arduino, raspberries, esp32 e fpga.
> Tenho muitos desses e prefiro esses pequenos dispositivos, que facilitam e permitem criar novos projetos com sensores e projetos embarcados.

---

## Arquitetura geral

Tenho várias placas como a raspberry-pi (e suas variantes), que rodam serviços locais como:

Para cicd, tenho:

- forgejo para servidor Git local e pipeline.

Em redes, tenho:

- pihole como servidor dns local para todos os dispositivos e serviços; ele roda junto com
- traefik para ingress;
- vpn com tailscale.

Estou implementando um nas melhor. Já testei alguns produtos para o meu projeto.

Para seguranca, uso:

- vaultwarden como gerenciador de chaves;

Tenho alguns módulos de observabilidade como grafana e victoria-metrics.

E para automacao e gestao, tenho:

- home-assistant para controlar todos os meus smart-devices, zigbee, arduino, esp32, beaglebone, element-iv, dispositivos iot... Tenho muitos deles;
- Eu costumava usar calibre, mas não funcionou bem.

---

## Futuro

- Pretendo melhorar e aumentar meu arr-family. Preciso de uma automação para buscar e trazer novos livros para a minha [[Leitura]].
- Hoje, minha melhor Raspberry Pi, que é um orangepi, sofre throttling com o servidor de mídia em vídeo. Preciso comprar um dispositivo novo para essas cargas de trabalho mais pesadas.
- Preciso de um substituto para o calibre para gerenciar meus ebooks. Estou procurando uma nova solução que também possa catalogar todos os meus livros físicos. Veja um pouco disso em [[Leitura]].
- Muitos dos meus dispositivos wireless são antigos.
  Por exemplo, hoje um raspberrypi1b tem um processador armv6 de 32 bits e Ethernet 100 base[^2]. Para muitas cargas de trabalho, precisei recompilar para funcionar. Isso tem criado mais problemas do que soluções para mim hoje.
  Hoje ele roda bem alguns serviços pequenos e um backup do pihole com alta-disponibilidade.

[^1]: Mais sobre adr no [documento oficial](https://github.com/architecture-decision-record/architecture-decision-record).

[^2]: Especificações oficiais no [site da Raspberry](https://www.raspberrypi.com/products/raspberry-pi-1-model-b-plus/).

## Veja também

- [[Equipamentos e Dispositivos]]
- [[Projetos Open Source]]
- [[Chezmoi]]
