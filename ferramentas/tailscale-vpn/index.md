---
title: Tailscale VPN
created: 2026-06-17
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - networking
  - seguranca
  - cloud
description: Tailscale como VPN de acesso remoto ao homelab sem abrir portas na internet.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

VPN baseada em WireGuard usada para acessar o [[Projeto Homelab]] remotamente sem expor serviços ou portas na internet.

> [!tip] **Sem portas públicas:** o Tailscale cria um caminho privado até o homelab sem port forwarding nem exposição
> na internet.

## Como Foi Configurado

No [[Orange Pi 3]] o Tailscale roda como container Docker em `network_mode: host`, gerenciado pela role `tailscale` do [[Ansible]].
A chave de autenticação fica criptografada no Ansible Vault e o nó anuncia a rota do Orange Pi 3, que precisa ser aprovada no console do Tailscale.

O [[Raspberry Pi 3B]] também tem Tailscale rodando em container.
O tráfego entre os clientes da tailnet e os serviços do homelab passa pelo WireGuard do Tailscale, enquanto o [[Traefik]] continua sendo a entrada HTTP/HTTPS na rede local.

## Como Eu Uso

- Acesso ao [[Forgejo]], ao [[Vaultwarden]], ao [[Grafana]], ao [[Home Assistant]] e aos demais serviços pela tailnet
  quando estou fora de casa.
- Uso o [[Traefik]] e os nomes resolvidos pelo [[Pi-Hole]] dentro da rede local; remotamente, o Tailscale fornece o
  caminho até o homelab.
- O [[UFW]] precisa permitir o tráfego do próprio Tailscale e dos serviços que serão acessados por ele.

## Notas

- O acesso remoto não depende de port forwarding nem de expor o homelab na internet.
- Uma alternativa self-hosted seria o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Headscale</span>, mas o Tailscale atende bem ao uso atual.

## Veja Também

- [[Projeto Homelab]]
- [[Orange Pi 3]]
- [[Traefik]]
