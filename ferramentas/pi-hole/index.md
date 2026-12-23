---
title: Pi-Hole
created: 2026-05-29
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - networking
  - seguranca
description: Pi-hole como DNS local, bloqueio de anúncios e resolução dos nomes do homelab.
lang: pt-br
enableToc: true
aliases:
  - ferramentas/pihole
---

## O Que É

O [[Pi-Hole]] é o DNS local e bloqueador de anúncios do [[Projeto Homelab]].
Rodo duas instâncias para ter redundância de DNS:

| Host | Papel no DNS |
|---|---|
| [[Raspberry Pi 3B]] | Instância principal |
| [[Raspberry Pi 1B+]] | Instância secundária |

> [!info] **Sem DHCP:** o DHCP está desabilitado nas duas instâncias, então o Pi-hole atua só como DNS.

## Como Foi Configurado

A role `pihole` do [[Ansible]] instala o container em `network_mode: host` e configura tudo por variáveis de ambiente, sem editar arquivos dentro do container.
Os pontos principais:

- servidores upstream de DNS externos configurados no próprio Pi-hole, com DNSSEC habilitado;
- registros DNS locais para os hosts da rede e para os serviços do homelab;
- os subdomínios de serviço são publicados apontando para o [[Orange Pi 3]], onde o [[Traefik]] faz o roteamento;
- o Pi-hole também publica os nomes internos sob o domínio local e funciona como DNS autoritativo dos subdomínios do
  homelab na LAN.

Por usar rede do host, o container exige regras de firewall na cadeia `before-input` do [[UFW]]; a role do Ansible cuida disso.

## Como o DNS Funciona na Prática

Na rede local, os computadores usam o Pi-hole como DNS.
Ele resolve os nomes dos hosts e dos serviços do homelab sem depender do DNS público.
O [[DuckDNS]] fornece o domínio e o desafio DNS-01 para o [[Traefik]] emitir o certificado wildcard, mas o registro A do domínio aponta para um endereço privado da rede local.
Assim, os nomes têm HTTPS válido na LAN e não ficam acessíveis pela internet.

Para acesso remoto uso a [[Tailscale VPN|Tailscale]], não uma exposição pública do DNS ou das portas.

## Operação e Backup

A configuração fica no host e é coberta pelo restic no [[Backup do Homelab]].
O console web do Pi-hole também pode ser acessado pelo [[Traefik]].

## Veja Também

- [[Projeto Homelab]]
- [[DuckDNS]]
- [[Traefik]]
- [[Raspberry Pi 3B]]
- [[Raspberry Pi 1B+]]
