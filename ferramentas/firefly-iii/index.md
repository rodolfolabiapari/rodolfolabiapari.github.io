---
title: Firefly III
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - databases
description: Firefly III para controle financeiro pessoal, rodando no Orange Pi 3 com PostgreSQL.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Firefly III]] é o gerenciador de finanças pessoais self-hosted do [[Projeto Homelab]].
Uso para registrar contas, transações, orçamentos e relatórios financeiros.

## Papel no Homelab

Roda no [[Orange Pi 3]] com dois containers: a aplicação Firefly III e um PostgreSQL.
Os dados do banco e os anexos/upload ficam no disco externo do Orange Pi, e o acesso web passa pelo [[Traefik]].

## Como Foi Configurado

A role `firefly-iii` do [[Ansible]] gera o `docker-compose`, cria os diretórios persistentes e normaliza as permissões.
A aplicação usa PostgreSQL como banco, roda como usuário não privilegiado e tem healthcheck.
Os segredos do banco e a chave da aplicação ficam no Ansible Vault.

> [!tip] **Importação por OFX:** uso um pipeline próprio de conversão de arquivos OFX para a API do Firefly III,
> separado da aplicação e sem credenciais versionadas.

## Como Eu Uso

Uso o Firefly III como meu controle financeiro principal, acessando pela rede local ou pela [[Tailscale VPN|Tailscale]].
Também sirvo os dados financeiros para consultas e scripts pessoais pela API.

## Operação e Backup

O [[Backup do Homelab]] faz `pg_dump` do banco diariamente e os dados da aplicação, uploads e dumps entram nos snapshots restic.
Em um restore, basta restaurar o banco e o diretório de upload do snapshot correspondente.

## Veja Também

- [[Projeto Homelab]]
- [[Backup do Homelab]]
- [[Orange Pi 3]]
