---
title: Ponto Bot
created: 2026-12-23
updated: 2026-12-23
draft: false
tags:
  - ferramenta
  - linux
description: Ponto Bot no Telegram para agendar e registrar as batidas de ponto automaticamente.
lang: pt-br
enableToc: true
aliases: []
---

## O Que É

O [[Ponto Bot]] é um bot de Telegram que automatiza o registro de ponto no portal usado no trabalho.
O código é aberto e roda em container Docker no [[Projeto Homelab]].

## Como Foi Configurado

Roda no [[Raspberry Pi 3B]] com a role `ponto-bot` do [[Ansible]]:

- imagem Docker própria com Playwright e Chromium para interagir com o portal de ponto pelo navegador;
- banco SQLite local para agendamentos e histórico de batidas;
- segredos do Telegram, do portal e PIN guardados no Ansible Vault, fora do Git;
- roda como usuário não privilegiado do host e só faz conexões de saída (Telegram e portal de ponto), então não tem rota
  no [[Traefik]], entrada no DNS do [[Pi-Hole]], link no [[Homer]] nem regra de entrada no [[UFW]].

## Como Eu Uso

Os comandos principais são:

| Comando | Função |
|---|---|
| `/bater` | Pede confirmação e registra a batida |
| `/agendar` | Agenda as batidas do dia dentro de janelas de tolerância, respeitando o almoço e a jornada mínima |
| `/cancelar` | Cancela o agendamento e os avisos pendentes |

O bot também envia um lembrete nos dias úteis de manhã, avisos pouco antes de cada batida e notificações de falha.

> [!tip] **Dry-run:** o modo dry-run bloqueia o POST de registro para validar o agendamento sem bater o ponto de
> verdade.

## Operação e Backup

Os dados ficam no volume do container no Raspberry Pi 3B e entram nos backups do [[Backup do Homelab]] junto com as configurações dos serviços.
O repositório do projeto fica no GitHub e a imagem é publicada pelo CI do próprio projeto.

## Veja Também

- [[Projeto Homelab]]
- [[Raspberry Pi 3B]]
- [[Ansible]]
