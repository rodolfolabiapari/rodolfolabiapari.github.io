---
title: Vaultwarden
created: 2026-06-17
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - seguranca
  - cloud
description: Vaultwarden como gerenciador de senhas self-hosted do homelab.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Vaultwarden]] é um servidor de senhas compatível com os clientes Bitwarden, usado para guardar as senhas que uso no dia a dia.
Ele roda em container Docker no [[Orange Pi 3]] e fica atrás do [[Traefik]] com HTTPS.

## Como Foi Configurado

- A role `vaultwarden` do [[Ansible]] gera o `docker-compose` e normaliza as permissões dos dados.
- Os dados ficam em um banco SQLite no host, montado no container.
- Cadastro de novas contas e convites estão desabilitados; só o meu usuário existe.
- Dicas de senha e notificações push estão desligadas.
- O container confia no cabeçalho encaminhado pelo Traefik para registrar o IP dos clientes.
- Rodando como usuário não privilegiado do host, mantém o mesmo UID/GID dos outros serviços.

## Como Eu Uso

Uso o Vaultwarden como cofre de senhas nos clientes Bitwarden do computador e do celular.
O acesso passa pelo Traefik na rede local ou pela [[Tailscale VPN|Tailscale]] quando estou fora de casa.

> [!tip] **Proteção extra:** acrescentar uma palavra só minha em todas as senhas do cofre e não guardar essa palavra
> em lugar nenhum.

## Operação e Backup

Como a imagem não traz o cliente `sqlite3`, o [[Backup do Homelab]] faz o backup consistente do banco pelo próprio host com `sqlite3 .backup`, antes dos snapshots restic.
Existe um script de restauração que foi ensaiado em drill e está documentado no repositório privado do homelab.

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[Orange Pi 3]]
- [[Traefik]]
