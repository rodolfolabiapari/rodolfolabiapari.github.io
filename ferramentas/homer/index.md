---
title: Homer
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
description: Homer como painel de atalhos estático do homelab.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Homer]] é o dashboard estático de atalhos do [[Projeto Homelab]].
É a minha página inicial para acessar os serviços sem decorar nomes ou caminhos.

> [!info] **Página inicial:** um painel estático de atalhos para os serviços do homelab, sem banco nem estado próprio.

## Como Foi Configurado

Roda em container Docker no [[Orange Pi 3]], atrás do [[Traefik]].
O `config.yml` é gerado pela role `homer` do [[Ansible]] a partir de um template, com os links organizados por seção:

- **Development:** [[Forgejo]] e [[opencode|OpenCode]]
- **Home Automation:** [[Home Assistant]]
- **Network:** [[Pi-Hole]] nas duas instâncias e dashboard do [[Traefik]]
- **Monitoring:** [[Grafana]], [[VictoriaMetrics]] e [[InfluxDB]]
- **Storage:** [[Syncthing]] nas duas instâncias
- **Security:** [[Vaultwarden]]
- **Produtividade:** [[Radicale]]
- **Finanças:** [[Tracktor]] e [[Firefly III]]

Os ícones vêm do projeto selfh.st. Como o Homer só serve arquivos estáticos, não tem banco nem estado próprio.

## Como Eu Uso

É a porta de entrada dos serviços: abro o Homer no navegador e navego para o serviço desejado.
Os links usam os nomes resolvidos pelo [[Pi-Hole]] na rede local e funcionam também via [[Tailscale VPN|Tailscale]].

## Veja Também

- [[Projeto Homelab]]
- [[Orange Pi 3]]
- [[Traefik]]
