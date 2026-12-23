---
title: Docker
created: 2026-06-05
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - compute
  - linux
  - cloud
description: Containers e Docker Compose como base de execução dos serviços do homelab.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/docker-compose
  - ferramentas/docker-swarm
  - ferramentas/container
  - ferramentas/containers
---

## O Que É

[[Docker]] é a plataforma de containers usada em todos os serviços do [[Projeto Homelab]].
Cada serviço roda em um ou mais containers definidos com [[Docker|Docker Compose]] e implantados pelo [[Ansible]].

> [!info] **Sem orquestrador:** Docker Compose mais [[Ansible]] em placas pequenas, sem <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kubernetes</span> ou Docker
> Swarm.

## Como o Homelab Usa Docker

- **Sem orquestrador:** não uso <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Kubernetes</span> nem Docker Swarm. As máquinas são pequenas, e o Docker Compose com
  Ansible atende melhor.
- **Redes:** os serviços que precisam ser publicados entram na rede externa do [[Traefik]]; bancos e serviços internos
  usam uma rede bridge própria por projeto.
- **Usuário:** os containers não privilegiados rodam com o mesmo UID/GID do usuário do host, o que evita conflitos de
  permissão nos volumes. Exceções são serviços que precisam de acesso a dispositivos ou rede do host, como
  [[Home Assistant]], [[Pi-Hole]], [[Traefik]] e [[cAdvisor]].
- **Persistência:** dados que precisam sobreviver a recriações ficam em volumes ou bind mounts no disco externo do
  [[Orange Pi 3]].
- **Operação:** os containers têm `restart: unless-stopped`, healthchecks quando a imagem oferece suporte e variáveis de
  fuso horário. Imagens `scratch`, como a do [[Node Exporter]], não têm shell para healthcheck.

Serviços que usam `network_mode: host` podem ter tráfego bloqueado pelo conntrack do [[UFW]]; por isso o Ansible adiciona regras antes do descarte de pacotes inválidos para [[Node Exporter]] e [[Pi-Hole]].

## Veja Também

- [[Projeto Homelab]]
- [[Ansible]]
- [[Traefik]]
